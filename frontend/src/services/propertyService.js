import { PROPERTIES_DATA } from '../data/propertiesData';
import { API_BASE_URL } from '../config/api';

const API_BASE = `${API_BASE_URL}/api/properties`;
const PROPERTIES_STORAGE_KEY = 'rentza_admin_properties';
const VISITS_STORAGE_KEY = 'rentza_property_visits';
const LEASES_STORAGE_KEY = 'rentza_property_leases';

// In-memory cache for instant synchronous access
let propertiesCache = null;
let visitsCache = null;
let leasesCache = null;

export const propertyService = {
  // Properties CRUD
  async fetchProperties(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const url = query ? `${API_BASE}?${query}` : API_BASE;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        propertiesCache = data;
        localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn('Property API unreachable, using local cache:', e.message);
    }
    return this.getProperties();
  },

  getProperties() {
    if (propertiesCache) return propertiesCache;
    try {
      const stored = localStorage.getItem(PROPERTIES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Automatically flush and upgrade any legacy cache that had > 5% cashback
        const isLegacy = Array.isArray(parsed) && parsed.some(p => Number(p.cashbackPercentage) > 5);
        if (!isLegacy && Array.isArray(parsed) && parsed.length > 0) {
          propertiesCache = parsed;
          return propertiesCache;
        }
      }
      propertiesCache = PROPERTIES_DATA;
      localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(PROPERTIES_DATA));
      return PROPERTIES_DATA;
    } catch (e) {
      return PROPERTIES_DATA;
    }
  },

  getPropertyByIdSync(id) {
    const properties = this.getProperties();
    return properties.find(p => p.id === id) || PROPERTIES_DATA.find(p => p.id === id) || null;
  },

  async getPropertyById(id) {
    try {
      const res = await fetch(`${API_BASE}/${id}`);
      if (res.ok) {
        const item = await res.json();
        if (typeof item.images === 'string') {
          try { item.images = JSON.parse(item.images); } catch (e) { item.images = [item.images]; }
        }
        if (typeof item.amenities === 'string') {
          try { item.amenities = JSON.parse(item.amenities); } catch (e) { item.amenities = []; }
        }
        return item;
      }
    } catch (e) {
      console.warn('Could not fetch property by id from API:', e.message);
    }
    return this.getPropertyByIdSync(id);
  },

  async saveProperty(propertyData) {
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyData)
      });
      if (res.ok) {
        const saved = await res.json();
        await this.fetchProperties();
        return saved;
      }
    } catch (e) {
      console.error('Failed to save property to API:', e);
    }
    // Fallback
    const properties = this.getProperties();
    const newProperty = {
      ...propertyData,
      id: propertyData.id || `PROP-${(propertyData.city || 'MUM').slice(0,3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      rating: propertyData.rating || 4.9,
      reviewsCount: propertyData.reviewsCount || 1,
      createdAt: new Date().toISOString()
    };
    propertiesCache = [newProperty, ...properties];
    localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(propertiesCache));
    return newProperty;
  },

  async updateProperty(id, updatedData) {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      if (res.ok) {
        const updated = await res.json();
        await this.fetchProperties();
        return updated;
      }
    } catch (e) {
      console.error('Failed to update property via API:', e);
    }
    const properties = this.getProperties();
    const index = properties.findIndex(p => p.id === id);
    if (index !== -1) {
      properties[index] = { ...properties[index], ...updatedData, updatedAt: new Date().toISOString() };
      propertiesCache = [...properties];
      localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(propertiesCache));
      return properties[index];
    }
    return null;
  },

  async deleteProperty(id) {
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await this.fetchProperties();
        return true;
      }
    } catch (e) {
      console.error('Failed to delete property via API:', e);
    }
    const properties = this.getProperties();
    const filtered = properties.filter(p => p.id !== id);
    propertiesCache = filtered;
    localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(filtered));
    return true;
  },

  async togglePropertyStatus(id, newStatus) {
    return this.updateProperty(id, { status: newStatus });
  },

  async toggleFeatured(id) {
    const prop = await this.getPropertyById(id);
    if (prop) {
      return this.updateProperty(id, { isFeatured: !prop.isFeatured });
    }
    return null;
  },

  // Tour Visits & Inquiries
  async fetchVisits() {
    try {
      const res = await fetch(`${API_BASE}/visits/all`);
      if (res.ok) {
        const data = await res.json();
        visitsCache = data;
        localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn('Visits API unreachable, using local cache:', e.message);
    }
    return this.getVisits();
  },

  getVisits() {
    if (visitsCache) return visitsCache;
    try {
      const stored = localStorage.getItem(VISITS_STORAGE_KEY);
      if (stored) {
        visitsCache = JSON.parse(stored);
        return visitsCache;
      }
      return [];
    } catch (e) {
      return [];
    }
  },

  async addVisit(visitData) {
    try {
      const res = await fetch(`${API_BASE}/visits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visitData)
      });
      if (res.ok) {
        const newVisit = await res.json();
        await this.fetchVisits();
        return newVisit;
      }
    } catch (e) {
      console.error('Failed to post visit to API:', e);
    }
    const visits = this.getVisits();
    const newVisit = {
      id: `VISIT-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      ...visitData
    };
    visitsCache = [newVisit, ...visits];
    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(visitsCache));
    return newVisit;
  },

  async updateVisit(id, updateData) {
    const payload = typeof updateData === 'string' ? { status: updateData } : updateData;
    try {
      const res = await fetch(`${API_BASE}/visits/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        await this.fetchVisits();
        return await res.json();
      }
    } catch (e) {
      console.error('Failed to update visit via API:', e);
    }
    const visits = this.getVisits();
    const updated = visits.map(v => v.id === id ? { ...v, ...payload } : v);
    visitsCache = updated;
    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(updated));
    return updated.find(v => v.id === id);
  },

  async updateVisitStatus(id, newStatus) {
    return this.updateVisit(id, newStatus);
  },

  async fetchUserVisits(email, userId) {
    try {
      const params = new URLSearchParams();
      if (email) params.append('email', email);
      if (userId) params.append('userId', userId);
      const res = await fetch(`${API_BASE}/visits/all?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        return data;
      }
    } catch (e) {
      console.warn('Failed to fetch user visits from API:', e.message);
    }
    const all = this.getVisits();
    if (!email && !userId) return all;
    return all.filter(v => (email && v.email?.toLowerCase() === email.toLowerCase()) || (userId && String(v.userId) === String(userId)));
  },

  // Leases & Cashback Claims
  async fetchLeases() {
    try {
      const res = await fetch(`${API_BASE}/leases/all`);
      if (res.ok) {
        const data = await res.json();
        leasesCache = data;
        localStorage.setItem(LEASES_STORAGE_KEY, JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn('Leases API unreachable, using local cache:', e.message);
    }
    return this.getLeases();
  },

  getLeases() {
    if (leasesCache) return leasesCache;
    try {
      const stored = localStorage.getItem(LEASES_STORAGE_KEY);
      if (stored) {
        leasesCache = JSON.parse(stored);
        return leasesCache;
      }
      return [];
    } catch (e) {
      return [];
    }
  },

  async addLease(leaseData) {
    try {
      const res = await fetch(`${API_BASE}/leases`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leaseData)
      });
      if (res.ok) {
        const newLease = await res.json();
        await this.fetchLeases();
        return newLease;
      }
    } catch (e) {
      console.error('Failed to create lease via API:', e);
    }
    const leases = this.getLeases();
    const newLease = {
      id: `LEASE-${(leaseData.city || 'MUM').slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      cashbackStatus: 'Pending Verification',
      agreementStatus: 'Document Verification',
      createdAt: new Date().toISOString(),
      ...leaseData
    };
    leasesCache = [newLease, ...leases];
    localStorage.setItem(LEASES_STORAGE_KEY, JSON.stringify(leasesCache));
    return newLease;
  },

  async approveLeaseCashback(id) {
    try {
      const res = await fetch(`${API_BASE}/leases/${id}/approve`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        await this.fetchLeases();
        const data = await res.json();
        return data.lease;
      }
    } catch (e) {
      console.error('Failed to approve cashback via API:', e);
    }
    const leases = this.getLeases();
    const updated = leases.map(l => {
      if (l.id === id) {
        return {
          ...l,
          cashbackStatus: 'Approved & Credited',
          agreementStatus: 'Signed & Registered',
          creditedDate: new Date().toISOString().split('T')[0]
        };
      }
      return l;
    });
    leasesCache = updated;
    localStorage.setItem(LEASES_STORAGE_KEY, JSON.stringify(updated));
    return updated.find(l => l.id === id);
  },

  async rejectLeaseCashback(id, reason) {
    try {
      const res = await fetch(`${API_BASE}/leases/${id}/reject`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      });
      if (res.ok) {
        await this.fetchLeases();
        const data = await res.json();
        return data.lease;
      }
    } catch (e) {
      console.error('Failed to reject cashback via API:', e);
    }
    const leases = this.getLeases();
    const updated = leases.map(l => {
      if (l.id === id) {
        return {
          ...l,
          cashbackStatus: 'Rejected',
          notes: reason || 'Cashback claim rejected due to invalid lease documentation.'
        };
      }
      return l;
    });
    leasesCache = updated;
    localStorage.setItem(LEASES_STORAGE_KEY, JSON.stringify(updated));
    return updated.find(l => l.id === id);
  }
};

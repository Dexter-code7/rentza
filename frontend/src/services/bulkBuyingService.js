import { API_BASE_URL } from '../config/api';

const API_BASE = `${API_BASE_URL}/api/bulk-buying`;

export const bulkBuyingService = {
  // Submit interest for a property
  async expressInterest(data) {
    const res = await fetch(`${API_BASE}/interest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to submit bulk buying interest');
    }
    return res.json();
  },

  // Fetch all bulk interests submitted by user
  async getUserInterests(userId, email) {
    try {
      const query = email ? `?email=${encodeURIComponent(email)}` : '';
      const res = await fetch(`${API_BASE}/user/${userId || 0}${query}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Could not fetch user bulk interests:', e.message);
    }
    return [];
  },

  // Admin: Get summary of all syndicates & properties
  async getAdminSummary() {
    try {
      const res = await fetch(`${API_BASE}/admin/summary`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Could not fetch bulk buying admin summary:', e.message);
    }
    return { stats: {}, syndicates: [], allInterests: [] };
  },

  // Admin: Get interests for a specific property
  async getInterestsByProperty(propertyId) {
    try {
      const res = await fetch(`${API_BASE}/admin/property/${propertyId}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Could not fetch property bulk interests:', e.message);
    }
    return [];
  },

  // Admin: Update status of an interest
  async updateStatus(id, status, adminNotes) {
    const res = await fetch(`${API_BASE}/admin/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, adminNotes }),
    });
    if (!res.ok) {
      throw new Error('Failed to update status');
    }
    return res.json();
  }
};


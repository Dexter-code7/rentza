import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  CheckCircle, 
  Building2, 
  MapPin, 
  Coins, 
  Sparkles, 
  ShieldCheck, 
  Upload, 
  Plus, 
  Trash2, 
  Star,
  BedDouble,
  Maximize2,
  AlertCircle,
  X
} from 'lucide-react';
import { propertyService } from '../../services/propertyService';

const SAMPLE_CURATED_IMAGES = [
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1502005229762-ee1b2da97306?auto=format&fit=crop&w=1200&q=85'
];

const POPULAR_AMENITIES = [
  'Sea View',
  'Private Infinity Pool',
  'Italian Marble',
  'Home Automation',
  '2 Covered Car Parks',
  'Clubhouse Access',
  '24/7 Concierge',
  'Smart Lock Access',
  'Washer & Dryer',
  'Pet Friendly',
  'Lush Green View',
  'High Speed Fiber WiFi',
  'Daily Housekeeping',
  'Community Rooftop',
  'Teak Wood Furniture',
  'ACs in All Rooms',
  'EV Charging Station'
];

export default function AdminPropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    category: 'apartments',
    categoryName: 'Luxury Apartment',
    type: 'Entire Home',
    city: 'Mumbai',
    location: '',
    bhk: '2 BHK',
    carpetArea: '1,200 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 55000,
    securityDeposit: 110000,
    cashbackPercentage: 2.5,
    cashbackAmount: 1375,
    availableFrom: 'Immediately',
    isFeatured: false,
    isInstantBook: true,
    status: 'Available',
    amenities: ['24/7 Security', 'Covered Parking', 'Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85'
    ],
    description: '',
    leaseTerms: 'Minimum 11-Month registered lease through Rentza Verified Partner.',
    rentToBuyEnabled: true,
    registeredBuyoutPrice: 12500000,
    monthlyEquityPercentage: 20
  });

  const [newAmenityInput, setNewAmenityInput] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [successToast, setSuccessToast] = useState(false);
  const [errorToast, setErrorToast] = useState('');

  useEffect(() => {
    if (isEditing) {
      (async () => {
        const existing = await propertyService.getPropertyById(id);
        if (existing) {
          setFormData({
            ...existing,
            amenities: existing.amenities || [],
            images: existing.images || []
          });
        }
      })();
    }
  }, [id, isEditing]);

  // Handle generic inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val = type === 'checkbox' ? checked : value;

    if (name === 'monthlyRent' || name === 'cashbackPercentage') {
      const rent = name === 'monthlyRent' ? Number(val) : Number(formData.monthlyRent);
      const pct = name === 'cashbackPercentage' ? Number(val) : Number(formData.cashbackPercentage);
      const calculatedCashback = Math.round((rent * pct) / 100);

      setFormData(prev => ({
        ...prev,
        [name]: val,
        cashbackAmount: calculatedCashback,
        // Auto default security deposit to 2x rent if editing rent
        ...(name === 'monthlyRent' ? { securityDeposit: rent * 2 } : {})
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  // Amenities toggle
  const toggleAmenity = (amenity) => {
    setFormData(prev => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists 
          ? prev.amenities.filter(a => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const handleAddCustomAmenity = () => {
    if (!newAmenityInput.trim()) return;
    if (!formData.amenities.includes(newAmenityInput.trim())) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, newAmenityInput.trim()]
      }));
    }
    setNewAmenityInput('');
  };

  // Image actions
  const handleAddImage = (url) => {
    const targetUrl = url || newImageUrl.trim();
    if (!targetUrl) return;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, targetUrl]
    }));
    if (!url) setNewImageUrl('');
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // Save form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorToast('');

    if (!formData.title || !formData.location || !formData.monthlyRent) {
      setErrorToast('Please fill in required fields: Property Title, City/Location, and Monthly Rent.');
      return;
    }

    // Set categoryName nicely
    let catName = 'Apartment';
    if (formData.category === 'flats') catName = 'Furnished Flat';
    if (formData.category === 'coliving') catName = 'Co-Living Studio';
    if (formData.category === 'penthouses') catName = 'Penthouse';
    if (formData.category === 'apartments') catName = 'Luxury Apartment';

    const payload = {
      ...formData,
      categoryName: catName,
      monthlyRent: Number(formData.monthlyRent),
      securityDeposit: Number(formData.securityDeposit),
      cashbackPercentage: Number(formData.cashbackPercentage),
      cashbackAmount: Number(formData.cashbackAmount),
      rentToBuy: {
        enabled: Boolean(formData.rentToBuyEnabled),
        registeredBuyoutPrice: Number(formData.registeredBuyoutPrice || (Number(formData.monthlyRent) * 180)),
        monthlyEquityPercentage: Number(formData.monthlyEquityPercentage || 20),
        lockinMonths: 12,
        exitRefundRate: 50,
        exitPropertyCreditRate: 25,
        exitEventCreditRate: 25
      }
    };

    if (isEditing) {
      await propertyService.updateProperty(id, payload);
    } else {
      await propertyService.saveProperty(payload);
    }

    setSuccessToast(true);
    setTimeout(() => {
      navigate('/admin/properties');
    }, 1200);
  };

  return (
    <div className="admin-property-form-page">
      {/* Success Notification */}
      {successToast && (
        <div className="admin-toast success">
          <CheckCircle size={18} />
          <span>Property {isEditing ? 'updated' : 'published'} successfully! Redirecting...</span>
        </div>
      )}

      {/* Error Notification */}
      {errorToast && (
        <div className="admin-toast" style={{ background: '#ef4444', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <AlertCircle size={18} />
          <span>{errorToast}</span>
          <button type="button" onClick={() => setErrorToast('')} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', marginLeft: 'auto', display: 'flex' }}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            type="button"
            className="admin-icon-btn" 
            style={{ border: '1px solid var(--admin-border)', borderRadius: '8px' }}
            onClick={() => navigate('/admin/properties')}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="admin-page-title">{isEditing ? 'Edit Property Listing' : 'Add New Property Listing'}</h1>
            <p className="admin-page-subtitle">Configure real estate specs, photos, rent pricing, and cashback reward eligibility.</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            type="button"
            className="btn btn-outline-light" 
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
            onClick={() => navigate('/admin/properties')}
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleSubmit}
            className="btn btn-primary" 
            style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <CheckCircle size={17} /> {isEditing ? 'Save Changes' : 'Publish Property'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(320px, 1.2fr)', gap: '1.5rem', alignItems: 'start' }}>
        
        {/* Left Column: Form Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Basic Information Panel */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Basic Information</h2>
            </div>
            
            <div className="admin-form-group">
              <label className="admin-form-label">Property Title *</label>
              <input 
                type="text" 
                name="title"
                required
                className="admin-input" 
                placeholder="e.g., The Skyview Horizon - 3 BHK Luxury Penthouse" 
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">Category</label>
                <select name="category" className="admin-input" value={formData.category} onChange={handleChange}>
                  <option value="apartments">Luxury Apartments</option>
                  <option value="flats">Furnished Flats (1/2/3 BHK)</option>
                  <option value="coliving">Co-Living & Studio Suites</option>
                  <option value="penthouses">Penthouses & Duplexes</option>
                </select>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Home Type</label>
                <input 
                  type="text" 
                  name="type" 
                  className="admin-input" 
                  placeholder="e.g., Entire Home, Serviced Flat, Private Studio" 
                  value={formData.type}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">City *</label>
                <select name="city" className="admin-input" value={formData.city} onChange={handleChange}>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Pune">Pune</option>
                </select>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Micro-Location / Address *</label>
                <input 
                  type="text" 
                  name="location" 
                  required
                  className="admin-input" 
                  placeholder="e.g., Worli Sea Face, Mumbai or Lane 7, Koregaon Park, Pune" 
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="admin-form-grid-3">
              <div className="admin-form-group">
                <label className="admin-form-label">BHK Configuration</label>
                <select name="bhk" className="admin-input" value={formData.bhk} onChange={handleChange}>
                  <option value="1 RK / Studio">1 RK / Studio</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="Duplex / Penthouse">Duplex / Penthouse</option>
                </select>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Carpet Area</label>
                <input 
                  type="text" 
                  name="carpetArea" 
                  className="admin-input" 
                  placeholder="e.g., 1,450 sq.ft" 
                  value={formData.carpetArea}
                  onChange={handleChange}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Furnishing Status</label>
                <select name="furnishing" className="admin-input" value={formData.furnishing} onChange={handleChange}>
                  <option value="Fully Furnished">Fully Furnished</option>
                  <option value="Semi Furnished">Semi Furnished</option>
                  <option value="Curated & Designer Furnished">Curated & Designer Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Description</label>
              <textarea 
                name="description" 
                rows="4" 
                className="admin-input" 
                placeholder="Highlight panoramic views, kitchen amenities, building society perks, and neighborhood access..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Pricing & Cashback Module */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Coins size={18} color="#d97706" />
                <h2 className="admin-panel-title">Rental Pricing & Cashback Program</h2>
              </div>
              <span className="admin-cashback-pill">
                Direct Tenant Wallet Credit
              </span>
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">Monthly Rent (₹) *</label>
                <input 
                  type="number" 
                  name="monthlyRent" 
                  required
                  className="admin-input" 
                  placeholder="e.g., 65000" 
                  value={formData.monthlyRent}
                  onChange={handleChange}
                />
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Security Deposit (₹)</label>
                <input 
                  type="number" 
                  name="securityDeposit" 
                  className="admin-input" 
                  placeholder="e.g., 130000" 
                  value={formData.securityDeposit}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">Cashback Reward Percentage (%)</label>
                <input 
                  type="number" 
                  name="cashbackPercentage" 
                  min="0"
                  max="100"
                  className="admin-input" 
                  placeholder="e.g., 2.5" 
                  value={formData.cashbackPercentage}
                  onChange={handleChange}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                  Standard proptech tier: 2% - 3% monthly rent cashback
                </span>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Calculated Wallet Cashback Amount</label>
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '8px', color: '#d97706', fontWeight: '700', fontSize: '1.1rem' }}>
                  ₹{Number(formData.cashbackAmount || 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Lease Terms & Agreement Note</label>
              <input 
                type="text" 
                name="leaseTerms" 
                className="admin-input" 
                value={formData.leaseTerms}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Rent-to-Buy (Lease-to-Own) Program Configuration */}
          <div className="admin-panel" style={{ border: '1px solid rgba(212, 168, 83, 0.4)' }}>
            <div className="admin-panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: 34, height: 34, borderRadius: '8px', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={18} />
                </div>
                <div>
                  <h2 className="admin-panel-title" style={{ margin: 0, fontSize: '1.05rem' }}>Rent-to-Buy (Lease-to-Own) Program</h2>
                  <span style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>Accumulate monthly tenant equity towards legal property buyout</span>
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                <input 
                  type="checkbox" 
                  name="rentToBuyEnabled"
                  checked={formData.rentToBuyEnabled}
                  onChange={handleChange}
                  style={{ width: '18px', height: '18px', accentColor: '#d4a853' }}
                />
                <span>Enable Rent-to-Buy</span>
              </label>
            </div>

            {formData.rentToBuyEnabled && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Registered Legal Buyout Price (₹) *</label>
                    <input 
                      type="number" 
                      name="registeredBuyoutPrice" 
                      className="admin-input" 
                      placeholder="e.g. 18500000"
                      value={formData.registeredBuyoutPrice}
                      onChange={handleChange}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                      Pre-agreed price registered on legal stamp paper (Locked during lease)
                    </span>
                  </div>

                  <div className="admin-form-group">
                    <label className="admin-form-label">Monthly Equity Accrual Rate (%) *</label>
                    <input 
                      type="number" 
                      name="monthlyEquityPercentage" 
                      min="5"
                      max="50"
                      className="admin-input" 
                      placeholder="e.g. 20"
                      value={formData.monthlyEquityPercentage}
                      onChange={handleChange}
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                      Portion of monthly rent credited into locked 1-year escrow
                    </span>
                  </div>
                </div>

                {/* Calculation summary banner */}
                <div style={{ padding: '0.85rem 1.15rem', background: 'rgba(212, 168, 83, 0.08)', borderRadius: '10px', border: '1px solid rgba(212, 168, 83, 0.25)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Monthly Equity Accrual:</span>{' '}
                    <strong style={{ color: '#10b981' }}>+ ₹{Math.round((Number(formData.monthlyRent || 0) * Number(formData.monthlyEquityPercentage || 20)) / 100).toLocaleString('en-IN')}/mo</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Year 1 Locked Equity Target:</span>{' '}
                    <strong style={{ color: '#d4a853' }}>₹{(Math.round((Number(formData.monthlyRent || 0) * Number(formData.monthlyEquityPercentage || 20)) / 100) * 12).toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Exit Settlement Policy:</span>{' '}
                    <span style={{ color: 'var(--admin-text)', fontWeight: 600 }}>50% Direct Cash | 25% Property | 25% Events</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Amenities & Facilities */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Society Amenities & In-House Features</h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {POPULAR_AMENITIES.map((amenity) => {
                const isSelected = formData.amenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: '100px',
                      fontSize: '0.8rem',
                      border: isSelected ? '1px solid var(--admin-accent)' : '1px solid var(--admin-border)',
                      background: isSelected ? 'rgba(5, 150, 105, 0.12)' : 'var(--admin-bg)',
                      color: isSelected ? 'var(--admin-accent)' : 'var(--admin-text)',
                      fontWeight: isSelected ? '600' : 'normal',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {isSelected ? '✓ ' : '+ '} {amenity}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                placeholder="Add custom amenity (e.g. Italian Modular Kitchen)..."
                className="admin-input"
                value={newAmenityInput}
                onChange={(e) => setNewAmenityInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomAmenity();
                  }
                }}
              />
              <button 
                type="button" 
                className="btn btn-outline-light" 
                style={{ padding: '0.5rem 1rem', whiteSpace: 'nowrap' }}
                onClick={handleAddCustomAmenity}
              >
                Add
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Photos, Settings & Live Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Status & Visibility */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Status & Visibility</h2>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Occupancy Status</label>
              <select name="status" className="admin-input" value={formData.status} onChange={handleChange}>
                <option value="Available">Available (Ready to Lease)</option>
                <option value="Leased">Leased (Occupied)</option>
                <option value="Reserved">Reserved (Visit / Token In Progress)</option>
                <option value="Maintenance">Maintenance / Renovation</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Available From</label>
              <input 
                type="text" 
                name="availableFrom" 
                className="admin-input" 
                placeholder="e.g., Immediately or 1st Nov 2026" 
                value={formData.availableFrom}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingTop: '0.5rem', borderTop: '1px solid var(--admin-border)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input 
                  type="checkbox" 
                  name="isFeatured" 
                  checked={formData.isFeatured} 
                  onChange={handleChange}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--admin-accent)' }}
                />
                <span style={{ fontWeight: '600' }}>Mark as Featured Listing</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input 
                  type="checkbox" 
                  name="isInstantBook" 
                  checked={formData.isInstantBook} 
                  onChange={handleChange}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--admin-accent)' }}
                />
                <span style={{ fontWeight: '600' }}>Instant Visit Booking Available</span>
              </label>
            </div>
          </div>

          {/* Images Management */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Property Photos ({formData.images.length})</h2>
            </div>

            {/* Image Preview Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '0.5rem', marginBottom: '1rem' }}>
              {formData.images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', height: '70px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--admin-border)' }}>
                  <img src={img} alt="Property" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button 
                    type="button" 
                    onClick={() => handleRemoveImage(idx)}
                    style={{ position: 'absolute', top: 2, right: 2, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '4px', color: '#fff', cursor: 'pointer', padding: '2px', display: 'flex' }}
                  >
                    <Trash2 size={12} />
                  </button>
                  {idx === 0 && (
                    <span style={{ position: 'absolute', bottom: 2, left: 2, background: 'rgba(5,150,105,0.9)', color: '#fff', fontSize: '0.65rem', padding: '1px 4px', borderRadius: '3px', fontWeight: 'bold' }}>
                      Primary
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Add Image URL */}
            <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.75rem' }}>
              <input 
                type="url" 
                placeholder="Paste Image URL..." 
                className="admin-input" 
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
              />
              <button 
                type="button" 
                className="btn btn-outline-light"
                style={{ padding: '0.5rem 0.85rem' }}
                onClick={() => handleAddImage()}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Sample Images Quick Pick */}
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                Or pick from sample high-res interior photos:
              </span>
              <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                {SAMPLE_CURATED_IMAGES.map((sample, i) => (
                  <img 
                    key={i} 
                    src={sample} 
                    alt="Sample" 
                    onClick={() => handleAddImage(sample)}
                    title="Click to add photo"
                    style={{ width: '42px', height: '42px', borderRadius: '6px', objectFit: 'cover', cursor: 'pointer', border: '1px solid var(--admin-border)', flexShrink: 0 }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Live Customer Preview Card */}
          <div className="admin-panel" style={{ background: 'var(--admin-bg)', border: '1px dashed var(--admin-accent)' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--admin-accent)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={14} /> LIVE CUSTOMER PORTAL PREVIEW
            </div>

            <div style={{ background: 'var(--admin-surface)', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--admin-border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <div style={{ position: 'relative', height: '140px' }}>
                <img 
                  src={formData.images[0] || SAMPLE_CURATED_IMAGES[0]} 
                  alt="Preview" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span className="admin-cashback-pill" style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(0,0,0,0.75)', color: '#fbbf24' }}>
                  <Coins size={12} color="#fbbf24" />
                  {formData.cashbackPercentage}% Cashback
                </span>
                <span className={`admin-city-badge ${formData.city?.toLowerCase() === 'mumbai' ? 'mumbai' : 'pune'}`} style={{ position: 'absolute', top: 8, right: 8 }}>
                  {formData.city}
                </span>
              </div>

              <div style={{ padding: '0.85rem' }}>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--admin-text)', lineHeight: '1.3' }}>
                  {formData.title || 'Untitled Property'}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'flex', alignItems: 'center', gap: '3px', marginTop: '0.25rem' }}>
                  <MapPin size={11} /> {formData.location || 'Location Pending'}
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid var(--admin-border)' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted)' }}>{formData.bhk} • {formData.carpetArea}</div>
                    <div style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--admin-text)' }}>
                      ₹{Number(formData.monthlyRent || 0).toLocaleString('en-IN')}<span style={{ fontSize: '0.7rem', fontWeight: 'normal', color: 'var(--admin-text-muted)' }}>/mo</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--admin-accent)', fontWeight: '600' }}>
                      +₹{Number(formData.cashbackAmount || 0).toLocaleString('en-IN')} wallet
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </form>
    </div>
  );
}

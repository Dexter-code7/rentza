import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Coins, 
  BedDouble, 
  Maximize2, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  ChevronRight, 
  Share2, 
  Heart, 
  PhoneCall, 
  Star, 
  Info, 
  Clock, 
  Sparkles, 
  ArrowLeft,
  User,
  LogIn,
  Scale,
  Lock,
  X,
  Download,
  FileText,
  Users,
  TrendingDown
} from 'lucide-react';
import { PROPERTIES_DATA } from '../data/propertiesData';
import { propertyService } from '../services/propertyService';
import { bulkBuyingService } from '../services/bulkBuyingService';
import ThemeToggle from '../components/ThemeToggle';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [bookedSuccess, setBookedSuccess] = useState(false);
  const [tourType, setTourType] = useState('In-Person Physical Visit with Rentza Specialist');
  const [selectedPlan, setSelectedPlan] = useState('standard'); // 'standard', 'rentToBuy', 'bulkBuying'
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [shareToast, setShareToast] = useState('');

  // Bulk Buying state
  const [bulkUnits, setBulkUnits] = useState(1);
  const [bulkFinancing, setBulkFinancing] = useState('Pre-Approved Home Loan');
  const [bulkTimeline, setBulkTimeline] = useState('1 - 3 Months');
  const [bulkNotes, setBulkNotes] = useState('');
  const [bulkSubmitting, setBulkSubmitting] = useState(false);
  const [bulkSuccess, setBulkSuccess] = useState(false);
  const [bulkInterestsList, setBulkInterestsList] = useState([]);
  
  // Current logged in user
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.user || parsed;
      }
    } catch (e) {}
    return null;
  });

  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [visitDate, setVisitDate] = useState(tomorrowStr);
  const [visitSlot, setVisitSlot] = useState('11:30 AM - 01:00 PM (Noon)');
  const [phone, setPhone] = useState(() => currentUser?.phone || '+91 98200 12345');

  // Load property state with synchronous cache fallback initially
  const [property, setProperty] = useState(() => {
    return propertyService.getPropertyByIdSync(id) || PROPERTIES_DATA.find((p) => p.id === id) || null;
  });
  const [loading, setLoading] = useState(!property);

  useEffect(() => {
    let isMounted = true;
    const loadProperty = async () => {
      try {
        const [data, interests] = await Promise.all([
          propertyService.getPropertyById(id),
          bulkBuyingService.getInterestsByProperty(id).catch(() => [])
        ]);
        if (isMounted && data) {
          setProperty(data);
        }
        if (isMounted && Array.isArray(interests)) {
          setBulkInterestsList(interests);
        }
      } catch (err) {
        console.error('Error loading property details or bulk interests:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadProperty();
    return () => { isMounted = false; };
  }, [id]);

  if (!property && !loading) {
    return (
      <div className="property-details-page">
        <nav className="navbar scrolled" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--glass-bg)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <Link to="/" className="logo logo-dark" style={{ textDecoration: 'none' }}>
              RENTZA
            </Link>
          </div>
          <div className="nav-links">
            <ThemeToggle />
            <Link to="/properties" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px' }}>
              All Properties
            </Link>
          </div>
        </nav>
        <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
          <Building2 size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
          <h2>Property Listing Not Found</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>The property with ID <strong>{id}</strong> could not be found in our database records.</p>
          <Link to="/properties" className="btn btn-primary">Browse Available Properties</Link>
        </div>
      </div>
    );
  }

  // Safe fallback properties
  const currentProperty = property || PROPERTIES_DATA[0];
  const images = Array.isArray(currentProperty.images) && currentProperty.images.length > 0
    ? currentProperty.images
    : ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85'];
  const amenities = Array.isArray(currentProperty.amenities) ? currentProperty.amenities : [];
  const monthlyRent = Number(currentProperty.monthlyRent || 0);
  const securityDeposit = Number(currentProperty.securityDeposit || 0);
  const cashbackPercentage = Number(currentProperty.cashbackPercentage || 2.5);
  const cashbackAmount = Number(currentProperty.cashbackAmount || (monthlyRent * cashbackPercentage / 100));

  // Rent-to-Buy calculations
  const rtbConfig = currentProperty.rentToBuy || null;
  const isRtbAvailable = Boolean(rtbConfig?.enabled);
  const rtbEquityRate = rtbConfig?.monthlyEquityPercentage || 20;
  const rtbMonthlyEquity = Math.round(monthlyRent * (rtbEquityRate / 100));
  const rtbYearlyEquity = rtbMonthlyEquity * 12;
  const rtbBuyoutValuation = rtbConfig?.registeredBuyoutPrice || (monthlyRent * 180);

  const handleShareProperty = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${currentProperty.title} | RENTZA`,
          text: `Check out ${currentProperty.title} in ${currentProperty.location} on RENTZA`,
          url: shareUrl,
        });
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareToast('Property link copied to clipboard!');
      setTimeout(() => setShareToast(''), 3000);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  };

  const handleBookVisit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate(`/login?redirect=/properties/${currentProperty.id}`);
      return;
    }

    const isRtb = selectedPlan === 'rentToBuy' && isRtbAvailable;

    await propertyService.addVisit({
      propertyId: currentProperty.id,
      propertyTitle: currentProperty.title,
      location: currentProperty.location,
      city: currentProperty.city,
      clientName: currentUser?.name || 'Prospective Tenant',
      email: currentUser?.email || 'tenant@rentza.com',
      phone: phone || currentUser?.phone || '+91 98200 12345',
      visitDate: visitDate || tomorrowStr,
      visitSlot: visitSlot || '11:30 AM',
      urgency: 'Within 7 days',
      tourType: tourType,
      planType: isRtb ? 'Rent-to-Buy (Lease-to-Own)' : 'Standard Lease',
      userId: currentUser?.id,
      status: 'Pending',
      notes: isRtb 
        ? `Enrolled in Rent-to-Buy Program. Registered Buyout Valuation: ₹${(rtbBuyoutValuation / 10000000).toFixed(2)} Cr. 1-Year Locked Equity Credit: ₹${rtbYearlyEquity.toLocaleString('en-IN')}.`
        : `Booked via verified web portal for ${currentProperty.title}.`
    });
    setBookedSuccess(true);
  };

  const handleBulkInterestSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate(`/login?redirect=/properties/${currentProperty.id}`);
      return;
    }
    try {
      setBulkSubmitting(true);
      const estBulkDiscount = currentProperty.bulkBuyingDiscount || 18;
      const unitEstValuation = rtbBuyoutValuation || (monthlyRent * 160);
      const bulkPricePerUnit = Math.round(unitEstValuation * (1 - estBulkDiscount / 100));

      await bulkBuyingService.expressInterest({
        propertyId: currentProperty.id,
        propertyTitle: currentProperty.title,
        propertyLocation: currentProperty.location,
        propertyCity: currentProperty.city,
        userId: currentUser?.id,
        userName: currentUser?.name || 'Interested Investor',
        userEmail: currentUser?.email || 'investor@rentza.com',
        userPhone: phone || currentUser?.phone || '+91 98200 12345',
        unitsInterested: parseInt(bulkUnits, 10) || 1,
        budgetBracket: `₹${((bulkPricePerUnit * bulkUnits) / 10000000).toFixed(2)} Cr (${estBulkDiscount}% Off Tier)`,
        financingMode: bulkFinancing,
        targetTimeline: bulkTimeline,
        notes: bulkNotes || 'Expressing interest in bulk allocation at group wholesale discount.'
      });
      setBulkSuccess(true);
      const updated = await bulkBuyingService.getInterestsByProperty(currentProperty.id);
      if (Array.isArray(updated)) setBulkInterestsList(updated);
    } catch (err) {
      alert(err.message || 'Failed to submit bulk buying interest');
    } finally {
      setBulkSubmitting(false);
    }
  };

  return (
    <div className="property-details-page">
      {/* Navbar */}
      <nav className="navbar scrolled" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--glass-bg)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" className="logo logo-dark" style={{ textDecoration: 'none' }}>
            RENTZA
          </Link>
          
          <div className="portal-switcher-pill">
            <Link to="/shop" className="portal-tab-pill">
              Events & Wedding
            </Link>
            <Link to="/properties" className="portal-tab-pill active">
              <Building2 size={15} /> Residential & Flats
            </Link>
          </div>
        </div>

        <div className="nav-links">
          <ThemeToggle />
          <Link to="/properties" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <ArrowLeft size={16} /> All Properties
          </Link>
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Link to="/dashboard/visits" className="btn btn-outline-light" style={{ padding: '0.45rem 1rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', fontSize: '0.85rem' }}>
                <Calendar size={15} color="var(--primary)" /> My Visits
              </Link>
              <Link to="/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.85rem' }}>
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
              </Link>
            </div>
          ) : (
            <Link to={`/login?redirect=/properties/${currentProperty.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px', textDecoration: 'none' }}>
              Sign In
            </Link>
          )}
        </div>
      </nav>

      {/* Main Container */}
      <div className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
        
        {/* Breadcrumb & Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={14} />
          <Link to="/properties" style={{ color: 'inherit', textDecoration: 'none' }}>Properties</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{currentProperty.bhk} in {currentProperty.city}</span>
        </div>

        {/* Title Header */}
        <div className="prop-detail-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span className="property-type-pill">{currentProperty.categoryName || 'Apartment'}</span>
              <span className="verified-badge-pill"><ShieldCheck size={14} /> Rentza Verified Listing</span>
              {currentProperty.isInstantBook && (
                <span className="instant-badge-pill"><Sparkles size={14} /> Instant Visit Available</span>
              )}
            </div>
            <h1 className="prop-detail-title">{currentProperty.title}</h1>
            <p className="prop-detail-location">
              <MapPin size={18} color="var(--primary)" /> {currentProperty.location}
            </p>
          </div>

          {/* Quick Rating & Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="rating-badge-lg">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <span>{currentProperty.rating || 4.9}</span>
              <span className="reviews-sub">({currentProperty.reviewsCount || 12} reviews)</span>
            </div>
            <button className="icon-action-btn" title="Save to Wishlist">
              <Heart size={20} />
            </button>
            <button type="button" onClick={handleShareProperty} className="icon-action-btn" title="Share Property">
              <Share2 size={20} />
            </button>
          </div>
        </div>
        {shareToast && (
          <div style={{ marginBottom: '1rem', padding: '0.65rem 1rem', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.14)', border: '1px solid rgba(16, 185, 129, 0.35)', color: '#10b981', fontSize: '0.88rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <CheckCircle2 size={16} /> {shareToast}
          </div>
        )}

        {/* Two Column Layout */}
        <div className="prop-detail-layout">
          
          {/* Left Column: Gallery & Details */}
          <div className="prop-detail-left">
            {/* Main Hero Gallery */}
            <div className="prop-gallery-main">
              <img src={images[activeImage] || images[0]} alt={currentProperty.title} />
              
              {/* Cashback Highlight Over Gallery */}
              <div className="gallery-cashback-badge">
                <Coins size={18} color="#d4a853" />
                <div>
                  <strong>{cashbackPercentage}% Lease Cashback Guarantee</strong>
                  <span style={{ display: 'block', fontSize: '0.8rem', opacity: 0.9 }}>
                    Earn ₹{cashbackAmount.toLocaleString('en-IN')} wallet credit
                  </span>
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="prop-gallery-thumbs">
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`prop-thumb-item ${activeImage === idx ? 'active' : ''}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt={`View ${idx + 1}`} />
                </div>
              ))}
            </div>

            {/* Key Specs Card */}
            <div className="prop-specs-card">
              <div className="spec-metric-item">
                <span className="metric-label">Configuration</span>
                <span className="metric-value">{currentProperty.bhk || '2 BHK'}</span>
              </div>
              <div className="spec-metric-divider" />
              <div className="spec-metric-item">
                <span className="metric-label">Carpet Area</span>
                <span className="metric-value">{currentProperty.carpetArea || '1,200 sq.ft'}</span>
              </div>
              <div className="spec-metric-divider" />
              <div className="spec-metric-item">
                <span className="metric-label">Furnishing</span>
                <span className="metric-value">{currentProperty.furnishing || 'Fully Furnished'}</span>
              </div>
              <div className="spec-metric-divider" />
              <div className="spec-metric-item">
                <span className="metric-label">Available From</span>
                <span className="metric-value" style={{ color: 'var(--primary)' }}>{currentProperty.availableFrom || 'Immediately'}</span>
              </div>
            </div>

            {/* Bulk Buying Syndicate Highlight Banner */}
            <div 
              onClick={() => setSelectedPlan('bulkBuying')}
              style={{
                cursor: 'pointer',
                marginBottom: '1.25rem',
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(212, 168, 83, 0.08) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.35)',
                borderRadius: '14px',
                padding: '0.85rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 38, height: 38, borderRadius: '10px', background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    Bulk Buying Syndicate Active
                    <span style={{ fontSize: '0.7rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', fontWeight: 700 }}>
                      18% Wholesale Tier
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {bulkInterestsList.length || 3} verified co-investors pooling demand • Lock direct builder tranche pricing
                  </div>
                </div>
              </div>
              <button 
                type="button" 
                style={{
                  padding: '0.45rem 0.95rem',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  color: '#fff',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <Sparkles size={12} /> Show Interest & View Pool
              </button>
            </div>

            {/* Tabs for Overview, Amenities, and Terms */}
            <div className="prop-tabs-wrapper">
              <div className="prop-tabs-nav">
                <button 
                  className={`prop-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  About Residence
                </button>
                <button 
                  className={`prop-tab-btn ${activeTab === 'amenities' ? 'active' : ''}`}
                  onClick={() => setActiveTab('amenities')}
                >
                  Amenities & Facilities
                </button>
                <button 
                  className={`prop-tab-btn ${activeTab === 'cashback' ? 'active' : ''}`}
                  onClick={() => setActiveTab('cashback')}
                >
                  Cashback Rules
                </button>
              </div>

              <div className="prop-tab-content">
                {activeTab === 'overview' && (
                  <div>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Property Overview</h3>
                    <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                      {currentProperty.description}
                    </p>
                    <div className="prop-info-box">
                      <ShieldCheck size={22} color="var(--primary)" />
                      <div>
                        <strong>Verified Residence Listing</strong>
                        <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          This property is listed directly with Rentza partner developers & owners with complete verification and concierge support.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'amenities' && (
                  <div>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Included Amenities</h3>
                    <div className="prop-amenities-grid">
                      {amenities.map((item, idx) => (
                        <div key={idx} className="prop-amenity-cell">
                          <CheckCircle2 size={18} color="var(--primary)" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'cashback' && (
                  <div>
                    <div className="cashback-tab-highlight">
                      <div className="cashback-tab-header">
                        <Coins size={36} color="#d4a853" />
                        <div>
                          <h3 style={{ margin: 0 }}>Rentza Resident Cashback: ₹{cashbackAmount.toLocaleString('en-IN')}</h3>
                          <p style={{ margin: 0, opacity: 0.9 }}>Calculated as {cashbackPercentage}% of your first month's rent</p>
                        </div>
                      </div>
                      <div className="cashback-steps-list">
                        <div className="cb-step">
                          <span className="cb-num">1</span>
                          <span>Schedule a physical or virtual visit via Rentza.</span>
                        </div>
                        <div className="cb-step">
                          <span className="cb-num">2</span>
                          <span>Complete verified digital agreement directly through Rentza.</span>
                        </div>
                        <div className="cb-step">
                          <span className="cb-num">3</span>
                          <span>Receive ₹{cashbackAmount.toLocaleString('en-IN')} directly into your RENTZA Wallet within 48 hours of move-in.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Booking Widget */}
          <div className="prop-detail-right">
            <div className="prop-booking-box">
              
              {/* Triple Plan Selector: Standard Lease vs Rent-to-Buy vs Bulk Buying Syndicate */}
              <div style={{
                display: 'flex',
                background: 'var(--bg-main)',
                padding: '4px',
                borderRadius: '12px',
                marginBottom: '1.25rem',
                border: '1px solid var(--border-color)',
                gap: '4px'
              }}>
                <button
                  type="button"
                  onClick={() => setSelectedPlan('standard')}
                  style={{
                    flex: 1,
                    padding: '0.55rem',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: selectedPlan === 'standard' ? 700 : 500,
                    background: selectedPlan === 'standard' ? 'var(--primary)' : 'transparent',
                    color: selectedPlan === 'standard' ? '#fff' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Standard Lease
                </button>
                
                {isRtbAvailable && (
                  <button
                    type="button"
                    onClick={() => setSelectedPlan('rentToBuy')}
                    style={{
                      flex: 1.1,
                      padding: '0.55rem',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: selectedPlan === 'rentToBuy' ? 700 : 500,
                      background: selectedPlan === 'rentToBuy' ? 'linear-gradient(135deg, #d4a853 0%, #b88628 100%)' : 'transparent',
                      color: selectedPlan === 'rentToBuy' ? '#000' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Sparkles size={12} /> Rent-to-Buy
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedPlan('bulkBuying')}
                  style={{
                    flex: 1.25,
                    padding: '0.55rem',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: selectedPlan === 'bulkBuying' ? 700 : 500,
                    background: selectedPlan === 'bulkBuying' ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' : 'transparent',
                    color: selectedPlan === 'bulkBuying' ? '#fff' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <Users size={12} /> Bulk Buying (18% Off)
                </button>
              </div>

              {/* Bulk Buying Syndicate View */}
              {selectedPlan === 'bulkBuying' ? (
                <div>
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(212, 168, 83, 0.08) 100%)',
                    border: '1px solid rgba(59, 130, 246, 0.35)',
                    borderRadius: '14px',
                    padding: '1.25rem',
                    marginBottom: '1.25rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        WHOLESALE SYNDICATE POOL
                      </span>
                      <span style={{ fontSize: '0.72rem', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                        18% Builder Tranche Discount
                      </span>
                    </div>

                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.35rem 0 0.2rem' }}>
                      ₹{(((rtbBuyoutValuation || (monthlyRent * 160)) * 0.82) / 10000000).toFixed(2)} Cr
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 400, marginLeft: '0.4rem', textDecoration: 'line-through' }}>
                        ₹{(((rtbBuyoutValuation || (monthlyRent * 160))) / 10000000).toFixed(2)} Cr
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: 600, marginBottom: '0.85rem' }}>
                      Direct Developer Tranche Savings: ~₹{Math.round(((rtbBuyoutValuation || (monthlyRent * 160)) * 0.18) / 100000)} Lakhs per apartment
                    </div>

                    {/* Progress Bar */}
                    <div style={{ background: 'var(--bg-main)', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border-color)', marginBottom: '0.85rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Syndicate Demand:</span>
                        <strong style={{ color: '#60a5fa' }}>
                          {bulkInterestsList.reduce((acc, curr) => acc + (curr.unitsInterested || 1), 0) || 6} / 10 Units Committed
                        </strong>
                      </div>
                      <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${Math.min(100, Math.round(((bulkInterestsList.reduce((acc, curr) => acc + (curr.unitsInterested || 1), 0) || 6) / 10) * 100))}%`, height: '100%', background: 'linear-gradient(90deg, #3b82f6, #10b981)', borderRadius: '4px' }} />
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{bulkInterestsList.length || 3} registered co-buyers</span>
                        <span>4 units to lock deal</span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                      Co-buyers pool demand to acquire apartments in bulk directly from the developer at wholesale tranche rates.
                    </p>
                  </div>

                  {/* Submission Form / Gate */}
                  {!currentUser ? (
                    <div style={{
                      padding: '1.5rem',
                      background: 'rgba(59, 130, 246, 0.08)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '16px',
                      textAlign: 'center'
                    }}>
                      <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', margin: '0 auto 0.75rem' }}>
                        <Users size={24} />
                      </div>
                      <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.4rem', fontWeight: 700, color: 'var(--text-main)' }}>
                        Sign In to Join Bulk Buying Syndicate
                      </h3>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 1.25rem' }}>
                        Sign in to register your demand, lock wholesale pricing, and track the syndicate in your investor portal.
                      </p>
                      <Link 
                        to={`/login?redirect=/properties/${currentProperty.id}`} 
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
                      >
                        <LogIn size={16} /> Sign In to Show Interest
                      </Link>
                    </div>
                  ) : bulkSuccess ? (
                    <div style={{ textAlign: 'center', padding: '1.5rem', background: 'rgba(5, 150, 105, 0.1)', border: '1px solid #10b981', borderRadius: '16px' }}>
                      <CheckCircle2 size={46} color="#10b981" style={{ margin: '0 auto 0.5rem' }} />
                      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', color: 'var(--text-main)' }}>Interest Successfully Registered!</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: '0 0 1.25rem' }}>
                        You have been registered for <strong>{bulkUnits} unit(s)</strong> in the <strong>{currentProperty.title}</strong> bulk buying syndicate pool.
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        <Link 
                          to="/dashboard/bulk-buying" 
                          className="btn btn-primary"
                          style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 700 }}
                        >
                          <Users size={16} /> Track in My Bulk Buying Portal
                        </Link>
                        <button 
                          type="button" 
                          onClick={() => setBulkSuccess(false)}
                          className="btn btn-outline-light"
                          style={{ padding: '0.6rem', fontSize: '0.8rem' }}
                        >
                          Edit Registration / Add Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleBulkInterestSubmit}>
                      <div className="form-group-prop">
                        <label>Units Interested in Purchasing</label>
                        <select 
                          className="prop-input-field"
                          value={bulkUnits}
                          onChange={(e) => setBulkUnits(parseInt(e.target.value, 10))}
                        >
                          <option value="1">1 Apartment Unit</option>
                          <option value="2">2 Apartment Units</option>
                          <option value="3">3 Apartment Units (Cluster)</option>
                          <option value="5">5+ Apartment Units (Floor Allocation)</option>
                        </select>
                      </div>

                      <div className="form-group-prop">
                        <label>Financing Preference</label>
                        <select 
                          className="prop-input-field"
                          value={bulkFinancing}
                          onChange={(e) => setBulkFinancing(e.target.value)}
                        >
                          <option value="Pre-Approved Home Loan (HDFC/ICICI/SBI)">Pre-Approved Home Loan (HDFC/ICICI/SBI)</option>
                          <option value="Self-Funded / All Cash">Self-Funded / All Cash</option>
                          <option value="50% Equity + 50% Bank Mortgage">50% Equity + 50% Bank Mortgage</option>
                          <option value="Corporate Treasury Allocation">Corporate Treasury Allocation</option>
                        </select>
                      </div>

                      <div className="form-group-prop">
                        <label>Target Purchase Horizon</label>
                        <select 
                          className="prop-input-field"
                          value={bulkTimeline}
                          onChange={(e) => setBulkTimeline(e.target.value)}
                        >
                          <option value="Immediate / Within 30 Days">Immediate / Within 30 Days</option>
                          <option value="1 - 3 Months">1 - 3 Months (Standard)</option>
                          <option value="3 - 6 Months">3 - 6 Months</option>
                        </select>
                      </div>

                      <div className="form-group-prop">
                        <label>Your Contact Phone / WhatsApp</label>
                        <input 
                          type="tel" 
                          required 
                          className="prop-input-field" 
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 12345"
                        />
                      </div>

                      <div className="form-group-prop">
                        <label>Notes or Requirements (Optional)</label>
                        <input 
                          type="text" 
                          className="prop-input-field" 
                          value={bulkNotes}
                          onChange={(e) => setBulkNotes(e.target.value)}
                          placeholder="e.g. Prefer higher floor with sea/valley view"
                        />
                      </div>

                      <button 
                        type="submit" 
                        disabled={bulkSubmitting}
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem', background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', border: 'none' }}
                      >
                        {bulkSubmitting ? 'Submitting Interest...' : `Join Syndicate & Lock 18% Discount`}
                      </button>

                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', margin: '0.75rem 0 0' }}>
                        Zero upfront deposit • Priority tranche allocation
                      </p>
                    </form>
                  )}
                </div>
              ) : (
                <>
                  <div className="booking-price-header">
                    <div>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Monthly Rent</span>
                      <div className="booking-monthly-price">
                        ₹{monthlyRent.toLocaleString('en-IN')}
                        <span style={{ fontSize: '1rem', fontWeight: '400', color: 'var(--text-muted)' }}> / month</span>
                      </div>
                    </div>
                    <div className="booking-cashback-badge">
                      <Coins size={15} color="#d4a853" />
                      <span>+{cashbackPercentage}% Cashback</span>
                    </div>
                  </div>

                  {/* Rent-to-Buy Live Card or Standard Deposit Card */}
                  {selectedPlan === 'rentToBuy' && isRtbAvailable ? (
                    <div style={{
                      background: 'rgba(212, 168, 83, 0.08)',
                      border: '1px solid rgba(212, 168, 83, 0.35)',
                      borderRadius: '14px',
                      padding: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#d4a853', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          EQUITY ACCUMULATOR
                        </span>
                        <span style={{ fontSize: '0.72rem', background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                          1-Year Locked Escrow
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Monthly Equity Accrual</span>
                        <strong style={{ color: '#10b981' }}>+ ₹{rtbMonthlyEquity.toLocaleString('en-IN')}/mo ({rtbEquityRate}%)</strong>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Year 1 Unlock Milestone</span>
                        <strong style={{ color: '#d4a853' }}>₹{rtbYearlyEquity.toLocaleString('en-IN')}</strong>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: '0.6rem', borderBottom: '1px dashed var(--border-color)', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Registered Buyout Valuation</span>
                        <strong style={{ color: 'var(--text-main)' }}>₹{(rtbBuyoutValuation / 10000000).toFixed(2)} Cr</strong>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowLegalModal(true)}
                        style={{
                          width: '100%',
                          padding: '0.5rem',
                          background: 'var(--bg-main)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '8px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <Scale size={13} color="#d4a853" /> Legal Terms & Digital Agreement Scope
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Deposit info */}
                      <div className="booking-deposit-row">
                        <span>Security Deposit</span>
                        <strong>₹{securityDeposit.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="booking-deposit-row" style={{ borderBottom: '1px dashed var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Coins size={14} color="#d4a853" /> Wallet Cashback
                        </span>
                        <strong style={{ color: 'var(--gold)' }}>+ ₹{cashbackAmount.toLocaleString('en-IN')}</strong>
                      </div>
                    </>
                  )}
                </>
              )}

              {/* Login Gate Check: User Must Be Logged In */}
              {!currentUser ? (
                <div style={{
                  padding: '1.5rem',
                  background: 'rgba(5, 150, 105, 0.08)',
                  border: '1px solid rgba(5, 150, 105, 0.3)',
                  borderRadius: '16px',
                  textAlign: 'center'
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(5, 150, 105, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', margin: '0 auto 0.75rem' }}>
                    <ShieldCheck size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.4rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Sign In to Schedule Visit
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 1.25rem' }}>
                    To schedule a verified tour and guarantee your <strong>₹{cashbackAmount.toLocaleString('en-IN')} Cashback Guarantee</strong>, please sign in.
                  </p>
                  <Link 
                    to={`/login?redirect=/properties/${currentProperty.id}`} 
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textDecoration: 'none' }}
                  >
                    <LogIn size={16} /> Sign In to Schedule Visit
                  </Link>
                  <div style={{ marginTop: '0.85rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    New to Rentza? <Link to={`/register?redirect=/properties/${currentProperty.id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>Create an account</Link>
                  </div>
                </div>
              ) : !bookedSuccess ? (
                <form onSubmit={handleBookVisit}>
                  <div style={{ padding: '0.65rem 0.9rem', background: 'rgba(5, 150, 105, 0.08)', borderRadius: '10px', marginBottom: '1.25rem', border: '1px solid rgba(5, 150, 105, 0.25)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.75rem' }}>
                      {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div style={{ fontSize: '0.8rem', overflow: 'hidden' }}>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Verified Resident</span>
                      <strong style={{ color: 'var(--text-main)', display: 'block', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {currentUser.name} ({currentUser.email})
                      </strong>
                    </div>
                  </div>

                  <div className="form-group-prop">
                    <label>Choose Visit Date</label>
                    <input 
                      type="date" 
                      required 
                      min={tomorrowStr}
                      className="prop-input-field" 
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                    />
                  </div>

                  <div className="form-group-prop">
                    <label>Preferred Time Slot</label>
                    <select 
                      className="prop-input-field"
                      value={visitSlot}
                      onChange={(e) => setVisitSlot(e.target.value)}
                    >
                      <option value="10:00 AM - 11:30 AM (Morning)">10:00 AM - 11:30 AM (Morning)</option>
                      <option value="11:30 AM - 01:00 PM (Noon)">11:30 AM - 01:00 PM (Noon)</option>
                      <option value="03:00 PM - 04:30 PM (Afternoon)">03:00 PM - 04:30 PM (Afternoon)</option>
                      <option value="04:30 PM - 06:00 PM (Sunset / Evening)">04:30 PM - 06:00 PM (Sunset / Evening)</option>
                    </select>
                  </div>

                  <div className="form-group-prop">
                    <label>Visit Experience</label>
                    <select 
                      className="prop-input-field"
                      value={tourType}
                      onChange={(e) => setTourType(e.target.value)}
                    >
                      <option value="In-Person Physical Visit with Rentza Specialist">In-Person Physical Visit with Rentza Specialist</option>
                      <option value="Live Guided Video Tour">Live Guided Video Tour</option>
                    </select>
                  </div>

                  <div className="form-group-prop">
                    <label>Your Phone / WhatsApp Number</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="+91 98200 00000" 
                      className="prop-input-field" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '0.5rem' }}>
                    Schedule Visit & Lock ₹{cashbackAmount.toLocaleString('en-IN')} Reward
                  </button>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', margin: '0.75rem 0 0' }}>
                    Zero cancellation charge • Free guided visit
                  </p>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '1.25rem 0' }}>
                  <CheckCircle2 size={46} color="var(--primary)" style={{ margin: '0 auto 0.5rem' }} />
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>Visit Request Submitted!</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: '0 0 1rem' }}>
                    We've booked your slot for <strong>{visitDate}</strong> ({visitSlot}). 
                    Our operations team is assigning your dedicated Area Executive.
                  </p>
                  <div style={{ padding: '0.75rem', background: 'rgba(5,150,105,0.1)', borderRadius: '10px', marginBottom: '1.25rem', fontSize: '0.85rem', color: 'var(--primary-dark)', fontWeight: '600' }}>
                    Cashback Guarantee Locked: {cashbackPercentage}% (₹{cashbackAmount.toLocaleString('en-IN')})
                  </div>
                  <Link 
                    to="/dashboard/visits" 
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '0.85rem', borderRadius: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: '600' }}
                  >
                    <Calendar size={16} /> Track Visit & Concierge in My Portal
                  </Link>
                </div>
              )}

              {/* Direct Concierge Contact */}
              <div className="booking-concierge-row">
                <PhoneCall size={18} color="var(--primary)" />
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Need immediate help?</span>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>+91 800-RENTZA-LIVE</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* ────────────────── DIGITAL LEGAL TERMS & CONDITIONS MODAL ────────────────── */}
      {showLegalModal && (
        <div className="admin-modal-overlay" onClick={() => setShowLegalModal(false)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '780px' }}>
            
            <div className="admin-modal-header" style={{ background: 'var(--bg-main)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(212, 168, 83, 0.15)', border: '1px solid rgba(212, 168, 83, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4a853' }}>
                  <Scale size={22} />
                </div>
                <div>
                  <h3 className="admin-modal-title" style={{ fontSize: '1.2rem', margin: 0 }}>
                    Rent-to-Buy Digital Agreement & Legal Scope
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Registration Reference: RNZ-RTB-{currentProperty.id} • RERA & State Stamp Framework
                  </div>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setShowLegalModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="admin-modal-body" style={{ maxHeight: '68vh', overflowY: 'auto', padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
              
              {/* Seal Stamp Banner */}
              <div style={{ padding: '1rem 1.25rem', background: 'rgba(212, 168, 83, 0.08)', border: '1px dashed #d4a853', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <ShieldCheck size={28} color="#d4a853" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#d4a853', display: 'block', fontSize: '0.95rem' }}>Legally Binding Option-to-Purchase Contract</strong>
                  Executed on non-judicial digital stamp paper as per the Maharashtra/State Real Estate Tenancy Framework.
                </div>
              </div>

              {/* Clause 1 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>1.</span> Registered Buyout Valuation Lock
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  The agreed purchase buyout price for <strong>{currentProperty.title}</strong> is permanently registered at <strong>₹{rtbBuyoutValuation.toLocaleString('en-IN')}</strong>. 
                  The landlord/developer cannot unilaterally inflate this price during the agreed tenure regardless of market appreciation.
                </p>
              </div>

              {/* Clause 2 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>2.</span> 12-Month Lock-in & Annual Milestone Release
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Equity cashback is credited on an on-time monthly payment basis (₹{rtbMonthlyEquity.toLocaleString('en-IN')}/mo) and held securely in a RERA-compliant escrow account. 
                  The tenant must complete a minimum qualifying period of <strong>12 consecutive months of rental payments</strong> before the annual accumulated corpus (<strong>₹{rtbYearlyEquity.toLocaleString('en-IN')}</strong>) is officially unlocked into their usable Home Down Payment Purchase Reserve.
                </p>
              </div>

              {/* Clause 3 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>3.</span> Buyer Exercise Window & Mortgage Assistance
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Between Month 10 and Month 12 of each qualifying year, the tenant is granted an exclusive 60-day window to exercise their option to buy. 
                  RENTZA shall coordinate title verification, NOC clearance from the society, and home loan underwriting through partner banks (HDFC, ICICI, SBI).
                </p>
              </div>

              {/* Clause 4 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>4.</span> Non-Purchase Exit Settlement & Triple-Wallet Distribution
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 0.5rem' }}>
                  Should the tenant elect not to exercise their option to purchase at the conclusion of the lease term, the accumulated equity pool is settled strictly in accordance with RENTZA's fair-exit protocol:
                </p>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <li><strong>50% Direct Cash Refund:</strong> Disbursed directly to the tenant's verified bank account.</li>
                  <li><strong>25% Property Section Wallet Credit:</strong> Usable towards rent or deposits on any RENTZA residential property.</li>
                  <li><strong>25% Event & Wedding Rentals Credit:</strong> Usable across the RENTZA event catalog for marquee, lighting, and banquet rentals.</li>
                </ul>
              </div>

              {/* Clause 5 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>5.</span> Maintenance & Upkeep Protocol
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Major structural maintenance, society transfer levies, and property taxes remain the legal responsibility of the owner until the deed of conveyance is registered. Minor internal wear-and-tear remains under the standard residential tenancy guidelines.
                </p>
              </div>

            </div>

            <div className="admin-modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button 
                onClick={() => window.print()}
                className="btn btn-outline-light" 
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}
              >
                <Download size={15} /> Print / Save PDF Agreement
              </button>

              <button 
                onClick={() => setShowLegalModal(false)}
                className="btn btn-primary" 
                style={{ padding: '0.55rem 1.4rem', fontSize: '0.9rem' }}
              >
                Acknowledge & Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

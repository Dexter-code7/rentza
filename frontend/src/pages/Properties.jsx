import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Coins, 
  Sparkles, 
  BedDouble, 
  Maximize2, 
  ShieldCheck, 
  ArrowRight, 
  SlidersHorizontal, 
  Search,
  CheckCircle2,
  PhoneCall,
  Calendar,
  Zap,
  Star
} from 'lucide-react';
import { PROPERTIES_DATA, PROPERTY_CATEGORIES } from '../data/propertiesData';
import { propertyService } from '../services/propertyService';
import ThemeToggle from '../components/ThemeToggle';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || 'all';
  const initialCategory = searchParams.get('category') || 'all';
  
  const [propertiesList, setPropertiesList] = useState(() => propertyService.getProperties());
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [furnishingFilter, setFurnishingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedPropertyForInquiry, setSelectedPropertyForInquiry] = useState(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  useEffect(() => {
    propertyService.fetchProperties().then(data => {
      if (data && data.length > 0) {
        setPropertiesList(data);
      }
    });
  }, []);

  const filteredProperties = useMemo(() => {
    return propertiesList.filter((prop) => {
      const matchCity = selectedCity === 'all' || prop.city.toLowerCase() === selectedCity.toLowerCase();
      const matchCategory = selectedCategory === 'all' || prop.category === selectedCategory;
      const matchFurnishing = furnishingFilter === 'all' || 
        (furnishingFilter === 'furnished' && prop.furnishing.toLowerCase().includes('fully')) ||
        (furnishingFilter === 'semi' && prop.furnishing.toLowerCase().includes('semi'));
      const matchQuery = !searchQuery || 
        prop.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prop.bhk.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCity && matchCategory && matchFurnishing && matchQuery;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.monthlyRent - b.monthlyRent;
      if (sortBy === 'price-desc') return b.monthlyRent - a.monthlyRent;
      if (sortBy === 'cashback-desc') return b.cashbackAmount - a.cashbackAmount;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCity, selectedCategory, furnishingFilter, searchQuery, sortBy]);

  const handleOpenInquiry = (property) => {
    setSelectedPropertyForInquiry(property);
    setInquiryModalOpen(true);
    setInquirySuccess(false);
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="properties-page">
      {/* Navbar with switchable portal navigation */}
      <nav className="navbar scrolled" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--glass-bg)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" className="logo logo-dark" style={{ textDecoration: 'none' }}>
            RENTZA
          </Link>
          
          {/* Portal Switcher Pill */}
          <div className="portal-switcher-pill">
            <Link to="/shop" className="portal-tab-pill">
              Events & Wedding
            </Link>
            <div className="portal-tab-pill active">
              <Building2 size={15} /> Residential & Flats
            </div>
          </div>
        </div>

        <div className="nav-links">
          <ThemeToggle />
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>
            Home
          </Link>
          <Link to="/dashboard/wallet" className="cashback-badge-header" style={{ textDecoration: 'none' }}>
            <Coins size={16} color="#d4a853" />
            <span>Earn Cashback</span>
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px' }}>
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section with Cashback Guarantee Banner */}
      <section className="properties-hero">
        <div className="properties-hero-content">
          <div className="properties-badge">
            <Sparkles size={16} color="#d4a853" />
            <span>Direct Verified Living + Instant Rent Cashback</span>
          </div>
          <h1 className="properties-title">
            Rent Your Dream Home. <br />
            <span className="hero-highlight">Earn 2% to 3% Verified Rent Cashback.</span>
          </h1>
          <p className="properties-subtitle">
            Curated residential apartments, furnished 1/2/3 BHK flats, and premium co-living spaces across prime hubs of <strong>Pune & Mumbai</strong>. 
            Every verified agreement deposits cash rewards directly into your RENTZA Wallet.
          </p>

          {/* Search Glass Bar */}
          <div className="properties-search-bar">
            <div className="search-field">
              <label>City / Region</label>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="prop-input"
              >
                <option value="all">All Locations (Pune & Mumbai)</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
              </select>
            </div>

            <div className="search-divider" />

            <div className="search-field" style={{ flex: 1.5 }}>
              <label>Search locality, BHK or society</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Search size={18} style={{ color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="e.g. Koregaon Park, Worli, Baner, Bandra, 2 BHK..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="prop-input"
                />
              </div>
            </div>

            <div className="search-divider" />

            <div className="search-field">
              <label>Furnishing Type</label>
              <select 
                value={furnishingFilter} 
                onChange={(e) => setFurnishingFilter(e.target.value)}
                className="prop-input"
              >
                <option value="all">Any Furnishing</option>
                <option value="furnished">Fully Furnished</option>
                <option value="semi">Semi-Furnished</option>
              </select>
            </div>

            <button className="btn btn-primary prop-search-btn" onClick={() => {}}>
              <Search size={18} /> Find Stays
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container" style={{ padding: '3rem 1.5rem' }}>
        
        {/* Categories Bar */}
        <div className="properties-cat-bar">
          <div className="cat-scroll">
            {PROPERTY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
              >
                <span>{cat.name}</span>
                {cat.badge && <span className="cat-pill-badge">{cat.badge}</span>}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>Sort by:</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="prop-sort-select"
            >
              <option value="featured">Featured First</option>
              <option value="cashback-desc">Highest Cashback Reward</option>
              <option value="price-asc">Rent: Low to High</option>
              <option value="price-desc">Rent: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Cashback Highlight Banner */}
        <div className="cashback-callout-banner">
          <div className="cashback-callout-left">
            <div className="cashback-icon-circle">
              <Coins size={32} color="#d4a853" />
            </div>
            <div>
              <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', color: 'var(--text-main)' }}>
                Rentza Cashback Guarantee on Verified Residences
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Sign or lease via Rentza and receive up to <strong>₹30,000 wallet coins</strong> instantly on lease execution. 
                Use balance to pay event rentals, furniture upgrades, or cash out.
              </p>
            </div>
          </div>
          <Link to="/dashboard/wallet" className="cashback-callout-btn">
            View Cashback Rules <ArrowRight size={16} />
          </Link>
        </div>

        {/* Results Counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0 1rem' }}>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Showing <strong>{filteredProperties.length}</strong> available residences & flats
          </p>
          {(selectedCategory !== 'all' || selectedCity !== 'all' || searchQuery) && (
            <button 
              onClick={() => { setSelectedCategory('all'); setSelectedCity('all'); setSearchQuery(''); setFurnishingFilter('all'); }}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600' }}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Properties Grid */}
        <div className="properties-grid">
          {filteredProperties.map((prop) => (
            <div key={prop.id} className="property-card">
              {/* Media Card Top */}
              <div className="property-card-image-wrap">
                <img src={prop.images[0]} alt={prop.title} loading="lazy" />
                
                {/* Cashback pill */}
                <div className="property-cashback-badge">
                  <Coins size={14} color="#d4a853" />
                  <span><strong>{prop.cashbackPercentage}% Cashback</strong> (₹{prop.cashbackAmount.toLocaleString('en-IN')})</span>
                </div>

                <div className="property-bhk-tag">
                  {prop.bhk}
                </div>
              </div>

              {/* Card Body */}
              <div className="property-card-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span className="property-type-pill">{prop.categoryName}</span>
                    <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', fontWeight: 700 }}>
                      Bulk 18% Off
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-main)' }}>
                    <Star size={14} fill="#f59e0b" color="#f59e0b" />
                    <span>{prop.rating}</span>
                    <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}>({prop.reviewsCount})</span>
                  </div>
                </div>

                <h3 className="property-card-title" title={prop.title}>
                  <Link to={`/properties/${prop.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    {prop.title}
                  </Link>
                </h3>

                <p className="property-card-location">
                  <MapPin size={14} /> {prop.location}
                </p>

                {/* Specs row */}
                <div className="property-specs-row">
                  <div className="spec-badge">
                    <Maximize2 size={13} /> {prop.carpetArea}
                  </div>
                  <div className="spec-badge">
                    <BedDouble size={13} /> {prop.furnishing}
                  </div>
                </div>

                {/* Amenities highlight */}
                <div className="property-amenities-tags">
                  {prop.amenities.slice(0, 3).map((amenity, idx) => (
                    <span key={idx} className="amenity-mini-tag">
                      <CheckCircle2 size={12} color="var(--primary)" /> {amenity}
                    </span>
                  ))}
                  {prop.amenities.length > 3 && (
                    <span className="amenity-mini-tag" style={{ background: 'transparent' }}>
                      +{prop.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Card Footer: Rent + CTAs */}
                <div className="property-card-footer">
                  <div className="property-price-box">
                    <span className="property-price-label">Monthly Rent</span>
                    <div className="property-price-value">
                      ₹{prop.monthlyRent.toLocaleString('en-IN')}
                      <span className="property-price-period">/ mo</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleOpenInquiry(prop)}
                      className="btn btn-outline-dark" 
                      style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }}
                    >
                      Inquire
                    </button>
                    <Link 
                      to={`/properties/${prop.id}`}
                      className="btn btn-primary"
                      style={{ padding: '0.55rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="empty-properties-state">
            <Building2 size={56} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <h3>No Properties Found</h3>
            <p>Try clearing your filters or changing the selected city to explore more residential flats.</p>
            <button 
              className="btn btn-primary"
              onClick={() => { setSelectedCategory('all'); setSelectedCity('all'); setSearchQuery(''); setFurnishingFilter('all'); }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      {inquiryModalOpen && selectedPropertyForInquiry && (
        <div className="modal-backdrop-property" onClick={() => setInquiryModalOpen(false)}>
          <div className="modal-content-property" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-property">
              <h3>Schedule Visit & Claim Cashback</h3>
              <button className="modal-close-btn" onClick={() => setInquiryModalOpen(false)}>×</button>
            </div>
            
            {!inquirySuccess ? (
              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                propertyService.addVisit({
                  propertyId: selectedPropertyForInquiry.id,
                  propertyTitle: selectedPropertyForInquiry.title,
                  location: selectedPropertyForInquiry.location,
                  city: selectedPropertyForInquiry.city,
                  clientName: form.fullName.value || 'Prospective Tenant',
                  phone: form.phone.value || '+91 98200 12345',
                  visitDate: form.visitDate.value || new Date().toISOString().split('T')[0],
                  urgency: form.urgency.value || 'Within 7 days',
                  tourType: 'In-Person Physical Visit'
                });
                setInquirySuccess(true);
              }}>
                <div style={{ padding: '0.75rem', background: 'var(--section-bg-alt)', borderRadius: '10px', marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <img src={selectedPropertyForInquiry.images[0]} alt="" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{selectedPropertyForInquiry.title}</h4>
                    <p style={{ margin: 0, color: 'var(--primary)', fontWeight: '600', fontSize: '0.85rem' }}>
                      Eligible Cashback: ₹{selectedPropertyForInquiry.cashbackAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="form-group-prop">
                  <label>Full Name</label>
                  <input type="text" name="fullName" required placeholder="Enter your full name" className="prop-input-field" defaultValue="Rahul Verma" />
                </div>

                <div className="form-group-prop">
                  <label>Phone / WhatsApp Number</label>
                  <input type="tel" name="phone" required placeholder="+91 98765 43210" className="prop-input-field" defaultValue="+91 98200 12345" />
                </div>

                <div className="form-group-prop">
                  <label>Preferred Visit Date</label>
                  <input type="date" name="visitDate" required className="prop-input-field" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="form-group-prop">
                  <label>Looking to move in</label>
                  <select name="urgency" className="prop-input-field">
                    <option>Within 7 days</option>
                    <option>Within 15 days</option>
                    <option>Next month</option>
                    <option>Just exploring</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.85rem' }}>
                  Submit Visit Request & Lock Cashback
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle2 size={54} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <h3>Visit Request Scheduled!</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Our property manager will connect with you on WhatsApp within 15 minutes. 
                  Your <strong>{selectedPropertyForInquiry.cashbackPercentage}% cashback coupon</strong> has been reserved for your account!
                </p>
                <button className="btn btn-primary" onClick={() => setInquiryModalOpen(false)} style={{ marginTop: '1rem' }}>
                  Got It
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

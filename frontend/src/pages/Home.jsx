import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Calendar, 
  Search, 
  Star, 
  ShieldCheck, 
  Truck, 
  ChevronRight, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Building2, 
  Coins, 
  Sparkles, 
  BedDouble,
  Maximize2,
  ArrowRight,
  CheckCircle2,
  Check,
  X,
  Award,
  Clock,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { propertyService } from '../services/propertyService';
import ThemeToggle from '../components/ThemeToggle';

// High-resolution photography for dual verticals
const IMAGES = {
  heroEvents: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=85',
  heroProperties: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
  eventBanner: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
  propBanner: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  avatar1: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  avatar2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  avatar3: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80'
};

// Curated Event Rentals for Trending Showcase
const EVENT_ITEMS = [
  { id: 'PRD-001', name: 'Premium Banquet Chair', category: 'Furniture', price: '₹500 / day', rating: 4.9, reviews: 124, img: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80' },
  { id: 'PRD-002', name: 'Crystal Luxury Chandelier', category: 'Lighting', price: '₹5,000 / day', rating: 4.98, reviews: 88, img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80' },
  { id: 'PRD-003', name: 'Clear-Span German Wedding Tent', category: 'Tents', price: '₹35,000 / event', rating: 5.0, reviews: 52, img: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=800&q=80' },
  { id: 'PRD-004', name: 'Floral Staging Archway', category: 'Decor', price: '₹8,500 / day', rating: 4.92, reviews: 76, img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80' },
  { id: 'PRD-005', name: 'Royal Round Table (10 Pax)', category: 'Furniture', price: '₹1,200 / day', rating: 4.88, reviews: 95, img: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&q=80' },
  { id: 'PRD-007', name: 'Architectural LED Dance Floor', category: 'Lighting', price: '₹15,000 / day', rating: 4.95, reviews: 64, img: 'https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=800&q=80' }
];

function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      const elements = ref.current?.querySelectorAll('.reveal:not(.visible)');
      elements?.forEach((el) => observer.observe(el));
    };

    observeAll();

    const mut = new MutationObserver(() => observeAll());
    if (ref.current) {
      mut.observe(ref.current, { childList: true, subtree: true });
    }

    return () => {
      mut.disconnect();
      observer.disconnect();
    };
  }, []);

  return ref;
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const sectionRef = useScrollReveal();
  const navigate = useNavigate();

  // Search Bar & Hero Mode State
  const [searchTab, setSearchTab] = useState('events'); // 'events' | 'properties'
  const [city, setCity] = useState('Mumbai');
  const [eventCategory, setEventCategory] = useState('all');
  const [eventDate, setEventDate] = useState('');
  
  const [propertyBhk, setPropertyBhk] = useState('all');
  const [propertyBudget, setPropertyBudget] = useState('all');

  // Showcase Active Tab
  const [activeShowcase, setActiveShowcase] = useState('events'); // 'events' | 'properties'

  // Properties data from service
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    setProperties(propertyService.getProperties());
    propertyService.fetchProperties().then(data => {
      if (data && data.length > 0) setProperties(data);
    });

    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTab === 'properties') {
      let url = `/properties?city=${encodeURIComponent(city)}`;
      if (propertyBhk !== 'all') url += `&category=${encodeURIComponent(propertyBhk)}`;
      navigate(url);
    } else {
      let url = `/shop`;
      if (eventCategory !== 'all') url = `/shop/${encodeURIComponent(eventCategory)}`;
      navigate(url);
    }
  };

  return (
    <div ref={sectionRef} className="home-page-container">
      {/* ── Sticky Top Navigation ── */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <Link to="/" className={`logo ${scrolled ? 'logo-dark' : 'logo-light'}`}>
            RENTZA
          </Link>
          
          {/* Portal Switcher Pill */}
          <div className="portal-switcher-pill" style={{ background: scrolled ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)' }}>
            <Link 
              to="/shop"
              className={`portal-tab-pill ${searchTab === 'events' ? 'active' : ''}`}
              onClick={() => { setSearchTab('events'); setActiveShowcase('events'); }}
            >
              🎉 Event Rentals
            </Link>
            <Link 
              to="/properties" 
              className={`portal-tab-pill ${searchTab === 'properties' ? 'active' : ''}`}
              onClick={() => { setSearchTab('properties'); setActiveShowcase('properties'); }}
            >
              <Building2 size={14} /> Living & Flats
            </Link>
          </div>
        </div>

        <div className="nav-links">
          <ThemeToggle />
          
          <Link
            to="/properties"
            className="cashback-badge-header"
            title="Earn up to 50% wallet cashback on rental agreements"
          >
            <Coins size={15} />
            <span>50% Cashback Rewards</span>
          </Link>

          <Link
            to="/login"
            className={`btn ${scrolled ? 'btn-outline-dark' : 'btn-outline-light'}`}
            style={{ padding: '0.55rem 1.35rem', fontSize: '0.9rem' }}
          >
            Sign In
          </Link>
          
          <Link 
            to="/register" 
            className="btn btn-primary"
            style={{ padding: '0.55rem 1.45rem', fontSize: '0.9rem' }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* ── Dynamic Hero Section (Dual World) ── */}
      <section className="hero">
        {/* Dynamic Photography Crossfade Layers */}
        <img 
          src={IMAGES.heroEvents} 
          alt="Luxury Wedding & Event Rentals" 
          className={`hero-bg-layer ${searchTab === 'events' ? 'active' : ''}`} 
        />
        <img 
          src={IMAGES.heroProperties} 
          alt="Verified Luxury Residences" 
          className={`hero-bg-layer ${searchTab === 'properties' ? 'active' : ''}`} 
        />
        <div className="hero-gradient" />

        <div className="hero-content">
          {/* Dynamic Badge */}
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {searchTab === 'events' ? (
              <span>India’s Premier Wedding & Gala Equipment Marketplace</span>
            ) : (
              <span>Verified Pune & Mumbai Residences • Direct Leasing</span>
            )}
            <span style={{ opacity: 0.4 }}>•</span>
            <span style={{ color: '#f0d78c', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Coins size={13} /> Up to 50% Cashback
            </span>
          </div>

          {/* Dynamic Headline */}
          {searchTab === 'events' ? (
            <h1>
              Rent The Grandest Equipment For <br />
              <span className="hero-highlight">Weddings & Landmark Galas.</span>
            </h1>
          ) : (
            <h1>
              Rent Verified Luxury Homes With <br />
              <span className="hero-highlight">Direct Leasing & Rent Cashback.</span>
            </h1>
          )}
          
          {/* Dynamic Subheading */}
          <p>
            {searchTab === 'events' 
              ? "From clear-span German marquees and crystal chandeliers to royal banquet furniture and stage sound. Guaranteed 15-minute digital quotations across Mumbai & Pune."
              : "Furnished 1, 2 & 3 BHK flats, penthouses & serviced co-living suites across Pune and Mumbai with direct landlord connect and 2% to 3% monthly rent cashback."
            }
          </p>

          {/* ── Apple-Luxe Unified Dual Search Bar ── */}
          <div className="unified-search-wrapper">
            <div className="unified-search-tabs">
              <button 
                type="button"
                className={`unified-tab-btn ${searchTab === 'events' ? 'active events' : ''}`}
                onClick={() => setSearchTab('events')}
              >
                🎉 Wedding & Event Rentals
              </button>
              <button 
                type="button"
                className={`unified-tab-btn ${searchTab === 'properties' ? 'active properties' : ''}`}
                onClick={() => setSearchTab('properties')}
              >
                <Building2 size={16} /> Residential Flats & Living Spaces
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="unified-search-inputs">
              {/* Field 1: Location */}
              <div className="search-segment">
                <MapPin size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                <div className="search-segment-content">
                  <span className="search-segment-label">Location / City</span>
                  <select 
                    className="search-segment-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Mumbai">Mumbai (Worli, Bandra, Powai)</option>
                    <option value="Pune">Pune (Koregaon Park, Baner, Hinjawadi)</option>
                  </select>
                </div>
              </div>

              {/* Field 2: Category or Space Type */}
              <div className="search-segment">
                {searchTab === 'events' ? (
                  <Search size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                ) : (
                  <BedDouble size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
                )}
                <div className="search-segment-content">
                  <span className="search-segment-label">
                    {searchTab === 'events' ? 'Event Category' : 'Living Style & BHK'}
                  </span>
                  {searchTab === 'events' ? (
                    <select 
                      className="search-segment-input"
                      value={eventCategory}
                      onChange={(e) => setEventCategory(e.target.value)}
                    >
                      <option value="all">All Event Collections</option>
                      <option value="tents">Luxury Tents & Marquees</option>
                      <option value="furniture">Royal & Modern Furniture</option>
                      <option value="lighting">Crystal & Ambient Lighting</option>
                      <option value="appliances">Commercial Catering</option>
                      <option value="decor">Floral Staging & Decor</option>
                    </select>
                  ) : (
                    <select 
                      className="search-segment-input"
                      value={propertyBhk}
                      onChange={(e) => setPropertyBhk(e.target.value)}
                    >
                      <option value="all">All Living Spaces</option>
                      <option value="flats">Furnished Flats (1/2/3 BHK)</option>
                      <option value="apartments">Luxury Gated Apartments</option>
                      <option value="penthouses">Skyline Penthouses</option>
                      <option value="coliving">Co-Living Studio Suites</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Field 3: Event Date or Budget */}
              <div className="search-segment">
                {searchTab === 'events' ? (
                  <Calendar size={20} color="var(--gold)" style={{ flexShrink: 0 }} />
                ) : (
                  <Coins size={20} color="var(--gold)" style={{ flexShrink: 0 }} />
                )}
                <div className="search-segment-content">
                  <span className="search-segment-label">
                    {searchTab === 'events' ? 'Event Date' : 'Target Budget'}
                  </span>
                  {searchTab === 'events' ? (
                    <input 
                      type="date"
                      className="search-segment-input"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                    />
                  ) : (
                    <select 
                      className="search-segment-input"
                      value={propertyBudget}
                      onChange={(e) => setPropertyBudget(e.target.value)}
                    >
                      <option value="all">All Living Budgets</option>
                      <option value="budget">Under ₹35,000 / mo</option>
                      <option value="mid">₹35,000 - ₹75,000 / mo</option>
                      <option value="luxury">Luxury ₹75,000+ / mo</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button type="submit" className="search-action-btn">
                {searchTab === 'events' ? 'Search Rentals' : 'Find Homes'} <ArrowRight size={18} />
              </button>
            </form>
          </div>

          {/* Quick Search Tag Pills tailored to tab */}
          <div className="quick-search-pills">
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)', fontWeight: '700' }}>Popular:</span>
            {searchTab === 'events' ? (
              <>
                <Link to="/shop/furniture" className="quick-pill-tag">🪑 Banquet Chairs</Link>
                <Link to="/shop/tents" className="quick-pill-tag">🎪 German Tents</Link>
                <Link to="/shop/lighting" className="quick-pill-tag">✨ Crystal Chandeliers</Link>
                <Link to="/shop/decor" className="quick-pill-tag">🌸 Mandap Decor</Link>
                <Link to="/shop/appliances" className="quick-pill-tag">🍽️ Commercial Kitchen</Link>
              </>
            ) : (
              <>
                <Link to="/properties?city=Mumbai&q=Worli" className="quick-pill-tag">🌊 Worli Sea-Face</Link>
                <Link to="/properties?city=Mumbai&q=Bandra" className="quick-pill-tag">🌴 Bandra 2BHK</Link>
                <Link to="/properties?city=Pune&q=Koregaon" className="quick-pill-tag">🌳 Koregaon Park Flats</Link>
                <Link to="/properties?city=Pune&q=Hinjawadi" className="quick-pill-tag">💻 Hinjawadi Co-Living</Link>
                <Link to="/properties" className="quick-pill-tag">✨ Verified Living Spaces</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Fast-Track Category Rail (6 Core Services) ── */}
      <section className="container fast-track-section">
        <div className="fast-track-grid">
          <Link to="/shop/tents" className="fast-track-card reveal">
            <div className="fast-track-icon-box events">🎪</div>
            <div className="fast-track-title">German Marquees</div>
            <span className="fast-track-meta events">Events</span>
          </Link>

          <Link to="/properties?category=flats" className="fast-track-card reveal" style={{ transitionDelay: '50ms' }}>
            <div className="fast-track-icon-box properties">🏢</div>
            <div className="fast-track-title">1/2/3 BHK Flats</div>
            <span className="fast-track-meta properties">Residential</span>
          </Link>

          <Link to="/shop/furniture" className="fast-track-card reveal" style={{ transitionDelay: '100ms' }}>
            <div className="fast-track-icon-box events">🪑</div>
            <div className="fast-track-title">Royal Seating</div>
            <span className="fast-track-meta events">Events</span>
          </Link>

          <Link to="/properties?category=penthouses" className="fast-track-card reveal" style={{ transitionDelay: '150ms' }}>
            <div className="fast-track-icon-box properties">🏰</div>
            <div className="fast-track-title">Skyline Penthouses</div>
            <span className="fast-track-meta properties">Residential</span>
          </Link>

          <Link to="/shop/lighting" className="fast-track-card reveal" style={{ transitionDelay: '200ms' }}>
            <div className="fast-track-icon-box events">✨</div>
            <div className="fast-track-title">Ambient Lighting</div>
            <span className="fast-track-meta events">Events</span>
          </Link>

          <Link to="/properties?category=coliving" className="fast-track-card reveal" style={{ transitionDelay: '250ms' }}>
            <div className="fast-track-icon-box properties">🛋️</div>
            <div className="fast-track-title">Co-Living Suites</div>
            <span className="fast-track-meta properties">Residential</span>
          </Link>
        </div>
      </section>

      {/* ── Key Performance Stats Bar ── */}
      <div className="stats-bar">
        <div className="stats-grid">
          <div className="stat-item reveal">
            <div className="stat-number">1,200+</div>
            <div className="stat-label">Event Rental Items</div>
          </div>
          <div className="stat-item reveal">
            <div className="stat-number">500+</div>
            <div className="stat-label">Prime City Residences</div>
          </div>
          <div className="stat-item reveal">
            <div className="stat-number">Up to 50%</div>
            <div className="stat-label">Direct Wallet Cashback</div>
          </div>
          <div className="stat-item reveal">
            <div className="stat-number">15 Min</div>
            <div className="stat-label">Digital Quotation Guarantee</div>
          </div>
        </div>
      </div>

      {/* ── Two Portals Visual Showcase ── */}
      <section className="container" style={{ padding: '4.5rem 1.5rem 2rem' }}>
        <div className="home-section-header reveal" style={{ textAlign: 'center' }}>
          <span className="section-eyebrow">The Rentza Dual Marketplace</span>
          <h2 className="section-title">Two Premier Portals. One Flawless Experience.</h2>
          <p className="section-desc" style={{ margin: '0 auto', maxWidth: '650px' }}>
            Whether you are organizing a landmark wedding gala or moving into a verified luxury residence in Mumbai or Pune.
          </p>
        </div>

        <div className="dual-vertical-grid">
          {/* Card 1: Event Rentals */}
          <Link to="/shop" className="vertical-card reveal">
            <img src={IMAGES.eventBanner} alt="Wedding & Event Rentals" className="vertical-card-bg" />
            <div className="vertical-card-overlay" />
            <div className="vertical-card-content">
              <span className="vertical-badge-tag events">
                🎉 Weddings & Galas
              </span>
              <h3 className="vertical-card-title">Bespoke Event & Wedding Rentals</h3>
              <p className="vertical-card-desc">
                From transparent marquee tents and royal furniture to ambient crystal chandeliers and commercial catering. 
                Complete white-glove setup with 15-minute digital quotations.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', color: '#f0d78c' }}>
                Browse 1,200+ Event Items <ArrowRight size={18} />
              </div>
            </div>
          </Link>

          {/* Card 2: Living & Flats */}
          <Link to="/properties" className="vertical-card reveal" style={{ transitionDelay: '100ms' }}>
            <img src={IMAGES.propBanner} alt="Residential Flats & Living" className="vertical-card-bg" />
            <div className="vertical-card-overlay" />
            <div className="vertical-card-content">
              <span className="vertical-badge-tag properties">
                <Building2 size={13} /> Direct Connect
              </span>
              <h3 className="vertical-card-title">Residential Living & Flats</h3>
              <p className="vertical-card-desc">
                Verified 1/2/3 BHK luxury apartments, penthouses & serviced co-living suites in Mumbai and Pune prime hubs. 
                Enjoy direct landlord connection and receive 2% to 3% rent cashback directly in your wallet.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', color: '#34d399' }}>
                Explore Verified Residences <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Curated Showcase with Smooth Switcher ── */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          
          <div className="home-section-header reveal" style={{ textAlign: 'center' }}>
            <span className="section-eyebrow">Curated Collections</span>
            <h2 className="section-title">Explore Trending Inventory</h2>
            <p className="section-desc" style={{ margin: '0 auto', maxWidth: '640px' }}>
              Select a portal below to preview real-time available rental items and residential spaces.
            </p>

            <div className="section-switch-tabs">
              <button 
                type="button"
                className={`section-switch-pill ${activeShowcase === 'events' ? 'active' : ''}`}
                onClick={() => setActiveShowcase('events')}
              >
                🎉 Wedding & Event Rentals (1,200+ Items)
              </button>
              <button 
                type="button"
                className={`section-switch-pill ${activeShowcase === 'properties' ? 'active' : ''}`}
                onClick={() => setActiveShowcase('properties')}
              >
                <Building2 size={15} /> Living Spaces & Flats (Pune & Mumbai)
              </button>
            </div>
          </div>

          {/* View A: Event Rentals */}
          {activeShowcase === 'events' && (
            <div style={{ marginTop: '2.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {EVENT_ITEMS.map((item) => (
                  <div key={item.id} className="event-item-card reveal visible">
                    <div className="event-item-image-wrap">
                      <img src={item.img} alt={item.name} loading="lazy" />
                      <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: '0.75rem', fontWeight: '700', padding: '3px 8px', borderRadius: '6px' }}>
                        {item.category}
                      </span>
                    </div>

                    <div className="event-item-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.85rem', fontWeight: '700' }}>
                          <Star size={14} fill="#f59e0b" color="#f59e0b" />
                          <span>{item.rating}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>({item.reviews})</span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700' }}>In Stock</span>
                      </div>

                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700', margin: '0 0 0.5rem' }}>{item.name}</h4>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.85rem', borderTop: '1px solid var(--border-color)' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rental Rate</span>
                          <div style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--text-main)' }}>{item.price}</div>
                        </div>
                        <Link to="/shop" className="btn btn-primary" style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}>
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <Link to="/shop" className="btn btn-outline-dark btn-lg">
                  View Full Event Catalog (1,200+ Products) &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* View B: Residential Living & Flats */}
          {activeShowcase === 'properties' && (
            <div style={{ marginTop: '2.5rem' }}>
              <div className="properties-grid">
                {properties.slice(0, 4).map((prop) => {
                  const isMumb = prop.city?.toLowerCase() === 'mumbai';
                  return (
                    <div key={prop.id} className="property-card reveal visible">
                      <div className="property-card-image-wrap">
                        <img src={prop.images?.[0]} alt={prop.title} loading="lazy" />
                        
                        <div className="property-cashback-badge">
                          <Coins size={14} color="#d4a853" />
                          <span><strong>{prop.cashbackPercentage}% Cashback</strong> (+₹{Number(prop.cashbackAmount).toLocaleString('en-IN')})</span>
                        </div>

                        <div className="property-bhk-tag">
                          {prop.bhk}
                        </div>

                        <span className={`admin-city-badge ${isMumb ? 'mumbai' : 'pune'}`} style={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
                          {prop.city}
                        </span>
                      </div>

                      <div className="property-card-body">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                          <span className="property-type-pill">{prop.categoryName || 'Residence'}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: '700' }}>
                            <Star size={14} fill="#f59e0b" color="#f59e0b" />
                            <span>{prop.rating || 4.9}</span>
                          </div>
                        </div>

                        <h3 className="property-card-title">
                          <Link to={`/properties/${prop.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            {prop.title}
                          </Link>
                        </h3>

                        <p className="property-card-location">
                          <MapPin size={14} color="var(--primary)" /> {prop.location}
                        </p>

                        <div className="property-specs-row">
                          <div className="spec-badge">
                            <BedDouble size={13} /> {prop.furnishing}
                          </div>
                          <div className="spec-badge">
                            <Maximize2 size={13} /> {prop.carpetArea}
                          </div>
                          <div className="spec-badge" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                            Direct Connect
                          </div>
                        </div>

                        <div className="property-card-footer">
                          <div className="property-price-box">
                            <span className="property-price-label">Monthly Rent</span>
                            <div className="property-price-value">
                              ₹{Number(prop.monthlyRent).toLocaleString('en-IN')}
                              <span className="property-price-period">/ mo</span>
                            </div>
                          </div>

                          <Link 
                            to={`/properties/${prop.id}`}
                            className="btn btn-primary"
                            style={{ padding: '0.55rem 1.15rem', fontSize: '0.85rem' }}
                          >
                            Explore Stay
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <Link to="/properties" className="btn btn-primary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building2 size={20} /> Browse All Pune & Mumbai Residences &rarr;
                </Link>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ── The RENTZA Advantage: Comparison Matrix & Cashback Wallet ── */}
      <section style={{ padding: '5.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.9fr', gap: '3.5rem', alignItems: 'center' }}>
            
            {/* Comparison Matrix Table */}
            <div className="reveal">
              <span className="section-eyebrow">The Rentza Advantage</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.25rem' }}>
                Why Rent Through RENTZA?
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                Whether leasing an apartment or hiring gala marquees, Rentza eliminates greedy middlemen, guarantees authentic prices, and deposits direct cashback into your wallet.
              </p>

              <div className="comparison-matrix-card">
                <div className="comparison-table-row header">
                  <div>Features & Service</div>
                  <div style={{ color: '#ef4444' }}>Traditional Way</div>
                  <div style={{ color: 'var(--primary)' }}>RENTZA Platform</div>
                </div>

                <div className="comparison-table-row">
                  <div><strong>Middleman Surcharges</strong></div>
                  <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <X size={16} /> Inflated agent commissions
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={16} /> 100% Direct Transparent Pricing
                  </div>
                </div>

                <div className="comparison-table-row">
                  <div><strong>Quotations & Estimates</strong></div>
                  <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <X size={16} /> Days of vendor calls
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={16} /> Guaranteed 15-Min Quote
                  </div>
                </div>

                <div className="comparison-table-row">
                  <div><strong>Wallet Cash Rewards</strong></div>
                  <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <X size={16} /> None (0%)
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={16} /> Up to 50% Wallet Cashback
                  </div>
                </div>

                <div className="comparison-table-row">
                  <div><strong>Quality & Verification</strong></div>
                  <div style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <X size={16} /> Unverified listings
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Check size={16} /> 100% Verified Inspections
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
                <Link to="/properties" className="btn btn-primary">
                  Explore Verified Residences
                </Link>
                <Link to="/shop" className="btn btn-outline-dark">
                  Browse Event Rentals
                </Link>
              </div>
            </div>

            {/* Visual Wallet Card */}
            <div className="reveal">
              <div style={{ background: 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)', borderRadius: '26px', padding: '2.5rem', color: '#fff', border: '1px solid rgba(52, 211, 153, 0.35)', boxShadow: '0 25px 65px rgba(5, 150, 105, 0.32)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Coins size={22} color="#f0d78c" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.75 }}>RENTZA WALLET</div>
                      <div style={{ fontWeight: '800', fontSize: '1.05rem' }}>Active Rewards Pass</div>
                    </div>
                  </div>
                  <span style={{ background: 'rgba(212, 168, 83, 0.25)', border: '1px solid #d4a853', color: '#f0d78c', padding: '4px 12px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: '800' }}>
                    Verified Partner
                  </span>
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <div style={{ fontSize: '0.82rem', opacity: 0.8 }}>Available Cashback Balance</div>
                  <div style={{ fontSize: '2.75rem', fontWeight: '900', letterSpacing: '-1.5px', margin: '0.35rem 0' }}>
                    ₹34,800 <span style={{ fontSize: '0.95rem', fontWeight: 'normal', opacity: 0.8 }}>INR</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <CheckCircle2 size={14} /> +₹11,600 verified from Koregaon Park Flat lease
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.18)' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>DIRECT LEASE</div>
                    <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#34d399' }}>VERIFIED</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>LOCK-IN</div>
                    <div style={{ fontWeight: '800', fontSize: '0.95rem' }}>0 Days</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>REDEEMABLE</div>
                    <div style={{ fontWeight: '800', fontSize: '0.95rem' }}>100% Usable</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── How RENTZA Works ── */}
      <section className="how-it-works" style={{ padding: '5.5rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="home-section-header reveal" style={{ textAlign: 'center' }}>
            <span className="section-eyebrow">Simple & Transparent</span>
            <h2 className="section-title">How RENTZA Works</h2>
            <p className="section-desc" style={{ margin: '0 auto', maxWidth: '600px' }}>
              We've streamlined the entire rental lifecycle so you can celebrate or move in with complete peace of mind.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card reveal">
              <div className="step-number">1</div>
              <div className="feature-icon-wrap"><Search size={32} /></div>
              <h3 className="step-title">Choose What You Need</h3>
              <p className="step-desc">Search our catalog of 1,200+ wedding items or find verified luxury residences in Pune & Mumbai.</p>
            </div>
            
            <div className="step-card reveal" style={{ transitionDelay: '100ms' }}>
              <div className="step-number">2</div>
              <div className="feature-icon-wrap"><ShieldCheck size={32} /></div>
              <h3 className="step-title">Instant Quote & Digital Lease</h3>
              <p className="step-desc">Receive guaranteed 15-minute event quotes or execute registered digital tenancy agreements directly.</p>
            </div>

            <div className="step-card reveal" style={{ transitionDelay: '200ms' }}>
              <div className="step-number">3</div>
              <div className="feature-icon-wrap"><Truck size={32} /></div>
              <h3 className="step-title">Setup & Earn Cashback</h3>
              <p className="step-desc">Enjoy professional white-glove setup and receive up to 50% cashback rewards deposited directly into your Rentza wallet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials" style={{ padding: '5.5rem 0' }}>
        <div className="container">
          <div className="home-section-header reveal" style={{ textAlign: 'center' }}>
            <span className="section-eyebrow">Client Feedback</span>
            <h2 className="section-title">Trusted By Event Planners and Residents</h2>
            <p className="section-desc" style={{ margin: '0 auto' }}>
              Real experiences from wedding organizers, corporate clients, and residents across Mumbai & Pune.
            </p>
          </div>

          <div className="marquee-container reveal">
            <div className="marquee-content">
              {/* Card 1 */}
              <div className="marquee-card">
                <div style={{ color: 'var(--gold)', marginBottom: '0.65rem' }}>
                  <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                </div>
                <p className="testimonial-text">"RENTZA revolutionized how our agency executes destination weddings in Mumbai & Pune. Their crystal chandeliers and marquee tents were spotless, and the setup team was punctual to the minute."</p>
                <div className="testimonial-author" style={{ marginTop: '1.25rem' }}>
                  <img src={IMAGES.avatar1} alt="Priya S." className="author-avatar" />
                  <div className="author-info">
                    <h4 style={{ margin: 0 }}>Priya Singhal</h4>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Elite Wedding Architect, Mumbai</p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="marquee-card">
                <div style={{ color: 'var(--gold)', marginBottom: '0.65rem' }}>
                  <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                </div>
                <p className="testimonial-text">"Found my 2 BHK apartment in Koregaon Park Pune through Rentza Residential. Direct landlord connect, digital lease signed in 24 hours, and received ₹11,600 direct cashback into my wallet!"</p>
                <div className="testimonial-author" style={{ marginTop: '1.25rem' }}>
                  <img src={IMAGES.avatar2} alt="Rohan V." className="author-avatar" />
                  <div className="author-info">
                    <h4 style={{ margin: 0 }}>Rohan Verma</h4>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Tech Lead, Hinjawadi Pune</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="marquee-card">
                <div style={{ color: 'var(--gold)', marginBottom: '0.65rem' }}>
                  <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                </div>
                <p className="testimonial-text">"The quotation generator saved us nearly 20 hours of vendor negotiation. Transparent prices, pro commercial kitchen appliances, and round-the-clock support."</p>
                <div className="testimonial-author" style={{ marginTop: '1.25rem' }}>
                  <img src={IMAGES.avatar3} alt="Anita D." className="author-avatar" />
                  <div className="author-info">
                    <h4 style={{ margin: 0 }}>Anita Deshpande</h4>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Head of Hospitality, Grand Hyatt</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-section">
        <div className="cta-content reveal">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.15)', padding: '0.4rem 1.25rem', borderRadius: '100px', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1.5rem' }}>
            <Sparkles size={16} color="#f0d78c" /> ALL-IN-ONE RENTAL MARKETPLACE
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: '900', letterSpacing: '-1.5px', marginBottom: '1.25rem' }}>
            Ready to Experience the New Standard?
          </h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '640px', margin: '0 auto 2.5rem', opacity: 0.9 }}>
            Join thousands of event organizers and residents who count on RENTZA for white-glove service, direct leasing, and instant cashback rewards.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg" style={{ boxShadow: '0 8px 30px rgba(5,150,105,0.5)' }}>
              Create Your Free Account <ArrowRight size={18} />
            </Link>
            <Link to="/properties" className="btn btn-outline-light btn-lg">
              Explore Living Spaces
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">RENTZA</Link>
            <p>
              India’s premier integrated platform for wedding & event rentals, luxury residential leasing, verified residences, and instant cashback rewards.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon"><Facebook size={18} /></a>
              <a href="#" className="social-icon"><Twitter size={18} /></a>
              <a href="#" className="social-icon"><Instagram size={18} /></a>
              <a href="#" className="social-icon"><Linkedin size={18} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Residential Hubs</h4>
            <div className="footer-links">
              <Link to="/properties?city=Mumbai">Mumbai Luxury Flats</Link>
              <Link to="/properties?city=Pune">Pune Garden Residences</Link>
              <Link to="/properties?category=coliving">Co-Living Studios</Link>
              <Link to="/properties?category=penthouses">Worli & Baner Penthouses</Link>
              <Link to="/properties">Verified Residences</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Event Rental Catalog</h4>
            <div className="footer-links">
              <Link to="/shop/tents">German Clear Tents</Link>
              <Link to="/shop/furniture">Luxury Banquet Seating</Link>
              <Link to="/shop/lighting">Crystal & Ambient Lighting</Link>
              <Link to="/shop/appliances">Commercial Catering</Link>
              <Link to="/shop/decor">Mandaps & Floral Decor</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Platform Access</h4>
            <div className="footer-links">
              <Link to="/login">Sign In</Link>
              <Link to="/admin">Admin Management</Link>
              <Link to="/vendor">Vendor Marketplace</Link>
              <Link to="/dashboard/wallet">Cashback Wallet</Link>
              <Link to="/register">Create Account</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 RENTZA Technologies Private Limited. All rights reserved.</p>
          <div className="footer-links" style={{ flexDirection: 'row', gap: '1.5rem' }}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

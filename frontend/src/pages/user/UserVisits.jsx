import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { 
  Building2, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Clock3, 
  ShieldCheck, 
  ExternalLink, 
  MessageSquare, 
  UserCheck, 
  Printer, 
  FileText, 
  Sparkles, 
  ArrowRight,
  Video,
  Eye,
  Key,
  BadgeCheck
} from 'lucide-react';
import { propertyService } from '../../services/propertyService';
import { PROPERTIES_DATA } from '../../data/propertiesData';

export default function UserVisits() {
  const { user } = useOutletContext();
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'confirmed', 'pending'

  const loadVisits = async () => {
    try {
      setLoading(true);
      const data = await propertyService.fetchUserVisits(user?.email, user?.id);
      setVisits(data || []);
    } catch (err) {
      console.error('Failed to load user visits:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisits();
  }, [user]);

  const filteredVisits = visits.filter(v => {
    if (filter === 'all') return true;
    if (filter === 'confirmed') return v.status === 'Confirmed';
    if (filter === 'pending') return v.status === 'Pending';
    return true;
  });

  const confirmedCount = visits.filter(v => v.status === 'Confirmed').length;
  const pendingCount = visits.filter(v => v.status === 'Pending').length;

  return (
    <div className="visits-page-wrapper">
      
      {/* Hero Header */}
      <div className="visits-hero-banner">
        <div>
          <h1 className="visits-hero-title">Property Tours & Concierge</h1>
          <p className="visits-hero-sub">
            Track your scheduled residence tours, assigned concierge executives, and cashback guarantees.
          </p>
        </div>
        <Link 
          to="/properties" 
          className="btn btn-primary" 
          style={{ padding: '0.75rem 1.4rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontWeight: 700 }}
        >
          <Building2 size={17} /> Browse Verified Properties
        </Link>
      </div>

      {/* Modern Metric Cards Grid */}
      <div className="visits-metrics-grid">
        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Total Bookings</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)' }}>
              <Calendar size={18} />
            </div>
          </div>
          <div className="visit-metric-value">{visits.length}</div>
          <span className="visit-metric-foot">Tours scheduled in your account</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Confirmed Tours</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: '#10b981' }}>{confirmedCount}</div>
          <span className="visit-metric-foot">Assigned area executive</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Under Review</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
              <Clock3 size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: '#f59e0b' }}>{pendingCount}</div>
          <span className="visit-metric-foot">Specialist assignment in progress</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Concierge Service</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
              <Sparkles size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: '#d4a853' }}>Guided</div>
          <span className="visit-metric-foot">Assisted visits & cashback</span>
        </div>
      </div>

      {/* Segmented Control Pill Bar */}
      <div className="visits-filter-bar">
        <button 
          onClick={() => setFilter('all')}
          className={`visits-tab-btn ${filter === 'all' ? 'active' : ''}`}
        >
          <span>All Tours</span>
          <span className="visits-tab-count">{visits.length}</span>
        </button>
        <button 
          onClick={() => setFilter('confirmed')}
          className={`visits-tab-btn ${filter === 'confirmed' ? 'active' : ''}`}
        >
          <span>Confirmed & Assigned</span>
          <span className="visits-tab-count">{confirmedCount}</span>
        </button>
        <button 
          onClick={() => setFilter('pending')}
          className={`visits-tab-btn ${filter === 'pending' ? 'active' : ''}`}
        >
          <span>Pending Review</span>
          <span className="visits-tab-count">{pendingCount}</span>
        </button>
      </div>

      {/* Visits List */}
      {loading ? (
        <div style={{ padding: '4rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Clock3 size={32} style={{ animation: 'spin 2s linear infinite', margin: '0 auto 1rem', opacity: 0.6 }} />
          <div>Loading your scheduled property tours...</div>
        </div>
      ) : filteredVisits.length === 0 ? (
        <div style={{ padding: '4rem 1.5rem', textAlign: 'center', background: 'var(--bg-secondary)', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
          <Building2 size={48} color="var(--primary)" style={{ margin: '0 auto 1rem', opacity: 0.7 }} />
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>No Visits Found</h3>
          <p style={{ color: 'var(--text-muted)', margin: '0 0 1.5rem', maxWidth: '420px', marginInline: 'auto' }}>
            You haven't scheduled any property tours in this category yet. Explore prime residences in Mumbai & Pune with direct concierge assistance.
          </p>
          <Link to="/properties" className="btn btn-primary" style={{ textDecoration: 'none', padding: '0.75rem 1.5rem', borderRadius: '12px' }}>
            Explore Verified Properties
          </Link>
        </div>
      ) : (
        <div>
          {filteredVisits.map((visit) => {
            const isConfirmed = visit.status === 'Confirmed';
            const isVideoTour = (visit.tourType || '').toLowerCase().includes('video');

            // Find matching property photo and metadata
            const prop = propertyService.getPropertyByIdSync(visit.propertyId) || 
                         PROPERTIES_DATA.find(p => p.id === visit.propertyId) || {
                           images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85'],
                           bhk: '3 BHK',
                           categoryName: 'Penthouse',
                           cashbackAmount: 3625
                         };

            const coverImage = Array.isArray(prop.images) && prop.images.length > 0 
              ? prop.images[0] 
              : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85';

            const cashbackVal = prop.cashbackAmount 
              ? Number(prop.cashbackAmount).toLocaleString('en-IN') 
              : '3,625';

            return (
              <div key={visit.id} className="visit-card-pro">
                
                {/* Left Column: Rich Property Cover Image with Floating Badges */}
                <div className="visit-card-media">
                  <img src={coverImage} alt={visit.propertyTitle || 'Property'} />
                  <div className="visit-card-media-overlay">
                    <span className="visit-badge-bhk">
                      {prop.bhk || 'Living Space'} â€¢ {prop.categoryName || 'Residential'}
                    </span>
                    <span className="visit-badge-cashback">
                      <Sparkles size={13} /> â‚¹{cashbackVal} Cashback
                    </span>
                  </div>
                </div>

                {/* Right Column: Complete Visit Details, Stepper & Concierge */}
                <div className="visit-card-main">
                  
                  {/* Top Bar */}
                  <div className="visit-card-topbar">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span className="visit-id-pill">{visit.id}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Booked on {new Date(visit.createdAt || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <div>
                      {isConfirmed ? (
                        <span className="visit-status-chip confirmed">
                          <CheckCircle2 size={14} /> Confirmed & Concierge Assigned
                        </span>
                      ) : (
                        <span className="visit-status-chip pending">
                          <Clock3 size={14} /> Under Operations Review
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Property Title & Micro-Location */}
                  <div>
                    <Link to={`/properties/${visit.propertyId}`} className="visit-title-link">
                      {visit.propertyTitle || 'Prime Living Space'}
                    </Link>
                    <div className="visit-location-row">
                      <MapPin size={15} color="var(--primary)" />
                      <span>{visit.location || 'Worli Sea Face'} ({visit.city || 'Mumbai'})</span>
                    </div>
                  </div>

                  {/* Logistics Meta Pills Grid */}
                  <div className="visit-logistics-grid">
                    <div className="logistics-cell">
                      <span className="logistics-cell-label">Scheduled Date</span>
                      <span className="logistics-cell-val">
                        <Calendar size={14} color="var(--primary)" /> {visit.visitDate}
                      </span>
                    </div>

                    <div className="logistics-cell">
                      <span className="logistics-cell-label">Confirmed Time Slot</span>
                      <span className="logistics-cell-val">
                        <Clock size={14} color="var(--primary)" /> {visit.visitSlot || '11:30 AM'}
                      </span>
                    </div>

                    <div className="logistics-cell">
                      <span className="logistics-cell-label">Tour Format</span>
                      <span className="logistics-cell-val">
                        {isVideoTour ? <Video size={14} color="#3b82f6" /> : <Eye size={14} color="var(--primary)" />}
                        {visit.tourType || 'Physical In-Person Tour'}
                      </span>
                    </div>

                    <div className="logistics-cell">
                      <span className="logistics-cell-label">Move-in Urgency</span>
                      <span className="logistics-cell-val">
                        {visit.urgency || 'Within 7 days'}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Progress Stepper */}
                  <div className="visit-stepper">
                    <div className="step-item done">
                      <div className="step-dot">âœ“</div>
                      <span>1. Request Booked</span>
                    </div>
                    <div className={`step-line ${isConfirmed ? 'done' : ''}`} />
                    
                    <div className={`step-item ${isConfirmed ? 'done' : 'active'}`}>
                      <div className="step-dot">{isConfirmed ? 'âœ“' : '2'}</div>
                      <span>2. Concierge Assigned</span>
                    </div>
                    <div className={`step-line ${isConfirmed ? 'done' : ''}`} />

                    <div className={`step-item ${isConfirmed ? 'done' : ''}`}>
                      <div className="step-dot">{isConfirmed ? 'âœ“' : '3'}</div>
                      <span>3. Tour Confirmed</span>
                    </div>
                    <div className="step-line" />

                    <div className="step-item">
                      <div className="step-dot">4</div>
                      <span>4. Tour & Cashback</span>
                    </div>
                  </div>

                  {/* Concierge Section (Confirmed vs Pending) */}
                  {isConfirmed ? (
                    <div className="concierge-card-pro">
                      <div className="concierge-header-row">
                        <div className="concierge-profile">
                          <div className="concierge-avatar">
                            {(visit.agentName || 'VM').split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </div>
                          <div>
                            <div className="concierge-title">Dedicated Property Executive</div>
                            <h4 className="concierge-name">
                              {visit.agentName || 'Vikram Malhotra'}
                            </h4>
                          </div>
                        </div>

                        <div className="concierge-actions">
                          <a 
                            href={`tel:${visit.agentPhone || '+919820155432'}`} 
                            className="concierge-action-btn call"
                          >
                            <Phone size={14} /> Call: {visit.agentPhone || '+91 98201 55432'}
                          </a>
                          <a 
                            href={`https://wa.me/${(visit.agentPhone || '919820155432').replace(/[^0-9]/g, '')}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="concierge-action-btn wa"
                          >
                            <MessageSquare size={14} /> WhatsApp
                          </a>
                        </div>
                      </div>

                      {/* Meeting Instructions */}
                      {visit.meetingInstructions && (
                        <div style={{
                          background: 'var(--bg-main)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '12px',
                          padding: '0.85rem 1.15rem',
                          fontSize: '0.85rem',
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem'
                        }}>
                          <MapPin size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                          <div>
                            <strong>Meeting Point & Instructions:</strong> {visit.meetingInstructions}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="pending-banner-pro">
                      <div className="pending-pulse-icon">
                        <Clock3 size={20} />
                      </div>
                      <div style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        <strong style={{ color: '#f59e0b', display: 'block', marginBottom: '0.2rem' }}>
                          Operations Review Underway
                        </strong>
                        Our leasing operations team is reviewing your requested slot and assigning a dedicated area concierge to accompany you. Your executive contact details will appear here shortly.
                      </div>
                    </div>
                  )}

                  {/* Actions Footer */}
                  <div className="visit-footer-row">
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Need help or rescheduling? Call Rentza Concierge at <strong>+91 800-RENTZA-LIVE</strong>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button 
                        onClick={() => window.print()}
                        className="btn btn-outline-light" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', borderRadius: '10px' }}
                      >
                        <Printer size={15} /> Print Details
                      </button>
                      <Link 
                        to={`/properties/${visit.propertyId}`} 
                        className="btn btn-primary" 
                        style={{ padding: '0.5rem 1.15rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', borderRadius: '10px' }}
                      >
                        <span>View Residence</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

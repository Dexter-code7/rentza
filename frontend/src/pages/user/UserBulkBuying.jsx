import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { 
  Building2, 
  Users, 
  TrendingDown, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  PhoneCall, 
  FileText,
  BadgeCheck,
  ExternalLink
} from 'lucide-react';
import { bulkBuyingService } from '../../services/bulkBuyingService';

export default function UserBulkBuying() {
  const { user } = useOutletContext();
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInterests = async () => {
      try {
        setLoading(true);
        const data = await bulkBuyingService.getUserInterests(user?.id, user?.email);
        setInterests(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load user bulk buying interests:', err);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      loadInterests();
    }
  }, [user]);

  const totalUnits = interests.reduce((acc, curr) => acc + (curr.unitsInterested || 1), 0);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Group Assembled':
        return <span style={{ padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, background: 'rgba(5, 150, 105, 0.2)', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Group Assembled</span>;
      case 'LOI Signed':
        return <span style={{ padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, background: 'rgba(212, 168, 83, 0.2)', color: '#d4a853', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><BadgeCheck size={12} /> LOI Signed</span>;
      case 'Contacted':
        return <span style={{ padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><PhoneCall size={12} /> In Contact</span>;
      default:
        return <span style={{ padding: '4px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> Under Review</span>;
    }
  };

  return (
    <div className="visits-page-wrapper">
      
      {/* Banner */}
      <div className="visits-hero-banner" style={{ background: 'linear-gradient(135deg, rgba(212, 168, 83, 0.15) 0%, rgba(5, 150, 105, 0.1) 100%)', border: '1px solid rgba(212, 168, 83, 0.3)' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '3px 10px', borderRadius: '100px', background: 'rgba(212, 168, 83, 0.2)', color: '#d4a853', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.6rem' }}>
            <Sparkles size={13} /> RENTZA BULK BUYING SYNDICATES
          </div>
          <h1 className="visits-hero-title">My Bulk Buying Interests</h1>
          <p className="visits-hero-sub">
            Track your registered property bulk buying syndicates, group progress toward builder wholesale discounts (15% – 25%), and legal contract status.
          </p>
        </div>
        <Link 
          to="/properties" 
          className="btn btn-primary" 
          style={{ padding: '0.75rem 1.4rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontWeight: 700 }}
        >
          <Building2 size={17} /> Explore Properties
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="visits-metrics-grid">
        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Syndicates Joined</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
              <Users size={18} />
            </div>
          </div>
          <div className="visit-metric-value">{interests.length}</div>
          <span className="visit-metric-foot">Active group purchase pools</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Units Requested</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)' }}>
              <Building2 size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: 'var(--primary)' }}>{totalUnits}</div>
          <span className="visit-metric-foot">Total apartment allocations</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Wholesale Discount</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <TrendingDown size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: '#10b981' }}>15% – 20%</div>
          <span className="visit-metric-foot">Below standard retail price</span>
        </div>

        <div className="visit-metric-card">
          <div className="visit-metric-top">
            <span className="visit-metric-label">Syndicate Desk</span>
            <div className="visit-metric-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
              <ShieldCheck size={18} />
            </div>
          </div>
          <div className="visit-metric-value" style={{ color: '#60a5fa', fontSize: '1.25rem' }}>Active</div>
          <span className="visit-metric-foot">Dedicated RERA legal advisor</span>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div style={{ padding: '4rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Clock size={32} style={{ animation: 'spin 2s linear infinite', margin: '0 auto 1rem', opacity: 0.6 }} />
          <div>Loading your registered bulk buying interests...</div>
        </div>
      ) : interests.length === 0 ? (
        <div style={{ padding: '4rem 1.5rem', textAlign: 'center', background: 'var(--bg-secondary)', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
          <Users size={48} color="var(--primary)" style={{ margin: '0 auto 1rem', opacity: 0.7 }} />
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>No Bulk Buying Interests Registered Yet</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 1.5rem', fontSize: '0.9rem' }}>
            When you browse luxury properties and choose <strong>Express Interest in Bulk Buying</strong>, your collective syndicate group will appear here with live group progress and wholesale pricing milestones.
          </p>
          <Link to="/properties" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '12px' }}>
            Browse Properties With Bulk Buying Discounts
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {interests.map((item) => (
            <div 
              key={item.id} 
              style={{ 
                background: 'var(--bg-secondary)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '16px', 
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.06)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
                      REF #{item.id}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Submitted on {new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {item.propertyTitle}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    📍 {item.propertyLocation || item.propertyCity || 'Prime Location'}
                  </div>
                </div>

                <div>
                  {getStatusBadge(item.status)}
                </div>
              </div>

              {/* Progress and Details Bar */}
              <div style={{ 
                background: 'var(--bg-main)', 
                borderRadius: '12px', 
                padding: '1rem 1.25rem', 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
                gap: '1rem',
                border: '1px solid var(--border-color)'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Units Requested</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.unitsInterested || 1} Unit(s)</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Financing Mode</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.financingMode || 'Bank Loan'}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Target Timeline</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.targetTimeline || '1-3 Months'}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Registered Phone</span>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>{item.userPhone}</strong>
                </div>
              </div>

              {/* Notes if any */}
              {item.notes && (
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.1)', padding: '0.75rem 1rem', borderRadius: '8px' }}>
                  <strong>Your Notes:</strong> {item.notes}
                </div>
              )}

              {/* Admin Feedback */}
              {item.adminNotes && (
                <div style={{ fontSize: '0.82rem', color: '#10b981', background: 'rgba(5, 150, 105, 0.08)', padding: '0.75rem 1rem', borderRadius: '8px', borderLeft: '3px solid #10b981' }}>
                  <strong>Syndicate Desk Update:</strong> {item.adminNotes}
                </div>
              )}

              {/* Action footer */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px dashed var(--border-color)', paddingTop: '0.85rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldCheck size={14} color="var(--primary)" /> Backed by Rentza Developer Escrow Agreement
                </span>
                <Link 
                  to={`/properties/${item.propertyId}`} 
                  style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'none' }}
                >
                  View Property <ExternalLink size={14} />
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}


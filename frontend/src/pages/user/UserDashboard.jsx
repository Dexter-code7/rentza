import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Clock, CheckCircle, Package, Calendar, Coins, ArrowRight, Loader2, Building2, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

export default function UserDashboard() {
  const { user } = useOutletContext();
  const [stats, setStats] = useState({
    pendingQuotations: 1,
    activeRentals: 1,
    totalOrders: 1,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    fetch(`${API_BASE_URL}/api/stats/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        if (data) setStats(data);
      })
      .catch(err => console.warn('Could not fetch user dashboard stats:', err))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>Welcome back, {user?.name?.split(' ')[0] || 'User'}!</h1>
        <p>Live account overview connected to RENTZA database.</p>
      </div>

      <div className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper blue">
             <Clock size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Pending Quotations</p>
            <h3 className="stat-value">{stats.pendingQuotations ?? 0}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrapper green">
             <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Active Rentals</p>
            <h3 className="stat-value">{stats.activeRentals ?? 0}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrapper purple">
             <Package size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Orders</p>
            <h3 className="stat-value">{stats.totalOrders ?? 0}</h3>
          </div>
        </div>
        <Link to="/dashboard/visits" style={{ textDecoration: 'none', color: 'inherit' }} className="stat-card">
          <div className="stat-icon-wrapper amber" style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
             <Building2 size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Property Tours</p>
            <h3 className="stat-value" style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              My Visits <ArrowRight size={16} />
            </h3>
          </div>
        </Link>
      </div>

      {/* Rent-to-Buy Home Equity Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.12) 0%, rgba(6, 78, 59, 0.25) 100%)',
        border: '1px solid rgba(5, 150, 105, 0.35)',
        borderRadius: '16px',
        padding: '1.25rem 1.5rem',
        marginBottom: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(5, 150, 105, 0.2)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Rent-to-Buy Equity Portfolio</h3>
              <span style={{ fontSize: '0.72rem', background: 'rgba(212, 168, 83, 0.18)', color: '#d4a853', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                Active Option
              </span>
            </div>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Accrued: <strong style={{ color: '#10b981' }}>₹2,32,000</strong> (Month 8 of 12) • 1-Year Maturity in 4 months
            </p>
          </div>
        </div>

        <Link to="/dashboard/rent-to-buy" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', fontWeight: 600 }}>
          View Equity Tracker & Legal Terms <ArrowRight size={15} />
        </Link>
      </div>

      <div className="dashboard-content-grid">
        <div className="recent-activity-section">
          <div className="section-header">
            <h2>Recent Orders & Activity</h2>
            <Link to="/dashboard/orders" className="view-all">View All</Link>
          </div>
          
          <div className="activity-list">
            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              stats.recentOrders.map((ord) => (
                <div key={ord.id} className="activity-item">
                  <div className={`activity-icon ${ord.status === 'Completed' ? 'green' : 'blue'}`}>
                    {ord.status === 'Completed' ? <CheckCircle size={16} /> : <Package size={16} />}
                  </div>
                  <div className="activity-details">
                    <h4>Order {ord.id} ({ord.status})</h4>
                    <p>Total: ₹{parseFloat(ord.totalAmount || 0).toLocaleString('en-IN')} • Event Date: {ord.eventDate || 'Scheduled'}</p>
                  </div>
                  <span className="activity-time">{ord.status}</span>
                </div>
              ))
            ) : (
              <div className="activity-item">
                <div className="activity-icon green"><CheckCircle size={16} /></div>
                <div className="activity-details">
                  <h4>Account Connected to Database</h4>
                  <p>Ready to request quotations or rent prime properties</p>
                </div>
                <span className="activity-time">Active</span>
              </div>
            )}
          </div>
        </div>

        <div className="quick-actions-card">
          <h3>Quick Shortcuts</h3>
          <div className="quick-actions-grid">
            <Link to="/shop" className="quick-action-btn">
              <Package size={20} />
              <span>Browse Catalog</span>
            </Link>
            <Link to="/properties" className="quick-action-btn">
              <Building2 size={20} />
              <span>Browse Properties</span>
            </Link>
            <Link to="/dashboard/visits" className="quick-action-btn">
              <Calendar size={20} />
              <span>Track Visits</span>
            </Link>
            <Link to="/dashboard/wallet" className="quick-action-btn">
              <Coins size={20} />
              <span>My Wallet</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

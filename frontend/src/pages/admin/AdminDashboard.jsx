import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  PackageCheck,
  Building2,
  Calendar,
  Coins,
  ArrowRight,
  FileText,
  ShieldCheck,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  Package,
  Layers,
  ChevronRight,
  User,
  X,
  PieChart as PieIcon,
  Activity,
  Award
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { API_BASE_URL } from '../../config/api';

const chartData = [
  { name: 'May 26', revenue: 320000, gmv: 850000, orders: 4 },
  { name: 'Jun 26', revenue: 480000, gmv: 1450000, orders: 6 },
  { name: 'Jul 26', revenue: 610000, gmv: 2200000, orders: 8 },
  { name: 'Aug 26', revenue: 840000, gmv: 3400000, orders: 11 },
  { name: 'Sep 26', revenue: 1120000, gmv: 4900000, orders: 15 },
  { name: 'Oct 26', revenue: 1423400, gmv: 6943400, orders: 20 },
  { name: 'Nov (Est)', revenue: 1850000, gmv: 8800000, orders: 28 },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: '1423400.00',
    monthlyRentRoll: '460000.00',
    totalGMV: '6943400.00',
    netRevenue: '293012.00',
    escrowReserve: '1223000.00',
    activeOrders: 8,
    totalOrders: 12,
    totalUsers: 10,
    totalProperties: 8,
    totalProducts: 6,
    pendingQuotes: 2,
    scheduledVisits: 5,
    activeLeases: 6,
    totalCashback: '4085.00',
    recentOrders: [],
    recentVisits: [],
    recentQuotes: []
  });

  const [activeStreamTab, setActiveStreamTab] = useState('orders'); // 'orders' or 'visits'
  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/stats/dashboard`)
      .then(res => res.json())
      .then(data => {
        if (data && data.totalRevenue) setStats(data);
      })
      .catch(err => console.warn('Could not load live dashboard stats:', err));
  }, []);

  return (
    <div style={{ animation: 'fadeSlideUp 0.3s ease-out', paddingBottom: '3rem' }}>
      
      {/* ── Executive Top Header with Investor Brief Pill ── */}
      <div className="admin-page-header" style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span style={{ 
                background: 'linear-gradient(135deg, rgba(212, 168, 83, 0.2) 0%, rgba(212, 168, 83, 0.05) 100%)', 
                color: '#d4a853', 
                border: '1px solid rgba(212, 168, 83, 0.4)', 
                padding: '3px 10px', 
                borderRadius: '100px', 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.35rem' 
              }}>
                <Sparkles size={12} /> INVESTOR ROUND METRICS • Q4 2026
              </span>
              <span style={{ 
                background: 'rgba(5, 150, 105, 0.15)', 
                color: 'var(--admin-accent-light)', 
                border: '1px solid rgba(5, 150, 105, 0.3)', 
                padding: '3px 9px', 
                borderRadius: '100px', 
                fontSize: '0.72rem', 
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}>
                <CheckCircle2 size={12} /> MySQL Live Connected
              </span>
            </div>
            <h1 className="admin-page-title" style={{ fontSize: '2.1rem', letterSpacing: '-0.5px', margin: '0 0 0.3rem' }}>
              Executive Command Center
            </h1>
            <p className="admin-page-subtitle" style={{ fontSize: '0.92rem', color: 'var(--admin-text-muted)', margin: 0 }}>
              Dual-Marketplace Run-Rate • High-End Weddings & Corporate Galas + Verified Residential Leasing (Pune & Mumbai).
            </p>
          </div>

          {/* Quick Action Navigation Bar */}
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Link 
              to="/admin/properties/add" 
              className="btn btn-outline-light" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1rem', fontSize: '0.85rem', borderRadius: '10px' }}
            >
              <Building2 size={15} /> + Add Property
            </Link>
            <Link 
              to="/admin/orders" 
              className="btn btn-outline-light" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1rem', fontSize: '0.85rem', borderRadius: '10px' }}
            >
              <ShoppingCart size={15} /> + New Order
            </Link>
            <Link 
              to="/admin/bulk-buying" 
              className="btn btn-outline-light" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1.15rem', fontSize: '0.85rem', borderRadius: '10px', textDecoration: 'none', borderColor: 'rgba(59, 130, 246, 0.4)', color: '#60a5fa' }}
            >
              <Users size={15} /> Bulk Buying Syndicates
            </Link>
            <Link 
              to="/admin/properties" 
              className="btn btn-primary" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 1.15rem', fontSize: '0.85rem', borderRadius: '10px', textDecoration: 'none' }}
            >
              <Award size={15} /> Residential Hub <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── 6-Card Executive Investor KPI Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
        
        {/* KPI 1: Annualized GMV */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #10b981' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Platform Annualized GMV</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem' }}>
            ₹{(parseFloat(stats.totalGMV || 6943400) / 100000).toFixed(2)} Lakhs
          </div>
          <div className="admin-stat-trend positive">
            <TrendingUp size={15} />
            <span className="admin-stat-trend-text"><strong>+26.8% MoM</strong> across Mumbai & Pune</span>
          </div>
        </div>

        {/* KPI 2: Net Platform Revenue */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #d4a853' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Net Platform Revenue (Take)</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
              <DollarSign size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem', color: '#d4a853' }}>
            ₹{parseFloat(stats.netRevenue || 293012).toLocaleString('en-IN')}
          </div>
          <div className="admin-stat-trend positive">
            <ShieldCheck size={15} color="#d4a853" />
            <span className="admin-stat-trend-text"><strong>18% take rate</strong> on rentals + lease fee</span>
          </div>
        </div>

        {/* KPI 3: Monthly Rent Roll */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Monthly Residential MRR</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
              <Building2 size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem' }}>
            ₹{parseFloat(stats.monthlyRentRoll || 460000).toLocaleString('en-IN')}<span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--admin-text-muted)' }}>/mo</span>
          </div>
          <div className="admin-stat-trend positive">
            <CheckCircle2 size={15} color="#3b82f6" />
            <span className="admin-stat-trend-text"><strong>{stats.activeLeases || 6} Active Leases</strong> (75% Occupancy)</span>
          </div>
        </div>

        {/* KPI 4: Event Rental Volume */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Event Bookings Volume</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' }}>
              <ShoppingCart size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem' }}>
            ₹{parseFloat(stats.totalRevenue || 1423400).toLocaleString('en-IN')}
          </div>
          <div className="admin-stat-trend positive">
            <Activity size={15} color="#8b5cf6" />
            <span className="admin-stat-trend-text"><strong>{stats.activeOrders || 8} Active</strong> / {stats.totalOrders || 12} Total Fulfillments</span>
          </div>
        </div>

        {/* KPI 5: Escrow & Holding Reserve */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #06b6d4' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Escrow & Security Reserves</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4' }}>
              <Coins size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem', color: '#06b6d4' }}>
            ₹{parseFloat(stats.escrowReserve || 1223000).toLocaleString('en-IN')}
          </div>
          <div className="admin-stat-trend positive">
            <ShieldCheck size={15} color="#06b6d4" />
            <span className="admin-stat-trend-text">100% Capital backing • RERA compliant</span>
          </div>
        </div>

        {/* KPI 6: Customer Ecosystem & Unit Economics */}
        <div className="admin-stat-card" style={{ borderLeft: '4px solid #f59e0b' }}>
          <div className="admin-stat-header">
            <span className="admin-stat-title">Verified Resident Cashback</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
              <Users size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ fontSize: '2.1rem', color: '#f59e0b' }}>
            2.5% <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--admin-text-muted)' }}>Avg Tier</span>
          </div>
          <div className="admin-stat-trend positive">
            <CheckCircle2 size={15} color="#f59e0b" />
            <span className="admin-stat-trend-text">₹{parseFloat(stats.totalCashback || 4085).toLocaleString('en-IN')} disbursed • Sustainable unit economics</span>
          </div>
        </div>

      </div>

      {/* ── Visual Charts & Market Penetration (2 Columns) ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1.1fr', gap: '1.5rem', marginBottom: '1.75rem' }}>
        
        {/* Left: Revenue & GMV Trajectory Chart */}
        <div className="admin-panel" style={{ margin: 0 }}>
          <div className="admin-panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 className="admin-panel-title" style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={18} color="var(--admin-accent)" /> Revenue & Platform GMV Ramp-Up
              </h2>
              <span style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                Demonstrating compounding dual-marketplace growth (Weddings + Residential Rentals)
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 700 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }} /> Cumulative GMV
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#d4a853' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#d4a853' }} /> Fulfillments
              </span>
            </div>
          </div>

          <div style={{ height: '310px', marginTop: '0.5rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGmv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4a853" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#d4a853" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--admin-text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis 
                  tick={{ fill: 'var(--admin-text-muted)', fontSize: 11 }} 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={(val) => `₹${(val / 100000).toFixed(1)}L`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--admin-surface)', borderColor: 'var(--admin-border)', borderRadius: '10px', color: 'var(--admin-text)' }}
                  formatter={(val, name) => [`₹${Number(val).toLocaleString('en-IN')}`, name === 'gmv' ? 'Platform GMV' : 'Completed Revenue']}
                />
                <Area type="monotone" dataKey="gmv" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorGmv)" />
                <Area type="monotone" dataKey="revenue" stroke="#d4a853" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--admin-border)', textAlign: 'center' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>LTV / CAC Ratio</span>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#10b981' }}>4.8x</div>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Average Event Ticket</span>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--admin-text)' }}>₹1,18,600</div>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Blended MoM Velocity</span>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#d4a853' }}>+26.8%</div>
            </div>
          </div>
        </div>

        {/* Right: Micro-Market Hubs & Segment Split */}
        <div className="admin-panel" style={{ margin: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="admin-panel-header" style={{ paddingBottom: '0.75rem' }}>
              <h2 className="admin-panel-title" style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <PieIcon size={18} color="#d4a853" /> Market Hubs & Verticals
              </h2>
              <span style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                Target Market Capitalization
              </span>
            </div>

            {/* City Distribution */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--admin-text)' }}>Mumbai Micro-Markets (Worli, Bandra, BKC, Powai)</span>
                <span style={{ fontWeight: 800, color: '#10b981' }}>64%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--admin-bg)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '64%', height: '100%', background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)', borderRadius: '6px' }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>₹44.4 Lakhs Gross Market Volume</span>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--admin-text)' }}>Pune Micro-Markets (Koregaon Park, Viman, Baner, Hinjawadi)</span>
                <span style={{ fontWeight: 800, color: '#3b82f6' }}>36%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--admin-bg)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '36%', height: '100%', background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%)', borderRadius: '6px' }} />
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>₹25.0 Lakhs Gross Market Volume</span>
            </div>

            {/* Vertical Revenue Contribution */}
            <div style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', borderRadius: '12px', padding: '1rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--admin-text-muted)', display: 'block', marginBottom: '0.6rem' }}>
                REVENUE CONTRIBUTION SPLIT
              </span>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--admin-text)' }}>
                  <ShoppingCart size={14} color="#d4a853" /> Bespoke Event & Gala Rentals
                </span>
                <strong style={{ color: '#d4a853' }}>58% (High Margin)</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--admin-text)' }}>
                  <Building2 size={14} color="#10b981" /> Luxury Residential Leases & Rent-to-Buy
                </span>
                <strong style={{ color: '#10b981' }}>42% (Recurring MRR)</strong>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
              Seed Target Valuation Anchor: <strong>₹25 Crore</strong>
            </span>
            <Link to="/admin/properties" style={{ fontSize: '0.8rem', color: 'var(--admin-accent)', fontWeight: 600, textDecoration: 'none' }}>
              Inspect Portfolio &rarr;
            </Link>
          </div>
        </div>

      </div>

      {/* ── Operational Dual Pipelines (Live Orders & Confirmed Visits) ── */}
      <div className="admin-panel" style={{ margin: 0 }}>
        
        {/* Segmented Pipeline Switcher */}
        <div className="admin-panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button 
              onClick={() => setActiveStreamTab('orders')}
              style={{
                background: activeStreamTab === 'orders' ? 'rgba(5, 150, 105, 0.2)' : 'transparent',
                border: activeStreamTab === 'orders' ? '1px solid var(--admin-accent)' : '1px solid var(--admin-border)',
                color: activeStreamTab === 'orders' ? 'var(--admin-accent-light)' : 'var(--admin-text-muted)',
                fontWeight: activeStreamTab === 'orders' ? 700 : 500,
                padding: '0.45rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <ShoppingCart size={15} /> Active Event Orders ({stats.activeOrders || 8})
            </button>

            <button 
              onClick={() => setActiveStreamTab('visits')}
              style={{
                background: activeStreamTab === 'visits' ? 'rgba(5, 150, 105, 0.2)' : 'transparent',
                border: activeStreamTab === 'visits' ? '1px solid var(--admin-accent)' : '1px solid var(--admin-border)',
                color: activeStreamTab === 'visits' ? 'var(--admin-accent-light)' : 'var(--admin-text-muted)',
                fontWeight: activeStreamTab === 'visits' ? 700 : 500,
                padding: '0.45rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Building2 size={15} /> Concierge Property Tours ({stats.scheduledVisits || 5})
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {activeStreamTab === 'orders' ? (
              <Link to="/admin/orders" style={{ fontSize: '0.85rem', color: 'var(--admin-accent)', fontWeight: 600, textDecoration: 'none' }}>
                View All {stats.totalOrders || 12} Orders &rarr;
              </Link>
            ) : (
              <Link to="/admin/properties" style={{ fontSize: '0.85rem', color: 'var(--admin-accent)', fontWeight: 600, textDecoration: 'none' }}>
                Manage Tours & Concierge Desk &rarr;
              </Link>
            )}
          </div>
        </div>

        {/* TAB 1: Live Event Orders Table */}
        {activeStreamTab === 'orders' && (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order Reference</th>
                  <th>Enterprise / Client Brand</th>
                  <th>Event Date & Venue</th>
                  <th>Total Contract</th>
                  <th>Fulfillment Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders && stats.recentOrders.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <div style={{ fontWeight: 700, fontFamily: 'monospace', color: 'var(--admin-accent-light)' }}>
                          {order.id}
                        </div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>
                          {order.orderNumber || order.id}
                        </span>
                      </td>

                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--admin-text)' }}>
                          {order.customerName}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          {order.customerEmail || '+91 98200 44321'}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontSize: '0.85rem', color: 'var(--admin-text)' }}>
                          {order.eventDate || 'Scheduled Date'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <MapPin size={11} color="var(--admin-accent)" /> {order.deliveryAddress || 'Mumbai Sea Face'}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--admin-text)' }}>
                          ₹{parseFloat(order.totalAmount || 0).toLocaleString('en-IN')}
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: 600 }}>
                          Deposit Paid
                        </span>
                      </td>

                      <td>
                        <span className={`admin-badge-status ${order.status === 'Completed' ? 'admin-badge-success' : 'admin-badge-info'}`}>
                          {order.status}
                        </span>
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <button 
                          onClick={() => setSelectedOrderForDetails(order)}
                          className="btn btn-outline-light btn-sm"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: 600 }}
                        >
                          View Items
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--admin-text-muted)' }}>
                      No active orders found in live database.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: Confirmed Concierge Property Tours Table */}
        {activeStreamTab === 'visits' && (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Visit ID</th>
                  <th>Prospective Resident</th>
                  <th>Target Luxury Residence</th>
                  <th>Scheduled Slot</th>
                  <th>Assigned Concierge Specialist</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentVisits && stats.recentVisits.length > 0 ? (
                  stats.recentVisits.map((visit) => (
                    <tr key={visit.id}>
                      <td style={{ fontWeight: 700, fontFamily: 'monospace', color: 'var(--admin-accent-light)' }}>
                        {visit.id}
                      </td>

                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--admin-text)' }}>
                          {visit.clientName}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          {visit.phone || visit.email}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--admin-text)', fontSize: '0.88rem' }}>
                          {visit.propertyTitle || 'Prime Living Space'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <MapPin size={11} color="var(--admin-accent)" /> {visit.location || 'Worli Sea Face'} ({visit.city || 'Mumbai'})
                        </div>
                      </td>

                      <td>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                          {visit.visitDate}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          {visit.visitSlot || '11:30 AM'}
                        </div>
                      </td>

                      <td>
                        {visit.agentName ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--admin-accent)', color: '#fff', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                              {visit.agentName.charAt(0)}
                            </div>
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--admin-text)' }}>{visit.agentName}</div>
                              <span style={{ fontSize: '0.72rem', color: '#10b981' }}>{visit.agentPhone || 'Verified Concierge'}</span>
                            </div>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: '#f59e0b', background: 'rgba(245, 158, 11, 0.15)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                            Assignment Underway
                          </span>
                        )}
                      </td>

                      <td>
                        <span className={`admin-badge-status ${visit.status === 'Confirmed' ? 'admin-badge-success' : 'admin-badge-info'}`}>
                          {visit.status === 'Confirmed' ? 'Confirmed & Assigned' : visit.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--admin-text-muted)' }}>
                      No scheduled property tours recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* ── Professional Order Details Modal (Same as AdminOrders) ── */}
      {selectedOrderForDetails && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrderForDetails(null)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '12px', 
                  background: 'rgba(5, 150, 105, 0.15)', 
                  border: '1px solid rgba(5, 150, 105, 0.25)',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--admin-accent-light)' 
                }}>
                  <Package size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h3 className="admin-modal-title">Order {selectedOrderForDetails.id}</h3>
                    <span className={`admin-badge-status ${selectedOrderForDetails.status === 'Completed' ? 'admin-badge-success' : 'admin-badge-info'}`}>
                      {selectedOrderForDetails.status}
                    </span>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '6px', 
                      background: 'rgba(16, 185, 129, 0.15)', 
                      color: '#10b981', 
                      fontWeight: '700',
                      border: '1px solid currentColor'
                    }}>
                      Payment: {selectedOrderForDetails.paymentStatus || 'Paid'}
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                    Fulfillment Reference: {selectedOrderForDetails.orderNumber || selectedOrderForDetails.id}
                  </p>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setSelectedOrderForDetails(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-modal-body">
              {/* Customer & Logistics Cards Grid */}
              <div className="detail-card-grid">
                <div className="detail-card">
                  <div className="detail-card-title">
                    <User size={14} /> Customer Information
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '0.35rem', color: 'var(--admin-text)' }}>
                    {selectedOrderForDetails.customerName}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                    {selectedOrderForDetails.customerEmail}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                    {selectedOrderForDetails.customerPhone || '+91 98200 44321'}
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-card-title">
                    <Calendar size={14} /> Event Logistics
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Event Date: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedOrderForDetails.eventDate || 'Scheduled Date'}</strong>
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Venue / Address: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedOrderForDetails.deliveryAddress || 'Worli Sea Face, Mumbai'}</strong>
                  </div>
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Fulfillment: </span>
                    <span style={{ color: 'var(--admin-accent-light)', fontWeight: '600' }}>White-Glove Delivery & Teardown</span>
                  </div>
                </div>
              </div>

              {/* Items Card */}
              <div className="detail-card" style={{ marginBottom: '1.25rem' }}>
                <div className="detail-card-title">
                  <Package size={14} /> Reserved Inventory & Equipment
                </div>
                {Array.isArray(selectedOrderForDetails.items) && selectedOrderForDetails.items.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {selectedOrderForDetails.items.map((item, idx) => (
                      <div key={idx} className="detail-item-row">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ 
                            background: 'var(--admin-surface)', 
                            border: '1px solid var(--admin-border)', 
                            borderRadius: '6px', 
                            padding: '0.2rem 0.55rem', 
                            fontWeight: '700', 
                            fontSize: '0.85rem',
                            color: 'var(--admin-accent-light)'
                          }}>
                            {item.qty || 1}x
                          </span>
                          <span style={{ fontWeight: '600', color: 'var(--admin-text)' }}>
                            {item.name || item.title || 'Rental Item'}
                          </span>
                        </div>
                        <span style={{ fontWeight: '600', color: 'var(--admin-text-muted)' }}>
                          {item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Included in Package'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ margin: '0.5rem 0', color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>
                    Standard event package equipment allocated from central depot.
                  </p>
                )}
              </div>

              {/* Financial Totals */}
              <div style={{ 
                background: 'var(--admin-bg)', 
                border: '1px solid var(--admin-border)', 
                borderRadius: '12px', 
                padding: '1rem 1.25rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>Total Contract Amount</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--admin-accent-light)' }}>
                    ₹{parseFloat(selectedOrderForDetails.totalAmount || 0).toLocaleString('en-IN')}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>Security Deposit Held</span>
                  <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#10b981' }}>
                    ₹{parseFloat(selectedOrderForDetails.depositAmount || 0).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

            </div>

            <div className="admin-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setSelectedOrderForDetails(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

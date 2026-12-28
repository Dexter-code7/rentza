import { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  TrendingDown, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Clock, 
  BadgeCheck, 
  AlertCircle, 
  Search, 
  Filter, 
  Eye, 
  X, 
  Sparkles, 
  ExternalLink,
  MessageCircle,
  FileCheck,
  ArrowUpRight
} from 'lucide-react';
import { bulkBuyingService } from '../../services/bulkBuyingService';

export default function AdminBulkBuying() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ stats: {}, syndicates: [], allInterests: [] });
  const [selectedPropertySyndicate, setSelectedPropertySyndicate] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('syndicates'); // 'syndicates' or 'allBuyers'
  
  // Status editing state inside modal
  const [editingInterestId, setEditingInterestId] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editAdminNotes, setEditAdminNotes] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await bulkBuyingService.getAdminSummary();
      setData(res);
      // If modal is open, refresh selected syndicate
      if (selectedPropertySyndicate) {
        const updated = res.syndicates.find(s => s.property.id === selectedPropertySyndicate.property.id);
        if (updated) setSelectedPropertySyndicate(updated);
      }
    } catch (err) {
      console.error('Error loading admin bulk buying data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (id) => {
    try {
      setSavingStatus(true);
      await bulkBuyingService.updateStatus(id, editStatus, editAdminNotes);
      setSaveSuccessMsg('Status and notes updated successfully!');
      setTimeout(() => setSaveSuccessMsg(''), 3000);
      setEditingInterestId(null);
      await loadData();
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    } finally {
      setSavingStatus(false);
    }
  };

  const filteredSyndicates = (data.syndicates || []).filter(s => {
    const term = searchTerm.toLowerCase();
    const title = (s.property?.title || '').toLowerCase();
    const loc = (s.property?.location || '').toLowerCase();
    const city = (s.property?.city || '').toLowerCase();
    return title.includes(term) || loc.includes(term) || city.includes(term);
  });

  const filteredBuyers = (data.allInterests || []).filter(b => {
    const term = searchTerm.toLowerCase();
    const name = (b.userName || '').toLowerCase();
    const email = (b.userEmail || '').toLowerCase();
    const phone = (b.userPhone || '').toLowerCase();
    const prop = (b.propertyTitle || '').toLowerCase();
    return name.includes(term) || email.includes(term) || phone.includes(term) || prop.includes(term);
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Group Assembled':
        return <span style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(5, 150, 105, 0.2)', color: '#10b981', display: 'inline-flex', alignItems: 'center', gap: '3px' }}><CheckCircle2 size={12} /> Group Assembled</span>;
      case 'LOI Signed':
        return <span style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(212, 168, 83, 0.2)', color: '#d4a853', display: 'inline-flex', alignItems: 'center', gap: '3px' }}><BadgeCheck size={12} /> LOI Signed</span>;
      case 'Contacted':
        return <span style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', display: 'inline-flex', alignItems: 'center', gap: '3px' }}><Phone size={12} /> Contacted</span>;
      case 'Closed':
        return <span style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(16, 185, 129, 0.25)', color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: '3px' }}><FileCheck size={12} /> Closed</span>;
      default:
        return <span style={{ padding: '3px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '3px' }}><Clock size={12} /> Pending Review</span>;
    }
  };

  return (
    <div className="admin-page">
      
      {/* Top Header */}
      <div className="admin-page-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '3px 10px', borderRadius: '100px', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.4rem' }}>
            <Sparkles size={13} /> WHOLESALE PROPTECH PIPELINE
          </div>
          <h1 className="admin-page-title" style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>Property Bulk Buying Syndicates</h1>
          <p className="admin-page-subtitle" style={{ margin: '0.35rem 0 0', color: 'var(--admin-text-muted)', fontSize: '0.88rem' }}>
            Track investor and tenant group-buying demand across residential properties, inspect interested buyers, and coordinate 15%–25% builder tranche discounts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            type="button" 
            onClick={loadData} 
            className="btn btn-outline-light"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 1.1rem', fontSize: '0.85rem' }}
          >
            Refresh Pipeline
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="admin-grid-4" style={{ marginBottom: '1.75rem' }}>
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Active Syndicates</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853' }}>
              <Building2 size={20} />
            </div>
          </div>
          <div className="admin-stat-value">{data.stats?.totalActiveSyndicates || 0}</div>
          <div className="admin-stat-trend">
            <span className="admin-stat-trend-text">Properties with registered interest</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Interested Buyers</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(5, 150, 105, 0.15)', color: 'var(--admin-accent)' }}>
              <Users size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ color: 'var(--admin-accent-light)' }}>
            {data.stats?.totalInterestedBuyers || 0}
          </div>
          <div className="admin-stat-trend">
            <span className="admin-stat-trend-text">HNW investors & resident buyers</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Units in Demand</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
              <Sparkles size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ color: '#60a5fa' }}>
            {data.stats?.totalUnitsRequested || 0}
          </div>
          <div className="admin-stat-trend">
            <span className="admin-stat-trend-text">Cumulative apartments requested</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Wholesale Discount Target</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
              <TrendingDown size={20} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ color: '#10b981' }}>
            {data.stats?.averageDiscount || '18.5%'}
          </div>
          <div className="admin-stat-trend">
            <span className="admin-stat-trend-text">Direct builder discount tranche</span>
          </div>
        </div>
      </div>

      {/* Filter and Tab Navigation Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--admin-surface)', padding: '4px', borderRadius: '10px', border: '1px solid var(--admin-border)' }}>
          <button 
            type="button" 
            onClick={() => setActiveTab('syndicates')}
            style={{ 
              padding: '0.5rem 1.1rem', 
              borderRadius: '8px', 
              border: 'none', 
              fontSize: '0.85rem', 
              fontWeight: activeTab === 'syndicates' ? 700 : 500,
              background: activeTab === 'syndicates' ? 'var(--admin-accent)' : 'transparent',
              color: activeTab === 'syndicates' ? '#fff' : 'var(--admin-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Building2 size={15} /> Syndicates by Property ({filteredSyndicates.length})
          </button>
          <button 
            type="button" 
            onClick={() => setActiveTab('allBuyers')}
            style={{ 
              padding: '0.5rem 1.1rem', 
              borderRadius: '8px', 
              border: 'none', 
              fontSize: '0.85rem', 
              fontWeight: activeTab === 'allBuyers' ? 700 : 500,
              background: activeTab === 'allBuyers' ? 'var(--admin-accent)' : 'transparent',
              color: activeTab === 'allBuyers' ? '#fff' : 'var(--admin-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Users size={15} /> All Registered Buyers ({filteredBuyers.length})
          </button>
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--admin-text-muted)' }} />
          <input 
            type="text" 
            className="admin-input" 
            placeholder="Search property, buyer, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '2.3rem', width: '100%', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      {/* Tab 1: Syndicates by Property */}
      {activeTab === 'syndicates' && (
        <div className="admin-panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property Details</th>
                  <th>City / Market</th>
                  <th>Interested Buyers</th>
                  <th>Demand vs Target</th>
                  <th>Wholesale Discount</th>
                  <th>Syndicate Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                      <Clock size={28} style={{ animation: 'spin 2s linear infinite', margin: '0 auto 0.5rem', opacity: 0.6 }} />
                      <div>Loading bulk buying syndicates...</div>
                    </td>
                  </tr>
                ) : filteredSyndicates.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
                      No property syndicates matching search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredSyndicates.map((item) => {
                    const target = item.targetUnits || 10;
                    const unitsReq = item.totalUnitsRequested || 0;
                    const percent = Math.min(100, Math.round((unitsReq / target) * 100));
                    const hasInterest = item.totalInterestedUsers > 0;

                    return (
                      <tr key={item.property.id}>
                        <td>
                          <div style={{ fontWeight: 700, color: 'var(--admin-text)' }}>
                            {item.property.title}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                            ID: {item.property.id} • {item.property.location || item.property.city}
                          </div>
                        </td>

                        <td>
                          <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                            {item.property.city || 'Mumbai / Pune'}
                          </span>
                        </td>

                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: 32, height: 32, borderRadius: '8px', background: hasInterest ? 'rgba(5, 150, 105, 0.2)' : 'rgba(255,255,255,0.05)', color: hasInterest ? 'var(--admin-accent-light)' : 'var(--admin-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                              {item.totalInterestedUsers}
                            </div>
                            <span style={{ fontSize: '0.85rem', color: hasInterest ? 'var(--admin-text)' : 'var(--admin-text-muted)' }}>
                              {item.totalInterestedUsers === 1 ? '1 Buyer' : `${item.totalInterestedUsers} Buyers`}
                            </span>
                          </div>
                        </td>

                        <td>
                          <div style={{ minWidth: '160px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.25rem' }}>
                              <strong style={{ color: percent >= 50 ? '#10b981' : '#d4a853' }}>{unitsReq} Units Req.</strong>
                              <span style={{ color: 'var(--admin-text-muted)' }}>Target: {target} Units</span>
                            </div>
                            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                              <div style={{ width: `${percent}%`, height: '100%', background: percent >= 70 ? '#10b981' : 'linear-gradient(90deg, #d4a853, #10b981)', borderRadius: '3px', transition: 'width 0.4s ease' }} />
                            </div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted)', marginTop: '2px' }}>
                              {percent}% to tranche milestone
                            </div>
                          </div>
                        </td>

                        <td>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#10b981' }}>
                            {item.discountPercentage || 18}% OFF
                          </span>
                          <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>Direct Builder Tier</div>
                        </td>

                        <td>
                          {hasInterest ? (
                            percent >= 80 ? (
                              <span style={{ fontSize: '0.72rem', background: 'rgba(5, 150, 105, 0.2)', color: '#10b981', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                                High Demand
                              </span>
                            ) : (
                              <span style={{ fontSize: '0.72rem', background: 'rgba(212, 168, 83, 0.2)', color: '#d4a853', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                                Pooling Demand
                              </span>
                            )
                          ) : (
                            <span style={{ fontSize: '0.72rem', background: 'rgba(255,255,255,0.05)', color: 'var(--admin-text-muted)', padding: '3px 8px', borderRadius: '4px' }}>
                              Open for Leads
                            </span>
                          )}
                        </td>

                        <td style={{ textAlign: 'right' }}>
                          <button 
                            type="button"
                            onClick={() => setSelectedPropertySyndicate(item)}
                            className="btn btn-outline-light"
                            style={{ 
                              padding: '0.45rem 0.85rem', 
                              fontSize: '0.8rem', 
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              borderColor: hasInterest ? 'var(--admin-accent)' : 'var(--admin-border)',
                              color: hasInterest ? 'var(--admin-accent-light)' : 'var(--admin-text-muted)'
                            }}
                          >
                            <Eye size={14} /> View Interested Buyers ({item.totalInterestedUsers})
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: All Registered Buyers */}
      {activeTab === 'allBuyers' && (
        <div className="admin-panel" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Buyer Name</th>
                  <th>Contact Info</th>
                  <th>Target Property</th>
                  <th>Units & Budget</th>
                  <th>Financing & Timeline</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBuyers.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
                      No buyer registrations found.
                    </td>
                  </tr>
                ) : (
                  filteredBuyers.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--admin-text)' }}>{b.userName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          ID: #{b.id} • {new Date(b.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontSize: '0.82rem' }}>
                          <a href={`tel:${b.userPhone}`} style={{ color: 'var(--admin-text)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Phone size={12} color="var(--admin-accent)" /> {b.userPhone}
                          </a>
                          <a href={`mailto:${b.userEmail}`} style={{ color: 'var(--admin-text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '2px' }}>
                            <Mail size={12} /> {b.userEmail}
                          </a>
                        </div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{b.propertyTitle}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{b.propertyLocation || b.propertyCity}</div>
                      </td>

                      <td>
                        <div style={{ fontWeight: 700, color: 'var(--admin-text)', fontSize: '0.85rem' }}>
                          {b.unitsInterested || 1} Unit(s)
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          {b.budgetBracket || 'Standard Allocation'}
                        </div>
                      </td>

                      <td>
                        <div style={{ fontSize: '0.82rem' }}>{b.financingMode || 'Bank Loan'}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>{b.targetTimeline}</div>
                      </td>

                      <td>
                        {getStatusBadge(b.status)}
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                          <a 
                            href={`https://wa.me/${(b.userPhone || '').replace(/[^0-9]/g, '')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-outline-light" 
                            style={{ padding: '4px 8px', fontSize: '0.75rem', color: '#10b981', borderColor: 'rgba(16,185,129,0.3)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle size={13} /> WhatsApp
                          </a>
                          <button 
                            type="button"
                            onClick={() => {
                              // Find parent syndicate and open modal with this user focused
                              const synd = data.syndicates.find(s => s.property.id === b.propertyId) || {
                                property: { id: b.propertyId, title: b.propertyTitle },
                                interests: [b]
                              };
                              setSelectedPropertySyndicate(synd);
                              setEditingInterestId(b.id);
                              setEditStatus(b.status);
                              setEditAdminNotes(b.adminNotes || '');
                            }}
                            className="btn btn-outline-light"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          >
                            Manage
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspect Interested Buyers Modal */}
      {selectedPropertySyndicate && (
        <div className="admin-modal-overlay">
          <div className="admin-modal admin-modal-lg" style={{ maxWidth: '820px' }}>
            
            {/* Header */}
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(212, 168, 83, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4a853' }}>
                  <Users size={22} />
                </div>
                <div>
                  <h3 className="admin-modal-title" style={{ margin: 0, fontSize: '1.25rem' }}>
                    Interested Bulk Buyers: {selectedPropertySyndicate.property.title}
                  </h3>
                  <div className="admin-modal-subtitle" style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted)' }}>
                    {selectedPropertySyndicate.interests.length} registered buyer(s) • Total Demand: {selectedPropertySyndicate.totalUnitsRequested || selectedPropertySyndicate.interests.reduce((a,c) => a + (c.unitsInterested||1), 0)} Units (Target: {selectedPropertySyndicate.targetUnits || 10})
                  </div>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setSelectedPropertySyndicate(null)}>
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="admin-modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              
              {saveSuccessMsg && (
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(5, 150, 105, 0.15)', border: '1px solid #10b981', color: '#10b981', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} /> {saveSuccessMsg}
                </div>
              )}

              {selectedPropertySyndicate.interests.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--admin-text-muted)' }}>
                  <Users size={40} style={{ margin: '0 auto 0.75rem', opacity: 0.5 }} />
                  <p>No buyers have expressed interest in this property yet.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {selectedPropertySyndicate.interests.map((buyer) => {
                    const isEditing = editingInterestId === buyer.id;

                    return (
                      <div 
                        key={buyer.id}
                        style={{ 
                          background: 'var(--admin-bg)', 
                          border: isEditing ? '1px solid var(--admin-accent)' : '1px solid var(--admin-border)', 
                          borderRadius: '12px', 
                          padding: '1.25rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.75rem',
                          transition: 'border-color 0.2s ease'
                        }}
                      >
                        {/* Top Info */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <strong style={{ fontSize: '1rem', color: 'var(--admin-text)' }}>{buyer.userName}</strong>
                              <span style={{ fontSize: '0.72rem', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                                #{buyer.id}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', marginTop: '2px' }}>
                              Submitted on {new Date(buyer.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {getStatusBadge(buyer.status)}
                            {!isEditing && (
                              <button 
                                type="button"
                                onClick={() => {
                                  setEditingInterestId(buyer.id);
                                  setEditStatus(buyer.status);
                                  setEditAdminNotes(buyer.adminNotes || '');
                                }}
                                className="btn btn-outline-light"
                                style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                              >
                                Edit Status
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Contact & Units Bar */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', background: 'rgba(0,0,0,0.1)', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.82rem' }}>
                          <div>
                            <span style={{ color: 'var(--admin-text-muted)', display: 'block', fontSize: '0.72rem' }}>Phone</span>
                            <a href={`tel:${buyer.userPhone}`} style={{ color: 'var(--admin-text)', fontWeight: 600, textDecoration: 'none' }}>
                              {buyer.userPhone}
                            </a>
                          </div>
                          <div>
                            <span style={{ color: 'var(--admin-text-muted)', display: 'block', fontSize: '0.72rem' }}>Email</span>
                            <a href={`mailto:${buyer.userEmail}`} style={{ color: 'var(--admin-text)', fontWeight: 600, textDecoration: 'none' }}>
                              {buyer.userEmail}
                            </a>
                          </div>
                          <div>
                            <span style={{ color: 'var(--admin-text-muted)', display: 'block', fontSize: '0.72rem' }}>Units Desired</span>
                            <strong style={{ color: '#10b981' }}>{buyer.unitsInterested || 1} Unit(s)</strong>
                          </div>
                          <div>
                            <span style={{ color: 'var(--admin-text-muted)', display: 'block', fontSize: '0.72rem' }}>Budget Bracket</span>
                            <strong>{buyer.budgetBracket || 'Standard Allocation'}</strong>
                          </div>
                        </div>

                        {/* Financing & Timeline */}
                        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.8rem', color: 'var(--admin-text-muted)', flexWrap: 'wrap' }}>
                          <div><strong>Financing:</strong> {buyer.financingMode || 'Bank Loan'}</div>
                          <div><strong>Timeline:</strong> {buyer.targetTimeline || '1-3 Months'}</div>
                        </div>

                        {/* Buyer Notes */}
                        {buyer.notes && (
                          <div style={{ fontSize: '0.82rem', background: 'rgba(255,255,255,0.03)', padding: '0.6rem 0.85rem', borderRadius: '6px', borderLeft: '3px solid var(--admin-border)' }}>
                            <span style={{ color: 'var(--admin-text-muted)' }}>Buyer Notes:</span> {buyer.notes}
                          </div>
                        )}

                        {/* Existing Admin Notes */}
                        {buyer.adminNotes && !isEditing && (
                          <div style={{ fontSize: '0.82rem', background: 'rgba(5, 150, 105, 0.08)', padding: '0.6rem 0.85rem', borderRadius: '6px', borderLeft: '3px solid #10b981', color: '#10b981' }}>
                            <span>Internal Followup:</span> {buyer.adminNotes}
                          </div>
                        )}

                        {/* Status Editing Drawer */}
                        {isEditing && (
                          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--admin-border)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.75rem' }}>
                              <div className="admin-form-group" style={{ margin: 0 }}>
                                <label className="admin-form-label" style={{ fontSize: '0.75rem' }}>Update Status</label>
                                <select 
                                  className="admin-input" 
                                  value={editStatus}
                                  onChange={(e) => setEditStatus(e.target.value)}
                                  style={{ fontSize: '0.85rem', fontWeight: 600 }}
                                >
                                  <option value="Pending Review">Pending Review</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Group Assembled">Group Assembled</option>
                                  <option value="LOI Signed">LOI Signed</option>
                                  <option value="Closed">Closed</option>
                                </select>
                              </div>

                              <div className="admin-form-group" style={{ margin: 0 }}>
                                <label className="admin-form-label" style={{ fontSize: '0.75rem' }}>Internal Operations Notes</label>
                                <input 
                                  type="text" 
                                  className="admin-input"
                                  placeholder="e.g., Spoke with buyer, LOI drafted, meeting on site this Friday."
                                  value={editAdminNotes}
                                  onChange={(e) => setEditAdminNotes(e.target.value)}
                                  style={{ fontSize: '0.85rem' }}
                                />
                              </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                              <button 
                                type="button"
                                onClick={() => setEditingInterestId(null)}
                                className="btn btn-outline-light"
                                style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                              >
                                Cancel
                              </button>
                              <button 
                                type="button"
                                disabled={savingStatus}
                                onClick={() => handleUpdateStatus(buyer.id)}
                                className="btn btn-primary"
                                style={{ padding: '4px 12px', fontSize: '0.78rem' }}
                              >
                                {savingStatus ? 'Saving...' : 'Save Status Update'}
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Quick Action Buttons */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px dashed var(--admin-border)', paddingTop: '0.6rem' }}>
                          <a 
                            href={`https://wa.me/${(buyer.userPhone || '').replace(/[^0-9]/g, '')}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-outline-light" 
                            style={{ padding: '4px 10px', fontSize: '0.75rem', color: '#10b981', borderColor: 'rgba(16,185,129,0.3)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <MessageCircle size={13} /> Message on WhatsApp
                          </a>
                          <a 
                            href={`tel:${buyer.userPhone}`}
                            className="btn btn-outline-light" 
                            style={{ padding: '4px 10px', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <Phone size={13} /> Direct Call
                          </a>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="admin-modal-footer">
              <button type="button" className="btn btn-outline-light" onClick={() => setSelectedPropertySyndicate(null)}>
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}


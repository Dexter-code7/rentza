import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Send, 
  FileText, 
  Plus, 
  X, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  User, 
  Calendar, 
  MapPin, 
  Printer, 
  Check, 
  Coins, 
  Package 
} from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminQuotations = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [notification, setNotification] = useState(null);

  // Modals state
  const [selectedQuoteForDetails, setSelectedQuoteForDetails] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: 'user@rentza.com',
    clientPhone: '+91 98200 44321',
    employeeName: 'Neha Gupta',
    eventTitle: 'Wedding Stage & Canopy Setup',
    eventDate: '2026-11-28',
    eventLocation: 'Worli Sea Face, Mumbai',
    expectedValue: '45000',
    status: 'Pending Review',
    notes: 'Quotation drafted from sales inquiry.'
  });

  const fetchQuotes = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/quotations`);
      if (res.ok) {
        const data = await res.json();
        setQuotes(data);
      }
    } catch (err) {
      console.error('Failed to fetch quotations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleCreateQuote = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/quotations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          expectedValue: parseFloat(formData.expectedValue || 0)
        })
      });

      if (res.ok) {
        setIsModalOpen(false);
        showNotification('Quotation created in database!');
        fetchQuotes();
      } else {
        showNotification('Failed to create quote', 'error');
      }
    } catch (e) {
      showNotification('Network error', 'error');
    }
  };

  const handleUpdateStatus = async (quoteId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/quotations/${quoteId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setQuotes(quotes.map(q => q.id === quoteId ? { ...q, status: newStatus } : q));
        if (selectedQuoteForDetails && selectedQuoteForDetails.id === quoteId) {
          setSelectedQuoteForDetails(prev => ({ ...prev, status: newStatus }));
        }
        showNotification(newStatus === 'Approved' 
          ? `Quote ${quoteId} Approved! Converted order created in Orders database.` 
          : `Quote ${quoteId} updated to ${newStatus}`
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return 'admin-badge-success';
      case 'Sent': return 'admin-badge-info';
      case 'Negotiation': return 'admin-badge-warning';
      case 'Pending Review': return 'admin-badge-warning';
      case 'Draft': return 'admin-badge-status'; 
      case 'Rejected': return 'admin-badge-status'; 
      default: return '';
    }
  };

  const filteredQuotes = quotes.filter(q => {
    const matchStatus = statusFilter === 'All' || q.status === statusFilter;
    const query = searchQuery.toLowerCase();
    const matchSearch = !searchQuery || 
      q.id?.toLowerCase().includes(query) || 
      q.quoteNumber?.toLowerCase().includes(query) || 
      q.clientName?.toLowerCase().includes(query) || 
      q.clientEmail?.toLowerCase().includes(query);
    return matchStatus && matchSearch;
  });

  return (
    <div>
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: notification.type === 'error' ? '#ef4444' : '#10b981',
          color: 'white',
          padding: '0.75rem 1.25rem',
          borderRadius: '8px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: '500'
        }}>
          {notification.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="admin-page-title">Quotations & Leads</h1>
          <p className="admin-page-subtitle">Track incoming quotation requests, assign sales reps, and approve contracts in real-time.</p>
        </div>
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
          onClick={() => setIsModalOpen(true)}
        >
          <FileText size={18} /> New Quote
        </button>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <div className="admin-header-search" style={{ width: '300px', backgroundColor: 'var(--admin-bg)' }}>
            <Search size={16} color="var(--admin-text-muted)" />
            <input 
              type="text" 
              placeholder="Search quotes by ID or Client..." 
              style={{ fontSize: '0.9rem' }} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['All', 'Pending Review', 'Sent', 'Approved', 'Rejected'].map(s => (
              <button 
                key={s}
                className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-outline-light'}`}
                style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => setStatusFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: 'var(--admin-text-muted)' }}>
            <Loader2 className="lucide-spin" size={36} style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Quote ID</th>
                  <th>Client</th>
                  <th>Assigned Employee</th>
                  <th>Expected Value</th>
                  <th>Event Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuotes.map((quote) => (
                  <tr key={quote.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedQuoteForDetails(quote)}>
                    <td style={{ fontWeight: '600', color: 'var(--admin-accent-light)' }}>{quote.id}</td>
                    <td>
                      <div style={{ fontWeight: '500' }}>{quote.clientName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{quote.clientEmail}</div>
                    </td>
                    <td>{quote.employeeName || 'Neha Gupta'}</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                      ₹{parseFloat(quote.expectedValue || 0).toLocaleString('en-IN')}
                    </td>
                    <td>{quote.eventDate || 'Upcoming'}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select 
                        value={quote.status} 
                        onChange={(e) => handleUpdateStatus(quote.id, e.target.value)}
                        className={`admin-badge-status ${getStatusBadge(quote.status)}`}
                        style={{
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: '600',
                          padding: '0.35rem 0.6rem'
                        }}
                      >
                        <option value="Pending Review">Pending Review</option>
                        <option value="Sent">Sent</option>
                        <option value="Negotiation">Negotiation</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                      <button 
                        className="btn btn-outline-light btn-sm"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: '600' }}
                        onClick={() => setSelectedQuoteForDetails(quote)}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Professional Enterprise Quotation Details Modal ── */}
      {selectedQuoteForDetails && (
        <div className="admin-modal-overlay" onClick={() => setSelectedQuoteForDetails(null)}>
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
                  <FileText size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h3 className="admin-modal-title">Quotation {selectedQuoteForDetails.id}</h3>
                    <span className={`admin-badge-status ${getStatusBadge(selectedQuoteForDetails.status)}`}>
                      {selectedQuoteForDetails.status}
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                    Reference: {selectedQuoteForDetails.quoteNumber || selectedQuoteForDetails.id}
                  </p>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setSelectedQuoteForDetails(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-modal-body">
              {/* Client & Event Info */}
              <div className="detail-card-grid">
                <div className="detail-card">
                  <div className="detail-card-title">
                    <User size={14} /> Client Details
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '0.35rem', color: 'var(--admin-text)' }}>
                    {selectedQuoteForDetails.clientName}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                    {selectedQuoteForDetails.clientEmail}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', marginBottom: '0.4rem' }}>
                    {selectedQuoteForDetails.clientPhone || '+91 98200 44321'}
                  </div>
                  <div style={{ fontSize: '0.8rem', paddingTop: '0.4rem', borderTop: '1px solid var(--admin-border)' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Account Rep: </span>
                    <strong style={{ color: 'var(--admin-accent-light)' }}>{selectedQuoteForDetails.employeeName || 'Neha Gupta'}</strong>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-card-title">
                    <Calendar size={14} /> Event Specs & Scope
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '0.4rem', color: 'var(--admin-text)' }}>
                    {selectedQuoteForDetails.eventTitle || 'Event Rental Package'}
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Event Date: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedQuoteForDetails.eventDate || 'Upcoming'}</strong>
                  </div>
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Location / Venue: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedQuoteForDetails.eventLocation || 'Worli Sea Face, Mumbai'}</strong>
                  </div>
                </div>
              </div>

              {/* Items Card */}
              <div className="detail-card" style={{ marginBottom: '1.25rem' }}>
                <div className="detail-card-title">
                  <Package size={14} /> Proposed Items & Services
                </div>
                {Array.isArray(selectedQuoteForDetails.items) && selectedQuoteForDetails.items.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {selectedQuoteForDetails.items.map((item, idx) => (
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
                            {item.name || item.title || 'Event Product Item'}
                          </span>
                        </div>
                        <span style={{ fontWeight: '600', color: 'var(--admin-text-muted)' }}>
                          {item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Included in Quotation'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>
                    Standard full-scale event rental quotation.
                  </div>
                )}
              </div>

              {/* Total Value Banner */}
              <div className="detail-total-banner">
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--admin-text-muted)', fontWeight: '700' }}>
                    Estimated Commercial Value
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--admin-accent-light)' }}>
                    ₹{parseFloat(selectedQuoteForDetails.expectedValue || 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Conversion Mode</div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--admin-text)' }}>Instant Auto-Order on Approval</strong>
                </div>
              </div>

              {/* Notes Callout if present */}
              {selectedQuoteForDetails.notes && (
                <div style={{ 
                  marginTop: '1.25rem', 
                  padding: '0.9rem 1.1rem', 
                  background: 'rgba(5, 150, 105, 0.08)', 
                  border: '1px solid rgba(5, 150, 105, 0.25)', 
                  borderRadius: '12px', 
                  fontSize: '0.85rem' 
                }}>
                  <strong style={{ color: 'var(--admin-accent-light)', display: 'block', marginBottom: '0.25rem' }}>
                    CRM & Sales Notes:
                  </strong>
                  <span style={{ color: 'var(--admin-text)' }}>{selectedQuoteForDetails.notes}</span>
                </div>
              )}
            </div>

            <div className="admin-modal-footer" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>Status:</span>
                <select 
                  value={selectedQuoteForDetails.status}
                  onChange={(e) => handleUpdateStatus(selectedQuoteForDetails.id, e.target.value)}
                  className={`admin-badge-status ${getStatusBadge(selectedQuoteForDetails.status)}`}
                  style={{ border: 'none', cursor: 'pointer', padding: '0.35rem 0.7rem', fontWeight: '600' }}
                >
                  <option value="Pending Review">Pending Review</option>
                  <option value="Sent">Sent</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {selectedQuoteForDetails.status !== 'Approved' && (
                  <button 
                    className="btn btn-primary"
                    style={{ background: '#059669', borderColor: '#059669' }}
                    onClick={async () => {
                      await handleUpdateStatus(selectedQuoteForDetails.id, 'Approved');
                      setSelectedQuoteForDetails(prev => ({ ...prev, status: 'Approved' }));
                    }}
                  >
                    <Check size={16} /> Approve & Convert to Order
                  </button>
                )}
                <button 
                  className="btn btn-outline-light"
                  onClick={() => window.print()}
                >
                  <Printer size={16} /> Print Proposal
                </button>
                <button 
                  className="btn btn-outline-light"
                  onClick={() => setSelectedQuoteForDetails(null)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── New Quote Modal ── */}
      {isModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Create Event Quotation Lead</h2>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateQuote} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="admin-form-label">Client Name *</label>
                <input 
                  type="text" 
                  required 
                  className="admin-input" 
                  placeholder="e.g. Priya Singh"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="admin-form-label">Client Email</label>
                  <input 
                    type="email" 
                    className="admin-input" 
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  />
                </div>
                <div>
                  <label className="admin-form-label">Assigned Employee</label>
                  <input 
                    type="text" 
                    className="admin-input" 
                    value={formData.employeeName}
                    onChange={(e) => setFormData({ ...formData, employeeName: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="admin-form-label">Event Title / Purpose</label>
                <input 
                  type="text" 
                  className="admin-input" 
                  value={formData.eventTitle}
                  onChange={(e) => setFormData({ ...formData, eventTitle: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="admin-form-label">Expected Value (₹) *</label>
                  <input 
                    type="number" 
                    required 
                    className="admin-input" 
                    value={formData.expectedValue}
                    onChange={(e) => setFormData({ ...formData, expectedValue: e.target.value })}
                  />
                </div>
                <div>
                  <label className="admin-form-label">Event Date</label>
                  <input 
                    type="date" 
                    className="admin-input" 
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-modal-footer" style={{ padding: 0, border: 'none', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline-light" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Quotation to DB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminQuotations;

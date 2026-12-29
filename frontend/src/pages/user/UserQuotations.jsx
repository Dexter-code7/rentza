import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { FileText, ChevronRight, Loader2, CheckCircle2, ShoppingCart, X, Calendar, User, Printer, Check, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

export default function UserQuotations() {
  const { user } = useOutletContext();
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [quoteToApprove, setQuoteToApprove] = useState(null);
  const [notification, setNotification] = useState(null);

  const fetchQuotations = () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    fetch(`${API_BASE_URL}/api/quotations/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setQuotations(data);
        }
      })
      .catch(err => console.warn('Could not fetch user quotations:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchQuotations();
  }, [user]);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const confirmApproveQuote = async () => {
    if (!quoteToApprove) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/quotations/${quoteToApprove.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Approved' })
      });
      if (res.ok) {
        showNotification(`Quotation #${quoteToApprove.id} approved! Confirmed order placed in My Orders.`);
        if (selectedQuote && selectedQuote.id === quoteToApprove.id) {
          setSelectedQuote(prev => ({ ...prev, status: 'Approved' }));
        }
        fetchQuotations();
      }
    } catch (e) {
      showNotification('Failed to approve quotation', 'error');
    } finally {
      setQuoteToApprove(null);
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Approved':
        return { background: '#ecfdf5', color: '#059669' };
      case 'Sent':
        return { background: '#eff6ff', color: '#2563eb' };
      case 'Pending Review':
        return { background: '#fef3c7', color: '#d97706' };
      case 'Rejected':
        return { background: '#fef2f2', color: '#ef4444' };
      default:
        return { background: '#f1f5f9', color: '#64748b' };
    }
  };

  return (
    <div className="dashboard-page">
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: notification.type === 'error' ? '#ef4444' : '#10b981',
          color: 'white',
          padding: '0.75rem 1.25rem',
          borderRadius: '10px',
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

      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Event Quotations</h2>
        <Link to="/shop" className="btn btn-primary btn-sm" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
          <ShoppingCart size={15} style={{ marginRight: '6px' }} /> Request New Quotation
        </Link>
      </div>
      
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: '#64748b' }}>
          <Loader2 className="lucide-spin" size={36} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
      ) : quotations.length > 0 ? (
        <div className="quotations-list">
          <div className="activity-list">
            {quotations.map((quote) => {
              const itemsList = Array.isArray(quote.items) && quote.items.length 
                ? quote.items.map(i => `${i.qty || 1}x ${i.name || i.title}`).join(', ') 
                : 'Rental package';

              return (
                <div 
                  key={quote.id} 
                  className="activity-item" 
                  style={{ alignItems: 'center', padding: '1.25rem', cursor: 'pointer' }}
                  onClick={() => setSelectedQuote(quote)}
                >
                  <div className="activity-icon blue">
                    <FileText size={18} />
                  </div>
                  <div className="activity-details" style={{ flex: 1 }}>
                    <h4 style={{ fontWeight: '700', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                      Quotation #{quote.id}
                    </h4>
                    <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                      {quote.eventTitle || 'Event Setup'} • {itemsList}
                    </p>
                    <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                      Assigned Consultant: {quote.employeeName || 'Neha Gupta'} • Date: {quote.eventDate || 'Upcoming'}
                    </p>
                  </div>
                  
                  <div 
                    className="status-badge" 
                    style={{ ...getStatusBadgeStyle(quote.status), marginRight: '1rem', fontWeight: '600' }}
                  >
                    {quote.status}
                  </div>
                  
                  <span className="activity-time" style={{ marginRight: '1rem', fontWeight: '700', fontSize: '1rem' }}>
                    ₹{parseFloat(quote.expectedValue || 0).toLocaleString('en-IN')}
                  </span>

                  {(quote.status === 'Pending Review' || quote.status === 'Sent') && (
                    <button 
                      className="btn btn-primary btn-sm"
                      style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', marginRight: '0.5rem' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuoteToApprove(quote);
                      }}
                    >
                      Approve
                    </button>
                  )}

                  <ChevronRight 
                    size={20} 
                    color="#94a3b8" 
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <FileText size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>No quotations yet</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Browse items in the catalog and click "Request Quotation" to receive custom pricing.</p>
          <Link to="/shop" className="btn btn-primary">
            Explore Rental Catalog
          </Link>
        </div>
      )}

      {/* ── Sleek Customer Quotation Details Modal ── */}
      {selectedQuote && (
        <div className="user-modal-overlay" onClick={() => setSelectedQuote(null)}>
          <div className="user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="user-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(59, 130, 246, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: '#2563eb' 
                }}>
                  <FileText size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Quotation #{selectedQuote.id}</h3>
                    <span className="status-badge" style={{ ...getStatusBadgeStyle(selectedQuote.status), padding: '0.2rem 0.6rem' }}>
                      {selectedQuote.status}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Consultant: <strong>{selectedQuote.employeeName || 'Neha Gupta'}</strong>
                  </span>
                </div>
              </div>
              <button className="user-modal-close" onClick={() => setSelectedQuote(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="user-modal-body">
              {/* Event Scope */}
              <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Event Information
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.9rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Event: </span>
                    <strong>{selectedQuote.eventTitle || 'Event Setup'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Date: </span>
                    <strong>{selectedQuote.eventDate || 'Upcoming'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Venue: </span>
                    <strong>{selectedQuote.eventLocation || 'Worli Sea Face, Mumbai'}</strong>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  Items Included in Quote
                </div>
                {Array.isArray(selectedQuote.items) && selectedQuote.items.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedQuote.items.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', paddingBottom: '0.5rem', borderBottom: idx < selectedQuote.items.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                        <span>
                          <strong style={{ color: '#2563eb', marginRight: '6px' }}>{item.qty || 1}x</strong>
                          {item.name || item.title || 'Event Product Item'}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Included in Quote'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Standard package quote.</div>
                )}
              </div>

              {/* Expected Value Banner */}
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(37, 99, 235, 0.02) 100%)', 
                border: '1px solid rgba(37, 99, 235, 0.2)', 
                borderRadius: '12px', 
                padding: '1.1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
                    Estimated Commercial Quote
                  </span>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#2563eb' }}>
                    ₹{parseFloat(selectedQuote.expectedValue || 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Setup & Delivery</span>
                  <div style={{ fontWeight: '600', color: '#059669', fontSize: '0.9rem' }}>
                    Included
                  </div>
                </div>
              </div>
            </div>

            <div className="user-modal-footer">
              {(selectedQuote.status === 'Pending Review' || selectedQuote.status === 'Sent') && (
                <button 
                  className="btn btn-primary"
                  onClick={() => setQuoteToApprove(selectedQuote)}
                >
                  <Check size={16} /> Approve & Convert to Order
                </button>
              )}
              <button className="btn btn-outline-light" onClick={() => window.print()}>
                <Printer size={16} /> Print Proposal
              </button>
              <button className="btn btn-outline-light" onClick={() => setSelectedQuote(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Approve Confirmation Modal ── */}
      {quoteToApprove && (
        <div className="user-modal-overlay" onClick={() => setQuoteToApprove(null)}>
          <div className="user-modal" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <div className="user-modal-header">
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '800' }}>Approve Quotation #{quoteToApprove.id}?</h3>
              <button className="user-modal-close" onClick={() => setQuoteToApprove(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="user-modal-body">
              <p style={{ margin: '0 0 1rem', fontSize: '0.95rem', color: '#334155' }}>
                By approving this quotation of <strong>₹{parseFloat(quoteToApprove.expectedValue || 0).toLocaleString('en-IN')}</strong>, an official confirmed order will be created and your delivery slot will be reserved.
              </p>
              <div style={{ padding: '0.75rem', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0', fontSize: '0.85rem', color: '#065f46' }}>
                ✓ Zero cancellation penalty up to 7 days before event.
              </div>
            </div>
            <div className="user-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setQuoteToApprove(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmApproveQuote}>
                Confirm & Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

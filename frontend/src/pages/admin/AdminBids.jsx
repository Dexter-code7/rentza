import { useState, useEffect } from 'react';
import { Gavel, Plus, X, Search, CheckCircle, Clock, Trash2, AlertTriangle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminBids = () => {
  const [requests, setRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Confirmation Modals
  const [bidToAccept, setBidToAccept] = useState(null);
  const [requestToDelete, setRequestToDelete] = useState(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [maxCost, setMaxCost] = useState('');
  const [eventDate, setEventDate] = useState('');

  const fetchRequests = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/requests`);
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, location, maxCost, eventDate })
      });
      if (res.ok) {
        setIsModalOpen(false);
        setTitle(''); setDescription(''); setLocation(''); setMaxCost(''); setEventDate('');
        fetchRequests();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const confirmAcceptBid = async () => {
    if (!bidToAccept) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/${bidToAccept.id}/accept`, { method: 'PUT' });
      if (res.ok) fetchRequests();
    } catch (err) {
      console.error(err);
    } finally {
      setBidToAccept(null);
    }
  };

  const confirmDeleteRequest = async () => {
    if (!requestToDelete) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/requests/${requestToDelete.id}`, { method: 'DELETE' });
      if (res.ok) fetchRequests();
    } catch (err) {
      console.error(err);
    } finally {
      setRequestToDelete(null);
    }
  };

  return (
    <div>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="admin-page-title">Bid Requests (Vendor Marketplace)</h1>
          <p className="admin-page-subtitle">Post bulk requirements and review vendor bids.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary" style={{ padding: '0.6rem 1.25rem' }}>
          <Plus size={18} /> Post New Request
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {loading ? (
          <p style={{ color: 'var(--admin-text-muted)' }}>Loading bid requests...</p>
        ) : requests.length === 0 ? (
          <div className="admin-panel" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--admin-text-muted)', margin: 0 }}>No active bid requests found.</p>
          </div>
        ) : (
          requests.map(req => (
            <div key={req.id} className="admin-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--admin-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h2 className="admin-panel-title" style={{ margin: 0 }}>{req.title}</h2>
                    <span className={`admin-badge-status ${req.status === 'Open' ? 'admin-badge-success' : 'admin-badge-status'}`}>
                      {req.status}
                    </span>
                  </div>
                  <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.9rem', margin: 0 }}>{req.description}</p>
                  <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                    <span>📍 {req.location}</span>
                    <span>📅 Event: {req.eventDate || 'N/A'}</span>
                    <span>💰 Max Budget: ₹{req.maxCost}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setRequestToDelete(req)} 
                  className="admin-icon-btn" 
                  style={{ color: '#ef4444' }} 
                  title="Delete Request"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Vendor Bids Section */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Gavel size={16} /> Submitted Bids ({req.bids ? req.bids.length : 0})
                </h4>
                {(!req.bids || req.bids.length === 0) ? (
                  <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem', fontStyle: 'italic', margin: 0 }}>No bids submitted yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {req.bids.map(bid => (
                      <div key={bid.id} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '0.75rem 1rem', background: 'var(--admin-bg)', borderRadius: '8px', border: '1px solid var(--admin-border)'
                      }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>{bid.vendor ? bid.vendor.name : `Vendor #${bid.vendorId}`}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--admin-accent-light)' }}>★ {bid.vendor ? bid.vendor.karmaScore : 100} Karma</span>
                          </div>
                          <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>{bid.proposal}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--admin-text)' }}>₹{bid.bidAmount}</span>
                          {req.status === 'Open' && bid.status === 'Pending' ? (
                            <button onClick={() => setBidToAccept(bid)} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                              Accept Bid
                            </button>
                          ) : (
                            <span className={`admin-badge-status ${bid.status === 'Accepted' ? 'admin-badge-success' : 'admin-badge-status'}`}>
                              {bid.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Accept Bid Confirmation Modal ── */}
      {bidToAccept && (
        <div className="admin-modal-overlay" onClick={() => setBidToAccept(null)}>
          <div className="admin-modal admin-modal-sm" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">Accept Vendor Bid?</h3>
              <button className="admin-modal-close" onClick={() => setBidToAccept(null)}><X size={20} /></button>
            </div>
            <div className="admin-modal-body">
              <p style={{ margin: '0 0 1rem', fontSize: '0.95rem', color: 'var(--admin-text)' }}>
                Are you sure you want to accept this bid of <strong>₹{bidToAccept.bidAmount}</strong> from <strong>{bidToAccept.vendor?.name || 'Vendor'}</strong>?
              </p>
              <div style={{ padding: '0.75rem', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '8px', border: '1px solid rgba(5, 150, 105, 0.25)', fontSize: '0.85rem', color: 'var(--admin-accent-light)' }}>
                All competing bids for this request will be automatically marked as rejected.
              </div>
            </div>
            <div className="admin-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setBidToAccept(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmAcceptBid}>Confirm Acceptance</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Request Confirmation Modal ── */}
      {requestToDelete && (
        <div className="admin-modal-overlay" onClick={() => setRequestToDelete(null)}>
          <div className="admin-modal admin-modal-sm" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444' }}>
                <AlertTriangle size={20} />
                <h3 className="admin-modal-title" style={{ color: '#ef4444' }}>Delete Bid Request</h3>
              </div>
              <button className="admin-modal-close" onClick={() => setRequestToDelete(null)}><X size={20} /></button>
            </div>
            <div className="admin-modal-body">
              <p style={{ margin: '0 0 1rem', fontSize: '0.95rem', color: 'var(--admin-text)' }}>
                Are you sure you want to permanently delete <strong>"{requestToDelete.title}"</strong>?
              </p>
              <p style={{ fontSize: '0.8rem', color: '#ef4444', margin: 0 }}>
                This action cannot be undone. All bids submitted by vendors will also be deleted.
              </p>
            </div>
            <div className="admin-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setRequestToDelete(null)}>Cancel</button>
              <button className="btn btn-primary" style={{ background: '#ef4444', borderColor: '#ef4444' }} onClick={confirmDeleteRequest}>
                Delete Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── New Bid Request Modal ── */}
      {isModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="admin-modal admin-modal-lg" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Post New Bid Request</h2>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateRequest} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="admin-form-group">
                <label className="admin-form-label">Requirement Title *</label>
                <input 
                  type="text" 
                  className="admin-input" 
                  placeholder="e.g. 500 Gold Banquet Chairs Needed" 
                  required 
                  value={title} 
                  onChange={e => setTitle(e.target.value)} 
                />
              </div>
              
              <div className="admin-form-group">
                <label className="admin-form-label">Description & Requirements *</label>
                <textarea 
                  className="admin-input admin-textarea" 
                  placeholder="Describe your equipment specifications, timing, and conditions..." 
                  required 
                  value={description} 
                  onChange={e => setDescription(e.target.value)} 
                  rows="3" 
                />
              </div>
                
              <div className="admin-form-grid-2">
                <div className="admin-form-group">
                  <label className="admin-form-label">Location / Hub *</label>
                  <input 
                    type="text" 
                    className="admin-input" 
                    placeholder="e.g. Worli, Mumbai" 
                    required 
                    value={location} 
                    onChange={e => setLocation(e.target.value)} 
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Event Date *</label>
                  <input 
                    type="date" 
                    className="admin-input" 
                    required 
                    value={eventDate} 
                    onChange={e => setEventDate(e.target.value)} 
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Maximum Budget (₹) *</label>
                <input 
                  type="number" 
                  className="admin-input" 
                  placeholder="e.g. 50000" 
                  required 
                  value={maxCost} 
                  onChange={e => setMaxCost(e.target.value)} 
                />
              </div>
              
              <div className="admin-modal-footer" style={{ padding: 0, border: 'none', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-outline-light" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Post Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBids;

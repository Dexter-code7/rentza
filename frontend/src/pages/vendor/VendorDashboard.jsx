import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Gavel, Search, CheckCircle, FileText, TrendingUp, Clock, X } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const VendorDashboard = () => {
  const { user } = useOutletContext();
  const [openRequests, setOpenRequests] = useState([]);
  const [myBids, setMyBids] = useState([]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  const [proposal, setProposal] = useState('');

  const fetchData = async () => {
    if (!user) return;
    try {
      const [openRes, myBidsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/bids/requests/open`),
        fetch(`${API_BASE_URL}/api/bids/vendor/${user.id}`)
      ]);
      if (openRes.ok) setOpenRequests(await openRes.json());
      if (myBidsRes.ok) setMyBids(await myBidsRes.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleOpenBidModal = (req) => {
    setSelectedRequest(req);
    setBidAmount(req.maxCost);
    setIsModalOpen(true);
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/requests/${selectedRequest.id}/bid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId: user.id, bidAmount, proposal })
      });
      if (res.ok) {
        setIsModalOpen(false);
        setBidAmount(''); setProposal(''); setSelectedRequest(null);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>Vendor Dashboard Overview</h1>
        <p>Track your bidding performance, active contracts, and new opportunities.</p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', borderLeft: '4px solid var(--primary)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Open Opportunities</span>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(5, 150, 105, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <Gavel size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: '1' }}>{openRequests.length}</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '500' }}>
            <TrendingUp size={16} /> <span>Available to bid</span>
          </div>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', borderLeft: '4px solid #3b82f6', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>My Total Bids</span>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
              <FileText size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: '1' }}>{myBids.length}</div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '500' }}>
            <Clock size={16} /> <span>Awaiting response</span>
          </div>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--border-color)', borderLeft: '4px solid #8b5cf6', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Contracts Won</span>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6' }}>
              <CheckCircle size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: '1' }}>
            {myBids.filter(b => b.status === 'Accepted').length}
          </div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '500' }}>
            <span>Active and ongoing</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        
        {/* Available Requests */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Open Requests</h2>
          {openRequests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--bg-secondary)', borderRadius: '16px', border: '1px dashed var(--border-color)' }}>
              <Gavel size={48} style={{ opacity: 0.3, margin: '0 auto 1rem', color: 'var(--text-main)' }} />
              <p style={{ color: 'var(--text-muted)' }}>No new requests available at the moment.</p>
            </div>
          ) : (
            openRequests.slice(0, 3).map(req => (
              <div key={req.id} style={{ position: 'relative', background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--primary-light, var(--primary))', fontWeight: '700' }}>{req.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.5 }}>{req.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.25rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>📍 <b>Location:</b> {req.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>💰 <b>Max Cost:</b> ₹{Number(req.maxCost || 0).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleOpenBidModal(req)}
                    className="btn btn-primary" 
                    style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', flexShrink: 0, whiteSpace: 'nowrap' }}
                  >
                    Submit Bid
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* My Bids */}
        <div>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '1rem' }}>My Recent Bids</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {myBids.slice(0, 5).map(bid => (
              <div key={bid.id} style={{ 
                background: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)',
                borderLeft: bid.status === 'Accepted' ? '4px solid #34d399' : bid.status === 'Rejected' ? '4px solid #ef4444' : '4px solid #facc15'
              }}>
                <div style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  {bid.bidRequest?.title}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span>Bid: ₹{bid.bidAmount}</span>
                  <span style={{ fontWeight: '600', 
                    color: bid.status === 'Accepted' ? '#34d399' : bid.status === 'Rejected' ? '#ef4444' : '#facc15' 
                  }}>{bid.status}</span>
                </div>
              </div>
            ))}
            {myBids.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px dashed var(--border-color)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>You haven't placed any bids yet.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Submit Bid Modal */}
      {isModalOpen && selectedRequest && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Submit Bid</h2>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmitBid}>
              <div className="admin-modal-body">
                <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
                  <p style={{ fontWeight: '600', marginBottom: '0.25rem', color: 'var(--text-main)' }}>{selectedRequest.title}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Max admin budget: ₹{selectedRequest.maxCost}</p>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Your Bid Amount (₹)</label>
                  <input 
                    type="number" 
                    required 
                    value={bidAmount} 
                    onChange={e => setBidAmount(e.target.value)}
                    className="admin-input" 
                    placeholder="Enter amount"
                  />
                </div>
                
                <div className="admin-form-group" style={{ marginBottom: 0 }}>
                  <label className="admin-form-label">Proposal Details (Optional)</label>
                  <textarea 
                    rows="3" 
                    value={proposal} 
                    onChange={e => setProposal(e.target.value)} 
                    placeholder="Terms or extra details"
                    className="admin-input admin-textarea" 
                  />
                </div>
              </div>

              <div className="admin-modal-footer">
                <button 
                  type="button" 
                  className="btn" 
                  style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Place Bid
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDashboard;

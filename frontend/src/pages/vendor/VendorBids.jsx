import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Gavel, Search, X, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const VendorBids = () => {
  const { user } = useOutletContext();
  const [openRequests, setOpenRequests] = useState([]);
  const [myBids, setMyBids] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bidError, setBidError] = useState('');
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
      if (openRes.ok && myBidsRes.ok) {
        const openData = await openRes.json();
        const myBidsData = await myBidsRes.json();
        
        setOpenRequests(openData);
        setMyBids(myBidsData);
      }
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
    setBidError('');
    setIsModalOpen(true);
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    setBidError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/bids/requests/${selectedRequest.id}/bid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendorId: user.id, bidAmount, proposal })
      });
      if (res.ok) {
        const newBid = await res.json();
        setBidAmount(''); 
        setProposal(''); 
        setSelectedRequest(prev => ({ ...prev, bids: [...(prev.bids || []), newBid] }));
        fetchData(); // Refresh main list silently
      } else {
        const errorData = await res.json().catch(() => ({}));
        setBidError(`Failed to place bid: ${errorData.message || 'Server error'}`);
      }
    } catch (err) {
      console.error(err);
      setBidError('Network error occurred while submitting bid.');
    }
  };

  const filteredRequests = openRequests.filter(req => 
    req.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    req.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="user-page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="user-page-title">Available Bidding Opportunities</h1>
        <p className="user-page-subtitle">View and respond to open requests from administrators.</p>
      </div>

      <div className="admin-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '700' }}>All Open Requests</h2>
          <div className="admin-header-search" style={{ width: '250px', background: 'var(--bg-main)' }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text" 
              placeholder="Search requests..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ fontSize: '0.9rem', width: '100%', background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-main)' }} 
            />
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {filteredRequests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-main)', borderRadius: '12px', border: '1px dashed var(--border)' }}>
              <Gavel size={48} style={{ opacity: 0.2, margin: '0 auto 1rem', color: 'var(--text-main)' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>No Active Requests</h3>
              <p style={{ color: 'var(--text-muted)' }}>
                {searchQuery ? 'No requests match your search.' : 'There are currently no open bidding opportunities. Check back later.'}
              </p>
            </div>
          ) : (
            filteredRequests.map(req => (
              <div 
                key={req.id} 
                className="user-panel" 
                style={{ 
                  position: 'relative', 
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-secondary)',
                  borderRadius: '16px',
                  padding: '1.75rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                  marginBottom: '1rem'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'var(--primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px -5px rgba(5, 150, 105, 0.15)';
                }} 
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
                  <div style={{ flex: '1 1 minw-0' }}>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: '800', letterSpacing: '-0.3px' }}>
                      {req.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: 1.6, maxWidth: '850px' }}>
                      {req.description}
                    </p>
                    <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-main)', background: 'var(--bg-alt)', padding: '0.75rem 1.25rem', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.03)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📍 <span style={{ opacity: 0.9 }}>{req.location}</span></span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>💰 <span>Max Budget: <strong style={{ color: 'var(--primary)' }}>₹{req.maxCost}</strong></span></span>
                      {req.eventDate && <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>📅 <span style={{ opacity: 0.9 }}>{new Date(req.eventDate).toLocaleDateString()}</span></span>}
                    </div>
                    {req.bids && req.bids.length > 0 && (
                      <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Top Bids:</span>
                        {req.bids.slice(0, 2).map(b => (
                          <span key={b.id} style={{ background: 'rgba(5, 150, 105, 0.1)', color: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700' }}>
                            ₹{b.bidAmount}
                          </span>
                        ))}
                        {req.bids.length > 2 && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>+ {req.bids.length - 2} more</span>}
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => handleOpenBidModal(req)}
                    className="btn btn-primary" 
                    style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem', alignSelf: 'center', borderRadius: '12px', boxShadow: '0 8px 15px -3px rgba(5, 150, 105, 0.25)', whiteSpace: 'nowrap' }}
                  >
                    View & Bid
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bids are now merged into a single timeline, My Submitted Bids section removed */}
      </div>

      {/* Chat-Style Bidding Modal */}
      {isModalOpen && selectedRequest && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '600px', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
            <div className="admin-modal-header" style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <h2 className="admin-modal-title" style={{ marginBottom: '0.25rem' }}>{selectedRequest.title}</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Max Budget: ₹{selectedRequest.maxCost}</p>
              </div>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            {/* Chat History Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', background: 'var(--bg-main)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {(!selectedRequest.bids || selectedRequest.bids.length === 0) ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', padding: '2rem 0' }}>
                  No bids yet. Start the bidding process!
                </div>
              ) : (
                [...selectedRequest.bids].sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt)).map(b => {
                  const isMine = b.vendorId === user.id;
                  return (
                    <div key={b.id} style={{ alignSelf: isMine ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.3rem', textAlign: isMine ? 'right' : 'left', fontWeight: '500' }}>
                        {isMine ? 'You' : 'Another Vendor'} • {new Date(b.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </div>
                      <div style={{ 
                        background: isMine ? 'var(--primary)' : 'var(--bg-secondary)', 
                        color: isMine ? '#fff' : 'var(--text-main)', 
                        padding: '0.75rem 1.25rem', 
                        borderRadius: '16px', 
                        borderBottomRightRadius: isMine ? '4px' : '16px',
                        borderBottomLeftRadius: !isMine ? '4px' : '16px',
                        border: isMine ? 'none' : '1px solid var(--border-color)',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                      }}>
                        <div style={{ fontSize: '1.15rem', fontWeight: '700' }}>₹{b.bidAmount}</div>
                        {b.proposal && <div style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '0.4rem' }}>"{b.proposal}"</div>}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmitBid} style={{ padding: '1.25rem', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <input 
                    type="number" 
                    required 
                    value={bidAmount} 
                    onChange={e => setBidAmount(e.target.value)}
                    className="admin-input" 
                    placeholder="Enter bid amount (₹)"
                    style={{ margin: 0 }}
                  />
                  <input 
                    type="text"
                    value={proposal} 
                    onChange={e => setProposal(e.target.value)} 
                    placeholder="Optional message / terms..."
                    className="admin-input" 
                    style={{ margin: 0, fontSize: '0.85rem' }}
                  />
                  {bidError && (
                    <div style={{ color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <AlertCircle size={14} />
                      <span>{bidError}</span>
                    </div>
                  )}
                </div>
                <button type="submit" className="btn btn-primary" style={{ height: '82px', padding: '0 1.5rem', borderRadius: '12px' }}>
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorBids;

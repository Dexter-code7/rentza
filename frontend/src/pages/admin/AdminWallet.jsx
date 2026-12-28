import { useState, useEffect } from 'react';
import { CreditCard, ArrowUpRight, ArrowDownRight, Search, Filter, X, Loader2, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminWallet = () => {
  const [transactions, setTransactions] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalError, setModalError] = useState('');
  const [selectedUser, setSelectedUser] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/wallet`);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users`);
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchUsers();
  }, []);

  const handleIssueCredit = async (e) => {
    e.preventDefault();
    if (!selectedUser || !amount) return;
    
    setSubmitting(true);
    setModalError('');
    try {
      const res = await fetch(`${API_BASE_URL}/api/wallet/issue`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: selectedUser,
          amount: amount,
          description: description
        })
      });
      
      if (res.ok) {
        setIsModalOpen(false);
        setSelectedUser('');
        setAmount('');
        setDescription('');
        setModalError('');
        fetchTransactions(); // refresh table
      } else {
        const data = await res.json().catch(() => ({}));
        setModalError(data.message || 'Failed to issue credit');
      }
    } catch (err) {
      console.error(err);
      setModalError('Network error while issuing credit.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="admin-page-title">Cashback Wallet</h1>
          <p className="admin-page-subtitle">Monitor cashback issuance, redemptions, and overall wallet health.</p>
        </div>
        <button 
          onClick={() => { setModalError(''); setIsModalOpen(true); }}
          className="btn btn-primary" 
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
        >
          <CreditCard size={18} /> Issue Manual Credit
        </button>
      </div>

      <div className="admin-grid-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Total Cashback Issued</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(52, 211, 153, 0.1)', color: '#34d399' }}>
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="admin-stat-value">₹45,250</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>Lifetime issued credits</div>
        </div>
        
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Currently Available</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8' }}>
              <CreditCard size={20} />
            </div>
          </div>
          <div className="admin-stat-value">₹12,400</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>Ready for redemption</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Total Redeemed</span>
            <div className="admin-stat-icon" style={{ background: 'rgba(250, 204, 21, 0.1)', color: '#facc15' }}>
              <ArrowDownRight size={20} />
            </div>
          </div>
          <div className="admin-stat-value">₹28,950</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>Applied to orders</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header">
          <h2 className="admin-panel-title">Recent Transactions</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="admin-header-search" style={{ width: '250px', backgroundColor: 'var(--admin-bg)' }}>
              <Search size={16} color="var(--admin-text-muted)" />
              <input type="text" placeholder="Search user or TXN..." style={{ fontSize: '0.9rem' }} />
            </div>
            <button className="admin-icon-btn" style={{ border: '1px solid var(--admin-border)', borderRadius: '8px' }}>
              <Filter size={16} />
            </button>
          </div>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>User</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
                    <Loader2 size={32} className="lucide-spin" style={{ margin: '0 auto 1rem', animation: 'spin 1s linear infinite' }} />
                    Loading transactions...
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
                    No transactions found.
                  </td>
                </tr>
              ) : transactions.map((txn) => (
                <tr key={txn.id}>
                  <td style={{ fontWeight: '600', color: 'var(--admin-text)' }}>{txn.id}</td>
                  <td style={{ color: 'var(--admin-text-muted)' }}>{new Date(txn.createdAt).toLocaleDateString()}</td>
                  <td>{txn.user?.name || `User #${txn.userId}`}</td>
                  <td style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>{txn.description}</td>
                  <td style={{ fontWeight: '600', color: txn.type === 'Credit' ? 'var(--admin-accent-light)' : '#ef4444' }}>
                    {txn.type === 'Credit' ? '+' : '-'}₹{txn.amount}
                  </td>
                  <td>
                    <span className="admin-badge-status" style={{ 
                      ...(txn.status === 'Available' ? { color: '#34d399', backgroundColor: 'rgba(52, 211, 153, 0.1)' } : {}),
                      ...(txn.status === 'Used' ? { color: '#94a3b8', backgroundColor: 'rgba(255, 255, 255, 0.05)' } : {}),
                      ...(txn.status === 'Locked' ? { color: '#facc15', backgroundColor: 'rgba(250, 204, 21, 0.1)' } : {}),
                      ...(txn.status === 'Expired' ? { color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)' } : {}),
                    }}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Credit Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="admin-panel" style={{ width: '100%', maxWidth: '500px', animation: 'fadeIn 0.2s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--admin-border)', paddingBottom: '1rem' }}>
              <h2 className="admin-panel-title" style={{ marginBottom: 0 }}>Issue Manual Credit</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--admin-text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleIssueCredit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {modalError && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#ef4444',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <AlertCircle size={16} />
                  <span>{modalError}</span>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Select User *</label>
                <select 
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  required
                  style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }}
                >
                  <option value="">-- Choose User --</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Amount (₹) *</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  min="1"
                  placeholder="e.g. 500"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Description</label>
                <input 
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Apology credit for late delivery"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }} 
                />
              </div>

              <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: '1px solid var(--admin-border)', background: 'transparent', color: 'var(--admin-text)', cursor: 'pointer', fontWeight: '500' }}>
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? 'Processing...' : 'Confirm Credit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWallet;

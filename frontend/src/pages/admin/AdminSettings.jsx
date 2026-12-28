import { useState, useEffect } from 'react';
import { Save, Search, Check, X, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminSettings = () => {
  const [cashbackUsers, setCashbackUsers] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/users`)
      .then(res => res.json())
      .then(data => {
        setCashbackUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setLoading(false);
      });
  }, []);

  const toggleUserCashback = async (id) => {
    // Optimistic UI update
    setCashbackUsers(users => users.map(u => 
      u.id === id ? { ...u, cashbackEnabled: !u.cashbackEnabled } : u
    ));

    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}/toggle-cashback`, {
        method: 'PUT'
      });
      if (!response.ok) throw new Error('Failed to toggle');
    } catch (err) {
      console.error(err);
      // Revert if API fails
      setCashbackUsers(users => users.map(u => 
        u.id === id ? { ...u, cashbackEnabled: !u.cashbackEnabled } : u
      ));
    }
  };

  const filteredUsers = cashbackUsers.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );
  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Platform Settings</h1>
        <p className="admin-page-subtitle">Configure global parameters, cashback rules, and notifications.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
        {/* Settings Sidebar */}
        <div className="admin-panel" style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="admin-nav-item active" style={{ border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>Global Settings</button>
            <button className="admin-nav-item" style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>Cashback Rules</button>
            <button className="admin-nav-item" style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>Payment Gateways</button>
            <button className="admin-nav-item" style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>Email Notifications</button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="admin-panel">
          <div className="admin-panel-header" style={{ borderBottom: '1px solid var(--admin-border)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            <h2 className="admin-panel-title">Cashback Configuration</h2>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Enable Cashback Program</label>
                <select style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }}>
                  <option>Yes, active for eligible partners</option>
                  <option>No, disabled globally</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Default Cashback Percentage</label>
                <div style={{ position: 'relative' }}>
                  <input type="number" defaultValue="50" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }} />
                  <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--admin-text-muted)' }}>%</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Waiting Period (Lock Duration)</label>
                <div style={{ position: 'relative' }}>
                  <input type="number" defaultValue="7" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }} />
                  <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--admin-text-muted)' }}>Days</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Max Wallet Usage per Order</label>
                <div style={{ position: 'relative' }}>
                  <input type="number" defaultValue="40" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }} />
                  <span style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--admin-text-muted)' }}>%</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--admin-text-muted)' }}>Cashback Expiry Duration</label>
              <select style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)', outline: 'none' }}>
                <option>1 Year</option>
                <option>6 Months</option>
                <option>3 Months</option>
                <option>No Expiry</option>
              </select>
            </div>

            {/* Eligible Users Selection Section (Integrated) */}
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--admin-border)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem' }}>Eligible Users for Cashback</h3>
                <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>Search and select which specific users have the cashback program turned on.</p>
              </div>

              <div className="admin-header-search" style={{ width: '100%', marginBottom: '1.5rem', backgroundColor: 'var(--admin-bg)' }}>
                <Search size={18} color="var(--admin-text-muted)" />
                <input 
                  type="text" 
                  placeholder="Search users by name or email..." 
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {loading ? (
                  <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
                    <Loader2 size={32} className="lucide-spin" style={{ margin: '0 auto 1rem', animation: 'spin 1s linear infinite' }} />
                    Loading users from database...
                  </div>
                ) : filteredUsers.map(user => (
                  <div key={user.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--admin-bg)', borderRadius: '12px', border: '1px solid var(--admin-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div className="admin-avatar" style={{ width: '40px', height: '40px', fontSize: '1.2rem' }}>
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '600' }}>{user.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>{user.email}</span>
                      </div>
                    </div>

                    <button 
                      type="button"
                      onClick={() => toggleUserCashback(user.id)}
                      style={{ 
                        display: 'flex', alignItems: 'center', gap: '0.5rem', 
                        padding: '0.5rem 1rem', borderRadius: '8px', 
                        border: 'none', cursor: 'pointer',
                        fontWeight: '600', fontSize: '0.85rem',
                        transition: 'all 0.2s',
                        backgroundColor: user.cashbackEnabled ? 'rgba(52, 211, 153, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: user.cashbackEnabled ? '#34d399' : '#ef4444'
                      }}
                    >
                      {user.cashbackEnabled ? (
                        <><Check size={16} /> Enabled</>
                      ) : (
                        <><X size={16} /> Disabled</>
                      )}
                    </button>
                  </div>
                ))}
                
                {(!loading && filteredUsers.length === 0) && (
                  <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--admin-text-muted)' }}>
                    No users found matching "{userSearch}"
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--admin-border)', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
                <Save size={18} /> Save Settings
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;

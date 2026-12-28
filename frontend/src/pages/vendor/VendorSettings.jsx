import React, { useState } from 'react';
import { Save, User, Building, CreditCard } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const VendorSettings = () => {
  const { user } = useOutletContext();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div>
      <div className="user-page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="user-page-title">Vendor Settings</h1>
        <p className="user-page-subtitle">Manage your profile, business details, and payment methods.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
        {/* Settings Navigation */}
        <div className="admin-panel" style={{ padding: '1.5rem', alignSelf: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button 
              onClick={() => setActiveTab('profile')}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                borderRadius: '8px', border: 'none', background: activeTab === 'profile' ? 'rgba(5, 150, 105, 0.1)' : 'transparent',
                color: activeTab === 'profile' ? 'var(--primary-dark)' : 'var(--text-muted)',
                fontWeight: activeTab === 'profile' ? '600' : '500', cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              <User size={18} /> Profile
            </button>
            <button 
              onClick={() => setActiveTab('business')}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                borderRadius: '8px', border: 'none', background: activeTab === 'business' ? 'rgba(5, 150, 105, 0.1)' : 'transparent',
                color: activeTab === 'business' ? 'var(--primary-dark)' : 'var(--text-muted)',
                fontWeight: activeTab === 'business' ? '600' : '500', cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              <Building size={18} /> Business Details
            </button>
            <button 
              onClick={() => setActiveTab('payment')}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
                borderRadius: '8px', border: 'none', background: activeTab === 'payment' ? 'rgba(5, 150, 105, 0.1)' : 'transparent',
                color: activeTab === 'payment' ? 'var(--primary-dark)' : 'var(--text-muted)',
                fontWeight: activeTab === 'payment' ? '600' : '500', cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              <CreditCard size={18} /> Payment & Billing
            </button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="admin-panel" style={{ padding: '2rem' }}>
          {activeTab === 'profile' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '700', marginBottom: '1.5rem' }}>Personal Profile</h2>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: '700' }}>
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'V'}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>{user?.name || 'Vendor Name'}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user?.email || 'vendor@example.com'}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Full Name</label>
                    <input type="text" className="admin-input" defaultValue={user?.name} />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Email Address</label>
                    <input type="email" className="admin-input" defaultValue={user?.email} />
                  </div>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Phone Number</label>
                  <input type="tel" className="admin-input" placeholder="+1 (555) 000-0000" />
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}>
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'business' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '700', marginBottom: '1.5rem' }}>Business Details</h2>
              <div style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>Business settings functionality coming soon.</p>
              </div>
            </div>
          )}

          {activeTab === 'payment' && (
            <div>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '700', marginBottom: '1.5rem' }}>Payment Methods</h2>
              <div style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>Payment gateway integration coming soon.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorSettings;

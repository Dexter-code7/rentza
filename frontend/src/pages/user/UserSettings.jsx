import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { User, Mail, Lock, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

export default function UserSettings() {
  const { user, setUser } = useOutletContext();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user?.id) return;
    setSaving(true);
    setStatusMsg(null);

    try {
      const payload = { name, email, phone };
      if (password.trim()) {
        payload.password = password;
      }

      const res = await fetch(`${API_BASE_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update profile');
      }

      const updatedUser = { ...user, ...data };
      const storedRaw = localStorage.getItem('user');
      if (storedRaw) {
        const parsed = JSON.parse(storedRaw);
        if (parsed.user) {
          localStorage.setItem('user', JSON.stringify({ ...parsed, user: updatedUser }));
        } else {
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
      }
      if (setUser) setUser(updatedUser);

      setPassword('');
      setStatusMsg({ type: 'success', text: 'Profile settings saved successfully.' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message || 'Unable to save changes.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="section-header">
        <h2>Account Settings</h2>
      </div>
      
      <div className="settings-container" style={{ background: 'var(--bg-card, var(--bg-secondary))', borderRadius: '16px', padding: '2rem', border: '1px solid var(--border-color)', maxWidth: '800px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border-color)' }}>
          <div className="user-avatar" style={{ width: '80px', height: '80px', fontSize: '2.5rem' }}>
            {name ? name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--text-main)' }}>{name || 'User'}</h3>
            <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>{email || 'user@rentza.com'}</p>
          </div>
        </div>

        {statusMsg && (
          <div style={{
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            fontSize: '0.9rem',
            fontWeight: 600,
            background: statusMsg.type === 'success' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            border: `1px solid ${statusMsg.type === 'success' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`,
            color: statusMsg.type === 'success' ? '#10b981' : '#ef4444'
          }}>
            {statusMsg.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Full Name</label>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <input
                  type="text"
                  className="auth-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  required
                />
                <User className="auth-input-icon" size={20} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Email Address</label>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <input
                  type="email"
                  className="auth-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  required
                />
                <Mail className="auth-input-icon" size={20} />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>Phone Number</label>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <input
                  type="tel"
                  className="auth-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98200 12345"
                />
                <Phone className="auth-input-icon" size={20} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-muted)' }}>New Password</label>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <input
                  type="password"
                  className="auth-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                />
                <Lock className="auth-input-icon" size={20} />
              </div>
            </div>
          </div>

          <div style={{ marginTop: '0.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

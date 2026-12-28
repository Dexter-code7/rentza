import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, AlertCircle, ArrowRight } from 'lucide-react';
import '../index.css';
import { API_BASE_URL } from '../config/api';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        const params = new URLSearchParams(window.location.search);
        const redirectUrl = params.get('redirect');
        navigate(redirectUrl || '/dashboard');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Unable to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-banner">
        <img 
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=80" 
          alt="Elegant Wedding Event Setup" 
          className="auth-banner-img"
        />
        <div className="auth-banner-content">
          <h1 className="auth-banner-title">Join the RENTZA Experience.</h1>
          <p className="auth-banner-desc">
            Create an account today to browse our premium collection, manage your quotations, and plan extraordinary events.
          </p>
        </div>
      </div>
      
      <div className="auth-form-wrapper">
        <Link to="/" className="auth-logo">RENTZA</Link>
        
        <div className="auth-form-container">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Join us and start planning your next big event</p>

          {error && (
            <div className="auth-error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className="auth-input-group">
              <input 
                type="text" 
                name="name"
                className="auth-input"
                placeholder="Full Name" 
                value={formData.name}
                onChange={handleChange}
                required
              />
              <User className="auth-input-icon" size={20} />
            </div>

            <div className="auth-input-group">
              <input 
                type="email" 
                name="email"
                className="auth-input"
                placeholder="Email Address" 
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Mail className="auth-input-icon" size={20} />
            </div>
            
            <div className="auth-input-group">
              <input 
                type="text" 
                name="phone"
                className="auth-input"
                placeholder="Phone Number (Optional)" 
                value={formData.phone}
                onChange={handleChange}
              />
              <Phone className="auth-input-icon" size={20} />
            </div>

            <div className="auth-input-group">
              <input 
                type="password" 
                name="password"
                className="auth-input"
                placeholder="Create Password" 
                value={formData.password}
                onChange={handleChange}
                required
              />
              <Lock className="auth-input-icon" size={20} />
            </div>

            <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? 'Creating account...' : (
                <>Create Account <ArrowRight size={18} /></>
              )}
            </button>
          </form>
          
          <div className="auth-footer">
            Already have an account? <Link to="/login" className="auth-link">Sign In here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

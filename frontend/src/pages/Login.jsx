import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import '../index.css';
import { API_BASE_URL } from '../config/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    let finalEmail = email.trim();
    if (finalEmail.toLowerCase() === 'vendor2') {
      finalEmail = 'vendor2@gmail.com';
    } else if (!finalEmail.includes('@')) {
      finalEmail = `${finalEmail.toLowerCase()}@rentza.com`;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: finalEmail, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        
        const params = new URLSearchParams(window.location.search);
        const redirectUrl = params.get('redirect');

        if (data.role === 'Admin' || data.role === 'SuperAdmin') {
          navigate(redirectUrl && redirectUrl.startsWith('/admin') ? redirectUrl : '/admin');
        } else if (data.role === 'Vendor') {
          navigate(redirectUrl && redirectUrl.startsWith('/vendor') ? redirectUrl : '/vendor');
        } else {
          navigate(redirectUrl || '/dashboard');
        }
      } else {
        setError(data.message || 'Login failed');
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
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=80" 
          alt="Event Celebration" 
          className="auth-banner-img"
        />
        <div className="auth-banner-content">
          <h1 className="auth-banner-title">Welcome Back to RENTZA.</h1>
          <p className="auth-banner-desc">
            Sign in to manage your rentals, check your quotations, and plan your next unforgettable event.
          </p>
        </div>
      </div>
      
      <div className="auth-form-wrapper">
        <Link to="/" className="auth-logo">RENTZA</Link>
        
        <div className="auth-form-container">
          <h2 className="auth-title">Sign In</h2>
          <p className="auth-subtitle">Enter your details below to access your account</p>

          {error && (
            <div className="auth-error">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="auth-input-group">
              <input 
                type="text" 
                className="auth-input"
                placeholder="Email Address or Username" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Mail className="auth-input-icon" size={20} />
            </div>

            <div className="auth-input-group">
              <input 
                type="password" 
                className="auth-input"
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock className="auth-input-icon" size={20} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
              <a href="#" className="auth-link" style={{ fontSize: '0.9rem', fontWeight: '500' }}>Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? 'Signing in...' : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>
          
          <div className="auth-footer">
            Don't have an account? <Link to="/register" className="auth-link">Create one now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

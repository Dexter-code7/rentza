import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Package, Heart, Settings, LogOut, Menu, X, Wallet, Building2, Sparkles, Users } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';
import '../../user.css';

const UserLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        return parsed.user || parsed;
      }
    } catch (e) {
      console.error('Failed to parse stored user:', e);
    }
    return null;
  });
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Property Visits', path: '/dashboard/visits', icon: Building2 },
    { name: 'Rent-to-Buy Equity', path: '/dashboard/rent-to-buy', icon: Sparkles },
    { name: 'Bulk Buying Pools', path: '/dashboard/bulk-buying', icon: Users },
    { name: 'My Quotations', path: '/dashboard/quotations', icon: FileText },
    { name: 'My Orders', path: '/dashboard/orders', icon: Package },
    { name: 'Wishlist', path: '/dashboard/wishlist', icon: Heart },
    { name: 'My Wallet', path: '/dashboard/wallet', icon: Wallet },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="user-layout">
      {/* Mobile Sidebar Overlay */}
      {!sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(true)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 45 }} />
      )}

      {/* Sidebar */}
      <aside className={`user-sidebar ${sidebarOpen ? '' : 'closed'}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">RENTZA</Link>
          <button className="mobile-close" onClick={() => setSidebarOpen(true)}>
             <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => { if(window.innerWidth <= 1024) setSidebarOpen(true); }}
              >
                <Icon size={20} className="sidebar-icon" />
                <span className="sidebar-text">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-link logout-btn" onClick={handleLogout}>
            <LogOut size={20} className="sidebar-icon" />
            <span className="sidebar-text">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="user-main">
        <header className="user-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={24} />
          </button>
          
          <div className="header-right">
            <ThemeToggle />
            <div className="user-profile-badge">
              <div className="user-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="user-name">{user?.name || 'User'}</span>
            </div>
          </div>
        </header>

        <div className="user-content-area">
          <Outlet context={{ user, setUser }} />
        </div>
      </main>
    </div>
  );
};

export default UserLayout;

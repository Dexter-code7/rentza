import { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Gavel, Settings, LogOut, Menu, X, FileText } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';
import '../../user.css'; // Reuse user styles for simplicity

const VendorLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        return parsed.user || parsed;
      }
    } catch (e) {}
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
    { name: 'Dashboard', path: '/vendor', icon: LayoutDashboard },
    { name: 'Available Jobs', path: '/vendor/bids', icon: Gavel },
    { name: 'My Contracts', path: '/vendor/contracts', icon: FileText },
    { name: 'Settings', path: '/vendor/settings', icon: Settings },
  ];

  return (
    <div className="user-layout">
      {!sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(true)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 45 }} />
      )}

      <aside className={`user-sidebar ${sidebarOpen ? '' : 'closed'}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">VENDOR HUB</Link>
          <button className="mobile-close" onClick={() => setSidebarOpen(true)}>
             <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/vendor');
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

      <main className="user-main">
        <header className="user-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={24} />
          </button>
          
          <div className="header-right">
            <ThemeToggle />
            <div className="user-profile-badge">
              <div className="user-avatar">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'V'}
              </div>
              <span className="user-name">{user?.name || 'Vendor'}</span>
            </div>
          </div>
        </header>

        <div className="user-content-area">
          <Outlet context={{ user }} />
        </div>
      </main>
    </div>
  );
};

export default VendorLayout;

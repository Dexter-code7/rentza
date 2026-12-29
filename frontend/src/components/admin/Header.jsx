import { Search, Bell, Menu } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const Header = ({ onMenuToggle }) => {
  return (
    <header className="admin-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
        <button
          type="button"
          className="admin-mobile-menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle Menu"
        >
          <Menu size={22} />
        </button>
        <div className="admin-header-search">
          <Search size={18} color="var(--admin-text-muted)" />
          <input type="text" placeholder="Search orders, leads, or products..." />
        </div>
      </div>

      <div className="admin-header-actions">
        <ThemeToggle />
        <button className="admin-icon-btn">
          <Bell size={20} />
          <span className="admin-badge"></span>
        </button>

        <div className="admin-user-profile">
          <div className="admin-avatar">A</div>
          <div className="admin-user-meta" style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Admin User</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Package, 
  Settings,
  Wallet,
  FileText,
  Gavel,
  Building2,
  Layers
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Bulk Buying', path: '/admin/bulk-buying', icon: <Layers size={20} /> },
    { name: 'Properties', path: '/admin/properties', icon: <Building2 size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Inventory', path: '/admin/inventory', icon: <Package size={20} /> },
    { name: 'Users & Roles', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Quotations', path: '/admin/quotations', icon: <FileText size={20} /> },
    { name: 'Vendor Bids', path: '/admin/bids', icon: <Gavel size={20} /> },
    { name: 'Cashback Wallet', path: '/admin/wallet', icon: <Wallet size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <a href="/admin" className="admin-logo">RENTZA Admin</a>
      </div>
      <nav className="admin-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.name}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

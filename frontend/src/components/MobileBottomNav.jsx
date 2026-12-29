import { Link, useLocation } from 'react-router-dom';
import { Home, Building2, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { totalItems } = useCart();

  const hiddenPrefixes = ['/admin', '/dashboard', '/vendor', '/login', '/register'];
  if (hiddenPrefixes.some((p) => location.pathname.startsWith(p))) {
    return null;
  }

  let accountPath = '/login';
  try {
    const stored = localStorage.getItem('user');
    if (stored) {
      const parsed = JSON.parse(stored);
      const u = parsed.user || parsed;
      if (u?.role === 'Admin' || u?.role === 'SuperAdmin') accountPath = '/admin';
      else if (u?.role === 'Vendor') accountPath = '/vendor';
      else if (u) accountPath = '/dashboard';
    }
  } catch (e) {}

  const tabs = [
    { label: 'Home', path: '/', icon: Home, match: (p) => p === '/' },
    { label: 'Homes', path: '/properties', icon: Building2, match: (p) => p.startsWith('/properties') },
    { label: 'Events', path: '/shop', icon: ShoppingBag, match: (p) => p.startsWith('/shop') || p.startsWith('/product') },
    { label: 'Cart', path: '/checkout', icon: ShoppingCart, match: (p) => p.startsWith('/checkout'), badge: totalItems },
    { label: 'Account', path: accountPath, icon: User, match: () => false },
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = tab.match(location.pathname);
        return (
          <Link
            key={tab.label}
            to={tab.path}
            className={`mobile-bottom-tab ${active ? 'active' : ''}`}
          >
            <span className="mobile-bottom-icon-wrap">
              <Icon size={20} strokeWidth={active ? 2.4 : 1.9} />
              {tab.badge > 0 && (
                <span className="mobile-bottom-badge">{tab.badge > 9 ? '9+' : tab.badge}</span>
              )}
            </span>
            <span className="mobile-bottom-label">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

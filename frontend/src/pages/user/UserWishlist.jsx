import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Heart, Search, Trash2, Loader2, ArrowRight } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

export default function UserWishlist() {
  const { user } = useOutletContext();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    fetch(`${API_BASE_URL}/api/wishlist/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setItems(data);
        }
      })
      .catch(err => console.warn('Wishlist fetch error:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchWishlist();
  }, [user]);

  const handleRemove = async (itemId) => {
    if (!user?.id) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/wishlist/user/${user.id}/${itemId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setItems(items.filter(i => i.itemId !== itemId));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Wishlist</h2>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/properties" className="btn btn-outline-light btn-sm" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
            Properties
          </Link>
          <Link to="/shop" className="btn btn-primary btn-sm" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
            Event Rentals
          </Link>
        </div>
      </div>
      
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: '#64748b' }}>
          <Loader2 className="lucide-spin" size={36} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
      ) : items.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {items.map((item) => (
            <div key={item.id} style={{ background: 'var(--bg-secondary)', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
              {item.image && (
                <div style={{ height: '160px', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div style={{ padding: '1rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase' }}>
                  {item.category || item.itemType}
                </span>
                <h4 style={{ margin: '0.25rem 0 0.5rem', fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)' }}>{item.title}</h4>
                {item.location && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 0.5rem' }}>{item.location}</p>}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span style={{ fontWeight: '700', color: 'var(--primary)' }}>
                    ₹{parseFloat(item.price || 0).toLocaleString('en-IN')}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link to={item.itemType === 'product' ? `/product/${item.itemId}` : `/properties/${item.itemId}`} className="btn btn-primary btn-sm" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
                      View
                    </Link>
                    <button onClick={() => handleRemove(item.itemId)} style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '6px', padding: '0.3rem 0.5rem', color: '#ef4444', cursor: 'pointer' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <Heart size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Your wishlist is empty</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Save properties or event rentals you like to your wishlist to easily find them later.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/properties" className="btn btn-outline-light">
              Explore Properties
            </Link>
            <Link to="/shop" className="btn btn-primary">
              <Search size={18} /> Browse Catalog
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

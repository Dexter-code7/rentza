import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Heart, ShoppingBag, ShoppingCart, Search, Building2, Loader2 } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { useCart } from '../context/CartContext';
import { API_BASE_URL } from '../config/api';

const Shop = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { addToCart, totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      setActiveCategory(category);
    } else {
      setActiveCategory('all');
    }
  }, [category]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(err => console.warn('Could not fetch products:', err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { id: 'all', name: 'All Collection' },
    { id: 'tents', name: 'Luxury Tents' },
    { id: 'furniture', name: 'Fine Furniture' },
    { id: 'lighting', name: 'Event Lighting' },
    { id: 'appliances', name: 'Catering Appliances' },
    { id: 'tableware', name: 'Tableware & Linens' },
    { id: 'decor', name: 'Floral & Decor' }
  ];

  const heroImages = {
    all: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=80',
    tents: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=2000&q=80',
    furniture: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=80',
    lighting: 'https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=2000&q=80',
    appliances: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=2000&q=80',
    tableware: 'https://images.unsplash.com/photo-1584286595398-a59f21d313f5?auto=format&fit=crop&w=2000&q=80',
    decor: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=2000&q=80'
  };

  const handleCategoryClick = (id) => {
    navigate(id === 'all' ? '/shop' : `/shop/${id}`);
  };

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.catId === activeCategory || p.category?.toLowerCase() === activeCategory);

  const currentCategoryName = categories.find(c => c.id === activeCategory)?.name || 'The Collection';

  return (
    <div className="luxury-shop-page">
      <nav className="navbar scrolled" style={{ position: 'fixed', background: 'var(--glass-bg)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-color)', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" className="logo logo-dark">RENTZA</Link>
          <div className="portal-switcher-pill">
            <div className="portal-tab-pill active">
              Events & Wedding
            </div>
            <Link to="/properties" className="portal-tab-pill">
              <Building2 size={15} /> Residential & Flats
            </Link>
          </div>
        </div>
        <div className="nav-links">
          <ThemeToggle />
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>Home</Link>
          <Link to="/properties" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: '600' }}>Properties</Link>
          <Link to="/checkout" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShoppingCart size={18} /> Cart ({totalItems})
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div 
        className="luxury-shop-hero"
        style={{ backgroundImage: `url(${heroImages[activeCategory] || heroImages.all})` }}
      >
        <div className="luxury-hero-content">
          <h1 className="luxury-hero-title">{currentCategoryName}</h1>
          <p className="luxury-hero-subtitle">Curated excellence for unforgettable events.</p>
        </div>
      </div>

      {/* Horizontal Navigation */}
      <div className="luxury-shop-nav">
        <div className="luxury-nav-container">
          <div className="luxury-categories-scroll">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                className={`luxury-category-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
          
          <button className="luxury-filter-btn">
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="luxury-product-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Showing {filteredProducts.length} Items from Live Catalog
          </span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '6rem', color: 'var(--text-secondary)' }}>
            <Loader2 className="lucide-spin" size={40} style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : (
          <div className="luxury-product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, idx) => {
                const img = Array.isArray(product.images) && product.images[0] ? product.images[0] : 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80';
                return (
                  <div 
                    key={product.id} 
                    className="luxury-product-card" 
                    style={{ animationDelay: `${idx * 0.1}s` }}
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <div className="luxury-product-image-wrapper">
                      <img src={img} alt={product.name} loading="lazy" />
                      
                      <button className="luxury-wishlist-btn" onClick={(e) => { e.stopPropagation(); }}>
                        <Heart size={18} />
                      </button>

                      <div className="luxury-product-actions" style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="luxury-btn-full" onClick={(e) => { e.stopPropagation(); addToCart(product, 1); navigate('/checkout'); }}>
                          <ShoppingCart size={16} /> Book Now
                        </button>
                      </div>
                    </div>

                    <div className="luxury-product-info">
                      <div className="luxury-product-meta">
                        <span className="luxury-product-category">{product.category}</span>
                        <span className="luxury-product-price">₹{parseFloat(product.price || 0).toLocaleString('en-IN')}/day</span>
                      </div>
                      <h3 className="luxury-product-title">{product.name}</h3>
                    </div>
                  </div>
                );
              })
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '6rem 2rem', background: '#f8fafc' }}>
                <Search size={48} color="#ccc" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.5rem' }}>No items found in this collection</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Explore other categories to find what you're looking for.</p>
                <button 
                  className="btn btn-primary" 
                  style={{ marginTop: '2rem' }}
                  onClick={() => handleCategoryClick('all')}
                >
                  View All Collections
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;

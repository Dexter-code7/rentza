import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Calendar, Info, ShieldCheck, Truck, ChevronRight, Share2, Heart, Star, Loader2, CheckCircle2, Plus, Minus } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { useCart } from '../context/CartContext';
import { API_BASE_URL } from '../config/api';

const DEFAULT_PRODUCT = {
  id: 'PRD-001',
  name: 'Premium Banquet Chair',
  sku: 'FURN-CHR-001',
  category: 'Furniture',
  price: 500.00,
  deposit: 200.00,
  delivery: 100.00,
  description: 'Elevate your event with our premium banquet chairs. Featuring a sturdy gold-finished frame and a comfortable, high-density foam seat upholstered in stain-resistant white fabric.',
  features: [
    'Heavy-duty steel frame with gold powder coating',
    '2.5-inch thick high-density seat cushion',
    'Stackable design (up to 10 chairs)',
    'Weight capacity: 500 lbs',
    'Non-marring floor glides'
  ],
  images: [
    'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=1000&q=80'
  ]
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(DEFAULT_PRODUCT);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [activeImage, setActiveImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [qty, setQty] = useState(1);
  const { addToCart, totalItems } = useCart();

  const rentalDays = (() => {
    if (!startDate || !endDate) return 1;
    const diff = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  })();

  const rentalSubtotal = product.price * qty * rentalDays;
  const depositTotal = product.deposit * qty;
  const totalEstimate = rentalSubtotal + depositTotal + product.delivery;

  useEffect(() => {
    if (id) {
      fetch(`${API_BASE_URL}/api/products/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.id) {
            setProduct({
              ...data,
              price: parseFloat(data.price || 0),
              deposit: parseFloat(data.deposit || 0),
              delivery: parseFloat(data.delivery || 0),
              features: Array.isArray(data.features) ? data.features : DEFAULT_PRODUCT.features,
              images: Array.isArray(data.images) && data.images.length ? data.images : DEFAULT_PRODUCT.images
            });
          }
        })
        .catch(err => console.warn('Could not fetch product from API:', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id]);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${product.name} | RENTZA`,
      text: `Check out ${product.name} (₹${product.price.toLocaleString('en-IN')}/day) on RENTZA`,
      url: shareUrl,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setQuoteSuccessMsg('Product link copied to clipboard!');
      setTimeout(() => setQuoteSuccessMsg(''), 3000);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  };

  const handleAddToCartAndCheckout = () => {
    addToCart(product, qty, startDate, endDate, rentalDays);
    navigate('/checkout');
  };

  const handleSaveToWishlist = async () => {
    const userStr = localStorage.getItem('user');
    let userObj = null;
    if (userStr) {
      try {
        const parsed = JSON.parse(userStr);
        userObj = parsed.user || parsed;
      } catch (e) {}
    }
    if (!userObj?.id) {
      navigate(`/login?redirect=/product/${product.id}`);
      return;
    }
    try {
      await fetch(`${API_BASE_URL}/api/wishlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userObj.id,
          itemId: product.id,
          itemType: 'product',
          title: product.name,
          price: product.price,
          image: images[0],
          category: product.category,
          location: 'Mumbai & Pune Hubs'
        })
      });
      setQuoteSuccessMsg(`Saved "${product.name}" to your Wishlist!`);
      setTimeout(() => setQuoteSuccessMsg(''), 3000);
    } catch (e) {}
  };

  const handleAddToQuote = async () => {
    const userStr = localStorage.getItem('user');
    let userObj = null;
    if (userStr) {
      try {
        const parsed = JSON.parse(userStr);
        userObj = parsed.user || parsed;
      } catch (e) {}
    }

    if (!userObj?.id) {
      navigate(`/login?redirect=/product/${product.id}`);
      return;
    }

    setIsAdded(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/quotations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userObj?.id || null,
          clientName: userObj?.name || 'Customer Client',
          clientEmail: userObj?.email || 'user@rentza.com',
          clientPhone: userObj?.phone || '+91 98200 44321',
          employeeName: 'Neha Gupta',
          eventTitle: `Quotation for ${qty}x ${product.name}`,
          eventDate: startDate || 'Upcoming',
          eventLocation: 'Customer Venue',
          expectedValue: totalEstimate,
          status: 'Pending Review',
          items: [{ id: product.id, name: product.name, price: product.price, qty, days: rentalDays }],
          notes: `Requested ${qty} unit(s) for ${rentalDays} day(s) via Product Details page.`
        })
      });

      if (res.ok) {
        const quote = await res.json();
        setQuoteSuccessMsg(`Quotation #${quote.id} created! Our event team will review and contact you shortly.`);
      } else {
        setQuoteSuccessMsg('Quotation request queued! You can review it under My Quotations.');
      }
    } catch (e) {
      setQuoteSuccessMsg('Quotation saved to your active session!');
    }

    setTimeout(() => {
      setIsAdded(false);
      setQuoteSuccessMsg('');
    }, 5000);
  };

  const images = Array.isArray(product.images) && product.images.length ? product.images : DEFAULT_PRODUCT.images;

  return (
    <>
      <nav className="navbar scrolled" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'var(--glass-bg)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" className="logo logo-dark">RENTZA</Link>
          <div className="portal-switcher-pill">
            <Link to="/shop" className="portal-tab-pill active">
              Events & Wedding
            </Link>
            <Link to="/properties" className="portal-tab-pill">
              Residential & Flats
            </Link>
          </div>
        </div>
        <div className="nav-links">
          <ThemeToggle />
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>Home</Link>
          <Link to="/shop" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: '600' }}>Catalog</Link>
          <Link to="/checkout" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShoppingCart size={18} /> Cart ({totalItems})
          </Link>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px' }}>Sign In</Link>
        </div>
      </nav>

      {quoteSuccessMsg && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          zIndex: 9999,
          background: '#059669',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          maxWidth: '450px',
          fontSize: '0.95rem',
          fontWeight: '500'
        }}>
          <CheckCircle2 size={24} />
          <span>{quoteSuccessMsg}</span>
        </div>
      )}

      <div className="product-page">
        <div className="container">
          <div className="product-layout">
            
            {/* Left Column: Media Gallery */}
            <div className="product-gallery">
              <div className="product-main-image">
                <img src={images[activeImage] || images[0]} alt={product.name} />
                <button onClick={handleSaveToWishlist} title="Save to Wishlist" style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--bg-secondary)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '50%', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}>
                  <Heart size={20} color="var(--text-main)" />
                </button>
              </div>
              
              <div className="product-thumbnails">
                {images.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`product-thumbnail ${activeImage === idx ? 'active' : ''}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} />
                  </div>
                ))}
              </div>

              <div className="product-tabs" style={{ marginTop: '2rem' }}>
                <div className="tab-headers">
                  <button 
                    className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                    onClick={() => setActiveTab('description')}
                  >
                    Description
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
                    onClick={() => setActiveTab('specs')}
                  >
                    Specifications
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === 'terms' ? 'active' : ''}`}
                    onClick={() => setActiveTab('terms')}
                  >
                    Terms
                  </button>
                </div>
                
                <div className="tab-content">
                  {activeTab === 'description' && (
                    <p>{product.description || 'Professional event rental item.'}</p>
                  )}
                  {activeTab === 'specs' && (
                    <ul>
                      {Array.isArray(product.features) ? product.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      )) : <li>Event grade equipment</li>}
                    </ul>
                  )}
                  {activeTab === 'terms' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ background: 'var(--background-light, #f8fafc)', padding: '1.25rem', borderRadius: '12px' }}>
                        <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Cancellation Policy</strong>
                        Free cancellation up to 7 days before the event.
                      </div>
                      <div style={{ background: 'var(--background-light, #f8fafc)', padding: '1.25rem', borderRadius: '12px' }}>
                        <strong style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Damages & Refund</strong>
                        Full refundable security deposit returned within 48 hours of event teardown inspection.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Info & Actions */}
            <div className="product-info-container">
              <div className="product-header">
                <div className="product-breadcrumbs">
                  <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link> <ChevronRight size={14} /> 
                  <Link to="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>Catalog</Link> <ChevronRight size={14} /> 
                  <span style={{ color: 'var(--primary)' }}>{product.category}</span>
                </div>
                <div className="product-badge">
                  <Star size={12} fill="white" /> Live Catalog Item
                </div>
                <h1 className="product-title">{product.name}</h1>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="product-sku">SKU: {product.sku} • Stock: {product.stock || 15} available</span>
                  <button type="button" onClick={handleShare} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', fontWeight: '600' }}>
                    <Share2 size={16} /> Share
                  </button>
                </div>
              </div>

              <div className="product-pricing-box">
                <div className="price-main">
                  ₹{product.price.toLocaleString('en-IN')} <span className="price-unit">/ day</span>
                </div>
                
                <div className="product-date-picker">
                  <div className="date-input-group">
                    <label>Event Date</label>
                    <input 
                      type="date" 
                      className="date-input" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div className="date-input-group">
                    <label>Return Date</label>
                    <input 
                      type="date" 
                      className="date-input" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', padding: '0.75rem 1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#ffffff' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#ffffff' }}>Quantity</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 34, height: 34, borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Minus size={14} />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock || 500}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      style={{ width: '56px', textAlign: 'center', padding: '0.35rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.35)', color: '#ffffff', fontWeight: 700, fontSize: '16px' }}
                    />
                    <button type="button" onClick={() => setQty(qty + 1)} style={{ width: 34, height: 34, borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Rental Rate ({qty} × {rentalDays} day{rentalDays > 1 ? 's' : ''})</span>
                    <span>₹{rentalSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="price-row">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><ShieldCheck size={16} color="var(--primary)" /> Refundable Deposit ({qty}x)</span>
                    <span>₹{depositTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="price-row">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Truck size={16} /> Est. Delivery & Setup</span>
                    <span>₹{product.delivery.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="price-row total">
                    <span>Total Estimated Amount</span>
                    <span>₹{totalEstimate.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="product-actions">
                  <button
                    className="btn-add-quote"
                    onClick={handleAddToCartAndCheckout}
                  >
                    Book Now & Checkout <ShoppingCart size={20} />
                  </button>
                  <button
                    className="btn btn-outline-light"
                    style={{ width: '100%', borderRadius: '100px', padding: '0.95rem', background: 'transparent', color: '#f8fafc', borderColor: 'rgba(255,255,255,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                    onClick={handleAddToQuote}
                  >
                    {isAdded ? (
                      <>Quotation Requested <ShieldCheck size={18} /></>
                    ) : (
                      <>Request Custom Quotation</>
                    )}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;

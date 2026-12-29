import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Coins,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  LogIn,
  MapPin,
  Calendar,
  AlertCircle,
  Package
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import ThemeToggle from '../components/ThemeToggle';
import { API_BASE_URL } from '../config/api';

export default function Checkout() {
  const navigate = useNavigate();
  const {
    items,
    updateQty,
    removeFromCart,
    clearCart,
    subtotalRental,
    totalDeposit,
    totalDelivery,
    grandTotal,
  } = useCart();

  const [currentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.user || parsed;
      }
    } catch (e) {}
    return null;
  });

  const [walletBalance, setWalletBalance] = useState(0);
  const [useWalletCoins, setUseWalletCoins] = useState(false);
  const [paymentMode, setPaymentMode] = useState('full'); // 'full' or 'deposit'
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR Instant');

  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '+91 98200 12345');
  const [eventDate, setEventDate] = useState(
    items[0]?.startDate || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  );
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (currentUser?.id) {
      fetch(`${API_BASE_URL}/api/wallet/user/${currentUser.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data?.walletBalance !== undefined) {
            setWalletBalance(parseFloat(data.walletBalance || 0));
          }
        })
        .catch(() => {});
    }
  }, [currentUser]);

  const coinsApplied = useWalletCoins ? Math.min(walletBalance, grandTotal) : 0;
  const netPayableTotal = Math.max(0, grandTotal - coinsApplied);
  const amountDueNow = paymentMode === 'deposit' ? Math.min(totalDeposit, netPayableTotal) : netPayableTotal;
  const cashbackEarned = Math.round(subtotalRental * 0.025);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate('/login?redirect=/checkout');
      return;
    }
    if (items.length === 0) return;

    setSubmitting(true);
    setError('');

    try {
      const payload = {
        userId: currentUser.id,
        customerName,
        customerEmail,
        customerPhone,
        eventDate,
        deliveryAddress,
        totalAmount: netPayableTotal,
        depositAmount: totalDeposit,
        cashbackUsed: coinsApplied,
        cashbackEarned,
        status: 'In Progress',
        paymentStatus: paymentMode === 'full' ? 'Paid' : 'Partial',
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          qty: i.qty,
          days: i.days,
          price: i.price,
        })),
        notes: `${paymentMethod} • ${paymentMode === 'full' ? 'Full Payment' : 'Deposit Paid'}${notes ? ` • ${notes}` : ''}`,
      };

      const res = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to place order');
      }

      setConfirmedOrder(data);
      clearCart();
    } catch (err) {
      setError(err.message || 'Unable to complete checkout. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      {/* Navbar */}
      <nav
        className="navbar scrolled"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" className="logo logo-dark" style={{ textDecoration: 'none' }}>
            RENTZA
          </Link>
        </div>
        <div className="nav-links">
          <ThemeToggle />
          <Link to="/shop" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 600 }}>
            Continue Shopping
          </Link>
          {currentUser ? (
            <Link to="/dashboard/orders" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px' }}>
              My Orders
            </Link>
          ) : (
            <Link to="/login?redirect=/checkout" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', borderRadius: '100px' }}>
              Sign In
            </Link>
          )}
        </div>
      </nav>

      <div className="container" style={{ maxWidth: '1180px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {confirmedOrder ? (
          <div
            style={{
              maxWidth: '640px',
              margin: '2rem auto',
              background: 'var(--bg-secondary)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: '20px',
              padding: '2.5rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem',
              }}
            >
              <CheckCircle2 size={38} />
            </div>
            <h1 style={{ fontSize: '1.85rem', margin: '0 0 0.5rem', fontWeight: 800 }}>Order Confirmed!</h1>
            <p style={{ color: 'var(--text-muted)', margin: '0 0 1.5rem' }}>
              Your event rental order <strong>{confirmedOrder.id}</strong> has been booked and scheduled for dispatch.
            </p>

            <div
              style={{
                background: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '14px',
                padding: '1.25rem',
                marginBottom: '1.5rem',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                fontSize: '0.9rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Order ID</span>
                <strong>{confirmedOrder.id}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Event Date</span>
                <strong>{confirmedOrder.eventDate}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Delivery Venue</span>
                <strong>{confirmedOrder.deliveryAddress}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Total Order Value</span>
                <strong style={{ color: 'var(--primary)' }}>
                  ₹{parseFloat(confirmedOrder.totalAmount || 0).toLocaleString('en-IN')}
                </strong>
              </div>
              {parseFloat(confirmedOrder.cashbackEarned || 0) > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#d4a853' }}>
                  <span>Cashback Reward (On Completion)</span>
                  <strong>+ ₹{parseFloat(confirmedOrder.cashbackEarned).toLocaleString('en-IN')}</strong>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/dashboard/orders" className="btn btn-primary" style={{ padding: '0.85rem 1.5rem', borderRadius: '12px' }}>
                <Package size={17} /> Track Order in My Portal
              </Link>
              <Link to="/shop" className="btn btn-outline-light" style={{ padding: '0.85rem 1.5rem', borderRadius: '12px' }}>
                Browse More Rentals
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div
            style={{
              maxWidth: '560px',
              margin: '3rem auto',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '20px',
              padding: '3rem 2rem',
              textAlign: 'center',
            }}
          >
            <ShoppingCart size={52} color="var(--text-muted)" style={{ margin: '0 auto 1rem', opacity: 0.6 }} />
            <h2 style={{ margin: '0 0 0.5rem' }}>Your Rental Cart is Empty</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Add luxury tents, banquet furniture, lighting, or sound equipment from our catalog to proceed to checkout.
            </p>
            <Link to="/shop" className="btn btn-primary" style={{ padding: '0.85rem 1.75rem', borderRadius: '12px' }}>
              Explore Event Rentals
            </Link>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '1.75rem' }}>
              <Link
                to="/shop"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  marginBottom: '0.5rem',
                }}
              >
                <ArrowLeft size={16} /> Back to Catalog
              </Link>
              <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800 }}>Rental Checkout</h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem', alignItems: 'start' }}>
              {/* Left: Cart Items & Delivery Form */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Cart Items Card */}
                <div
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                  }}
                >
                  <h3 style={{ margin: '0 0 1rem', fontSize: '1.15rem', fontWeight: 700 }}>
                    Selected Equipment ({items.length})
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {items.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          gap: '1rem',
                          alignItems: 'center',
                          paddingBottom: '1rem',
                          borderBottom: '1px solid var(--border-color)',
                          flexWrap: 'wrap',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ width: 72, height: 72, borderRadius: '10px', objectFit: 'cover' }}
                        />
                        <div style={{ flex: 1, minWidth: '160px' }}>
                          <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{item.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            ₹{item.price.toLocaleString('en-IN')}/day × {item.days} day(s)
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Deposit: ₹{item.deposit.toLocaleString('en-IN')}/unit
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: '8px',
                              border: '1px solid var(--border-color)',
                              background: 'var(--bg-main)',
                              color: 'var(--text-main)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Minus size={14} />
                          </button>
                          <strong style={{ minWidth: '24px', textAlign: 'center' }}>{item.qty}</strong>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: '8px',
                              border: '1px solid var(--border-color)',
                              background: 'var(--bg-main)',
                              color: 'var(--text-main)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div style={{ textAlign: 'right', minWidth: '90px' }}>
                          <div style={{ fontWeight: 700 }}>
                            ₹{(item.price * item.qty * item.days).toLocaleString('en-IN')}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#ef4444',
                              cursor: 'pointer',
                              fontSize: '0.75rem',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '3px',
                              marginTop: '2px',
                            }}
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery & Event Details */}
                {!currentUser ? (
                  <div
                    style={{
                      background: 'rgba(5, 150, 105, 0.08)',
                      border: '1px solid rgba(5, 150, 105, 0.3)',
                      borderRadius: '16px',
                      padding: '2rem',
                      textAlign: 'center',
                    }}
                  >
                    <ShieldCheck size={36} color="var(--primary)" style={{ margin: '0 auto 0.75rem' }} />
                    <h3 style={{ margin: '0 0 0.4rem' }}>Sign In to Complete Booking</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                      Sign in to confirm delivery details, redeem RENTZA wallet coins, and track your order live.
                    </p>
                    <Link
                      to="/login?redirect=/checkout"
                      className="btn btn-primary"
                      style={{ padding: '0.85rem 1.75rem', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <LogIn size={17} /> Sign In to Checkout
                    </Link>
                  </div>
                ) : (
                  <form
                    id="checkout-form"
                    onSubmit={handlePlaceOrder}
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>Event & Venue Delivery Details</h3>

                    {error && (
                      <div
                        style={{
                          padding: '0.75rem 1rem',
                          background: 'rgba(239, 68, 68, 0.12)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: '10px',
                          color: '#ef4444',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.85rem',
                        }}
                      >
                        <AlertCircle size={16} /> {error}
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                          Contact Name *
                        </label>
                        <input
                          type="text"
                          required
                          className="prop-input-field"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          className="prop-input-field"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          className="prop-input-field"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                          <Calendar size={13} /> Event Date *
                        </label>
                        <input
                          type="date"
                          required
                          className="prop-input-field"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                        <MapPin size={13} /> Venue / Delivery Address *
                      </label>
                      <input
                        type="text"
                        required
                        className="prop-input-field"
                        placeholder="e.g., Jio World Convention Centre, BKC, Mumbai"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                        Setup & Access Notes (Optional)
                      </label>
                      <input
                        type="text"
                        className="prop-input-field"
                        placeholder="e.g., Rigging slot at 8:00 AM via Service Gate 2"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </form>
                )}
              </div>

              {/* Right: Order Summary & Payment */}
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  position: 'sticky',
                  top: '90px',
                }}
              >
                <h3 style={{ margin: '0 0 1rem', fontSize: '1.15rem', fontWeight: 700 }}>Payment Summary</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Rental Subtotal</span>
                    <span>₹{subtotalRental.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <ShieldCheck size={15} color="var(--primary)" /> Refundable Security Deposit
                    </span>
                    <span>₹{totalDeposit.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Truck size={15} /> Delivery & Rigging
                    </span>
                    <span>₹{totalDelivery.toLocaleString('en-IN')}</span>
                  </div>

                  {currentUser && walletBalance > 0 && (
                    <label
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        background: 'rgba(212, 168, 83, 0.1)',
                        border: '1px solid rgba(212, 168, 83, 0.3)',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <input
                          type="checkbox"
                          checked={useWalletCoins}
                          onChange={(e) => setUseWalletCoins(e.target.checked)}
                        />
                        <Coins size={16} color="#d4a853" />
                        Use Wallet Coins (₹{walletBalance.toLocaleString('en-IN')})
                      </span>
                      {useWalletCoins && (
                        <strong style={{ color: '#10b981' }}>- ₹{coinsApplied.toLocaleString('en-IN')}</strong>
                      )}
                    </label>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: '0.75rem',
                      borderTop: '1px dashed var(--border-color)',
                      fontSize: '1.1rem',
                      fontWeight: 800,
                    }}
                  >
                    <span>Total Order Value</span>
                    <span style={{ color: 'var(--primary)' }}>₹{netPayableTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {currentUser && (
                  <>
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                        Payment Option
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => setPaymentMode('full')}
                          style={{
                            padding: '0.6rem',
                            borderRadius: '10px',
                            border: paymentMode === 'full' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                            background: paymentMode === 'full' ? 'rgba(5, 150, 105, 0.12)' : 'var(--bg-main)',
                            color: 'var(--text-main)',
                            fontWeight: 600,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                          }}
                        >
                          Pay Full (₹{netPayableTotal.toLocaleString('en-IN')})
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMode('deposit')}
                          style={{
                            padding: '0.6rem',
                            borderRadius: '10px',
                            border: paymentMode === 'deposit' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                            background: paymentMode === 'deposit' ? 'rgba(5, 150, 105, 0.12)' : 'var(--bg-main)',
                            color: 'var(--text-main)',
                            fontWeight: 600,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                          }}
                        >
                          Pay Deposit (₹{Math.min(totalDeposit, netPayableTotal).toLocaleString('en-IN')})
                        </button>
                      </div>
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                        <CreditCard size={13} /> Payment Method
                      </label>
                      <select
                        className="prop-input-field"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <option value="UPI / QR Instant">UPI / QR Instant (GPay, PhonePe)</option>
                        <option value="Credit / Debit Card">Credit / Debit Card</option>
                        <option value="Corporate NetBanking">Corporate NetBanking / NEFT</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={submitting}
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '0.95rem', borderRadius: '12px', fontSize: '1rem', fontWeight: 700 }}
                    >
                      {submitting
                        ? 'Confirming Order...'
                        : `Confirm & Pay ₹${amountDueNow.toLocaleString('en-IN')}`}
                    </button>

                    <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#d4a853', textAlign: 'center', fontWeight: 600 }}>
                      Earn +₹{cashbackEarned.toLocaleString('en-IN')} RENTZA Cashback on order completion
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Package, ChevronRight, Loader2, Calendar, ShoppingCart, X, MapPin, Printer, ShieldCheck, Coins } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

export default function UserOrders() {
  const { user } = useOutletContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    fetch(`${API_BASE_URL}/api/orders/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setOrders(data);
        }
      })
      .catch(err => console.warn('Could not fetch user orders:', err))
      .finally(() => setLoading(false));
  }, [user]);

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Completed':
        return { background: '#ecfdf5', color: '#059669' };
      case 'In Progress':
        return { background: '#eff6ff', color: '#2563eb' };
      case 'Pending':
        return { background: '#fef3c7', color: '#d97706' };
      case 'Cancelled':
        return { background: '#fef2f2', color: '#ef4444' };
      default:
        return { background: '#f1f5f9', color: '#64748b' };
    }
  };

  return (
    <div className="dashboard-page">
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Event Rental Orders</h2>
        <Link to="/shop" className="btn btn-primary btn-sm" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
          <ShoppingCart size={15} style={{ marginRight: '6px' }} /> Browse Rentals
        </Link>
      </div>
      
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: '#64748b' }}>
          <Loader2 className="lucide-spin" size={36} style={{ animation: 'spin 1s linear infinite' }} />
        </div>
      ) : orders.length > 0 ? (
        <div className="orders-list">
          <div className="activity-list">
            {orders.map((order) => {
              const itemsList = Array.isArray(order.items) && order.items.length 
                ? order.items.map(i => `${i.qty || 1}x ${i.name || i.title}`).join(', ') 
                : 'Rental package';

              return (
                <div 
                  key={order.id} 
                  className="activity-item" 
                  style={{ alignItems: 'center', padding: '1.25rem', cursor: 'pointer' }}
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="activity-icon purple">
                    <Package size={18} />
                  </div>
                  <div className="activity-details" style={{ flex: 1 }}>
                    <h4 style={{ fontWeight: '700', fontSize: '1.05rem', marginBottom: '0.25rem' }}>
                      Order {order.id}
                    </h4>
                    <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                      {itemsList} • Delivery for {order.eventDate || 'Upcoming Event'}
                    </p>
                    {order.deliveryAddress && (
                      <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                        Venue: {order.deliveryAddress}
                      </p>
                    )}
                  </div>
                  
                  <div 
                    className="status-badge" 
                    style={{ ...getStatusBadgeStyle(order.status), marginRight: '1rem', fontWeight: '600' }}
                  >
                    {order.status}
                  </div>
                  
                  <span className="activity-time" style={{ marginRight: '1rem', fontWeight: '700', fontSize: '1rem' }}>
                    ₹{parseFloat(order.totalAmount || 0).toLocaleString('en-IN')}
                  </span>
                  
                  <ChevronRight 
                    size={20} 
                    color="#94a3b8" 
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-secondary)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <Package size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>No active orders yet</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Once you approve a quotation, your confirmed order will appear here.</p>
          <Link to="/shop" className="btn btn-primary">
            Explore Rental Catalog
          </Link>
        </div>
      )}

      {/* ── Sleek Customer Order Details Modal ── */}
      {selectedOrder && (
        <div className="user-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="user-modal" onClick={(e) => e.stopPropagation()}>
            <div className="user-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(5, 150, 105, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--primary)' 
                }}>
                  <Package size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Order {selectedOrder.id}</h3>
                    <span className="status-badge" style={{ ...getStatusBadgeStyle(selectedOrder.status), padding: '0.2rem 0.6rem' }}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Payment: <strong>{selectedOrder.paymentStatus}</strong>
                  </span>
                </div>
              </div>
              <button className="user-modal-close" onClick={() => setSelectedOrder(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="user-modal-body">
              {/* Event & Logistics */}
              <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Event Logistics
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.9rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Scheduled Delivery: </span>
                    <strong>{selectedOrder.eventDate || 'Scheduled Event'}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Delivery Venue: </span>
                    <strong>{selectedOrder.deliveryAddress || 'Direct Venue Setup'}</strong>
                  </div>
                </div>
              </div>

              {/* Items Card */}
              <div style={{ background: 'var(--bg-main)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  Equipment Included
                </div>
                {Array.isArray(selectedOrder.items) && selectedOrder.items.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', paddingBottom: '0.5rem', borderBottom: idx < selectedOrder.items.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                        <span>
                          <strong style={{ color: 'var(--primary)', marginRight: '6px' }}>{item.qty || 1}x</strong>
                          {item.name || item.title || 'Rental Item'}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Included'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Standard event rental package.</div>
                )}
              </div>

              {/* Cost Summary Banner */}
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(5, 150, 105, 0.02) 100%)', 
                border: '1px solid rgba(5, 150, 105, 0.2)', 
                borderRadius: '12px', 
                padding: '1.1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>
                    Total Amount Paid
                  </span>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>
                    ₹{parseFloat(selectedOrder.totalAmount || 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Deposit Refund Status</span>
                  <div style={{ fontWeight: '600', color: '#059669', fontSize: '0.9rem' }}>
                    {selectedOrder.status === 'Completed' ? 'Refunded' : 'Held in Escrow'}
                  </div>
                </div>
              </div>
            </div>

            <div className="user-modal-footer">
              <button className="btn btn-outline-light" onClick={() => window.print()}>
                <Printer size={16} /> Print Receipt
              </button>
              <button className="btn btn-primary" onClick={() => setSelectedOrder(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

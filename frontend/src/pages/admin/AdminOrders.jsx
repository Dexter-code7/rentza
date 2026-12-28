import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  CheckCircle, 
  Clock, 
  X, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ChevronDown,
  Package,
  User,
  Calendar,
  MapPin,
  Printer,
  Coins,
  FileText
} from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [notification, setNotification] = useState(null);

  // Modals state
  const [selectedOrderForDetails, setSelectedOrderForDetails] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: 'user@rentza.com',
    customerPhone: '+91 98200 12345',
    eventDate: '2026-11-25',
    deliveryAddress: 'Mumbai Prime Venue',
    totalAmount: '12500',
    depositAmount: '3000',
    status: 'In Progress',
    paymentStatus: 'Paid',
    itemsDesc: '10x Banquet Chairs, 2x Floral Staging Archway'
  });

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      const items = formData.itemsDesc.split(',').map(name => ({ name: name.trim(), qty: 1 }));
      const payload = {
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        eventDate: formData.eventDate,
        deliveryAddress: formData.deliveryAddress,
        totalAmount: parseFloat(formData.totalAmount || 0),
        depositAmount: parseFloat(formData.depositAmount || 0),
        status: formData.status,
        paymentStatus: formData.paymentStatus,
        items
      };

      const res = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsModalOpen(false);
        setFormData({
          customerName: '',
          customerEmail: 'user@rentza.com',
          customerPhone: '+91 98200 12345',
          eventDate: '2026-11-25',
          deliveryAddress: 'Mumbai Prime Venue',
          totalAmount: '12500',
          depositAmount: '3000',
          status: 'In Progress',
          paymentStatus: 'Paid',
          itemsDesc: '10x Banquet Chairs, 2x Floral Staging Archway'
        });
        showNotification('New Order successfully created in database!');
        fetchOrders();
      } else {
        showNotification('Failed to create order', 'error');
      }
    } catch (e) {
      showNotification('Network error while creating order', 'error');
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        if (selectedOrderForDetails && selectedOrderForDetails.id === orderId) {
          setSelectedOrderForDetails(prev => ({ ...prev, status: newStatus }));
        }
        showNotification(`Order ${orderId} updated to ${newStatus}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdatePayment = async (orderId, newPayment) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newPayment })
      });
      if (res.ok) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, paymentStatus: newPayment } : o));
        if (selectedOrderForDetails && selectedOrderForDetails.id === orderId) {
          setSelectedOrderForDetails(prev => ({ ...prev, paymentStatus: newPayment }));
        }
        showNotification(`Payment status updated to ${newPayment}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return 'admin-badge-success';
      case 'In Progress': return 'admin-badge-info';
      case 'Pending': return 'admin-badge-warning';
      case 'Cancelled': return 'admin-badge-status';
      default: return '';
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch = !searchQuery || 
      o.id?.toLowerCase().includes(q) || 
      o.customerName?.toLowerCase().includes(q) || 
      o.customerEmail?.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <div>
      {notification && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: notification.type === 'error' ? '#ef4444' : '#10b981',
          color: 'white',
          padding: '0.75rem 1.25rem',
          borderRadius: '8px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: '500'
        }}>
          {notification.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="admin-page-title">Rental Orders</h1>
          <p className="admin-page-subtitle">Track and fulfill all client event rentals and invoice statuses in real-time.</p>
        </div>
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={18} /> New Order
        </button>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <div className="admin-header-search" style={{ width: '280px', backgroundColor: 'var(--admin-bg)' }}>
            <Search size={16} color="var(--admin-text-muted)" />
            <input 
              type="text" 
              placeholder="Search orders or customer..." 
              style={{ fontSize: '0.9rem' }} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['All', 'In Progress', 'Completed', 'Pending', 'Cancelled'].map(s => (
              <button 
                key={s}
                className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-outline-light'}`}
                style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => setStatusFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: 'var(--admin-text-muted)' }}>
            <Loader2 className="lucide-spin" size={36} style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Event Date</th>
                  <th>Total Amount</th>
                  <th>Payment</th>
                  <th>Order Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedOrderForDetails(order)}>
                    <td style={{ fontWeight: '600', color: 'var(--admin-accent-light)' }}>{order.id}</td>
                    <td>
                      <div style={{ fontWeight: '500' }}>{order.customerName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{order.customerEmail}</div>
                    </td>
                    <td>{order.eventDate || 'Scheduled'}</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                      ₹{parseFloat(order.totalAmount || 0).toLocaleString('en-IN')}
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select 
                        value={order.paymentStatus} 
                        onChange={(e) => handleUpdatePayment(order.id, e.target.value)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--admin-border)',
                          borderRadius: '6px',
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem',
                          color: 'var(--admin-text)'
                        }}
                      >
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                        <option value="Partial">Partial</option>
                        <option value="Refunded">Refunded</option>
                      </select>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <select 
                        value={order.status} 
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className={`admin-badge-status ${getStatusBadge(order.status)}`}
                        style={{
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: '600',
                          padding: '0.35rem 0.6rem'
                        }}
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                      <button 
                        className="btn btn-outline-light btn-sm"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: '600' }}
                        onClick={() => setSelectedOrderForDetails(order)}
                      >
                        View Items
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Professional Enterprise Order Details Modal ── */}
      {selectedOrderForDetails && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrderForDetails(null)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '12px', 
                  background: 'rgba(5, 150, 105, 0.15)', 
                  border: '1px solid rgba(5, 150, 105, 0.25)',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'var(--admin-accent-light)' 
                }}>
                  <Package size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h3 className="admin-modal-title">Order {selectedOrderForDetails.id}</h3>
                    <span className={`admin-badge-status ${getStatusBadge(selectedOrderForDetails.status)}`}>
                      {selectedOrderForDetails.status}
                    </span>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '6px', 
                      background: selectedOrderForDetails.paymentStatus === 'Paid' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)', 
                      color: selectedOrderForDetails.paymentStatus === 'Paid' ? '#10b981' : '#f59e0b', 
                      fontWeight: '700',
                      border: '1px solid currentColor'
                    }}>
                      Payment: {selectedOrderForDetails.paymentStatus}
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                    Fulfillment Reference: {selectedOrderForDetails.orderNumber || selectedOrderForDetails.id}
                  </p>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setSelectedOrderForDetails(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-modal-body">
              {/* Customer & Logistics Cards Grid */}
              <div className="detail-card-grid">
                <div className="detail-card">
                  <div className="detail-card-title">
                    <User size={14} /> Customer Information
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '0.35rem', color: 'var(--admin-text)' }}>
                    {selectedOrderForDetails.customerName}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                    {selectedOrderForDetails.customerEmail}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                    {selectedOrderForDetails.customerPhone || '+91 98200 44321'}
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-card-title">
                    <Calendar size={14} /> Event Logistics
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Event Date: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedOrderForDetails.eventDate || 'Scheduled Date'}</strong>
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Venue / Address: </span>
                    <strong style={{ color: 'var(--admin-text)' }}>{selectedOrderForDetails.deliveryAddress || 'Worli Sea Face, Mumbai'}</strong>
                  </div>
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Fulfillment: </span>
                    <span style={{ color: 'var(--admin-accent-light)', fontWeight: '600' }}>White-Glove Delivery & Teardown</span>
                  </div>
                </div>
              </div>

              {/* Items Card */}
              <div className="detail-card" style={{ marginBottom: '1.25rem' }}>
                <div className="detail-card-title">
                  <Package size={14} /> Reserved Inventory & Equipment
                </div>
                {Array.isArray(selectedOrderForDetails.items) && selectedOrderForDetails.items.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {selectedOrderForDetails.items.map((item, idx) => (
                      <div key={idx} className="detail-item-row">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ 
                            background: 'var(--admin-surface)', 
                            border: '1px solid var(--admin-border)', 
                            borderRadius: '6px', 
                            padding: '0.2rem 0.55rem', 
                            fontWeight: '700', 
                            fontSize: '0.85rem',
                            color: 'var(--admin-accent-light)'
                          }}>
                            {item.qty || 1}x
                          </span>
                          <span style={{ fontWeight: '600', color: 'var(--admin-text)' }}>
                            {item.name || item.title || 'Rental Item'}
                          </span>
                        </div>
                        <span style={{ fontWeight: '600', color: 'var(--admin-text-muted)' }}>
                          {item.price ? `₹${parseFloat(item.price).toLocaleString('en-IN')}` : 'Included in Package'}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>
                    Standard event rental package.
                  </div>
                )}
              </div>

              {/* Financial Breakdown Card */}
              <div className="detail-card">
                <div className="detail-card-title">
                  <Coins size={14} /> Invoicing & Statement
                </div>
                <div className="detail-item-row">
                  <span style={{ color: 'var(--admin-text-muted)' }}>Rental Total</span>
                  <span style={{ fontWeight: '600' }}>₹{parseFloat(selectedOrderForDetails.totalAmount || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="detail-item-row">
                  <span style={{ color: 'var(--admin-text-muted)' }}>Refundable Security Deposit</span>
                  <span style={{ fontWeight: '600' }}>₹{parseFloat(selectedOrderForDetails.depositAmount || 0).toLocaleString('en-IN')}</span>
                </div>
                {parseFloat(selectedOrderForDetails.cashbackEarned || 0) > 0 && (
                  <div className="detail-item-row" style={{ color: '#059669' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Coins size={14} /> Rentza Cashback Rewards Credited
                    </span>
                    <span style={{ fontWeight: '700' }}>+₹{parseFloat(selectedOrderForDetails.cashbackEarned).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="detail-total-banner">
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--admin-text-muted)', fontWeight: '700' }}>
                      Gross Order Total
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--admin-accent-light)' }}>
                      ₹{parseFloat(selectedOrderForDetails.totalAmount || 0).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Payment Method</div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--admin-text)' }}>Direct Bank / Wallet</strong>
                  </div>
                </div>
              </div>

              {/* Operations Notes */}
              {selectedOrderForDetails.notes && (
                <div style={{ 
                  marginTop: '1.25rem', 
                  padding: '0.9rem 1.1rem', 
                  background: 'rgba(5, 150, 105, 0.08)', 
                  border: '1px solid rgba(5, 150, 105, 0.25)', 
                  borderRadius: '12px', 
                  fontSize: '0.85rem' 
                }}>
                  <strong style={{ color: 'var(--admin-accent-light)', display: 'block', marginBottom: '0.25rem' }}>
                    Operations Note:
                  </strong>
                  <span style={{ color: 'var(--admin-text)' }}>{selectedOrderForDetails.notes}</span>
                </div>
              )}
            </div>

            <div className="admin-modal-footer" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>Status:</span>
                <select 
                  value={selectedOrderForDetails.status}
                  onChange={(e) => handleUpdateStatus(selectedOrderForDetails.id, e.target.value)}
                  className={`admin-badge-status ${getStatusBadge(selectedOrderForDetails.status)}`}
                  style={{ border: 'none', cursor: 'pointer', padding: '0.35rem 0.7rem', fontWeight: '600' }}
                >
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button 
                  className="btn btn-outline-light"
                  onClick={() => window.print()}
                >
                  <Printer size={16} /> Print Receipt
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => setSelectedOrderForDetails(null)}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── New Order Modal ── */}
      {isModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Create Event Rental Order</h2>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="admin-form-label">Client Name *</label>
                <input 
                  type="text" 
                  required 
                  className="admin-input" 
                  placeholder="e.g. Vikram Singhania"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="admin-form-label">Client Email</label>
                  <input 
                    type="email" 
                    className="admin-input" 
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  />
                </div>
                <div>
                  <label className="admin-form-label">Event Date</label>
                  <input 
                    type="date" 
                    className="admin-input" 
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="admin-form-label">Total Amount (₹) *</label>
                  <input 
                    type="number" 
                    required 
                    className="admin-input" 
                    value={formData.totalAmount}
                    onChange={(e) => setFormData({ ...formData, totalAmount: e.target.value })}
                  />
                </div>
                <div>
                  <label className="admin-form-label">Initial Status</label>
                  <select 
                    className="admin-input"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="admin-form-label">Rental Items Summary</label>
                <input 
                  type="text" 
                  className="admin-input" 
                  placeholder="100x Banquet Chairs, 2x Chandelier"
                  value={formData.itemsDesc}
                  onChange={(e) => setFormData({ ...formData, itemsDesc: e.target.value })}
                />
              </div>

              <div>
                <label className="admin-form-label">Delivery Address / Venue</label>
                <input 
                  type="text" 
                  className="admin-input" 
                  placeholder="Worli Sea Face Banquet Hall"
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                />
              </div>

              <div className="admin-modal-footer" style={{ padding: 0, border: 'none', marginTop: '1rem' }}>
                <button type="button" className="btn btn-outline-light" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;

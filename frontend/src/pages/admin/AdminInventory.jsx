import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, CheckCircle2, AlertCircle, Loader2, X, Package, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config/api';

const AdminInventory = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);

  // Modals state
  const [stockProductModal, setStockProductModal] = useState(null);
  const [tempStock, setTempStock] = useState(0);
  const [productToDelete, setProductToDelete] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/products`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('Failed to fetch inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/products/${productToDelete.id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== productToDelete.id));
        showNotification(`Product "${productToDelete.name}" deleted from database.`);
      } else {
        showNotification('Failed to delete product', 'error');
      }
    } catch (err) {
      showNotification('Network error while deleting', 'error');
    } finally {
      setProductToDelete(null);
    }
  };

  const confirmUpdateStock = async () => {
    if (!stockProductModal) return;
    try {
      const newStock = parseInt(tempStock, 10);
      const res = await fetch(`${API_BASE_URL}/api/products/${stockProductModal.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: newStock })
      });
      if (res.ok) {
        setProducts(products.map(p => p.id === stockProductModal.id ? { ...p, stock: newStock } : p));
        showNotification(`Stock count for "${stockProductModal.name}" updated to ${newStock}`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setStockProductModal(null);
    }
  };

  const filteredProducts = products.filter(p => {
    const q = searchQuery.toLowerCase();
    return !searchQuery || 
      p.name?.toLowerCase().includes(q) || 
      p.id?.toLowerCase().includes(q) || 
      p.sku?.toLowerCase().includes(q) || 
      p.category?.toLowerCase().includes(q);
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'admin-badge-success';
      case 'Low Stock': return 'admin-badge-warning';
      case 'Out of Stock': return 'admin-badge-status';
      default: return '';
    }
  };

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
          <h1 className="admin-page-title">Inventory Catalog</h1>
          <p className="admin-page-subtitle">Manage your live database rental catalog, pricing, and stock availability.</p>
        </div>
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
          onClick={() => navigate('/admin/inventory/add')}
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header">
          <div className="admin-header-search" style={{ width: '320px', backgroundColor: 'var(--admin-bg)' }}>
            <Search size={16} color="var(--admin-text-muted)" />
            <input 
              type="text" 
              placeholder="Search by name, SKU, or category..." 
              style={{ fontSize: '0.9rem' }} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
            Showing {filteredProducts.length} items from database
          </span>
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
                  <th>Product Info</th>
                  <th>Category</th>
                  <th>Stock Available</th>
                  <th>Price Rate</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => {
                  const firstImg = Array.isArray(product.images) && product.images[0] ? product.images[0] : null;
                  return (
                    <tr key={product.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ 
                            width: '48px', 
                            height: '48px', 
                            borderRadius: '8px', 
                            background: 'var(--admin-bg)', 
                            border: '1px solid var(--admin-border)', 
                            overflow: 'hidden',
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center' 
                          }}>
                            {firstImg ? (
                              <img src={firstImg} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              <span style={{ fontSize: '0.65rem', color: 'var(--admin-text-muted)' }}>PRD</span>
                            )}
                          </div>
                          <div>
                            <div style={{ fontWeight: '600' }}>{product.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{product.id} • SKU: {product.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--admin-text-muted)' }}>{product.category}</td>
                      <td>
                        <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{product.stock} in stock</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{product.reserved || 0} reserved</div>
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                        ₹{Number(product.price).toLocaleString('en-IN')} / day
                      </td>
                      <td>
                        <span 
                          className={`admin-badge-status ${getStatusColor(product.status)}`} 
                          style={{ ...(product.status === 'Out of Stock' ? { color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' } : {}) }}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button 
                            className="admin-icon-btn" 
                            style={{ width: '32px', height: '32px' }} 
                            title="Adjust Stock"
                            onClick={() => {
                              setStockProductModal(product);
                              setTempStock(product.stock);
                            }}
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            className="admin-icon-btn" 
                            style={{ width: '32px', height: '32px' }} 
                            title="Delete"
                            onClick={() => setProductToDelete(product)}
                          >
                            <Trash2 size={14} color="#ef4444" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Professional Adjust Stock Modal ── */}
      {stockProductModal && (
        <div className="admin-modal-overlay" onClick={() => setStockProductModal(null)}>
          <div className="admin-modal admin-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Package size={20} color="var(--admin-accent-light)" />
                <h3 className="admin-modal-title">Adjust Stock Level</h3>
              </div>
              <button className="admin-modal-close" onClick={() => setStockProductModal(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="admin-modal-body">
              <div style={{ marginBottom: '1rem' }}>
                <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--admin-text)' }}>
                  {stockProductModal.name}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                  ID: {stockProductModal.id} • SKU: {stockProductModal.sku}
                </span>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Available Inventory Units</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <button 
                    type="button" 
                    className="btn btn-outline-light"
                    style={{ width: '42px', height: '42px', fontSize: '1.25rem', padding: 0 }}
                    onClick={() => setTempStock(Math.max(0, Number(tempStock) - 1))}
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    className="admin-input" 
                    style={{ textAlign: 'center', fontSize: '1.2rem', fontWeight: '700' }}
                    value={tempStock}
                    onChange={(e) => setTempStock(e.target.value)}
                  />
                  <button 
                    type="button" 
                    className="btn btn-outline-light"
                    style={{ width: '42px', height: '42px', fontSize: '1.25rem', padding: 0 }}
                    onClick={() => setTempStock(Number(tempStock) + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setStockProductModal(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmUpdateStock}>
                Save Stock
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Professional Confirm Delete Modal ── */}
      {productToDelete && (
        <div className="admin-modal-overlay" onClick={() => setProductToDelete(null)}>
          <div className="admin-modal admin-modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#ef4444' }}>
                <AlertTriangle size={22} />
                <h3 className="admin-modal-title" style={{ color: '#ef4444' }}>Delete Rental Item</h3>
              </div>
              <button className="admin-modal-close" onClick={() => setProductToDelete(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="admin-modal-body">
              <p style={{ color: 'var(--admin-text)', fontSize: '0.95rem', margin: '0 0 1rem' }}>
                Are you sure you want to permanently delete <strong>"{productToDelete.name}"</strong> ({productToDelete.id}) from your database catalog?
              </p>
              <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.08)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '0.8rem', color: '#ef4444' }}>
                This action cannot be undone. Any historical quotations referring to this item will be preserved.
              </div>
            </div>
            <div className="admin-modal-footer">
              <button className="btn btn-outline-light" onClick={() => setProductToDelete(null)}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                style={{ background: '#ef4444', borderColor: '#ef4444' }}
                onClick={confirmDelete}
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInventory;

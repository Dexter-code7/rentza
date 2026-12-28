import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, CheckCircle, Image as ImageIcon, AlertCircle, X } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminProductForm = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
    category: 'Furniture',
    catId: 'furniture',
    price: 500,
    deposit: 200,
    delivery: 100,
    stock: 25,
    status: 'Available',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    features: 'Sturdy steel construction, Premium upholstery, Professional event grade'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'category') {
      const catMap = {
        'Furniture': 'furniture',
        'Lighting': 'lighting',
        'Tents': 'tents',
        'Decoration': 'decor',
        'Appliances': 'appliances',
        'Tableware': 'tableware'
      };
      setFormData(prev => ({
        ...prev,
        category: value,
        catId: catMap[value] || 'furniture'
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!formData.name || !formData.price) {
      setErrorMessage('Please provide product name and rental price.');
      return;
    }

    setSubmitting(true);
    try {
      const featureArray = formData.features.split(',').map(f => f.trim()).filter(Boolean);
      const imagesArray = [formData.imageUrl.trim() || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80'];

      const payload = {
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        catId: formData.catId,
        price: parseFloat(formData.price),
        deposit: parseFloat(formData.deposit || 0),
        delivery: parseFloat(formData.delivery || 0),
        stock: parseInt(formData.stock || 10, 10),
        status: formData.status,
        description: formData.description,
        features: featureArray,
        images: imagesArray
      };

      const res = await fetch(`${API_BASE_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        navigate('/admin/inventory');
      } else {
        const err = await res.json();
        setErrorMessage(`Error adding product: ${err.message || 'Server error'}`);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Network error while saving product. Please verify database connectivity.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            type="button"
            className="admin-icon-btn" 
            style={{ border: '1px solid var(--admin-border)', borderRadius: '8px' }}
            onClick={() => navigate('/admin/inventory')}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="admin-page-title">Add New Product</h1>
            <p className="admin-page-subtitle">Create a new rental item in your MySQL database catalog.</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="button" 
            className="btn btn-outline-light" 
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
            onClick={() => navigate('/admin/inventory')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
            disabled={submitting}
          >
            <CheckCircle size={16} /> {submitting ? 'Publishing...' : 'Publish Product'}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#ef4444',
          padding: '0.85rem 1.25rem',
          borderRadius: '12px',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{errorMessage}</span>
          </div>
          <button 
            type="button" 
            onClick={() => setErrorMessage('')} 
            style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
        
        {/* Main Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Basic Info Panel */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Basic Information</h2>
            </div>
            
            <div className="admin-form-group">
              <label className="admin-form-label">Product Name *</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="admin-input" 
                placeholder="e.g., Luxury Clear Top Tent" 
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">SKU</label>
                <input 
                  type="text" 
                  name="sku" 
                  className="admin-input" 
                  value={formData.sku}
                  onChange={handleChange}
                />
              </div>
              <div className="admin-form-group">
                <label className="admin-form-label">Category</label>
                <select 
                  name="category" 
                  className="admin-input"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option>Furniture</option>
                  <option>Lighting</option>
                  <option>Tents</option>
                  <option>Decoration</option>
                  <option>Appliances</option>
                  <option>Tableware</option>
                </select>
              </div>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label">Key Features (comma-separated)</label>
              <input 
                type="text" 
                name="features" 
                className="admin-input" 
                placeholder="Weatherproof, Sound sync, Dimmable LED" 
                value={formData.features}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-group" style={{ marginBottom: 0 }}>
              <label className="admin-form-label">Description</label>
              <textarea 
                name="description" 
                rows={4} 
                className="admin-input admin-textarea" 
                placeholder="Detailed description of the rental item..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          {/* Pricing Panel */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Pricing & Costs</h2>
            </div>
            
            <div className="admin-form-grid-2">
              <div className="admin-form-group">
                <label className="admin-form-label">Rental Price (per day) *</label>
                <div className="admin-input-group">
                  <span className="admin-input-prefix">₹</span>
                  <input 
                    type="number" 
                    name="price" 
                    required 
                    className="admin-input has-prefix" 
                    placeholder="0.00" 
                    value={formData.price}
                    onChange={handleChange}
                  />
                </div>
              </div>
              
              <div className="admin-form-group">
                <label className="admin-form-label">Security Deposit</label>
                <div className="admin-input-group">
                  <span className="admin-input-prefix">₹</span>
                  <input 
                    type="number" 
                    name="deposit" 
                    className="admin-input has-prefix" 
                    placeholder="0.00" 
                    value={formData.deposit}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="admin-form-group" style={{ marginBottom: 0 }}>
                <label className="admin-form-label">Delivery Charges</label>
                <div className="admin-input-group">
                  <span className="admin-input-prefix">₹</span>
                  <input 
                    type="number" 
                    name="delivery" 
                    className="admin-input has-prefix" 
                    placeholder="0.00" 
                    value={formData.delivery}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Side Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Media Panel */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Image URL</h2>
            </div>
            
            <div className="admin-form-group">
              <label className="admin-form-label">Primary Image URL</label>
              <input 
                type="url" 
                name="imageUrl" 
                className="admin-input" 
                placeholder="https://images.unsplash.com/..." 
                value={formData.imageUrl}
                onChange={handleChange}
              />
            </div>
            {formData.imageUrl && (
              <div style={{ width: '100%', height: '140px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--admin-border)' }}>
                <img src={formData.imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
          </div>

          {/* Inventory Panel */}
          <div className="admin-panel">
            <div className="admin-panel-header">
              <h2 className="admin-panel-title">Inventory & Status</h2>
            </div>
            
            <div className="admin-form-group">
              <label className="admin-form-label">Total Stock Quantity</label>
              <input 
                type="number" 
                name="stock" 
                className="admin-input" 
                placeholder="e.g., 50" 
                value={formData.stock}
                onChange={handleChange}
              />
            </div>

            <div className="admin-form-group" style={{ marginBottom: 0 }}>
              <label className="admin-form-label">Availability Status</label>
              <select 
                name="status" 
                className="admin-input"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </form>
  );
};

export default AdminProductForm;

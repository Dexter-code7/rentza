import { useState, useEffect } from 'react';
import { Search, Filter, UserPlus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterRole, setFilterRole] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalError, setModalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Customer',
    status: 'Active'
  });

  // Karma Edit State
  const [editingKarma, setEditingKarma] = useState(null);
  const [tempKarma, setTempKarma] = useState('');

  // Edit / Delete User State
  const [editingUser, setEditingUser] = useState(null);
  const [editUserForm, setEditUserForm] = useState({ name: '', email: '', phone: '', role: 'Customer', status: 'Active' });
  const [userToDelete, setUserToDelete] = useState(null);
  const [editError, setEditError] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const openEditUser = (u) => {
    setEditError('');
    setEditingUser(u);
    setEditUserForm({
      name: u.name || '',
      email: u.email || '',
      phone: u.phone || '',
      role: u.role || 'Customer',
      status: u.status || 'Active'
    });
  };

  const handleSaveUserEdit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    setIsSavingEdit(true);
    setEditError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editUserForm),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update user');
      }
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...data } : u));
      setEditingUser(null);
    } catch (err) {
      setEditError(err.message || 'Failed to update user');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleConfirmDeleteUser = async () => {
    if (!userToDelete) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${userToDelete.id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to delete user');
      }
      setUsers(users.filter(u => u.id !== userToDelete.id));
    } catch (err) {
      setError(err.message || 'Failed to delete user');
    } finally {
      setUserToDelete(null);
    }
  };

  const handleUpdateKarma = async (userId, currentRole) => {
    if (currentRole !== 'Vendor') return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/${userId}/karma`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ karmaScore: parseInt(tempKarma, 10) }),
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Failed to update karma: ${errText}`);
      }
      
      setUsers(users.map(u => u.id === userId ? { ...u, karmaScore: parseInt(tempKarma, 10) } : u));
      setEditingKarma(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setModalError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to create user');
      }

      // Refresh users list
      const fetchResponse = await fetch(`${API_BASE_URL}/api/users`);
      const newData = await fetchResponse.json();
      setUsers(newData);
      
      // Close modal and reset form
      setIsModalOpen(false);
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'Customer',
        status: 'Active'
      });
    } catch (err) {
      console.error('Error creating user:', err);
      setModalError(err.message || 'Failed to create user');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/users`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError('Failed to load users');
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const getRoleBadge = (role) => {
    switch(role) {
      case 'Admin': return 'admin-badge-info';
      case 'SuperAdmin': return 'admin-badge-info';
      case 'AccountManager': return 'admin-badge-warning';
      case 'Employee': return 'admin-badge-success';
      case 'Vendor': return 'admin-badge-primary';
      default: return 'admin-badge-status'; 
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const filteredUsers = users.filter(user => {
    // Role filter
    if (filterRole === 'Admins' && !['Admin', 'SuperAdmin'].includes(user.role)) return false;
    if (filterRole === 'Employees' && !['Employee', 'AccountManager'].includes(user.role)) return false;
    if (filterRole === 'Customers' && user.role !== 'Customer') return false;
    if (filterRole === 'Vendors' && user.role !== 'Vendor') return false;
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!user.name?.toLowerCase().includes(query) && !user.email?.toLowerCase().includes(query)) {
        return false;
      }
    }
    
    return true;
  });

  return (
    <div>
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="admin-page-title">Users & Roles</h1>
          <p className="admin-page-subtitle">Manage system users, permissions, and roles.</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }} onClick={() => { setModalError(''); setIsModalOpen(true); }}>
          <UserPlus size={18} /> Add User
        </button>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header" style={{ borderBottom: '1px solid var(--admin-border)', paddingBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }}>
            {['All Users', 'Admins', 'Employees', 'Customers', 'Vendors'].map(tab => {
              const isActive = (filterRole === 'All' && tab === 'All Users') || filterRole === tab;
              return (
                <button 
                  key={tab}
                  className="admin-badge-status" 
                  onClick={() => setFilterRole(tab === 'All Users' ? 'All' : tab)}
                  style={{ 
                    background: isActive ? 'var(--admin-surface)' : 'transparent', 
                    border: `1px solid ${isActive ? 'var(--admin-accent)' : 'transparent'}`, 
                    color: isActive ? 'var(--admin-accent-light)' : 'var(--admin-text-muted)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="admin-panel-header" style={{ marginTop: '1.5rem' }}>
          <div className="admin-header-search" style={{ width: '300px', backgroundColor: 'var(--admin-bg)' }}>
            <Search size={16} color="var(--admin-text-muted)" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              style={{ fontSize: '0.9rem' }} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="admin-icon-btn" style={{ border: '1px solid var(--admin-border)', borderRadius: '8px' }}>
            <Filter size={16} />
          </button>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>Loading users...</div>
          ) : error ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#ff4d4f' }}>{error}</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Karma</th>
                  <th>Joined Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div className="admin-avatar" style={{ background: 'var(--admin-surface)', border: '1px solid var(--admin-border)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: 'var(--admin-text)' }}>
                          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600' }}>{user.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`admin-badge-status ${getRoleBadge(user.role || 'Customer')}`}>
                        {user.role || 'Customer'}
                      </span>
                    </td>
                    <td>
                      {user.role === 'Vendor' ? (
                        editingKarma === user.id ? (
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input 
                              type="number" 
                              value={tempKarma} 
                              onChange={(e) => setTempKarma(e.target.value)} 
                              style={{ width: '60px', padding: '0.2rem', borderRadius: '4px', border: '1px solid var(--admin-border)' }}
                              autoFocus
                            />
                            <button onClick={() => handleUpdateKarma(user.id, user.role)} style={{ border: 'none', background: 'var(--admin-accent)', color: 'white', borderRadius: '4px', cursor: 'pointer', padding: '4px 8px', fontSize: '0.8rem' }}>Save</button>
                            <button onClick={() => setEditingKarma(null)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex' }}><X size={16} color="var(--admin-text-muted)" /></button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <span style={{ fontWeight: '700', color: 'var(--admin-accent-light)', background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.75rem', borderRadius: '100px' }}>{user.karmaScore !== undefined ? user.karmaScore : 100}</span>
                            <button 
                              onClick={() => { setEditingKarma(user.id); setTempKarma(user.karmaScore !== undefined ? user.karmaScore : 100); }}
                              style={{ background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.6, fontSize: '0.8rem', textDecoration: 'underline' }}
                            >
                              Edit
                            </button>
                          </div>
                        )
                      ) : (
                        <span style={{ color: 'var(--admin-text-muted)' }}>N/A</span>
                      )}
                    </td>
                    <td style={{ color: 'var(--admin-text-muted)' }}>{formatDate(user.createdAt || '2026-01-01T00:00:00Z')}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className={`pulse-dot ${(user.status || 'Active') === 'Active' ? 'online' : 'offline'}`}></div>
                        <span style={{ fontSize: '0.85rem' }}>{user.status || 'Active'}</span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          title="Edit User"
                          onClick={() => openEditUser(user)}
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn"
                          title="Delete User"
                          style={{ color: '#ef4444' }}
                          onClick={() => setUserToDelete(user)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--admin-text-muted)' }}>
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Add New User</h2>
              <button className="admin-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleCreateUser}>
              <div className="admin-modal-body">
                {modalError && (
                  <div style={{
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#ef4444',
                    padding: '0.75rem 1rem',
                    borderRadius: '10px',
                    marginBottom: '1rem',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <AlertCircle size={16} />
                    <span>{modalError}</span>
                  </div>
                )}
                <div className="admin-form-group">
                  <label className="admin-form-label">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    className="admin-input" 
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="admin-form-group">
                  <label className="admin-form-label">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    className="admin-input" 
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="admin-form-group">
                  <label className="admin-form-label">Password</label>
                  <input 
                    type="password" 
                    name="password"
                    className="admin-input" 
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="admin-form-grid-2">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Role</label>
                    <select 
                      name="role"
                      className="admin-input"
                      value={formData.role}
                      onChange={handleInputChange}
                    >
                      <option value="Customer">Customer</option>
                      <option value="Vendor">Vendor</option>
                      <option value="Employee">Employee</option>
                      <option value="AccountManager">Account Manager</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                  
                  <div className="admin-form-group">
                    <label className="admin-form-label">Status</label>
                    <select 
                      name="status"
                      className="admin-input"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="admin-modal-footer">
                <button 
                  type="button" 
                  className="btn" 
                  style={{ background: 'transparent', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Edit User</h2>
              <button className="admin-modal-close" onClick={() => setEditingUser(null)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSaveUserEdit}>
              <div className="admin-modal-body">
                {editError && (
                  <div style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', padding: '0.75rem 1rem', borderRadius: '10px', marginBottom: '1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={16} />
                    <span>{editError}</span>
                  </div>
                )}
                <div className="admin-form-group">
                  <label className="admin-form-label">Full Name</label>
                  <input type="text" className="admin-input" value={editUserForm.name} onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Email Address</label>
                  <input type="email" className="admin-input" value={editUserForm.email} onChange={(e) => setEditUserForm({ ...editUserForm, email: e.target.value })} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Phone Number</label>
                  <input type="text" className="admin-input" value={editUserForm.phone} onChange={(e) => setEditUserForm({ ...editUserForm, phone: e.target.value })} placeholder="+91 98200 12345" />
                </div>
                <div className="admin-form-grid-2">
                  <div className="admin-form-group">
                    <label className="admin-form-label">Role</label>
                    <select className="admin-input" value={editUserForm.role} onChange={(e) => setEditUserForm({ ...editUserForm, role: e.target.value })}>
                      <option value="Customer">Customer</option>
                      <option value="Vendor">Vendor</option>
                      <option value="Employee">Employee</option>
                      <option value="AccountManager">Account Manager</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Status</label>
                    <select className="admin-input" value={editUserForm.status} onChange={(e) => setEditUserForm({ ...editUserForm, status: e.target.value })}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }} onClick={() => setEditingUser(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSavingEdit}>
                  {isSavingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {userToDelete && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: '420px' }}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Delete User</h2>
              <button className="admin-modal-close" onClick={() => setUserToDelete(null)}>
                <X size={20} />
              </button>
            </div>
            <div className="admin-modal-body">
              <p style={{ margin: 0, color: 'var(--admin-text-muted)', lineHeight: 1.5 }}>
                Are you sure you want to delete <strong style={{ color: 'var(--admin-text)' }}>{userToDelete.name}</strong> ({userToDelete.email})? This action cannot be undone.
              </p>
            </div>
            <div className="admin-modal-footer">
              <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }} onClick={() => setUserToDelete(null)}>
                Cancel
              </button>
              <button type="button" className="btn" style={{ background: '#ef4444', color: '#fff', border: 'none' }} onClick={handleConfirmDeleteUser}>
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;

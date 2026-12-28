import { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Coins, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Edit2, 
  Trash2, 
  ExternalLink, 
  Eye, 
  Star, 
  Calendar, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Phone, 
  ShieldCheck, 
  BedDouble, 
  Maximize2, 
  FileText,
  RotateCcw,
  Check,
  X,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { propertyService } from '../../services/propertyService';
import { PROPERTY_CATEGORIES } from '../../data/propertiesData';
import { API_BASE_URL } from '../../config/api';

export default function AdminProperties() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory', 'visits', 'leases', 'analytics'
  const [properties, setProperties] = useState([]);
  const [visits, setVisits] = useState([]);
  const [leases, setLeases] = useState([]);
  
  // Filters for inventory
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Quick action notifications
  const [notification, setNotification] = useState(null);

  // Quick View / Edit Modal
  const [selectedPropertyForPreview, setSelectedPropertyForPreview] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [assignModalVisit, setAssignModalVisit] = useState(null);
  
  // Real database staff users from Users & Roles
  const [staffUsers, setStaffUsers] = useState([
    { id: 1, name: 'Vikram Malhotra', role: 'Employee', phone: '+91 98201 55432', email: 'vikram.m@rentza.com' },
    { id: 2, name: 'Ananya Deshmukh', role: 'Employee', phone: '+91 98902 33119', email: 'ananya.d@rentza.com' },
    { id: 3, name: 'Karan Singhania', role: 'Employee', phone: '+91 98119 77884', email: 'karan.s@rentza.com' }
  ]);

  const [assignForm, setAssignForm] = useState({
    selectedStaffId: 1,
    agentName: 'Vikram Malhotra',
    agentPhone: '+91 98201 55432',
    agentEmail: 'vikram.m@rentza.com',
    meetingInstructions: 'Concierge will meet client at property entrance / reception.',
    visitSlot: '11:30 AM'
  });

  // Load data
  const loadAllData = async () => {
    setProperties(propertyService.getProperties());
    setVisits(propertyService.getVisits());
    setLeases(propertyService.getLeases());
    try {
      const [props, vists, lses] = await Promise.all([
        propertyService.fetchProperties(),
        propertyService.fetchVisits(),
        propertyService.fetchLeases()
      ]);
      if (props) setProperties(props);
      if (vists) setVisits(vists);
      if (lses) setLeases(lses);

      // Fetch active staff users from DB
      const usersRes = await fetch(`${API_BASE_URL}/api/users`);
      if (usersRes.ok) {
        const allUsers = await usersRes.json();
        const staff = allUsers.filter(u => u.role === 'Employee' || u.role === 'Admin');
        if (staff.length > 0) {
          setStaffUsers(staff);
        }
      }
    } catch (e) {
      console.warn('API sync warning:', e);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      const matchCity = cityFilter === 'all' || prop.city.toLowerCase() === cityFilter.toLowerCase();
      const matchCat = categoryFilter === 'all' || prop.category === categoryFilter;
      const matchStatus = statusFilter === 'all' || (prop.status || 'Available').toLowerCase() === statusFilter.toLowerCase();
      const matchSearch = !searchQuery || 
        prop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prop.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prop.bhk.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCity && matchCat && matchStatus && matchSearch;
    });
  }, [properties, cityFilter, categoryFilter, statusFilter, searchQuery]);

  // Handle Delete
  const handleDeleteProperty = async (id) => {
    await propertyService.deleteProperty(id);
    await loadAllData();
    setConfirmDeleteId(null);
    showNotification('Property removed from catalog and database successfully.');
  };

  // Handle Status Change
  const handleStatusChange = async (id, newStatus) => {
    await propertyService.updateProperty(id, { status: newStatus });
    await loadAllData();
    showNotification(`Property status updated to "${newStatus}"`);
  };

  // Handle Toggle Featured
  const handleToggleFeatured = async (id) => {
    const updated = await propertyService.toggleFeatured(id);
    await loadAllData();
    showNotification(`Property ${updated?.isFeatured ? 'marked as Featured' : 'removed from Featured'}`);
  };

  // Handle Visit status update
  const handleUpdateVisitStatus = async (visitId, newStatus) => {
    await propertyService.updateVisitStatus(visitId, newStatus);
    await loadAllData();
    showNotification(`Visit status changed to ${newStatus}`);
  };

  // Open Specialist Assignment Modal
  const handleOpenAssignModal = (visit) => {
    setAssignModalVisit(visit);
    
    // Attempt to match with staffUsers
    const matched = staffUsers.find(s => (visit.agentName || '').toLowerCase().includes(s.name.toLowerCase()));
    const defaultStaff = matched || staffUsers[0] || {
      id: 1,
      name: 'Vikram Malhotra',
      phone: '+91 98201 55432',
      email: 'vikram.m@rentza.com'
    };

    setAssignForm({
      selectedStaffId: matched ? matched.id : (visit.agentName ? 'custom' : defaultStaff.id),
      agentName: visit.agentName || defaultStaff.name,
      agentPhone: visit.agentPhone || defaultStaff.phone || '+91 98201 55432',
      agentEmail: visit.agentEmail || defaultStaff.email || 'vikram.m@rentza.com',
      meetingInstructions: visit.meetingInstructions || 'Concierge will meet client at property entrance / reception.',
      visitSlot: visit.visitSlot || '11:30 AM'
    });
  };

  // Handle staff selection (syncs ALL fields: Name, Phone, Email)
  const handleSelectStaff = (staff) => {
    if (!staff || staff === 'custom') {
      setAssignForm(prev => ({
        ...prev,
        selectedStaffId: 'custom',
        agentName: '',
        agentPhone: '',
        agentEmail: ''
      }));
    } else {
      setAssignForm(prev => ({
        ...prev,
        selectedStaffId: staff.id,
        agentName: staff.name,
        agentPhone: staff.phone || '+91 98200 12345',
        agentEmail: staff.email || ''
      }));
    }
  };

  // Save Assignment
  const handleSaveAssignment = async (e) => {
    e.preventDefault();
    if (!assignModalVisit) return;
    await propertyService.updateVisit(assignModalVisit.id, {
      status: 'Confirmed',
      ...assignForm
    });
    const clientName = assignModalVisit.clientName;
    setAssignModalVisit(null);
    await loadAllData();
    showNotification(`Visit confirmed! ${assignForm.agentName} assigned as concerned executive for ${clientName}.`);
  };

  // Handle Lease Cashback Approval
  const handleApproveLease = async (leaseId, tenantName, amount) => {
    await propertyService.approveLeaseCashback(leaseId);
    await loadAllData();
    showNotification(`Approved! ₹${amount.toLocaleString('en-IN')} cashback credited to ${tenantName}'s wallet.`);
  };

  // Handle Lease Cashback Rejection
  const handleRejectLease = async (leaseId, tenantName) => {
    await propertyService.rejectLeaseCashback(leaseId);
    await loadAllData();
    showNotification(`Lease cashback claim for ${tenantName} marked as Rejected.`);
  };

  // Reset defaults
  const handleResetData = () => {
    setShowResetModal(true);
  };

  // Metrics calculation
  const totalPropertiesCount = properties.length;
  const mumbaiCount = properties.filter(p => p.city?.toLowerCase() === 'mumbai').length;
  const puneCount = properties.filter(p => p.city?.toLowerCase() === 'pune').length;
  const totalMonthlyRentalGMV = properties.reduce((acc, curr) => acc + (Number(curr.monthlyRent) || 0), 0);
  const totalCashbackRewards = properties.reduce((acc, curr) => acc + (Number(curr.cashbackAmount) || 0), 0);
  const pendingVisitsCount = visits.filter(v => v.status === 'Pending').length;
  const activeLeasesCount = leases.length;

  return (
    <div className="admin-properties-wrapper">
      {/* Toast Notification */}
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          <CheckCircle2 size={18} />
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Header */}
      <div className="admin-page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <h1 className="admin-page-title" style={{ margin: 0 }}>Property Management Hub</h1>
            <span className="admin-badge-status admin-badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Building2 size={13} /> Real Estate Portal
            </span>
          </div>
          <p className="admin-page-subtitle">
            Control residential apartments, flats, co-living units in Mumbai & Pune, track prospective tenant tours, and disburse rent cashback.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button 
            className="btn btn-outline-light" 
            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}
            onClick={handleResetData}
            title="Reload default property listings and sample bookings"
          >
            <RotateCcw size={15} /> Reset Demo Data
          </button>
          
          <Link 
            to="/admin/bulk-buying" 
            className="btn btn-outline-light" 
            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', borderColor: 'rgba(59, 130, 246, 0.4)', color: '#60a5fa' }}
          >
            <Users size={15} /> Bulk Buying Syndicates
          </Link>

          <Link 
            to="/properties" 
            target="_blank" 
            className="btn btn-outline-light" 
            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}
          >
            <ExternalLink size={15} /> View Live Portal
          </Link>

          <button 
            className="btn btn-primary" 
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
            onClick={() => navigate('/admin/properties/add')}
          >
            <Plus size={18} /> Add New Property
          </button>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="admin-grid-4" style={{ marginBottom: '1.75rem' }}>
        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Listed Units</span>
            <div className="admin-stat-icon" style={{ backgroundColor: 'rgba(5, 150, 105, 0.1)', color: 'var(--admin-accent)' }}>
              <Building2 size={22} />
            </div>
          </div>
          <div className="admin-stat-value">{totalPropertiesCount}</div>
          <div className="admin-stat-trend positive">
            <span className="admin-stat-trend-text">{mumbaiCount} Mumbai • {puneCount} Pune</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Monthly Rental Portfolio</span>
            <div className="admin-stat-icon" style={{ backgroundColor: 'rgba(14, 165, 233, 0.1)', color: '#0ea5e9' }}>
              <TrendingUp size={22} />
            </div>
          </div>
          <div className="admin-stat-value">₹{totalMonthlyRentalGMV.toLocaleString('en-IN')}</div>
          <div className="admin-stat-trend positive">
            <span className="admin-stat-trend-text">Average ₹{Math.round(totalMonthlyRentalGMV / (totalPropertiesCount || 1)).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Total Cashback Locked</span>
            <div className="admin-stat-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
              <Coins size={22} />
            </div>
          </div>
          <div className="admin-stat-value" style={{ color: '#d97706' }}>₹{totalCashbackRewards.toLocaleString('en-IN')}</div>
          <div className="admin-stat-trend positive">
            <span className="admin-stat-trend-text">Up to 30% direct wallet cashback</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-header">
            <span className="admin-stat-title">Scheduled Tours / Visits</span>
            <div className="admin-stat-icon" style={{ backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>
              <Calendar size={22} />
            </div>
          </div>
          <div className="admin-stat-value">{visits.length}</div>
          <div className={`admin-stat-trend ${pendingVisitsCount > 0 ? 'negative' : 'positive'}`}>
            <span className="admin-stat-trend-text">{pendingVisitsCount} action pending</span>
          </div>
        </div>
      </div>

      {/* Modern Tabs Navigation */}
      <div className="admin-tab-nav" style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--admin-border)', marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>
        <button 
          className={`admin-tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          <Building2 size={17} />
          <span>Properties Catalog ({properties.length})</span>
        </button>

        <button 
          className={`admin-tab-btn ${activeTab === 'visits' ? 'active' : ''}`}
          onClick={() => setActiveTab('visits')}
        >
          <Calendar size={17} />
          <span>Tour & Visit Bookings</span>
          {pendingVisitsCount > 0 && (
            <span className="admin-tab-badge-pill">{pendingVisitsCount}</span>
          )}
        </button>

        <button 
          className={`admin-tab-btn ${activeTab === 'leases' ? 'active' : ''}`}
          onClick={() => setActiveTab('leases')}
        >
          <Coins size={17} />
          <span>Leases & Cashback Claims ({leases.length})</span>
        </button>

        <button 
          className={`admin-tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <Sparkles size={17} />
          <span>Micro-Market Hubs (Pune & Mumbai)</span>
        </button>
      </div>

      {/* ────────────────── TAB 1: PROPERTIES CATALOG ────────────────── */}
      {activeTab === 'inventory' && (
        <div className="admin-panel">
          {/* Search & Filter Toolbar */}
          <div className="admin-panel-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '280px' }}>
              <div className="admin-header-search" style={{ flex: 1, backgroundColor: 'var(--admin-bg)' }}>
                <Search size={16} color="var(--admin-text-muted)" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, micro-location, ID, or BHK..." 
                  style={{ fontSize: '0.9rem' }} 
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--admin-text-muted)' }}>
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* City Filter */}
              <select 
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="admin-select-filter"
              >
                <option value="all">All Cities</option>
                <option value="Mumbai">Mumbai (Prime Sea Face & Western Suburbs)</option>
                <option value="Pune">Pune (Koregaon Park, Viman Nagar, Hinjawadi)</option>
              </select>

              {/* Category Filter */}
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="admin-select-filter"
              >
                <option value="all">All Living Spaces</option>
                <option value="apartments">Luxury Apartments</option>
                <option value="flats">Furnished Flats (1/2/3 BHK)</option>
                <option value="coliving">Co-Living & Studio Suites</option>
                <option value="penthouses">Penthouses & Duplexes</option>
              </select>

              {/* Status Filter */}
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="admin-select-filter"
              >
                <option value="all">All Statuses</option>
                <option value="available">Available</option>
                <option value="leased">Leased</option>
                <option value="reserved">Reserved</option>
                <option value="maintenance">Maintenance</option>
              </select>

              {(searchQuery || cityFilter !== 'all' || categoryFilter !== 'all' || statusFilter !== 'all') && (
                <button 
                  className="btn btn-outline-light" 
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}
                  onClick={() => {
                    setSearchQuery('');
                    setCityFilter('all');
                    setCategoryFilter('all');
                    setStatusFilter('all');
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Properties Table */}
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Property Details</th>
                  <th>Category & BHK</th>
                  <th>City & Hub</th>
                  <th>Monthly Rent</th>
                  <th>Cashback Reward</th>
                  <th>Availability</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                      <Building2 size={42} color="var(--admin-text-muted)" style={{ margin: '0 auto 0.75rem' }} />
                      <h4 style={{ margin: 0 }}>No properties matched your criteria</h4>
                      <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem', margin: '0.5rem 0 1rem' }}>
                        Try clearing search terms or adding a new residential listing.
                      </p>
                      <button 
                        className="btn btn-primary" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        onClick={() => navigate('/admin/properties/add')}
                      >
                        <Plus size={16} /> Add Property
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredProperties.map((prop) => {
                    const currentStatus = prop.status || 'Available';
                    const isMumb = prop.city?.toLowerCase() === 'mumbai';

                    return (
                      <tr key={prop.id}>
                        {/* Property Details */}
                        <td style={{ minWidth: '280px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                            <div style={{ position: 'relative', width: '64px', height: '56px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, border: '1px solid var(--admin-border)' }}>
                              <img 
                                src={prop.images?.[0] || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80'} 
                                alt={prop.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                              {prop.isFeatured && (
                                <span title="Featured Listing" style={{ position: 'absolute', top: 3, left: 3, background: 'rgba(0,0,0,0.7)', borderRadius: '4px', padding: '2px', color: '#fbbf24', display: 'flex' }}>
                                  <Star size={11} fill="#fbbf24" />
                                </span>
                              )}
                            </div>
                            <div>
                              <div style={{ fontWeight: '600', fontSize: '0.92rem', color: 'var(--admin-text)', lineHeight: '1.3' }}>
                                {prop.title}
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem', fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                                <span style={{ fontFamily: 'monospace', background: 'var(--admin-surface-hover)', padding: '1px 5px', borderRadius: '4px' }}>
                                  {prop.id}
                                </span>
                                <span>•</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                  <MapPin size={11} /> {prop.location}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Category & Specs */}
                        <td>
                          <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{prop.bhk}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                            {prop.carpetArea} • {prop.categoryName || prop.category}
                          </div>
                          {prop.rentToBuy?.enabled && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', marginTop: '3px', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', padding: '1px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700' }}>
                              <Sparkles size={10} /> Rent-to-Buy (₹{(prop.rentToBuy.registeredBuyoutPrice / 10000000).toFixed(2)} Cr)
                            </span>
                          )}
                          <Link 
                            to="/admin/bulk-buying" 
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', marginTop: '3px', background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', padding: '1px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', textDecoration: 'none' }}
                          >
                            <Users size={10} /> Bulk Buying Syndicate
                          </Link>
                        </td>

                        {/* City Badge */}
                        <td>
                          <span className={`admin-city-badge ${isMumb ? 'mumbai' : 'pune'}`}>
                            {prop.city}
                          </span>
                          <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)', marginTop: '0.25rem' }}>
                            {prop.furnishing}
                          </div>
                        </td>

                        {/* Monthly Rent */}
                        <td>
                          <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                            ₹{Number(prop.monthlyRent).toLocaleString('en-IN')}<span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--admin-text-muted)' }}>/mo</span>
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>
                            Deposit: ₹{Number(prop.securityDeposit).toLocaleString('en-IN')}
                          </div>
                        </td>

                        {/* Cashback */}
                        <td>
                          <div className="admin-cashback-pill">
                            <Coins size={13} color="#d97706" />
                            <strong>{prop.cashbackPercentage}%</strong>
                            <span style={{ color: 'var(--admin-text-muted)' }}>(₹{Number(prop.cashbackAmount).toLocaleString('en-IN')})</span>
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--admin-accent)', marginTop: '0.2rem', fontWeight: '500' }}>
                            Rentza Wallet Reward
                          </div>
                        </td>

                        {/* Status Dropdown */}
                        <td>
                          <select 
                            value={currentStatus}
                            onChange={(e) => handleStatusChange(prop.id, e.target.value)}
                            className={`admin-status-select status-${currentStatus.toLowerCase()}`}
                          >
                            <option value="Available">Available</option>
                            <option value="Leased">Leased</option>
                            <option value="Reserved">Reserved</option>
                            <option value="Maintenance">Maintenance</option>
                          </select>
                          {prop.isInstantBook && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.7rem', color: 'var(--admin-accent)', marginTop: '0.25rem' }}>
                              <Sparkles size={10} /> Instant Visit
                            </div>
                          )}
                        </td>

                        {/* Actions */}
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end', alignItems: 'center' }}>
                            {/* Toggle Featured */}
                            <button 
                              className="admin-icon-btn" 
                              onClick={() => handleToggleFeatured(prop.id)}
                              title={prop.isFeatured ? 'Remove from Featured' : 'Mark as Featured'}
                              style={{ color: prop.isFeatured ? '#f59e0b' : 'var(--admin-text-muted)' }}
                            >
                              <Star size={15} fill={prop.isFeatured ? '#f59e0b' : 'none'} />
                            </button>

                            {/* View on Public Page */}
                            <Link 
                              to={`/properties/${prop.id}`} 
                              target="_blank" 
                              className="admin-icon-btn" 
                              title="Preview on Public Website"
                            >
                              <Eye size={15} />
                            </Link>

                            {/* Edit Property */}
                            <button 
                              className="admin-icon-btn" 
                              onClick={() => navigate(`/admin/properties/edit/${prop.id}`)}
                              title="Edit Property Listing"
                            >
                              <Edit2 size={15} />
                            </button>

                            {/* Delete Property */}
                            {confirmDeleteId === prop.id ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 6px', borderRadius: '6px' }}>
                                <button 
                                  onClick={() => handleDeleteProperty(prop.id)} 
                                  style={{ background: 'none', border: 'none', color: '#ef4444', fontWeight: 'bold', fontSize: '0.75rem', cursor: 'pointer' }}
                                >
                                  Confirm?
                                </button>
                                <button 
                                  onClick={() => setConfirmDeleteId(null)} 
                                  style={{ background: 'none', border: 'none', color: 'var(--admin-text-muted)', cursor: 'pointer' }}
                                >
                                  <X size={12} />
                                </button>
                              </div>
                            ) : (
                              <button 
                                className="admin-icon-btn" 
                                onClick={() => setConfirmDeleteId(prop.id)}
                                title="Delete Listing"
                              >
                                <Trash2 size={15} color="#ef4444" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ────────────────── TAB 2: TOUR & VISIT BOOKINGS ────────────────── */}
      {activeTab === 'visits' && (
        <div className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <h2 className="admin-panel-title">Prospective Tenant Visit Requests</h2>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                Requests submitted via "Book Physical Visit" or "Guided Video Tour" on Rentza living spaces.
              </p>
            </div>
            <div className="admin-badge-status admin-badge-info">
              {visits.length} Total Visits Scheduled
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client / Contact</th>
                  <th>Property & Micro-Location</th>
                  <th>Date & Time Slot</th>
                  <th>Tour Type</th>
                  <th>Move-in Timeline</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((visit) => (
                  <tr key={visit.id}>
                    <td>
                      <div style={{ fontWeight: '600' }}>{visit.clientName}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--admin-text-muted)', marginTop: '2px' }}>
                        <Phone size={12} /> {visit.phone}
                      </div>
                      {visit.email && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                          {visit.email}
                        </div>
                      )}
                    </td>

                    <td>
                      <div style={{ fontWeight: '500', fontSize: '0.88rem' }}>{visit.propertyTitle}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <MapPin size={11} /> {visit.location} ({visit.city})
                      </div>
                      {visit.notes && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--admin-accent)', fontStyle: 'italic', marginTop: '3px' }}>
                          "{visit.notes}"
                        </div>
                      )}
                    </td>

                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '600' }}>
                        <Calendar size={13} color="var(--admin-accent)" /> {visit.visitDate}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)' }}>
                        Slot: {visit.visitSlot || 'Flexible'}
                      </div>
                    </td>

                    <td>
                      <span className="admin-badge-status admin-badge-info" style={{ fontSize: '0.75rem' }}>
                        {visit.tourType || 'Physical Visit'}
                      </span>
                    </td>

                    <td>
                      <span style={{ fontSize: '0.82rem', fontWeight: '500' }}>
                        {visit.urgency || 'Immediate'}
                      </span>
                    </td>

                    <td>
                      <span className={`admin-badge-status ${
                        visit.status === 'Confirmed' ? 'admin-badge-success' :
                        visit.status === 'Completed' ? 'admin-badge-info' :
                        visit.status === 'Cancelled' ? 'admin-badge-danger' :
                        'admin-badge-warning'
                      }`}>
                        {visit.status}
                      </span>
                      {visit.agentName && (
                        <div style={{ marginTop: '5px', fontSize: '0.72rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <UserCheck size={11} />
                          <span>{visit.agentName}</span>
                        </div>
                      )}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end', alignItems: 'center' }}>
                        {visit.status === 'Pending' && (
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                            onClick={() => handleOpenAssignModal(visit)}
                          >
                            <UserCheck size={13} /> Confirm & Assign Concierge
                          </button>
                        )}
                        {visit.status === 'Confirmed' && (
                          <>
                            <button 
                              className="btn btn-outline-light" 
                              style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                              onClick={() => handleOpenAssignModal(visit)}
                              title="Edit assigned specialist"
                            >
                              <Edit2 size={12} /> Concierge
                            </button>
                            <button 
                              className="btn btn-outline-light" 
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                              onClick={() => handleUpdateVisitStatus(visit.id, 'Completed')}
                            >
                              Mark Complete
                            </button>
                          </>
                        )}
                        <a 
                          href={`https://wa.me/${(visit.phone || '').replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="admin-icon-btn" 
                          title="Contact via WhatsApp"
                          style={{ color: '#25D366' }}
                        >
                          <Phone size={15} />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ────────────────── TAB 3: LEASES & CASHBACK CLAIMS ────────────────── */}
      {activeTab === 'leases' && (
        <div className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <h2 className="admin-panel-title">Rental Leases & Cashback Claims</h2>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>
                Rentza guarantees direct wallet cashback on executed 11 or 24-month registered rental agreements.
              </p>
            </div>
            <div className="admin-cashback-pill" style={{ fontSize: '0.9rem', padding: '0.4rem 0.85rem' }}>
              <Coins size={16} color="#d97706" />
              <strong>Direct Wallet Distribution</strong>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Lease ID & Tenant</th>
                  <th>Rented Living Space</th>
                  <th>Monthly Rent</th>
                  <th>Eligible Cashback</th>
                  <th>Agreement Status</th>
                  <th>Cashback Payout</th>
                  <th style={{ textAlign: 'right' }}>Admin Action</th>
                </tr>
              </thead>
              <tbody>
                {leases.map((lease) => (
                  <tr key={lease.id}>
                    <td>
                      <div style={{ fontWeight: '600' }}>{lease.tenantName}</div>
                      <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--admin-text-muted)' }}>
                        {lease.id} • {lease.tenantPhone}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '2px' }}>
                        Duration: {lease.leaseMonths} Months
                      </div>
                    </td>

                    <td>
                      <div style={{ fontWeight: '500', fontSize: '0.88rem' }}>{lease.propertyTitle}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                        {lease.location}
                      </div>
                    </td>

                    <td>
                      <div style={{ fontWeight: '600' }}>
                        ₹{Number(lease.monthlyRent).toLocaleString('en-IN')}/mo
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                        Deposit: ₹{Number(lease.securityDeposit).toLocaleString('en-IN')}
                      </div>
                    </td>

                    <td>
                      <div style={{ fontWeight: '700', color: '#d97706', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Coins size={14} /> ₹{Number(lease.cashbackAmount).toLocaleString('en-IN')}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                        Rate: {lease.cashbackPercentage}%
                      </div>
                    </td>

                    <td>
                      <span className={`admin-badge-status ${
                        lease.agreementStatus.includes('Signed') ? 'admin-badge-success' : 'admin-badge-info'
                      }`}>
                        <ShieldCheck size={12} style={{ marginRight: '3px' }} />
                        {lease.agreementStatus}
                      </span>
                    </td>

                    <td>
                      <span className={`admin-badge-status ${
                        lease.cashbackStatus.includes('Approved') ? 'admin-badge-success' : 
                        lease.cashbackStatus.includes('Rejected') ? 'admin-badge-danger' : 'admin-badge-warning'
                      }`}>
                        {lease.cashbackStatus}
                      </span>
                      {lease.creditedDate && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)', marginTop: '2px' }}>
                          Credited: {lease.creditedDate}
                        </div>
                      )}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      {lease.cashbackStatus === 'Pending Verification' ? (
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', backgroundColor: 'var(--admin-accent)' }}
                            onClick={() => handleApproveLease(lease.id, lease.tenantName, lease.cashbackAmount)}
                          >
                            <Check size={14} /> Approve & Credit
                          </button>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--admin-accent)', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle2 size={14} /> Processed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ────────────────── TAB 4: PUNE & MUMBAI MICRO-MARKETS ────────────────── */}
      {activeTab === 'analytics' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="admin-grid-layout">
            {/* Mumbai Prime Hubs Card */}
            <div className="admin-panel">
              <div className="admin-panel-header" style={{ borderBottom: '1px solid var(--admin-border)' }}>
                <div>
                  <h3 className="admin-panel-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="admin-city-badge mumbai">Mumbai</span> Prime Residential Corridors
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0' }}>
                    Luxury sea-facing penthouses, serviced flats, and media co-living suites.
                  </p>
                </div>
              </div>
              <div style={{ padding: '1.25rem 0' }}>
                <div className="market-row">
                  <div>
                    <strong>Worli Sea Face</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>High-floor sea view penthouses & duplexes</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹1,45,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-success" style={{ fontSize: '0.7rem' }}>20% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Bandra West (Pali Hill & Carter Rd)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Curated 1/2 BHK serviced designer flats</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹68,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-success" style={{ fontSize: '0.7rem' }}>20% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Powai (Hiranandani Gardens)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Lake view high-rise modern society towers</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹72,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-info" style={{ fontSize: '0.7rem' }}>15% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Andheri West (Versova & Metro)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Plug-and-play private studio suites</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹32,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-warning" style={{ fontSize: '0.7rem' }}>25% Cashback</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pune Prime Hubs Card */}
            <div className="admin-panel">
              <div className="admin-panel-header" style={{ borderBottom: '1px solid var(--admin-border)' }}>
                <div>
                  <h3 className="admin-panel-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="admin-city-badge pune">Pune</span> Premium Living Corridors
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0' }}>
                    Lush garden flats, IT corridor co-living, and airport tech apartments.
                  </p>
                </div>
              </div>
              <div style={{ padding: '1.25rem 0' }}>
                <div className="market-row">
                  <div>
                    <strong>Koregaon Park (Lane 7)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Tree-lined garden flats & boutique residences</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹58,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-success" style={{ fontSize: '0.7rem' }}>20% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Viman Nagar (Near Airport & Mall)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Modern gated apartments with pool & gym</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹42,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-info" style={{ fontSize: '0.7rem' }}>18% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Baner-Pashan Link Road</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Hill view duplex penthouses with terraces</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹75,000 avg/mo</div>
                    <span className="admin-badge-status admin-badge-success" style={{ fontSize: '0.7rem' }}>22% Cashback</span>
                  </div>
                </div>

                <div className="market-row">
                  <div>
                    <strong>Hinjawadi Phase 1 (IT Hub)</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>All-inclusive tech co-living suites & studios</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: '700' }}>₹19,500 avg/mo</div>
                    <span className="admin-badge-status admin-badge-warning" style={{ fontSize: '0.7rem' }}>30% Cashback</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal admin-modal-sm">
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                  <RotateCcw size={18} />
                </div>
                <div>
                  <h3 className="admin-modal-title">Reset Property Catalog?</h3>
                  <div className="admin-modal-subtitle">Restore initial listings & records</div>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setShowResetModal(false)}><X size={18} /></button>
            </div>
            <div className="admin-modal-body">
              <p style={{ margin: 0, color: 'var(--admin-text)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                Are you sure you want to reset all property data, scheduled visits, and lease agreements to original defaults? This will restore initial listings.
              </p>
            </div>
            <div className="admin-modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowResetModal(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={async () => {
                setShowResetModal(false);
                propertyService.resetAllToDefault();
                await loadAllData();
                showNotification('All real estate records reset to default state.');
              }}>
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Visit & Assign Specialist Modal */}
      {assignModalVisit && (
        <div className="admin-modal-overlay">
          <div className="admin-modal admin-modal-lg" style={{ maxWidth: '620px' }}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '12px', background: 'rgba(5, 150, 105, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--admin-accent)' }}>
                  <UserCheck size={20} />
                </div>
                <div>
                  <h3 className="admin-modal-title">Confirm Visit & Assign Concierge</h3>
                  <div className="admin-modal-subtitle">
                    Tour for {assignModalVisit.clientName} ({assignModalVisit.propertyTitle})
                  </div>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setAssignModalVisit(null)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveAssignment}>
              <div className="admin-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                
                {/* Visit summary badge */}
                <div style={{ padding: '0.85rem 1rem', background: 'rgba(0,0,0,0.1)', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Client:</span> <strong>{assignModalVisit.clientName}</strong> ({assignModalVisit.phone})
                  </div>
                  <div>
                    <span style={{ color: 'var(--admin-text-muted)' }}>Date:</span> <strong>{assignModalVisit.visitDate}</strong>
                  </div>
                </div>

                {/* Staff Selection Dropdown & Quick Select */}
                <div className="admin-form-group" style={{ margin: 0 }}>
                  <label className="admin-form-label">
                    Select Staff (From Users & Roles) or Add One-Time Escort *
                  </label>
                  <select 
                    className="admin-input"
                    value={assignForm.selectedStaffId || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'custom') {
                        handleSelectStaff('custom');
                      } else {
                        const found = staffUsers.find(s => String(s.id) === String(val));
                        if (found) handleSelectStaff(found);
                      }
                    }}
                    style={{ marginBottom: '0.6rem', fontWeight: '600' }}
                  >
                    <optgroup label="System Staff & Concierges (Users & Roles)">
                      {staffUsers.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.role}) — {s.phone || s.email}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="One-Time / External">
                      <option value="custom">+ Assign Custom / One-Time Escort Member</option>
                    </optgroup>
                  </select>

                  {/* 1-Click Agent Pills: Syncs Name, Phone, and Email instantly */}
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Quick Select:</span>
                    {staffUsers.map((s) => {
                      const isSelected = String(assignForm.selectedStaffId) === String(s.id);
                      return (
                        <button 
                          type="button" 
                          key={s.id}
                          onClick={() => handleSelectStaff(s)}
                          style={{
                            fontSize: '0.75rem',
                            background: isSelected ? 'rgba(5, 150, 105, 0.25)' : 'var(--admin-bg)',
                            border: isSelected ? '1px solid var(--admin-accent)' : '1px solid var(--admin-border)',
                            borderRadius: '6px',
                            padding: '3px 10px',
                            color: isSelected ? 'var(--admin-accent-light)' : 'var(--admin-text)',
                            cursor: 'pointer',
                            fontWeight: isSelected ? '700' : '500',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <UserCheck size={12} /> {s.name.split(' ')[0]}
                        </button>
                      );
                    })}
                    <button 
                      type="button"
                      onClick={() => handleSelectStaff('custom')}
                      style={{
                        fontSize: '0.75rem',
                        background: assignForm.selectedStaffId === 'custom' ? 'rgba(212, 168, 83, 0.25)' : 'var(--admin-bg)',
                        border: assignForm.selectedStaffId === 'custom' ? '1px solid #d4a853' : '1px dashed var(--admin-border)',
                        borderRadius: '6px',
                        padding: '3px 10px',
                        color: assignForm.selectedStaffId === 'custom' ? '#d4a853' : 'var(--admin-text-muted)',
                        cursor: 'pointer',
                        fontWeight: assignForm.selectedStaffId === 'custom' ? '700' : '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <Plus size={12} /> + One-Time Member
                    </button>
                  </div>
                </div>

                {/* Agent Name with One-Time Status Indicator */}
                <div className="admin-form-group" style={{ margin: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <label className="admin-form-label" style={{ margin: 0 }}>Concerned Property Specialist / Escort Name *</label>
                    {assignForm.selectedStaffId === 'custom' ? (
                      <span style={{ fontSize: '0.72rem', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                        One-Time Escort (Custom)
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.72rem', background: 'rgba(5, 150, 105, 0.15)', color: 'var(--admin-accent-light)', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                        Registered Staff Member
                      </span>
                    )}
                  </div>
                  <input 
                    type="text" 
                    required 
                    className="admin-input" 
                    placeholder="Enter specialist or escort full name"
                    value={assignForm.agentName}
                    onChange={(e) => setAssignForm({ ...assignForm, agentName: e.target.value })}
                  />
                </div>

                {/* Agent Phone and Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="admin-form-group" style={{ margin: 0 }}>
                    <label className="admin-form-label">Specialist Direct Contact Phone *</label>
                    <input 
                      type="text" 
                      required 
                      className="admin-input" 
                      placeholder="+91 98200 00000"
                      value={assignForm.agentPhone}
                      onChange={(e) => setAssignForm({ ...assignForm, agentPhone: e.target.value })}
                    />
                  </div>

                  <div className="admin-form-group" style={{ margin: 0 }}>
                    <label className="admin-form-label">Specialist Email</label>
                    <input 
                      type="email" 
                      className="admin-input" 
                      placeholder="concierge@rentza.com"
                      value={assignForm.agentEmail}
                      onChange={(e) => setAssignForm({ ...assignForm, agentEmail: e.target.value })}
                    />
                  </div>
                </div>

                {/* Confirmed Time Slot */}
                <div className="admin-form-group" style={{ margin: 0 }}>
                  <label className="admin-form-label">Confirmed Time Slot *</label>
                  <input 
                    type="text" 
                    required 
                    className="admin-input" 
                    placeholder="11:30 AM"
                    value={assignForm.visitSlot}
                    onChange={(e) => setAssignForm({ ...assignForm, visitSlot: e.target.value })}
                  />
                </div>

                {/* Meeting Instructions */}
                <div className="admin-form-group" style={{ margin: 0 }}>
                  <label className="admin-form-label">Meeting & Property Access Instructions</label>
                  <textarea 
                    rows="2"
                    className="admin-textarea" 
                    placeholder="Concierge will meet client at property entrance / reception."
                    value={assignForm.meetingInstructions}
                    onChange={(e) => setAssignForm({ ...assignForm, meetingInstructions: e.target.value })}
                    style={{ fontSize: '0.85rem' }}
                  />
                </div>

              </div>

              <div className="admin-modal-footer">
                <button type="button" className="btn btn-outline-light" onClick={() => setAssignModalVisit(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={16} /> Confirm Visit & Assign Concierge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

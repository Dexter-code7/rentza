import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { FileText, Download, CheckCircle, Calendar } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const VendorContracts = () => {
  const { user } = useOutletContext();
  const [contracts, setContracts] = useState([]);

  useEffect(() => {
    const fetchContracts = async () => {
      if (!user) return;
      try {
        const res = await fetch(`${API_BASE_URL}/api/bids/vendor/${user.id}`);
        if (res.ok) {
          const allBids = await res.json();
          const acceptedBids = allBids.filter(b => b.status === 'Accepted');
          setContracts(acceptedBids);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchContracts();
  }, [user]);

  return (
    <div>
      <div className="user-page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="user-page-title">My Contracts</h1>
        <p className="user-page-subtitle">Manage your approved bids and active event contracts.</p>
      </div>

      <div className="admin-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', color: 'var(--text-main)', fontWeight: '700', marginBottom: '2rem' }}>Active Contracts</h2>
        
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {contracts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-secondary)', borderRadius: '12px', border: '1px dashed var(--border-color)' }}>
              <FileText size={48} style={{ opacity: 0.2, margin: '0 auto 1rem', color: 'var(--text-main)' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>No Active Contracts</h3>
              <p style={{ color: 'var(--text-muted)' }}>You don't have any approved contracts yet. Keep bidding on available jobs!</p>
            </div>
          ) : (
            contracts.map(contract => (
              <div key={contract.id} style={{ 
                background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)',
                borderLeft: '4px solid #10b981', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)' }}>
                      {contract.bidRequest?.title}
                    </h3>
                    <span style={{ 
                      display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.75rem', borderRadius: '99px', 
                      fontSize: '0.75rem', fontWeight: '600', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' 
                    }}>
                      <CheckCircle size={12} /> Awarded
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', maxWidth: '600px' }}>
                    {contract.bidRequest?.description}
                  </p>
                  <div style={{ display: 'flex', gap: '2rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      📍 <b>Location:</b> {contract.bidRequest?.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      💰 <b>Final Amount:</b> ₹{contract.bidAmount}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                      <Calendar size={14} /> {new Date(contract.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <Download size={16} /> Invoice
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorContracts;

import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Wallet, ArrowDownRight, ArrowUpRight, Loader2, Coins } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

const UserWallet = () => {
  const { user } = useOutletContext();
  const [walletData, setWalletData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`${API_BASE_URL}/api/wallet/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        setWalletData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem', color: 'var(--text-muted)' }}>
        <Loader2 className="lucide-spin" size={40} style={{ animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>My Wallet</h1>
        <p>View your RENTZA coins, cashback, and transaction history.</p>
      </div>

      {/* Wallet Balance Card */}
      <div style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
        borderRadius: '16px', padding: '2rem', color: 'white',
        boxShadow: '0 10px 25px rgba(5, 150, 105, 0.2)',
        marginBottom: '2rem', position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ zIndex: 1 }}>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '0.5rem', fontWeight: '500' }}>Available Balance</p>
          <div style={{ fontSize: '3rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Coins size={36} color="#d4a853" /> 
            {walletData?.walletBalance || '0.00'}
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.5rem' }}>1 Coin = ₹1 (Redeemable on next order)</p>
        </div>
        <Wallet size={120} style={{ position: 'absolute', right: '-10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1 }} />
      </div>

      {/* Transaction History */}
      <div className="recent-activity-section" style={{ padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>Transaction History</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          {walletData?.transactions?.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <Wallet size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
              <p>No transactions yet.</p>
            </div>
          ) : (
            walletData?.transactions?.map((txn) => (
              <div key={txn.id} style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }} className="wallet-txn-card">
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    width: '48px', height: '48px', borderRadius: '12px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: txn.type === 'Credit' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: txn.type === 'Credit' ? '#34d399' : '#ef4444'
                  }}>
                    {txn.type === 'Credit' ? <ArrowUpRight size={24} /> : <ArrowDownRight size={24} />}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '600', color: 'var(--text-main)' }}>
                      {txn.description || (txn.type === 'Credit' ? 'Cashback Received' : 'Coins Redeemed')}
                    </h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {new Date(txn.createdAt).toLocaleDateString()} &bull; {txn.id}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    fontSize: '1.25rem', fontWeight: '700',
                    color: txn.type === 'Credit' ? '#34d399' : '#ef4444'
                  }}>
                    {txn.type === 'Credit' ? '+' : '-'}{txn.amount}
                  </div>
                  <span style={{ 
                    fontSize: '0.8rem', fontWeight: '600', padding: '0.2rem 0.6rem', borderRadius: '4px',
                    ...(txn.status === 'Available' ? { color: '#34d399', background: 'rgba(52, 211, 153, 0.1)' } : {}),
                    ...(txn.status === 'Used' ? { color: 'var(--text-muted)', background: 'var(--border)' } : {}),
                  }}>
                    {txn.status}
                  </span>
                </div>

              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default UserWallet;

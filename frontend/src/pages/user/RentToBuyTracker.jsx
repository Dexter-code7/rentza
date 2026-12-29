import { useState } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { 
  Building2, 
  Coins, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  FileText, 
  Download, 
  AlertCircle, 
  Sparkles, 
  X, 
  Scale, 
  Lock,
  ChevronRight,
  TrendingUp,
  Landmark,
  Layers,
  HelpCircle
} from 'lucide-react';
import { PROPERTIES_DATA } from '../../data/propertiesData';

export default function RentToBuyTracker() {
  const { user } = useOutletContext();
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [activeTab, setActiveTab] = useState('portfolio'); // 'portfolio', 'ledger', 'exitSimulator'

  // Default enrolled property for demonstration (Worli Sea Face 3 BHK Penthouse)
  const enrolledProp = PROPERTIES_DATA[0];
  const monthlyRent = enrolledProp.monthlyRent; // 145000
  const equityRate = enrolledProp.rentToBuy?.monthlyEquityPercentage || 20; // 20%
  const monthlyEquity = Math.round(monthlyRent * (equityRate / 100)); // 29,000
  const registeredValuation = enrolledProp.rentToBuy?.registeredBuyoutPrice || 28500000; // 2.85 Cr

  // Simulation state: 8 of 12 months completed in current year
  const monthsCompleted = 8;
  const totalMonthsInCycle = 12;
  const currentAccruedEquity = monthlyEquity * monthsCompleted; // 2,32,000
  const yearlyTargetEquity = monthlyEquity * totalMonthsInCycle; // 3,48,000
  const monthsRemaining = totalMonthsInCycle - monthsCompleted;

  // Mock payment ledger (Months 1 to 8 completed & locked in escrow, 9-12 upcoming)
  const ledgerMonths = [
    { month: 'Month 1', period: 'Mar 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 2', period: 'Apr 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 3', period: 'May 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 4', period: 'Jun 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 5', period: 'Jul 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 6', period: 'Aug 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 7', period: 'Sep 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 8', period: 'Oct 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Paid & Locked' },
    { month: 'Month 9', period: 'Nov 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Scheduled' },
    { month: 'Month 10', period: 'Dec 2026', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Scheduled' },
    { month: 'Month 11', period: 'Jan 2027', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Scheduled' },
    { month: 'Month 12', period: 'Feb 2027', rentPaid: monthlyRent, equityAccrued: monthlyEquity, status: 'Year 1 Unlock' },
  ];

  // Exit Settlement Breakdown (50% direct bank refund, 25% property wallet, 25% events wallet)
  const exitDirectRefund = Math.round(yearlyTargetEquity * 0.50); // 1,74,000
  const exitPropertyWallet = Math.round(yearlyTargetEquity * 0.25); // 87,000
  const exitEventWallet = Math.round(yearlyTargetEquity * 0.25); // 87,000

  return (
    <div className="rent-to-buy-wrapper" style={{ animation: 'fadeSlideUp 0.3s ease-out', paddingBottom: '3rem' }}>
      
      {/* Hero Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(212, 168, 83, 0.15)', border: '1px solid rgba(212, 168, 83, 0.3)', color: '#d4a853', padding: '3px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            <Sparkles size={13} /> RENTZA LEASE-TO-OWN PROGRAM
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 0.4rem' }}>
            Rent-to-Buy Home Equity Portfolio
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: 0, maxWidth: '680px', lineHeight: 1.5 }}>
            Every on-time rent payment accumulates towards your legally registered home down payment. 
            Funds remain in escrow for 1 year and mature annually into your home purchase corpus.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setShowLegalModal(true)}
            className="btn btn-outline-light" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600 }}
          >
            <Scale size={16} /> Legal Terms & Digital Agreement
          </button>
          <Link 
            to="/properties" 
            className="btn btn-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.3rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 700, textDecoration: 'none' }}
          >
            <Building2 size={16} /> Browse Eligible Homes
          </Link>
        </div>
      </div>

      {/* ── Active Enrolled Property Master Card ── */}
      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        padding: '1.75rem',
        marginBottom: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem', alignItems: 'center' }}>
          
          {/* Property Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <span style={{ background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                ACTIVE ENROLLED LEASE
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Stamp Agreement Ref: <strong>RNZ-RTB-MH-8821</strong>
              </span>
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 0.4rem', color: 'var(--text-main)' }}>
              {enrolledProp.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 1.25rem' }}>
              {enrolledProp.location} • {enrolledProp.carpetArea} • {enrolledProp.furnishing}
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ background: 'var(--bg-main)', padding: '0.6rem 1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Monthly Rent</span>
                <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>₹{monthlyRent.toLocaleString('en-IN')}/mo</strong>
              </div>

              <div style={{ background: 'var(--bg-main)', padding: '0.6rem 1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Monthly Equity Accrual</span>
                <strong style={{ fontSize: '1.05rem', color: '#10b981' }}>+ ₹{monthlyEquity.toLocaleString('en-IN')}/mo ({equityRate}%)</strong>
              </div>

              <div style={{ background: 'var(--bg-main)', padding: '0.6rem 1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Legally Registered Buyout Price</span>
                <strong style={{ fontSize: '1.05rem', color: '#d4a853' }}>₹{(registeredValuation / 10000000).toFixed(2)} Crore</strong>
              </div>
            </div>
          </div>

          {/* 1-Year Lock-in Milestone Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.12) 0%, rgba(6, 78, 59, 0.25) 100%)',
            border: '1px solid rgba(5, 150, 105, 0.35)',
            borderRadius: '16px',
            padding: '1.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--primary)' }}>
                YEAR 1 EQUITY MILESTONE
              </span>
              <span style={{ 
                background: 'rgba(245, 158, 11, 0.15)', 
                border: '1px solid rgba(245, 158, 11, 0.4)', 
                color: '#f59e0b', 
                padding: '3px 9px', 
                borderRadius: '100px', 
                fontSize: '0.75rem', 
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}>
                <Lock size={12} /> {monthsRemaining} Months Till Unlock
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--text-main)' }}>
                ₹{currentAccruedEquity.toLocaleString('en-IN')}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                of ₹{yearlyTargetEquity.toLocaleString('en-IN')} (Yr 1 Goal)
              </span>
            </div>

            {/* Progress bar */}
            <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px', overflow: 'hidden', margin: '0.75rem 0' }}>
              <div style={{ 
                width: `${(monthsCompleted / totalMonthsInCycle) * 100}%`, 
                height: '100%', 
                background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                borderRadius: '10px',
                transition: 'width 0.5s ease'
              }} />
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
              <strong>Lock-in Condition:</strong> Monthly equity credits are held in legal escrow. Upon completing Month 12 payment, the entire <strong>₹{yearlyTargetEquity.toLocaleString('en-IN')}</strong> unlocks into your Down Payment Purchase Reserve.
            </p>
          </div>

        </div>
      </div>

      {/* ── Segmented Tabs ── */}
      <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
        <button 
          onClick={() => setActiveTab('portfolio')}
          style={{
            background: activeTab === 'portfolio' ? 'rgba(5, 150, 105, 0.15)' : 'transparent',
            border: activeTab === 'portfolio' ? '1px solid var(--primary)' : '1px solid transparent',
            color: activeTab === 'portfolio' ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: activeTab === 'portfolio' ? 700 : 500,
            padding: '0.5rem 1.1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Landmark size={16} /> Purchase Summary & Mortgage Math
        </button>

        <button 
          onClick={() => setActiveTab('ledger')}
          style={{
            background: activeTab === 'ledger' ? 'rgba(5, 150, 105, 0.15)' : 'transparent',
            border: activeTab === 'ledger' ? '1px solid var(--primary)' : '1px solid transparent',
            color: activeTab === 'ledger' ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: activeTab === 'ledger' ? 700 : 500,
            padding: '0.5rem 1.1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Layers size={16} /> 12-Month Payment & Equity Ledger
        </button>

        <button 
          onClick={() => setActiveTab('exitSimulator')}
          style={{
            background: activeTab === 'exitSimulator' ? 'rgba(5, 150, 105, 0.15)' : 'transparent',
            border: activeTab === 'exitSimulator' ? '1px solid var(--primary)' : '1px solid transparent',
            color: activeTab === 'exitSimulator' ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: activeTab === 'exitSimulator' ? 700 : 500,
            padding: '0.5rem 1.1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Scale size={16} /> Non-Purchase Exit Settlement
        </button>
      </div>

      {/* ── TAB 1: PURCHASE SUMMARY & MORTGAGE MATH ── */}
      {activeTab === 'portfolio' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
          
          {/* Card: Buyout Breakdown */}
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 1.25rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Landmark size={18} color="var(--primary)" /> Option-to-Purchase Financial Breakdown
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Legally Registered Buyout Valuation</span>
                <strong style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>₹{registeredValuation.toLocaleString('en-IN')}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Year 1 Earned Down Payment Credit</span>
                <strong style={{ color: '#10b981', fontSize: '0.95rem' }}>- ₹{yearlyTargetEquity.toLocaleString('en-IN')}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Projected 2-Year Accumulated Down Payment</span>
                <strong style={{ color: '#10b981', fontSize: '0.95rem' }}>- ₹{(yearlyTargetEquity * 2).toLocaleString('en-IN')}</strong>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', fontSize: '1.05rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>Net Bank Mortgage Required</span>
                <strong style={{ fontWeight: 800, color: '#d4a853' }}>₹{(registeredValuation - (yearlyTargetEquity * 2)).toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div style={{ marginTop: '1.25rem', padding: '0.85rem 1rem', background: 'rgba(5, 150, 105, 0.08)', borderRadius: '10px', border: '1px solid rgba(5, 150, 105, 0.2)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={15} color="var(--primary)" style={{ display: 'inline', marginRight: '5px', verticalAlign: 'middle' }} />
              <strong>Bank Partnership:</strong> RENTZA provides pre-approved home loan coordination through HDFC & ICICI Bank with direct recognition of your accumulated equity credits.
            </div>
          </div>

          {/* Card: Legal Lock & Protection Guarantee */}
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 1.25rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} color="#d4a853" /> Regulatory & Price Lock Guarantee
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 'bold' }}>1</div>
                <div>
                  <strong style={{ color: 'var(--text-main)', display: 'block' }}>Registered Buyout Valuation</strong>
                  The property price is officially registered on legal stamp paper at lease signing, protecting you against unexpected market spikes.
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 'bold' }}>2</div>
                <div>
                  <strong style={{ color: 'var(--text-main)', display: 'block' }}>1-Year Lock-in & Annual Maturity</strong>
                  Tenants complete 12 consecutive months of rent payments to unlock year-end equity. Funds are held in a secure RERA-compliant escrow trust.
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 'bold' }}>3</div>
                <div>
                  <strong style={{ color: 'var(--text-main)', display: 'block' }}>Transparent Opt-Out Safety Net</strong>
                  If you decide not to purchase, your money is not forfeited; it is split according to our standard settlement policy (50% Cash, 25% Property, 25% Events).
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ── TAB 2: 12-MONTH PAYMENT & EQUITY LEDGER ── */}
      {activeTab === 'ledger' && (
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>Year 1 Monthly Equity Schedule</h3>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Each on-time payment logs ₹{monthlyEquity.toLocaleString('en-IN')} into locked escrow until Month 12 maturity.</p>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Completed: <strong style={{ color: '#10b981' }}>{monthsCompleted} / 12 Months</strong>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.78rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '0.85rem 1.25rem' }}>Cycle</th>
                  <th style={{ padding: '0.85rem 1.25rem' }}>Billing Period</th>
                  <th style={{ padding: '0.85rem 1.25rem' }}>Rent Paid</th>
                  <th style={{ padding: '0.85rem 1.25rem' }}>Monthly Equity Accrued</th>
                  <th style={{ padding: '0.85rem 1.25rem' }}>Escrow Status</th>
                </tr>
              </thead>
              <tbody>
                {ledgerMonths.map((item, idx) => {
                  const isPaid = idx < monthsCompleted;
                  const isUpcoming = idx >= monthsCompleted && idx < totalMonthsInCycle - 1;
                  const isFinal = idx === totalMonthsInCycle - 1;

                  return (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)', background: isPaid ? 'transparent' : 'rgba(0,0,0,0.02)' }}>
                      <td style={{ padding: '0.85rem 1.25rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {item.month}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem', color: 'var(--text-muted)' }}>
                        {item.period}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem', color: 'var(--text-main)' }}>
                        ₹{item.rentPaid.toLocaleString('en-IN')}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem', fontWeight: 700, color: isPaid ? '#10b981' : 'var(--text-muted)' }}>
                        + ₹{item.equityAccrued.toLocaleString('en-IN')}
                      </td>
                      <td style={{ padding: '0.85rem 1.25rem' }}>
                        {isPaid && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(5, 150, 105, 0.15)', color: 'var(--primary)', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                            <Lock size={12} /> Accrued & Locked in Escrow
                          </span>
                        )}
                        {isUpcoming && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600 }}>
                            <Clock size={12} /> Scheduled Payment
                          </span>
                        )}
                        {isFinal && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(212, 168, 83, 0.2)', color: '#d4a853', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                            <Sparkles size={12} /> Year 1 Full Unlock (₹{yearlyTargetEquity.toLocaleString('en-IN')})
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 3: NON-PURCHASE EXIT SETTLEMENT SIMULATOR ── */}
      {activeTab === 'exitSimulator' && (
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
            <Scale size={22} color="#f59e0b" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>
              Guaranteed Exit Settlement Breakdown (If You Choose Not to Buy)
            </h3>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 1.5rem', lineHeight: 1.5 }}>
            Under RENTZA legal terms, your accumulated equity is never confiscated. If at the end of your term you opt out of purchasing, the 1-Year equity pool (<strong>₹{yearlyTargetEquity.toLocaleString('en-IN')}</strong>) is disbursed transparently across three protected channels:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
            
            {/* 50% Direct Refund */}
            <div style={{ background: 'var(--bg-main)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '14px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981', textTransform: 'uppercase' }}>50% DIRECT CASH REFUND</span>
                <span style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>Bank Payout</span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                ₹{exitDirectRefund.toLocaleString('en-IN')}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                Deposited straight to your registered bank account with zero platform fees within 7 business days of lease expiration.
              </p>
            </div>

            {/* 25% Property Section Credit */}
            <div style={{ background: 'var(--bg-main)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '14px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3b82f6', textTransform: 'uppercase' }}>25% PROPERTY WALLET</span>
                <span style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>Living Spaces</span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                ₹{exitPropertyWallet.toLocaleString('en-IN')}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                Credited to your <strong>RENTZA Property Section Wallet</strong>. Usable towards rent, security deposits, or down payment on another verified property.
              </p>
            </div>

            {/* 25% Event Section Credit */}
            <div style={{ background: 'var(--bg-main)', border: '1px solid rgba(212, 168, 83, 0.3)', borderRadius: '14px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#d4a853', textTransform: 'uppercase' }}>25% EVENT & WEDDING WALLET</span>
                <span style={{ background: 'rgba(212, 168, 83, 0.15)', color: '#d4a853', padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>Event Rentals</span>
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                ₹{exitEventWallet.toLocaleString('en-IN')}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                Credited to your <strong>RENTZA Events Wallet</strong>. Fully redeemable for banquet furniture, marquees, ambient crystal lighting, and gala catering rentals.
              </p>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Total 1-Year Protected Capital Pool: <strong>₹{yearlyTargetEquity.toLocaleString('en-IN')}</strong> (100% Accounted For)
            </span>
            <button 
              onClick={() => setShowLegalModal(true)}
              className="btn btn-outline-light btn-sm"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <FileText size={15} /> Read Exit Clause #4 in Legal Agreement
            </button>
          </div>
        </div>
      )}

      {/* ────────────────── DIGITAL LEGAL TERMS & CONDITIONS MODAL ────────────────── */}
      {showLegalModal && (
        <div className="admin-modal-overlay" onClick={() => setShowLegalModal(false)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '780px' }}>
            
            <div className="admin-modal-header" style={{ background: 'var(--bg-main)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(212, 168, 83, 0.15)', border: '1px solid rgba(212, 168, 83, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4a853' }}>
                  <Scale size={22} />
                </div>
                <div>
                  <h3 className="admin-modal-title" style={{ fontSize: '1.2rem', margin: 0 }}>
                    Rent-to-Buy Digital Agreement & Legal Scope
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Registration Reference: RNZ-RTB-MH-8821 • RERA & State Stamp Framework
                  </div>
                </div>
              </div>
              <button className="admin-modal-close" onClick={() => setShowLegalModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="admin-modal-body" style={{ maxHeight: '68vh', overflowY: 'auto', padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
              
              {/* Seal Stamp Banner */}
              <div style={{ padding: '1rem 1.25rem', background: 'rgba(212, 168, 83, 0.08)', border: '1px dashed #d4a853', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <ShieldCheck size={28} color="#d4a853" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#d4a853', display: 'block', fontSize: '0.95rem' }}>Legally Binding Option-to-Purchase Contract</strong>
                  Executed on non-judicial digital stamp paper as per the Maharashtra/State Real Estate Tenancy Framework.
                </div>
              </div>

              {/* Clause 1 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>1.</span> Registered Buyout Valuation Lock
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  The agreed purchase buyout price for <strong>{enrolledProp.title}</strong> is permanently registered at <strong>₹{registeredValuation.toLocaleString('en-IN')}</strong>. 
                  The landlord/developer cannot unilaterally inflate this price during the agreed tenure of 1 to 3 years regardless of market appreciation.
                </p>
              </div>

              {/* Clause 2 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>2.</span> 12-Month Lock-in & Annual Milestone Release
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Equity cashback is credited on an on-time monthly payment basis (₹{monthlyEquity.toLocaleString('en-IN')}/mo) and held securely in a RERA-compliant escrow account. 
                  The tenant must complete a minimum qualifying period of <strong>12 consecutive months of rental payments</strong> before the annual accumulated corpus (<strong>₹{yearlyTargetEquity.toLocaleString('en-IN')}</strong>) is officially unlocked into their usable Home Down Payment Purchase Reserve.
                </p>
              </div>

              {/* Clause 3 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>3.</span> Buyer Exercise Window & Mortgage Assistance
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Between Month 10 and Month 12 of each qualifying year, the tenant is granted an exclusive 60-day window to exercise their option to buy. 
                  RENTZA shall coordinate title verification, NOC clearance from the society, and home loan underwriting through partner banks (HDFC, ICICI, SBI).
                </p>
              </div>

              {/* Clause 4 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>4.</span> Non-Purchase Exit Settlement & Triple-Wallet Distribution
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 0.5rem' }}>
                  Should the tenant elect not to exercise their option to purchase at the conclusion of the lease term, the accumulated equity pool is settled strictly in accordance with RENTZA's fair-exit protocol:
                </p>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', margin: 0 }}>
                  <li><strong>50% Direct Cash Refund:</strong> Disbursed directly to the tenant's verified bank account.</li>
                  <li><strong>25% Property Section Wallet Credit:</strong> Usable towards rent or deposits on any RENTZA residential property.</li>
                  <li><strong>25% Event & Wedding Rentals Credit:</strong> Usable across the RENTZA event catalog for marquee, lighting, and banquet rentals.</li>
                </ul>
              </div>

              {/* Clause 5 */}
              <div>
                <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', margin: '0 0 0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: 'var(--primary)' }}>5.</span> Maintenance & Upkeep Protocol
                </h4>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Major structural maintenance, society transfer levies, and property taxes remain the legal responsibility of the owner until the deed of conveyance is registered. Minor internal wear-and-tear remains under the standard residential tenancy guidelines.
                </p>
              </div>

            </div>

            <div className="admin-modal-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button 
                onClick={() => window.print()}
                className="btn btn-outline-light" 
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}
              >
                <Download size={15} /> Print / Save PDF Agreement
              </button>

              <button 
                onClick={() => setShowLegalModal(false)}
                className="btn btn-primary" 
                style={{ padding: '0.55rem 1.4rem', fontSize: '0.9rem' }}
              >
                Acknowledge & Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}


import React, { useState, useEffect } from 'react';
import { fetchAlerts } from '../services/api';

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('ALL');

  // Fetch alerts periodically
  useEffect(() => {
    const fetchAlertsData = async () => {
      try {
        const response = await fetchAlerts();
        setAlerts(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    // Initial fetch
    fetchAlertsData();

    // Set up auto-refresh every 3 seconds
    const intervalId = setInterval(fetchAlertsData, 3000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  // Filter alerts based on search term and level
  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = 
      alert.txn_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.sender_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.receiver_id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filterLevel === 'ALL' ||
      (filterLevel === 'CRITICAL' && alert.risk_score >= 90) ||
      (filterLevel === 'HIGH' && alert.risk_score >= 80 && alert.risk_score < 90) ||
      (filterLevel === 'MEDIUM' && alert.risk_score < 80);
    
    return matchesSearch && matchesFilter;
  });

  // Get risk level color and badge with Night Jade Matrix theme
  const getRiskBadge = (score) => {
    if (score >= 90) return {
      color: 'from-matrix-lava to-red-600',
      bg: 'bg-matrix-lava/10',
      border: 'border-matrix-lava/30',
      text: 'text-red-400',
      label: 'CRITICAL',
      glow: 'shadow-glow-lava'
    };
    if (score >= 80) return {
      color: 'from-matrix-amber to-yellow-600',
      bg: 'bg-matrix-amber/10',
      border: 'border-matrix-amber/30',
      text: 'text-yellow-400',
      label: 'HIGH',
      glow: 'shadow-glow-amber'
    };
    return {
      color: 'from-emerald-500 to-jade-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      label: 'MEDIUM',
      glow: 'shadow-glow-emerald'
    };
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-jade-500/20 border-t-jade-500 rounded-full animate-spin shadow-glow-jade"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-6 h-6 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-matrix-lava/10 border border-matrix-lava/30 text-red-400 px-6 py-4 rounded-xl shadow-glow-lava" role="alert">
        <div className="flex items-center">
          <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <strong className="font-bold">Connection Error </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section - Cyber theme */}
      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-5xl font-black tracking-tight bg-gradient-to-r from-jade-400 via-emerald-400 to-jade-500 bg-clip-text text-transparent mb-3 drop-shadow-2xl">
              Live Fraud Alerts
            </h2>
            <p className="text-matrix-mute flex items-center text-sm">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse shadow-glow-emerald"></span>
              MoneyDNA Cybersecurity • Real-time threat detection
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-3 px-5 py-2.5 bg-gradient-to-r from-jade-500/15 to-emerald-500/15 rounded-xl border border-jade-500/30 shadow-glow-jade backdrop-blur-sm">
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-glow-emerald"></div>
              <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
            </div>
            <span className="text-sm font-bold text-jade-400 tracking-[0.1em]">AUTO-REFRESH: 3s</span>
          </div>
        </div>
      </div>

      {/* Stats Cards - Cybersecurity Command Center */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-jade-500/20 to-emerald-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/20 rounded-2xl p-6 hover:border-jade-500/40 transition-all duration-300 shadow-glow-jade">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-jade-400/80 text-xs font-bold tracking-[0.1em] uppercase mb-2">Total Alerts</p>
                <p className="text-4xl font-black text-matrix-text">{alerts.length}</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-jade-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-jade-500/30 shadow-glow-jade backdrop-blur-sm">
                <svg className="w-8 h-8 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-lava/20 to-red-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-matrix-lava/20 rounded-2xl p-6 hover:border-matrix-lava/40 transition-all duration-300 shadow-glow-lava">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-400/90 text-xs font-bold tracking-[0.1em] uppercase mb-2">Critical Risk</p>
                <p className="text-4xl font-black text-matrix-text">{alerts.filter(a => a.risk_score >= 90).length}</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-matrix-lava/20 to-red-600/20 rounded-2xl flex items-center justify-center border border-matrix-lava/30 shadow-glow-lava backdrop-blur-sm">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-amber/20 to-yellow-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-matrix-amber/20 rounded-2xl p-6 hover:border-matrix-amber/40 transition-all duration-300 shadow-glow-amber">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400/90 text-xs font-bold tracking-[0.1em] uppercase mb-2">High Risk</p>
                <p className="text-4xl font-black text-matrix-text">{alerts.filter(a => a.risk_score >= 80 && a.risk_score < 90).length}</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-matrix-amber/20 to-yellow-600/20 rounded-2xl flex items-center justify-center border border-matrix-amber/30 shadow-glow-amber backdrop-blur-sm">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-jade-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 hover:border-emerald-500/40 transition-all duration-300 shadow-glow-emerald">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-400/80 text-xs font-bold tracking-[0.1em] uppercase mb-2">Avg Risk Score</p>
                <p className="text-4xl font-black text-matrix-text">
                  {alerts.length > 0 ? Math.round(alerts.reduce((acc, a) => acc + a.risk_score, 0) / alerts.length) : 0}
                </p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-jade-500/20 rounded-2xl flex items-center justify-center border border-emerald-500/30 shadow-glow-emerald backdrop-blur-sm">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter - Tactical Controls */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-jade-500/10 to-emerald-500/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
        <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl p-6 hover:border-jade-500/20 transition-all duration-300 shadow-glow-jade">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search transactions, users..."
                className="w-full pl-12 pr-4 py-3 bg-matrix-bg/60 border border-jade-500/10 rounded-xl text-matrix-text placeholder-matrix-faint focus:ring-2 focus:ring-jade-500/30 focus:border-jade-500/40 transition-all shadow-inner backdrop-blur-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg className="absolute left-4 top-3.5 w-5 h-5 text-jade-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Risk Filter Buttons */}
            <div className="flex space-x-2">
              {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map((level) => {
                const isActive = filterLevel === level;
                let activeClasses = 'bg-gradient-to-r from-jade-500 to-emerald-500 text-black shadow-glow-jade scale-105';
                let inactiveClasses = 'bg-matrix-surface/60 text-matrix-mute border-jade-500/10 hover:border-jade-500/30 hover:text-matrix-text';
                
                if (level === 'CRITICAL') {
                  activeClasses = 'bg-gradient-to-r from-matrix-lava to-red-600 text-white shadow-glow-lava scale-105';
                  inactiveClasses = 'bg-matrix-surface/60 text-matrix-mute border-matrix-lava/10 hover:border-matrix-lava/30 hover:text-red-400';
                } else if (level === 'HIGH') {
                  activeClasses = 'bg-gradient-to-r from-matrix-amber to-yellow-600 text-black shadow-glow-amber scale-105';
                  inactiveClasses = 'bg-matrix-surface/60 text-matrix-mute border-matrix-amber/10 hover:border-matrix-amber/30 hover:text-yellow-400';
                }
                
                return (
                  <button
                    key={level}
                    onClick={() => setFilterLevel(level)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-300 border ${
                      isActive ? activeClasses : inactiveClasses
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Table - Threat Intelligence Grid */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-jade-500/5 to-emerald-500/5 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
        <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl overflow-hidden shadow-glow-jade">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-jade-500/5">
              <thead>
                <tr className="bg-jade-500/5 backdrop-blur-sm">
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Transaction ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Sender
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Receiver
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Risk Score
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Credit Score
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Reason Tags
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-matrix-mute uppercase tracking-[0.1em]">
                    Timestamp
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-jade-500/5">
                {filteredAlerts.length > 0 ? (
                  filteredAlerts.map((alert, index) => {
                    const riskBadge = getRiskBadge(alert.risk_score);
                    return (
                      <tr 
                        key={alert.txn_id} 
                        className="hover:bg-jade-500/5 transition-all duration-200 group/row"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-mono text-jade-500 font-semibold hover:text-jade-400 transition-colors">{alert.txn_id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-matrix-mute group-hover/row:text-matrix-text transition-colors">{alert.sender_id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-matrix-mute group-hover/row:text-matrix-text transition-colors">{alert.receiver_id}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-bold text-matrix-text">₹{alert.amount.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center px-3 py-1.5 rounded-lg ${riskBadge.bg} border ${riskBadge.border} ${riskBadge.glow}`}>
                            <span className={`text-xs font-bold ${riskBadge.text}`}>{alert.risk_score}</span>
                            <span className={`ml-2 text-xs font-medium ${riskBadge.text}`}>{riskBadge.label}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className={`w-12 h-12 rounded-lg ${
                              alert.credit_score >= 700 
                                ? 'bg-emerald-500/10 border-emerald-500/30 shadow-glow-emerald' 
                                : 'bg-matrix-lava/10 border-matrix-lava/30 shadow-glow-lava'
                            } border flex items-center justify-center mr-2`}>
                              <span className={`text-sm font-bold ${
                                alert.credit_score >= 700 ? 'text-emerald-400' : 'text-red-400'
                              }`}>
                                {alert.credit_score}
                              </span>
                            </div>
                            <div>
                              <p className={`text-xs font-semibold ${
                                alert.credit_score >= 700 ? 'text-emerald-400' : 'text-red-400'
                              }`}>
                                {alert.credit_score >= 750 ? 'Excellent' : alert.credit_score >= 700 ? 'Good' : alert.credit_score >= 650 ? 'Fair' : 'Poor'}
                              </p>
                              <p className="text-xs text-matrix-faint">CIBIL Score</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            {alert.reason_tags.map((tag, idx) => (
                              <span key={idx} className="bg-jade-500/15 border border-jade-500/30 text-jade-400 text-xs font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm hover:bg-jade-500/25 transition-colors">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs text-matrix-faint font-medium group-hover/row:text-matrix-mute transition-colors">
                            {new Date(alert.timestamp).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="8" className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center">
                        <svg className="w-20 h-20 text-emerald-500/20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-matrix-mute text-base font-semibold mb-1">No suspicious alerts detected</p>
                        <p className="text-matrix-faint text-sm">All transactions are within normal parameters</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsPage;
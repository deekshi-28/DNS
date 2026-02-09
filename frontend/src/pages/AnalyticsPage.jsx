import React, { useState, useEffect } from 'react';
import { fetchAnalytics } from '../services/api';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState('');
  const [isUserMode, setIsUserMode] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // In user mode, we would filter global data by user
    // For now, we'll fetch global data and show it
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchAnalytics();
      setAnalyticsData(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Night Jade Matrix Colors for pie chart
  const COLORS = ['#FB3C3C', '#FBBF24', '#10b981']; // Lava (High), Amber (Medium), Emerald (Low)

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-jade-500 shadow-glow-jade"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-8 h-8 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        <p className="text-jade-400 mt-4 font-semibold">Loading analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-matrix-lava/10 border border-matrix-lava/30 text-red-400 px-6 py-5 rounded-xl shadow-glow-lava backdrop-blur-sm" role="alert">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <strong className="font-bold">Error! </strong>
            <span>{error}</span>
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="bg-matrix-amber/10 border border-matrix-amber/30 text-yellow-400 px-6 py-5 rounded-xl shadow-glow-amber backdrop-blur-sm" role="alert">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <strong className="font-bold">No Data! </strong>
            <span>Analytics data is not available.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header with User Toggle */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-jade-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-jade-500/30 shadow-glow-jade">
            <svg className="w-8 h-8 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-jade-400 via-emerald-400 to-jade-500 bg-clip-text text-transparent">Fraud Analytics Dashboard</h2>
            <p className="text-matrix-mute text-sm mt-1">Comprehensive fraud detection metrics and trends</p>
          </div>
        </div>
        
        {/* User Mode Toggle */}
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${isUserMode ? 'text-matrix-mute' : 'text-jade-400'}`}>Global</span>
          <button 
            onClick={() => setIsUserMode(!isUserMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-jade-500/50 ${isUserMode ? 'bg-jade-500' : 'bg-matrix-surface'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isUserMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
          <span className={`text-sm font-medium ${isUserMode ? 'text-jade-400' : 'text-matrix-mute'}`}>User-Specific</span>
        </div>
      </div>

      {/* User ID Input when in User Mode */}
      {isUserMode && (
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-jade-500/15 to-emerald-500/15 rounded-2xl blur-3xl group-hover:blur-[4rem] transition-all duration-700"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl p-6 shadow-glow-jade">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="userId" className="block text-sm font-bold text-jade-400/80 mb-2 tracking-wide">
                  User ID
                </label>
                <input
                  type="text"
                  id="userId"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Enter user ID (e.g., user_001)"
                  className="w-full px-4 py-3 bg-matrix-bg/60 border border-jade-500/10 rounded-xl text-matrix-text placeholder-matrix-faint focus:ring-2 focus:ring-jade-500/30 focus:border-jade-500/40 transition-all shadow-inner backdrop-blur-sm"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={fetchData}
                  disabled={loading || !userId.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-jade-500 to-emerald-500 text-black font-bold rounded-xl hover:shadow-glow-jade hover:scale-105 focus:outline-none focus:ring-2 focus:ring-jade-500/50 focus:ring-offset-2 focus:ring-offset-matrix-bg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Loading...
                    </span>
                  ) : 'Refresh Data'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-jade-500/20 to-emerald-500/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/20 rounded-2xl p-6 hover:border-jade-500/40 transition-all shadow-glow-jade">
            <div className="flex items-center">
              <div className="rounded-2xl bg-jade-500/10 border border-jade-500/30 p-3 mr-4 shadow-glow-jade">
                <svg className="w-8 h-8 text-jade-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-jade-400/80 tracking-wide">Total Transactions</p>
                <p className="text-3xl font-black text-matrix-text mt-1">{analyticsData.total_transactions.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-amber/20 to-yellow-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-matrix-amber/20 rounded-2xl p-6 hover:border-matrix-amber/40 transition-all shadow-glow-amber">
            <div className="flex items-center">
              <div className="rounded-2xl bg-matrix-amber/10 border border-matrix-amber/30 p-3 mr-4 shadow-glow-amber">
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-yellow-400/90 tracking-wide">Suspicious Transactions</p>
                <p className="text-3xl font-black text-yellow-400 mt-1">{analyticsData.suspicious_transactions.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-lava/20 to-red-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-matrix-lava/20 rounded-2xl p-6 hover:border-matrix-lava/40 transition-all shadow-glow-lava">
            <div className="flex items-center">
              <div className="rounded-2xl bg-matrix-lava/10 border border-matrix-lava/30 p-3 mr-4 shadow-glow-lava">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-red-400/90 tracking-wide">Fraud Ratio</p>
                <p className="text-3xl font-black text-red-400 mt-1">
                  {((analyticsData.suspicious_transactions / analyticsData.total_transactions) * 100).toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart - Fraud Per Hour */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-lava/10 to-red-600/10 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl p-6 shadow-glow-jade">
            <h3 className="text-xl font-bold text-matrix-text mb-4">Fraud Trends (Last 24 Hours)</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={analyticsData.hourly_fraud_trend}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#11201B" />
                  <XAxis dataKey="hour" stroke="#9BB5AA" />
                  <YAxis stroke="#9BB5AA" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0D1512', border: '1px solid #11201B', borderRadius: '12px', color: '#E5F4ED' }}
                  />
                  <Legend wrapperStyle={{ color: '#9BB5AA' }} />
                  <Line 
                    type="monotone" 
                    dataKey="fraud_count" 
                    stroke="#FB3C3C" 
                    strokeWidth={2.5}
                    activeDot={{ r: 8, fill: '#FB3C3C', stroke: '#FB3C3C', strokeWidth: 2 }} 
                    name="Fraudulent Transactions"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bar Chart - Risky Merchants */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-matrix-amber/10 to-yellow-600/10 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl p-6 shadow-glow-jade">
            <h3 className="text-xl font-bold text-matrix-text mb-4">Top Risky Merchants</h3>
            {analyticsData.risky_merchants && analyticsData.risky_merchants.length > 0 ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={analyticsData.risky_merchants}
                    margin={{
                      top: 5,
                      right: 30,
                      left: 20,
                      bottom: 5,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#11201B" />
                    <XAxis dataKey="merchant_id" stroke="#9BB5AA" />
                    <YAxis stroke="#9BB5AA" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0D1512', border: '1px solid #11201B', borderRadius: '12px', color: '#E5F4ED' }}
                    />
                    <Legend wrapperStyle={{ color: '#9BB5AA' }} />
                    <Bar dataKey="risk_score" fill="url(#colorGradient)" name="Risk Score" radius={[8, 8, 0, 0]} />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FBBF24" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#FB3C3C" stopOpacity={1}/>
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 bg-matrix-bg/30 rounded-xl border border-jade-500/10">
                <svg className="w-16 h-16 text-jade-500/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <p className="text-matrix-mute text-lg font-medium">No risky merchants detected</p>
                <p className="text-matrix-faint text-sm mt-1">All transactions appear normal</p>
              </div>
            )}
          </div>
        </div>

        {/* Pie Chart - Fraud Distribution */}
        <div className="relative group lg:col-span-2">
          <div className="absolute inset-0 bg-gradient-to-br from-jade-500/10 to-emerald-500/10 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative bg-gradient-to-br from-matrix-surface/80 to-matrix-bg/90 backdrop-blur-xl border border-jade-500/10 rounded-2xl p-6 shadow-glow-jade">
            <h3 className="text-xl font-bold text-matrix-text mb-4">Fraud Distribution</h3>
            {analyticsData.fraud_distribution && analyticsData.fraud_distribution.some(item => item.count > 0) ? (
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData.fraud_distribution}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="count"
                      nameKey="level"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {analyticsData.fraud_distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0D1512', border: '1px solid #11201B', borderRadius: '12px', color: '#E5F4ED' }}
                      formatter={(value) => [value, 'Transactions']}
                    />
                    <Legend wrapperStyle={{ color: '#9BB5AA' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-80 bg-matrix-bg/30 rounded-xl border border-jade-500/10">
                <svg className="w-16 h-16 text-jade-500/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
                <p className="text-matrix-mute text-lg font-medium">No fraud distribution data</p>
                <p className="text-matrix-faint text-sm mt-1">System is monitoring for fraudulent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
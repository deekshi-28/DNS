import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Topbar = ({ sidebarOpen, setSidebarOpen }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      name: 'Live Alerts', 
      href: '/dashboard/alerts',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    { 
      name: 'User DNA', 
      href: '/dashboard/dna',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    { 
      name: 'Analytics', 
      href: '/dashboard/analytics',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
  ];

  return (
    <header className="relative bg-gradient-to-r from-black/90 via-matrix-surface/95 to-black/90 border-b border-jade-500/10 backdrop-blur-2xl shadow-2xl shadow-jade-500/5">
      {/* Top accent line with jade glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-jade-500 to-transparent opacity-50 shadow-glow-jade"></div>
      
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-jade-500 to-emerald-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-jade-600 via-jade-500 to-emerald-500 p-3 rounded-2xl shadow-2xl ring-1 ring-jade-400/30 shadow-glow-jade">
                <svg className="w-6 h-6 text-matrix-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-jade-400 via-emerald-400 to-jade-500 bg-clip-text text-transparent drop-shadow-lg">
                MoneyDNA
              </h1>
              <p className="text-[10px] text-matrix-mute font-semibold tracking-[0.15em] uppercase">Cyber Fraud Detection</p>
            </div>
          </div>

          {/* Horizontal Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group relative flex items-center px-6 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'text-matrix-text'
                      : 'text-matrix-mute hover:text-matrix-text'
                  }`}
                >
                  {/* Active background with jade glow */}
                  {isActive && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-jade-500/20 via-emerald-500/20 to-jade-500/20 rounded-xl blur-lg"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-jade-500/10 to-emerald-500/10 rounded-xl border border-jade-500/30 shadow-glow-jade"></div>
                    </>
                  )}
                  
                  <span className={`relative mr-2.5 ${
                    isActive ? 'text-jade-400' : 'text-matrix-faint group-hover:text-emerald-400'
                  } transition-colors`}>
                    {item.icon}
                  </span>
                  <span className="relative font-bold text-[13px] tracking-wide">{item.name}</span>
                  
                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-jade-400 to-transparent rounded-full shadow-glow-jade"></div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side - Status & Time */}
          <div className="flex items-center space-x-3">
            {/* Live Status with emerald glow */}
            <div className="hidden md:flex items-center space-x-2.5 px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-jade-500/10 rounded-xl border border-emerald-500/30 shadow-glow-emerald backdrop-blur-sm">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-glow-emerald"></div>
                <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
              </div>
              <span className="text-xs font-bold text-emerald-400 tracking-[0.1em]">LIVE</span>
            </div>

            {/* DNA Processing Indicator */}
            <div className="hidden lg:flex items-center space-x-2.5 px-4 py-2 bg-gradient-to-r from-jade-500/10 to-emerald-500/10 rounded-xl border border-jade-500/30 shadow-glow-jade backdrop-blur-sm">
              <div className="flex space-x-1">
                <div className="w-1 h-3.5 bg-jade-400 rounded-full animate-pulse shadow-sm"></div>
                <div className="w-1 h-3.5 bg-jade-400 rounded-full animate-pulse shadow-sm" style={{ animationDelay: '0.15s' }}></div>
                <div className="w-1 h-3.5 bg-jade-400 rounded-full animate-pulse shadow-sm" style={{ animationDelay: '0.3s' }}></div>
              </div>
              <span className="text-xs font-bold text-jade-400 tracking-[0.1em]">DNA ACTIVE</span>
            </div>

            {/* Time Display */}
            <div className="hidden md:flex items-center space-x-2.5 px-4 py-2 bg-gradient-to-r from-jade-500/10 to-emerald-500/10 rounded-xl border border-jade-500/30 shadow-glow-jade backdrop-blur-sm">
              <svg className="w-4 h-4 text-matrix-mute" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs font-mono font-bold text-matrix-mute tracking-wide">
                {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-3 px-4 py-2 bg-gradient-to-r from-matrix-surface/60 to-matrix-hover/60 rounded-xl border border-jade-500/20 hover:border-jade-500/40 transition-all cursor-pointer shadow-lg backdrop-blur-sm group">
              <div className="hidden md:block text-right">
                <p className="text-sm font-bold text-matrix-text">Admin</p>
                <p className="text-[10px] text-matrix-mute tracking-wide">Security Analyst</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-jade-500 to-emerald-500 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-jade-500 to-emerald-600 flex items-center justify-center shadow-xl ring-2 ring-jade-400/20 shadow-glow-jade">
                  <svg className="w-5 h-5 text-matrix-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-jade-500/20 to-transparent"></div>
    </header>
  );
};

export default Topbar;
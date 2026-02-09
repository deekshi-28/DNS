import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Topbar from './Topbar';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-matrix-bg relative overflow-hidden">
      {/* Animated background orbs with jade/emerald theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] bg-gradient-to-br from-jade-500/8 to-transparent rounded-full blur-3xl -top-64 -left-64 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-tl from-emerald-500/6 to-transparent rounded-full blur-3xl top-1/3 -right-48" style={{ animationDelay: '1s' }}></div>
        <div className="absolute w-[550px] h-[550px] bg-gradient-to-tr from-jade-600/5 to-transparent rounded-full blur-3xl bottom-0 left-1/3" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Cybersecurity grid overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none grid-bg"></div>
      
      {/* Horizontal Topbar with Navigation */}
      <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-6 relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
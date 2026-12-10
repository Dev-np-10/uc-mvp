import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabType } from '../types';
import { 
  ShieldCheck, 
  Bell, 
  Wallet, 
  RotateCcw, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Flame,
  UserCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    notifications, 
    sharedWalletBalance, 
    seasonalPasses,
    resetDemoData,
    setSelectedProForRebook,
    preferredPros
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const preSummerPass = seasonalPasses.find(p => p.id === 'pass_pre_summer');
  const expiringCredits = preSummerPass?.expiringCredits || 0;

  const navItems: { id: TabType; label: string; badge?: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'preferred-pros', label: 'Preferred Pros', badge: '1-Click' },
    { id: 'asset-passport', label: 'Asset Passport', badge: '6 Units' },
    { id: 'seasonal-passes', label: 'Seasonal Passes', badge: `₹${expiringCredits} Expiring` },
    { id: 'trust-refunds', label: 'Trust & Rework', badge: 'Escrow' },
    { id: 'household-hub', label: 'Household Hub', badge: 'UC Plus' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => setActiveTab('overview')}
              className="text-left group cursor-pointer focus:outline-none"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 font-display">
                  Urban Company
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 bg-purple-50 text-purple-700 rounded border border-purple-200/60 hidden sm:inline-block">
                  Retention Hub
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: 4–6 concise single-line text navigation links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 text-xs xl:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : item.badge.includes('Expiring') 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action & utilities */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Shared Household Wallet display */}
            <button 
              onClick={() => setActiveTab('household-hub')}
              className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer text-xs"
              title="Shared Household Balance"
            >
              <Wallet className="w-3.5 h-3.5 text-purple-600" />
              <span className="text-slate-600">Wallet:</span>
              <span className="font-bold text-slate-900 tabular-nums">₹{sharedWalletBalance}</span>
            </button>

            {/* Notifications Menu Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                aria-label="Proactive alerts"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full" />
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Proactive Retention Radar
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {notifications.length} active alerts
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.map(notif => (
                      <div 
                        key={notif.id}
                        onClick={() => {
                          setActiveTab(notif.targetTab);
                          setShowNotifications(false);
                        }}
                        className="p-3 hover:bg-slate-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-2">
                          {notif.type === 'radar' && <UserCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                          {notif.type === 'credit-expiry' && <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />}
                          {notif.type === 'predictive' && <Clock className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />}
                          {notif.type === 'guarantee' && <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-900 leading-snug">
                              {notif.title}
                            </p>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                              {notif.message}
                            </p>
                            <div className="flex items-center justify-between mt-1.5">
                              <span className="text-[10px] text-slate-400">{notif.timestamp}</span>
                              <span className="text-[10px] font-semibold text-purple-700 flex items-center gap-0.5">
                                {notif.actionText} <ChevronRight className="w-2.5 h-2.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Rebook CTA */}
            <button
              onClick={() => {
                if (preferredPros.length > 0) {
                  setSelectedProForRebook(preferredPros[0]);
                } else {
                  setActiveTab('preferred-pros');
                }
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
            >
              1-Click Rebook
            </button>

            {/* Reset Demo Data button */}
            <button
              onClick={resetDemoData}
              title="Reset Demo Data"
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex lg:hidden overflow-x-auto py-2.5 gap-2 border-t border-slate-100 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-600 bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};

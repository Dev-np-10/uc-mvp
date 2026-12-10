import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { OverviewTab } from './components/OverviewTab';
import { PreferredProsTab } from './components/PreferredProsTab';
import { AssetPassportTab } from './components/AssetPassportTab';
import { SeasonalPassesTab } from './components/SeasonalPassesTab';
import { TrustRefundsTab } from './components/TrustRefundsTab';
import { HouseholdHubTab } from './components/HouseholdHubTab';
import { RebookModal } from './components/RebookModal';
import { DirectChatModal } from './components/DirectChatModal';
import { AssetDetailModal } from './components/AssetDetailModal';
import { ToastContainer } from './components/ToastContainer';
import { 
  ShieldCheck, 
  RotateCcw, 
  Award, 
  FileCheck, 
  Lock, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      
      {/* Top Bar Contract Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'preferred-pros' && <PreferredProsTab />}
        {activeTab === 'asset-passport' && <AssetPassportTab />}
        {activeTab === 'seasonal-passes' && <SeasonalPassesTab />}
        {activeTab === 'trust-refunds' && <TrustRefundsTab />}
        {activeTab === 'household-hub' && <HouseholdHubTab />}
      </main>

      {/* Global Modals & Notifications */}
      <RebookModal />
      <DirectChatModal />
      <AssetDetailModal />
      <ToastContainer />

      {/* Clean Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <span className="font-extrabold text-slate-900 font-display text-sm tracking-tight">
                Urban Company
              </span>
              <span className="text-slate-300">|</span>
              <span>Customer Retention & Household Hub</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-slate-600">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                ₹10,000 Platform Damage Escrow
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-purple-600" />
                30-Day Instant Rework Guarantee
              </span>
              <span className="flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-blue-600" />
                QR Verified OEM Parts
              </span>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <div>
              © 2026 Urban Company Ltd. All rights reserved. Zero Off-Platform Leakage Architecture.
            </div>
            <div className="flex items-center gap-3">
              <span>Palm Grove Towers Household Cluster</span>
              <span>·</span>
              <span>24x7 Priority Dispatch Desk</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

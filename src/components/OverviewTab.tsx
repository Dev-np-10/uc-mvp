import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  UserCheck, 
  Flame, 
  Sparkles, 
  Clock, 
  ChevronRight, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertTriangle,
  Zap,
  RotateCcw,
  MessageSquare,
  Wrench,
  Droplets,
  CalendarDays,
  Users
} from 'lucide-react';

export const OverviewTab: React.FC = () => {
  const { 
    setActiveTab, 
    preferredPros, 
    householdAssets, 
    seasonalPasses, 
    ordersEscrow,
    setSelectedProForRebook,
    setSelectedProForChat,
    setSelectedAssetForDetail,
    redeemSeasonalCredits
  } = useApp();

  const rajesh = preferredPros.find(p => p.id === 'pro_1');
  const sunita = preferredPros.find(p => p.id === 'pro_2');
  const voltasAc = householdAssets.find(a => a.id === 'asset_2');
  const daikinAc = householdAssets.find(a => a.id === 'asset_1');
  const preSummerPass = seasonalPasses.find(p => p.id === 'pass_pre_summer');
  const activeEscrowOrder = ordersEscrow.find(o => o.escrowStatus === 'held-in-escrow');

  // Compute stats
  const totalAssets = householdAssets.length;
  const criticalAssets = householdAssets.filter(a => a.healthStatus === 'critical').length;
  const averageHealth = Math.round(
    householdAssets.reduce((acc, curr) => acc + curr.healthScore, 0) / (totalAssets || 1)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Hero Welcome & Household Header */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-6 sm:p-8 shadow-sm">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img 
            src="/src/assets/images/uc_home_living_1796889100772.jpg" 
            alt="Household Living Room" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300">
              <span>UC Plus Household Gold</span>
              <span aria-hidden="true">·</span>
              <span>Apt 402, Palm Grove Towers</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400">Zero Off-Platform Leakage Shield Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-white">
              Welcome back, Priya & Rohan
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Your home retention command center. 1-click rebook past 5-star pros, manage 6 digital asset passports, and track 100% platform-backed 30-day rework guarantees.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <button
              onClick={() => setActiveTab('preferred-pros')}
              className="px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4 text-purple-700" />
              Rebook Preferred Pro
            </button>
            <button
              onClick={() => setActiveTab('asset-passport')}
              className="px-4 py-2.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white font-medium text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Wrench className="w-4 h-4 text-slate-300" />
              Asset Passports
            </button>
          </div>
        </div>
      </div>

      {/* 1. SMART REBOOKING RADAR: Preferred Pro In Society Alert */}
      {rajesh && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 transition-all">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <img 
                  src={rajesh.photo} 
                  alt={rajesh.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-1 rounded-full text-[10px]">
                  <Zap className="w-3 h-3" />
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5" /> Society Pro Radar
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Palm Grove Towers, Tower 4 ({rajesh.distanceKm} km away)</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-600">Serviced your home {rajesh.jobsDoneForUser} times</span>
                </div>
                <h2 className="text-base font-bold text-slate-900">
                  {rajesh.name} is in your society right now!
                </h2>
                <p className="text-xs text-slate-600">
                  Available for direct dispatch at <span className="font-semibold text-slate-900">2:30 PM - 3:30 PM today</span> with <span className="font-semibold text-emerald-700">₹0 convenience fee</span> and ₹10,000 platform damage cover.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedProForChat(rajesh)}
                className="px-3 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Chat Direct
              </button>
              <button
                onClick={() => setSelectedProForRebook(rajesh)}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                1-Click Direct Rebook ({rajesh.availableSlots[0]})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. URGENT RETENTION DRIVERS: Pre-Summer Credit Expiry & Escrow Quality Guarantee */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Urgent Driver A: Pre-Summer Expiring Credits */}
        {preSummerPass && (
          <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50/60 to-white p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                <Flame className="w-4 h-4 text-amber-600" />
                <span>Pre-Summer Appliance Health Pass</span>
                <span aria-hidden="true">·</span>
                <span>Expiring Preventive Credits</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                Expires in {preSummerPass.daysRemaining} Days
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                ₹{preSummerPass.expiringCredits} Credit Ready to Redeem
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Delhi-NCR temperature forecast reaching 39°C next week. Your <span className="font-semibold text-slate-900">Master Bedroom Voltas AC</span> is overdue (322 days unserviced). Redeem your credit to prevent summer compressor failure.
              </p>
            </div>

            <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Covers AC Deep Jet Wash & Gas Test
              </span>
              <button
                onClick={() => {
                  if (voltasAc) {
                    redeemSeasonalCredits(preSummerPass.id, voltasAc.id, preSummerPass.expiringCredits);
                  } else {
                    setActiveTab('seasonal-passes');
                  }
                }}
                className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors cursor-pointer flex items-center gap-1"
              >
                Redeem on Voltas AC <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Urgent Driver B: Active 30-Day Escrow & Instant Rework Guarantee */}
        {activeEscrowOrder && (
          <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50/60 to-white p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Zero-Hassle Escrow Engine</span>
                <span aria-hidden="true">·</span>
                <span>Instant Rework Guarantee</span>
              </div>
              <span className="text-xs font-mono font-bold text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
                {activeEscrowOrder.escrowDaysRemaining} Days Left in Escrow
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                ₹{activeEscrowOrder.amount} Held in Escrow Protection
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Completed by <span className="font-semibold text-slate-900">{activeEscrowOrder.technicianName}</span> for <span className="font-semibold text-slate-900">{activeEscrowOrder.serviceName}</span>. Any issue? Schedule 1-click free rework or claim instant 60s auto-refund.
              </p>
            </div>

            <div className="pt-2 border-t border-blue-200/60 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                4-Hour Senior Inspector dispatch
              </span>
              <button
                onClick={() => setActiveTab('trust-refunds')}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors cursor-pointer flex items-center gap-1"
              >
                Inspect Escrow & Rework <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* 3. SIX ROADMAP OPPORTUNITIES INTERACTIVE LAUNCHPAD */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-display">
              The Six Retention Opportunities
            </h2>
            <p className="text-xs text-slate-500">
              Platform-level solutions eliminating off-platform leakages, boosting repeat trust, and unlocking cross-category value.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            MVP Verified · All Systems Live
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1: 1-Click Preferred Pro Rebooking */}
          <div 
            onClick={() => setActiveTab('preferred-pros')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-purple-50 text-purple-700">
                <UserCheck className="w-5 h-5" />
              </div>
              <span className="text-xs text-purple-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                1-Click 'Preferred Pro' Direct Rebooking
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Directly rebook Rajesh, Sunita or Vikram. Solves off-platform cash leakage with ₹10k insurance and ₹150 pro bonus.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>{preferredPros.length} Preferred Pros Saved</span>
              <span className="text-emerald-700 font-semibold">0% Pro Cut on Rebook</span>
            </div>
          </div>

          {/* Card 2: Automatic Refunds & Instant Rework */}
          <div 
            onClick={() => setActiveTab('trust-refunds')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs text-blue-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                Automatic Refunds & Rework Guarantee
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                30-day quality escrow hold. 1-click free rework inspection or automated 60-second UPI refund with zero customer support friction.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>₹1,248 Escrow Protected</span>
              <span className="text-blue-700 font-semibold">18s Avg Payout</span>
            </div>
          </div>

          {/* Card 3: Pre-Summer Appliance Health Pass */}
          <div 
            onClick={() => setActiveTab('seasonal-passes')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs text-amber-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                Pre-Summer Appliance Health Pass
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Expiring preventive credits motivate early March checkups, flattening the 45°C emergency rush and guaranteeing 4-hr slots.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>₹450 Credits Active</span>
              <span className="text-amber-700 font-semibold">4 Days to Expiry</span>
            </div>
          </div>

          {/* Card 4: Quarterly Micro-Deep Clean Passes */}
          <div 
            onClick={() => setActiveTab('seasonal-passes')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xs text-emerald-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                Quarterly Micro-Deep Clean Passes
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Monsoon ➔ Diwali ➔ Spring seasonal cleanings. Locked guaranteed festive slots (no blackout) and credit rollovers.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Q1 Spring Completed</span>
              <span className="text-emerald-700 font-semibold">Q2 Scheduled Apr 20</span>
            </div>
          </div>

          {/* Card 5: Household Asset Digital Passport */}
          <div 
            onClick={() => setActiveTab('asset-passport')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-700">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-xs text-indigo-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                Household Asset Digital Passport
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Digital health scores, serial numbers, QR verified OEM spare parts, and predictive maintenance schedules for every home asset.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>{totalAssets} Assets Tracked</span>
              <span className="text-indigo-700 font-semibold">{averageHealth}% Health Score</span>
            </div>
          </div>

          {/* Card 6: UC Plus Household Shared Hub */}
          <div 
            onClick={() => setActiveTab('household-hub')}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-rose-300 hover:shadow-md transition-all cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-lg bg-rose-50 text-rose-700">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs text-rose-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                Explore <ChevronRight className="w-3 h-3" />
              </span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-700 transition-colors">
                UC Plus Household Shared Hub
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Family members pooled wallet, unified appointment calendar preventing duplicate bookings, and cross-category repeat boosters.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>4 Family Members</span>
              <span className="text-rose-700 font-semibold">3/4 Categories Booked</span>
            </div>
          </div>

        </div>
      </div>

      {/* 4. HOUSEHOLD ASSET HEALTH QUICK OVERVIEW */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-slate-900 font-display">
              Household Digital Passport Status
            </h3>
            <p className="text-xs text-slate-500">
              Real-time health audits calculated from runtime hours, seasonal heat index, and last technician verification.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('asset-passport')}
            className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 cursor-pointer"
          >
            View All 6 Passports <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {householdAssets.slice(0, 3).map(asset => (
            <div 
              key={asset.id}
              onClick={() => setSelectedAssetForDetail(asset)}
              className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-all cursor-pointer space-y-3 bg-slate-50/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-medium text-slate-500">{asset.room}</span>
                  <h4 className="text-xs font-bold text-slate-900 truncate max-w-[200px]">
                    {asset.name}
                  </h4>
                </div>
                <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                  asset.healthStatus === 'optimal' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : asset.healthStatus === 'warning' 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-rose-100 text-rose-800'
                }`}>
                  {asset.healthScore}/100
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    asset.healthScore > 80 ? 'bg-emerald-500' : asset.healthScore > 65 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${asset.healthScore}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Last: {asset.lastServiceDate.split(' ')[0]}</span>
                <span className="text-purple-700 font-semibold flex items-center gap-0.5">
                  Inspect <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

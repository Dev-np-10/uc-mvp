import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SeasonalPass } from '../types';
import { 
  Flame, 
  Sparkles, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Gift, 
  Zap, 
  ShieldCheck, 
  Droplets,
  Wind,
  Check,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export const SeasonalPassesTab: React.FC = () => {
  const { 
    seasonalPasses, 
    householdAssets, 
    redeemSeasonalCredits, 
    preferredPros, 
    setSelectedProForRebook 
  } = useApp();

  const [selectedPassId, setSelectedPassId] = useState<string>('pass_pre_summer');
  const [selectedAssetForCredit, setSelectedAssetForCredit] = useState<string>('asset_2'); // Voltas AC by default

  const preSummerPass = seasonalPasses.find(p => p.id === 'pass_pre_summer');
  const microCleanPass = seasonalPasses.find(p => p.id === 'pass_micro_clean');

  const activePass = seasonalPasses.find(p => p.id === selectedPassId) || seasonalPasses[0];
  const voltasAc = householdAssets.find(a => a.id === 'asset_2');

  const handleRedeemExpiringCredit = () => {
    if (!preSummerPass) return;
    redeemSeasonalCredits(preSummerPass.id, selectedAssetForCredit, preSummerPass.expiringCredits);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
            <span>Predictive Seasonal Maintenance</span>
            <span aria-hidden="true">·</span>
            <span>Customer Retention Passes</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mt-1">
            Seasonal Health & Micro-Deep Clean Passes
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
            Eliminate mid-summer emergency breakdowns and festive booking scrambles. Pre-book seasonal maintenance with expiring preventive credits and guaranteed festive slot reservations.
          </p>
        </div>

        {/* Pass Switcher Tab */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start md:self-auto">
          <button
            onClick={() => setSelectedPassId('pass_pre_summer')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedPassId === 'pass_pre_summer'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Pre-Summer Health Pass</span>
          </button>
          <button
            onClick={() => setSelectedPassId('pass_micro_clean')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedPassId === 'pass_micro_clean'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Quarterly Deep Clean</span>
          </button>
        </div>
      </div>

      {/* PASS 1: PRE-SUMMER APPLIANCE HEALTH PASS */}
      {selectedPassId === 'pass_pre_summer' && preSummerPass && (
        <div className="space-y-6">
          
          {/* Main Expiring Credits Spotlight Card */}
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-500/10 via-amber-50/50 to-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
                  <span className="p-1.5 bg-amber-100 rounded-md text-amber-700">
                    <Flame className="w-4 h-4" />
                  </span>
                  <span>PRE-SUMMER APPLIANCE HEALTH PASS 2026</span>
                  <span aria-hidden="true">·</span>
                  <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded text-[11px] font-mono">
                    ₹{preSummerPass.expiringCredits} EXPIRING IN {preSummerPass.daysRemaining} DAYS
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  Prevent 45°C Heatwave Breakdowns Before It's Too Late
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  During peak May heatwaves, AC technicians are booked 3 days out and breakdown costs double. Your pass includes <span className="font-semibold text-slate-900">₹{preSummerPass.expiringCredits} in early-bird preventive credits</span> expiring on March 15 to incentivize early servicing.
                </p>
              </div>

              {/* Expiring Credit Box & 1-Click Redeem */}
              <div className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm space-y-4 shrink-0 lg:w-80">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">Expiring Credit Balance</span>
                  <span className="text-xs font-mono font-bold text-amber-600">
                    Closes March 15
                  </span>
                </div>

                <div className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                  ₹{preSummerPass.expiringCredits}
                </div>

                {preSummerPass.expiringCredits > 0 ? (
                  <div className="space-y-3">
                    <label className="text-[11px] font-semibold text-slate-700 block">
                      Apply Credit Directly to Appliance:
                    </label>
                    <select
                      value={selectedAssetForCredit}
                      onChange={(e) => setSelectedAssetForCredit(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
                    >
                      {householdAssets.map(a => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.room}) - Health: {a.healthScore}%
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={handleRedeemExpiringCredit}
                      className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-lg shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-4 h-4 text-amber-200" />
                      1-Click Redeem ₹{preSummerPass.expiringCredits} Credit
                    </button>
                    <p className="text-[10px] text-slate-400 text-center">
                      Zero cash required · Rajesh Sharma priority assigned
                    </p>
                  </div>
                ) : (
                  <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Credits successfully redeemed on your overdue AC!</span>
                  </div>
                )}
              </div>

            </div>

            {/* Predictive Weather & Diagnostic Strip */}
            <div className="pt-4 border-t border-amber-200/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-800">
                  <Wind className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Heatwave Forecast</span>
                  <span className="font-semibold text-slate-900">39°C Expected in 10 Days</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-800">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Priority Dispatch Guarantee</span>
                  <span className="font-semibold text-slate-900">Under 4-Hour Arrival in May</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-800">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">OEM Gas Pressure Test</span>
                  <span className="font-semibold text-slate-900">Included Free (Worth ₹550)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pass Inclusions & Benefits Grid */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 font-display">
              Pass Benefits & Redemption Status
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {preSummerPass.benefits.map((benefit, idx) => (
                <div 
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-400">0{idx + 1}</span>
                      {benefit.claimed ? (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          Redeemed
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          Available
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {benefit.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Uses: {benefit.remainingUses ?? 1} left</span>
                    <span className="text-purple-700 font-semibold cursor-pointer" onClick={() => setSelectedProForRebook(preferredPros[0])}>
                      Book Now &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* PASS 2: QUARTERLY MICRO-DEEP CLEAN PASS */}
      {selectedPassId === 'pass_micro_clean' && microCleanPass && (
        <div className="space-y-6">
          
          {/* Main Showcase Banner */}
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-500/10 via-emerald-50/50 to-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                  <span className="p-1.5 bg-emerald-100 rounded-md text-emerald-700">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <span>QUARTERLY MICRO-DEEP CLEAN PASS</span>
                  <span aria-hidden="true">·</span>
                  <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded text-[11px] font-mono">
                    DIWALI WEEK SLOT GUARANTEED
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  Seasonal Cleaning Rituals: Monsoon ➔ Diwali ➔ Spring
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Turn once-a-year cleaning overwhelm into four focused micro-rituals. Guaranteed slot reservation during the pre-Diwali festive rush with zero festival surcharge, and automatic credit rollover.
                </p>
              </div>

              <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm space-y-3 shrink-0 lg:w-72">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Pass Progress</span>
                  <span className="font-semibold text-emerald-700">2 of 4 Cleans Done</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full w-1/2" />
                </div>
                <div className="text-xs text-slate-600 pt-1">
                  Next: <span className="font-bold text-slate-900">Q2 Kitchen & Chimney</span>
                  <span className="block text-[11px] text-slate-400">Scheduled for 20 April with Sunita Devi</span>
                </div>
              </div>

            </div>
          </div>

          {/* 4-Quarter Journey Timeline */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-display">
                The 4-Quarter Seasonal Journey
              </h3>
              <span className="text-xs text-slate-500">
                1 Unused Clean Rolls Over Automatically
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {microCleanPass.seasonalTimeline.map((item, idx) => {
                const isCompleted = item.status === 'completed';
                const isCurrent = item.status === 'current';
                const isUpcoming = item.status === 'upcoming';

                return (
                  <div 
                    key={idx}
                    className={`rounded-xl border p-5 space-y-3 flex flex-col justify-between transition-all ${
                      isCurrent 
                        ? 'border-emerald-300 bg-white ring-2 ring-emerald-500/20 shadow-xs' 
                        : isCompleted 
                          ? 'border-slate-200 bg-slate-50/70' 
                          : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-slate-500">{item.quarter}</span>
                        {isCompleted && (
                          <span className="text-[10px] font-semibold text-slate-600 bg-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-600" /> Done
                          </span>
                        )}
                        {isCurrent && (
                          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                            Current Focus
                          </span>
                        )}
                        {isUpcoming && (
                          <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                            Upcoming
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs font-bold text-slate-900">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {item.details}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">{item.timeline}</span>
                      {item.highlightPerk && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                          {item.highlightPerk}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

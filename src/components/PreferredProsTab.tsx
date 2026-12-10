import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PreferredPro } from '../types';
import { 
  UserCheck, 
  Star, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  PhoneCall, 
  MessageSquare, 
  Calendar, 
  Check, 
  X, 
  AlertCircle, 
  HelpCircle,
  Zap,
  ArrowRight,
  Sparkles,
  Gift
} from 'lucide-react';

export const PreferredProsTab: React.FC = () => {
  const { 
    preferredPros, 
    setSelectedProForRebook, 
    setSelectedProForChat,
    householdAssets 
  } = useApp();

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);

  const categories = ['all', 'AC & HVAC Specialist', 'Deep Cleaning & Sanitization Lead', 'Master Electrician & Smart Home'];

  const filteredPros = filterCategory === 'all' 
    ? preferredPros 
    : preferredPros.filter(p => p.category === filterCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header & Anti-Leakage Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
            <span>Anti-Leakage Retention Core</span>
            <span aria-hidden="true">·</span>
            <span>Priority Pro Matching</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mt-1">
            1-Click 'Preferred Professional' Rebooking
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
            Never risk unverified off-platform cash deals. Rebook your trusted 5-star professionals directly with guaranteed slot lock, ₹10,000 damage protection, and 100% genuine OEM spare parts.
          </p>
        </div>

        <button
          onClick={() => setShowComparisonModal(true)}
          className="px-4 py-2 bg-purple-50 border border-purple-200 text-purple-800 hover:bg-purple-100 font-semibold text-xs rounded-xl transition-colors flex items-center gap-2 cursor-pointer self-start md:self-auto shrink-0"
        >
          <ShieldCheck className="w-4 h-4 text-purple-700" />
          Why Book on UC vs Off-Platform?
        </button>
      </div>

      {/* PRO RETENTION PROMISE BANNER */}
      <div className="rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 via-indigo-50 to-white p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 bg-purple-600 text-white rounded-xl shadow-xs shrink-0 mt-0.5">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
                <span>The Direct Rebook Pro Bonus</span>
                <span className="text-[10px] bg-purple-200/70 text-purple-800 px-1.5 py-0.2 rounded font-semibold">
                  Platform Funded
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed max-w-3xl">
                When you rebook your preferred professional on Urban Company, <span className="font-semibold text-purple-900">Rajesh & Sunita receive 100% of the service amount</span> with zero commission deductions, plus an additional <span className="font-semibold text-purple-900">₹150 UC Pro Retention Bonus</span>. You get platform insurance, and your technician earns more than cash!
              </p>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2 text-xs font-semibold text-purple-700">
            <span>Win-Win Alignment</span>
            <Check className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Category Segmented Control */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              filterCategory === cat
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {cat === 'all' ? 'All Preferred Pros' : cat}
          </button>
        ))}
      </div>

      {/* Grid of Preferred Professionals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredPros.map((pro) => (
          <div 
            key={pro.id}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-6"
          >
            {/* Top section: Pro Avatar & Meta */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    {pro.photo ? (
                      <img 
                        src={pro.photo} 
                        alt={pro.name} 
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg font-display">
                        {pro.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    {pro.isAvailableToday && (
                      <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full text-[9px] ring-2 ring-white">
                        <Zap className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-base font-bold text-slate-900">
                        {pro.name}
                      </h3>
                      <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200/60 flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {pro.rating}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-500">
                      {pro.category}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span>{pro.experience}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pro.reviewsCount} jobs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pro Locality & Society Proximity */}
              <div className="rounded-lg bg-slate-50 border border-slate-100 p-2.5 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" /> Locality:
                  </span>
                  <span className="font-medium text-slate-900">{pro.currentLocation}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1">
                    <UserCheck className="w-3 h-3 text-slate-400" /> Past Jobs for You:
                  </span>
                  <span className="font-semibold text-purple-700">{pro.jobsDoneForUser} completed</span>
                </div>
              </div>

              {/* Specialty & Bio */}
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-700">Specialty: </span>
                {pro.specialty}
              </div>

              {/* Anti-Leakage Platform Shields */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Platform-Backed Guarantee
                </span>
                {pro.antiLeakageGuarantees.slice(0, 3).map((guarantee, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{guarantee}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom section: Available Slot & CTA */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Next Available:
                </span>
                <span className="font-semibold text-slate-900 font-mono text-[11px]">
                  {pro.availableSlots[0]}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setSelectedProForChat(pro)}
                  className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Chat Direct
                </button>
                <button
                  onClick={() => setSelectedProForRebook(pro)}
                  className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  1-Click Rebook
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* WHY BOOK ON UC VS OFF-PLATFORM COMPARISON MODAL */}
      {showComparisonModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
            
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-700">
                  <span>Consumer Protection & Transparency</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-display mt-0.5">
                  Why Rebook via Urban Company vs Direct Cash?
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  A side-by-side analysis of why direct offline transactions put your home and appliances at extreme risk.
                </p>
              </div>
              <button 
                onClick={() => setShowComparisonModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comparison Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold text-left">
                    <th className="p-3">Safety & Trust Dimension</th>
                    <th className="p-3 text-rose-700 bg-rose-50/50">Off-Platform Direct Cash</th>
                    <th className="p-3 text-emerald-800 bg-emerald-50/50">Urban Company Direct Rebook</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Accidental Damage Cover</td>
                    <td className="p-3 text-rose-700 flex items-center gap-1.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0" />
                      ₹0 (Customer pays 100% of damage)
                    </td>
                    <td className="p-3 text-emerald-800 font-medium bg-emerald-50/20">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>₹10,000 Platform Escrow Cover</span>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Rework & Warranty</td>
                    <td className="p-3 text-rose-700 flex items-center gap-1.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0" />
                      0 Days (Technician can block phone)
                    </td>
                    <td className="p-3 text-emerald-800 font-medium bg-emerald-50/20">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>30-Day Instant Rework Guarantee</span>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Spare Parts Authenticity</td>
                    <td className="p-3 text-rose-700 flex items-center gap-1.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0" />
                      Unverified / Refurbished / Duplicate
                    </td>
                    <td className="p-3 text-emerald-800 font-medium bg-emerald-50/20">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>QR-Scanned OEM Parts + 180-Day Warranty</span>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Technician Earnings</td>
                    <td className="p-3 text-slate-600">
                      Cash fee (often bargained down)
                    </td>
                    <td className="p-3 text-emerald-800 font-medium bg-emerald-50/20">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>100% Payout + ₹150 UC Pro Bonus</span>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Dispute & Auto-Refunds</td>
                    <td className="p-3 text-rose-700 flex items-center gap-1.5">
                      <X className="w-4 h-4 text-rose-500 shrink-0" />
                      Impossible (Cash is gone forever)
                    </td>
                    <td className="p-3 text-emerald-800 font-medium bg-emerald-50/20">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Instant 60s UPI Auto-Refund</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end">
              <button
                onClick={() => setShowComparisonModal(false)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                Got It, Book with Safety
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

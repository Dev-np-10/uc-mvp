import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  UserCheck, 
  ShieldCheck, 
  Gift, 
  Calendar, 
  Clock, 
  Check, 
  Zap, 
  Wrench,
  Sparkles
} from 'lucide-react';

export const RebookModal: React.FC = () => {
  const { 
    selectedProForRebook, 
    setSelectedProForRebook, 
    rebookPro, 
    householdAssets 
  } = useApp();

  if (!selectedProForRebook) return null;

  const [selectedSlot, setSelectedSlot] = useState<string>(selectedProForRebook.availableSlots[0]);
  const [selectedAssetId, setSelectedAssetId] = useState<string>(
    householdAssets.find(a => selectedProForRebook.category.includes(a.category.split(' ')[0]))?.id || householdAssets[0]?.id || ''
  );
  const [notes, setNotes] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rebookPro(selectedProForRebook.id, selectedSlot, selectedAssetId, notes);
    setSelectedProForRebook(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              {selectedProForRebook.photo ? (
                <img 
                  src={selectedProForRebook.photo} 
                  alt={selectedProForRebook.name} 
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold font-display text-base">
                  {selectedProForRebook.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base font-bold text-slate-900 font-display">
                  1-Click Direct Rebook
                </h3>
                <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded">
                  Guaranteed Match
                </span>
              </div>
              <p className="text-xs font-semibold text-purple-700">
                {selectedProForRebook.name} · {selectedProForRebook.rating}★
              </p>
              <p className="text-[11px] text-slate-400">
                {selectedProForRebook.currentLocation}
              </p>
            </div>
          </div>

          <button 
            onClick={() => setSelectedProForRebook(null)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Win-Win Pro Retention Incentive Banner */}
        <div className="rounded-xl bg-purple-50 border border-purple-200 p-3.5 text-xs text-purple-950 space-y-1.5">
          <div className="flex items-center gap-2 font-bold text-purple-900">
            <Gift className="w-4 h-4 text-purple-700 shrink-0" />
            <span>Direct Rebook Pro Loyalty Match</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            {selectedProForRebook.name} receives <span className="font-semibold text-slate-900">100% of this payment</span> with 0% platform commission deduction, plus a <span className="font-semibold text-purple-900">₹150 UC Pro Retention Bonus</span>. You get our ₹10,000 damage shield and 30-day rework guarantee.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Select Slot */}
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 block">
              Select Preferred Time Slot:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {selectedProForRebook.availableSlots.map((slot, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between ${
                    selectedSlot === slot 
                      ? 'border-purple-600 bg-purple-50/60 text-purple-900 font-semibold ring-1 ring-purple-600' 
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="truncate">{slot}</span>
                  {selectedSlot === slot && <Check className="w-3.5 h-3.5 text-purple-600 shrink-0 ml-1" />}
                </button>
              ))}
            </div>
          </div>

          {/* Link to Household Asset */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">
              Link to Household Asset Passport:
            </label>
            <select
              value={selectedAssetId}
              onChange={(e) => setSelectedAssetId(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
            >
              {householdAssets.map(asset => (
                <option key={asset.id} value={asset.id}>
                  {asset.name} ({asset.room}) - Health: {asset.healthScore}%
                </option>
              ))}
            </select>
          </div>

          {/* Special Instructions */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 block">
              Special Instructions for {selectedProForRebook.name.split(' ')[0]}:
            </label>
            <input
              type="text"
              placeholder="e.g. Please bring Daikin pressure foam and check outdoor bracket."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Platform Protection Badges */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>₹10,000 Damage Cover</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>30-Day Instant Rework</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div>
              <span className="text-[10px] text-slate-400 block">Total Payable in Escrow</span>
              <span className="text-base font-bold text-slate-900 font-mono">₹699</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedProForRebook(null)}
                className="px-3.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-sm cursor-pointer flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Confirm 1-Click Rebook
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};

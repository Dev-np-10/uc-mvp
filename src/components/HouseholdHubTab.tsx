import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HouseholdMember } from '../types';
import { 
  Users, 
  Wallet, 
  Calendar, 
  Plus, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  CreditCard, 
  UserPlus, 
  ArrowUpRight,
  Gift,
  Check,
  ChevronRight,
  Scissors
} from 'lucide-react';

export const HouseholdHubTab: React.FC = () => {
  const { 
    householdMembers, 
    sharedWalletBalance, 
    addHouseholdMember, 
    toggleMemberBookingPermission,
    setActiveTab,
    setSelectedProForRebook,
    preferredPros
  } = useApp();

  const [showInviteModal, setShowInviteModal] = useState<boolean>(false);
  const [newMemberName, setNewMemberName] = useState<string>('');
  const [newMemberPhone, setNewMemberPhone] = useState<string>('');
  const [newMemberRelation, setNewMemberRelation] = useState<string>('Spouse');
  const [newMemberRole, setNewMemberRole] = useState<'Co-Admin' | 'Member'>('Member');

  const totalHouseholdSpend = householdMembers.reduce((sum, m) => sum + m.spendThisYear, 0);
  const totalBookings = householdMembers.reduce((sum, m) => sum + m.bookingsThisYear, 0);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName || !newMemberPhone) return;
    addHouseholdMember(newMemberName, newMemberRelation, newMemberRole, newMemberPhone);
    setShowInviteModal(false);
    setNewMemberName('');
    setNewMemberPhone('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
            <span>Collaborative Home Membership</span>
            <span aria-hidden="true">·</span>
            <span>Family Loyalty Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mt-1">
            UC Plus Household Shared Hub
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
            Unify your home's services under one shared family account. Pool wallet credits, coordinate visit calendars to avoid double-bookings, and unlock cross-category repeat rewards.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer self-start md:self-auto shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          Invite Family Member
        </button>
      </div>

      {/* Shared Wallet & VIP Tier Banner */}
      <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50/60 via-purple-50/40 to-white p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          
          <div className="space-y-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
              <span className="p-1.5 bg-rose-100 rounded-md text-rose-700">
                <Users className="w-4 h-4" />
              </span>
              <span>PRIYA & ROHAN'S HOUSEHOLD · APT 402</span>
              <span aria-hidden="true">·</span>
              <span className="bg-rose-100 text-rose-900 px-2 py-0.5 rounded text-[11px] font-mono">
                UC PLUS VIP STATUS ACTIVE
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 font-display">
              Shared Household Wallet: ₹{sharedWalletBalance}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
              Family members can book using shared credits without sharing credit card OTPs. Includes pooled seasonal pass credits and automatic apology compensations.
            </p>
          </div>

          <div className="bg-white border border-rose-200 rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Annual Household Spend</span>
              <span className="font-mono font-bold text-slate-900">₹{totalHouseholdSpend.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Completed Visits</span>
              <span className="font-mono font-bold text-slate-900">{totalBookings} Services</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Platform Savings</span>
              <span className="font-mono font-bold text-emerald-700">₹4,890 Saved</span>
            </div>
          </div>

        </div>
      </div>

      {/* MULTI-CATEGORY REPEAT BOOSTER */}
      <div className="rounded-xl border border-purple-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-purple-700">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Cross-Category Repeat Incentive</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 font-display mt-0.5">
              Household Category Discovery Challenge: 3 of 4 Completed
            </h3>
          </div>
          <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200/60 self-start sm:self-auto">
            1 Category Away From ₹500 Reward
          </span>
        </div>

        <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
          Book 4 distinct categories in Q1 to unlock a <span className="font-bold text-slate-900">₹500 Urban Company Salon & Spa Gift Voucher</span> + a complimentary <span className="font-bold text-slate-900">Ultrasonic Jewelry Cleaning Session</span>.
        </p>

        {/* 4 Category Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/50 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>1. AC Servicing</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-500">Daikin Jet Clean (Rajesh)</p>
          </div>

          <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/50 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>2. Deep Cleaning</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-500">Bathroom Clean (Sunita)</p>
          </div>

          <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/50 space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>3. Electrician</span>
              <Check className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-[11px] text-slate-500">MCB Rewire (Vikram)</p>
          </div>

          <div className="p-3 rounded-lg border border-purple-300 bg-purple-50/80 space-y-1 ring-1 ring-purple-300">
            <div className="flex items-center justify-between text-xs font-bold text-purple-900">
              <span>4. Salon / Spa</span>
              <Clock className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-[11px] text-purple-700 font-medium">Pending · Book to unlock ₹500!</p>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end">
          <button
            onClick={() => {
              if (preferredPros.length > 0) {
                setSelectedProForRebook(preferredPros[0]);
              }
            }}
            className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 cursor-pointer"
          >
            Explore Top Salon & Grooming Specialists <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* FAMILY MEMBERS LIST & PERMISSIONS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 font-display">
            Household Members & Permissions
          </h3>
          <span className="text-xs text-slate-500">
            {householdMembers.length} Active Members
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {householdMembers.map((member) => (
            <div 
              key={member.id}
              className="rounded-xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm font-display shrink-0">
                  {member.avatar}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900">
                      {member.name}
                    </h4>
                    <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                      {member.relationship}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">{member.phone}</p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span>{member.bookingsThisYear} bookings</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">₹{member.spendThisYear} spend</span>
                  </div>
                </div>
              </div>

              {/* Permission Toggle */}
              <div className="text-right space-y-1 shrink-0">
                <span className="text-[10px] font-semibold text-slate-400 block">
                  Shared Wallet Access
                </span>
                <button
                  onClick={() => toggleMemberBookingPermission(member.id)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer ${
                    member.canBookDirect 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {member.canBookDirect ? 'Instant Booking' : 'Requires Approval'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* UNIFIED HOUSEHOLD VISITS CALENDAR */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-600" />
              Unified Household Visits Calendar
            </h3>
            <p className="text-xs text-slate-500">
              Synchronized home schedule so family members never double-book technicians or miss arrival windows.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Syncing: Google Calendar & WhatsApp
          </span>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-purple-100 text-purple-700 font-bold text-center w-12 shrink-0">
                <div className="text-[10px] uppercase">Mar</div>
                <div className="text-sm font-mono">15</div>
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-slate-900">
                  Pre-Summer AC Health Audit (Rajesh Sharma)
                </h4>
                <p className="text-[11px] text-slate-500">
                  2:30 PM - 3:30 PM · Booked by Priya (Paid via Pre-Summer Credit)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Confirmed
              </span>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-center w-12 shrink-0">
                <div className="text-[10px] uppercase">Apr</div>
                <div className="text-sm font-mono">20</div>
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-slate-900">
                  Q2 Kitchen Chimney & Degrease (Sunita Devi)
                </h4>
                <p className="text-[11px] text-slate-500">
                  10:00 AM - 1:00 PM · Booked under Quarterly Micro-Deep Clean Pass
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Slot Reserved
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* INVITE MEMBER MODAL */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Invite Household Member
              </h3>
              <p className="text-xs text-slate-500">
                Add a family member to share wallet credits and see household bookings.
              </p>
            </div>

            <form onSubmit={handleInviteSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Rohan Nair" 
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Phone Number (for WhatsApp Invite)</label>
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98765 43210" 
                  value={newMemberPhone}
                  onChange={(e) => setNewMemberPhone(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Relationship</label>
                  <select 
                    value={newMemberRelation}
                    onChange={(e) => setNewMemberRelation(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
                  >
                    <option value="Spouse">Spouse</option>
                    <option value="Parent">Parent</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Roommate">Roommate</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Role</label>
                  <select 
                    value={newMemberRole}
                    onChange={(e) => setNewMemberRole(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
                  >
                    <option value="Co-Admin">Co-Admin</option>
                    <option value="Member">Member</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-sm cursor-pointer"
                >
                  Send Family Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

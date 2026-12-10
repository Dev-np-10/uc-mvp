import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HouseholdAsset } from '../types';
import { 
  Wrench, 
  Plus, 
  ShieldCheck, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  QrCode, 
  ArrowUpRight, 
  Droplets, 
  Wind, 
  Tv, 
  Sparkles,
  Zap,
  Activity,
  FileCheck,
  Search,
  Filter
} from 'lucide-react';

export const AssetPassportTab: React.FC = () => {
  const { 
    householdAssets, 
    setSelectedAssetForDetail, 
    runAssetDiagnostic, 
    setSelectedProForRebook,
    preferredPros 
  } = useApp();

  const [filterRoom, setFilterRoom] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const rooms = ['all', 'Living Room', 'Master Bedroom', 'Kitchen', 'Master Bathroom'];

  const filteredAssets = householdAssets.filter(asset => {
    const matchesRoom = filterRoom === 'all' || asset.room === filterRoom;
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          asset.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRoom && matchesSearch;
  });

  const criticalCount = householdAssets.filter(a => a.healthStatus === 'critical').length;
  const warningCount = householdAssets.filter(a => a.healthStatus === 'warning').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
            <span>Home Vault & Predictive Maintenance</span>
            <span aria-hidden="true">·</span>
            <span>Digital Asset Passport</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mt-1">
            Household Asset Digital Passport
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
            Every home appliance with an immutable digital service ledger, QR-scanned OEM spare parts verification, warranty countdowns, and proactive breakdown risk intelligence.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer self-start md:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          Register New Appliance
        </button>
      </div>

      {/* KPI Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Total Assets Tracked
          </span>
          <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
            {householdAssets.length} Units
          </div>
          <span className="text-[10px] text-slate-400">All covered under UC Shield</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Average Health Score
          </span>
          <div className="text-2xl font-extrabold text-emerald-700 font-mono tabular-nums">
            {Math.round(householdAssets.reduce((a, b) => a + b.healthScore, 0) / householdAssets.length)}%
          </div>
          <span className="text-[10px] text-emerald-600 font-medium">Optimal fleet baseline</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Urgent Attention
          </span>
          <div className={`text-2xl font-extrabold font-mono tabular-nums ${criticalCount > 0 ? 'text-rose-600' : 'text-slate-900'}`}>
            {criticalCount} Critical
          </div>
          <span className="text-[10px] text-rose-500 font-medium">Voltas AC overdue 322 days</span>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            OEM Parts Verified
          </span>
          <div className="text-2xl font-extrabold text-indigo-700 font-mono tabular-nums">
            100% Genuine
          </div>
          <span className="text-[10px] text-slate-400">Barcode QR authenticated</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          {rooms.map(room => (
            <button
              key={room}
              onClick={() => setFilterRoom(room)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                filterRoom === room 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {room === 'all' ? 'All Rooms' : room}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search brand, model, serial..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map(asset => {
          const isCritical = asset.healthStatus === 'critical';
          const isWarning = asset.healthStatus === 'warning';
          const isOptimal = asset.healthStatus === 'optimal';

          return (
            <div 
              key={asset.id}
              className={`rounded-xl border bg-white p-5 shadow-xs transition-all flex flex-col justify-between space-y-4 hover:shadow-md ${
                isCritical 
                  ? 'border-rose-300 ring-1 ring-rose-200' 
                  : isWarning 
                    ? 'border-amber-300' 
                    : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-3">
                {/* Header: Room & Health Score */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      {asset.room} · {asset.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                      {asset.name}
                    </h3>
                  </div>

                  <div className="text-right">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isOptimal 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : isWarning 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'bg-rose-100 text-rose-800'
                    }`}>
                      {asset.healthScore}/100
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">Health Score</span>
                  </div>
                </div>

                {/* Serial & Warranty Meta */}
                <div className="rounded-lg bg-slate-50 border border-slate-100 p-2.5 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-mono">Serial:</span>
                    <span className="font-mono text-slate-800 font-semibold">{asset.serialNumber}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Warranty:</span>
                    <span className="text-slate-800 font-medium">{asset.warrantyStatus}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Next Service Due:</span>
                    <span className={`font-semibold ${isCritical ? 'text-rose-600' : 'text-slate-800'}`}>
                      {asset.nextServiceDueDate}
                    </span>
                  </div>
                </div>

                {/* Predictive Risk Intelligence Note */}
                <div className={`text-xs p-2.5 rounded-lg border leading-relaxed ${
                  isCritical 
                    ? 'bg-rose-50 border-rose-200 text-rose-800' 
                    : isWarning 
                      ? 'bg-amber-50 border-amber-200 text-amber-800' 
                      : 'bg-slate-50 border-slate-100 text-slate-600'
                }`}>
                  <div className="flex items-start gap-1.5">
                    {isCritical ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    ) : (
                      <Activity className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span>{asset.predictiveRiskNotes}</span>
                  </div>
                </div>

                {/* Service History Count */}
                <div className="text-[11px] text-slate-500 flex items-center justify-between pt-1">
                  <span>{asset.history.length} Verified Services in Ledger</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" /> UC Shield Active
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedAssetForDetail(asset)}
                    className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileCheck className="w-3.5 h-3.5" />
                    View Passport
                  </button>
                  <button
                    onClick={() => runAssetDiagnostic(asset.id)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Activity className="w-3.5 h-3.5 text-indigo-600" />
                    Diagnostic
                  </button>
                </div>

                <button
                  onClick={() => {
                    const pro = preferredPros.find(p => p.category.includes(asset.category.split(' ')[0])) || preferredPros[0];
                    setSelectedProForRebook(pro);
                  }}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  1-Click Book Preferred Pro
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* REGISTER NEW APPLIANCE MODAL */}
      {showAddModal && (
        <AddAssetModal onClose={() => setShowAddModal(false)} />
      )}

    </div>
  );
};

// Sub-component for registering a new appliance
const AddAssetModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addHouseholdAsset } = useApp();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<any>('Air Conditioner');
  const [room, setRoom] = useState('Living Room');
  const [brand, setBrand] = useState('');
  const [modelNumber, setModelNumber] = useState('');
  const [serialNumber, setSerialNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !brand) return;

    addHouseholdAsset({
      name,
      category,
      room,
      brand,
      modelNumber: modelNumber || `${brand.toUpperCase()}-2026-X`,
      serialNumber: serialNumber || `${brand.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      installDate: 'March 2026',
      lastServiceDate: 'Newly Registered',
      nextServiceDueDate: 'In 90 Days',
      warrantyStatus: 'Brand Under Warranty (1 Year)',
      warrantyExpiry: 'March 2027',
      ucShieldActive: true,
      image: '',
      predictiveRiskNotes: 'Initial digital baseline initialized. Health score 90/100.',
      eligiblePassCredits: 200
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Digital Vault Registration</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-display">
            Register New Appliance Passport
          </h3>
          <p className="text-xs text-slate-500">
            Create an immutable digital service ledger and unlock predictive maintenance alerts for your home appliance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Appliance Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. LG 1.5 Ton Dual Inverter AC" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
              >
                <option value="Air Conditioner">Air Conditioner</option>
                <option value="Water Purifier">Water Purifier</option>
                <option value="Kitchen Chimney">Kitchen Chimney</option>
                <option value="Water Geyser">Water Geyser</option>
                <option value="Refrigerator">Refrigerator</option>
                <option value="Washing Machine">Washing Machine</option>
                <option value="Sofa & Upholstery">Sofa & Upholstery</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Room Location</label>
              <select 
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white cursor-pointer"
              >
                <option value="Living Room">Living Room</option>
                <option value="Master Bedroom">Master Bedroom</option>
                <option value="Guest Bedroom">Guest Bedroom</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Master Bathroom">Master Bathroom</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Brand</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Daikin, Kent, Faber" 
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Model / Serial Number</label>
              <input 
                type="text" 
                placeholder="e.g. DKN-2024-9901" 
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-purple-600"
              />
            </div>
          </div>

          <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-900 text-[11px] leading-relaxed">
            By registering, this asset is automatically linked to your Urban Company Extended Shield and eligible for seasonal preventive pass credits.
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg shadow-sm cursor-pointer"
            >
              Register Asset Passport
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

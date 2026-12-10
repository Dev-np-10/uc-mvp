import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Wrench, 
  ShieldCheck, 
  QrCode, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Sparkles,
  Zap,
  Calendar,
  AlertTriangle
} from 'lucide-react';

export const AssetDetailModal: React.FC = () => {
  const { 
    selectedAssetForDetail, 
    setSelectedAssetForDetail, 
    setSelectedProForRebook, 
    preferredPros 
  } = useApp();

  if (!selectedAssetForDetail) return null;

  const asset = selectedAssetForDetail;
  const isCritical = asset.healthStatus === 'critical';
  const isWarning = asset.healthStatus === 'warning';
  const isOptimal = asset.healthStatus === 'optimal';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
              <QrCode className="w-3.5 h-3.5" />
              <span>Digital Asset Passport #{asset.serialNumber}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-display">
              {asset.name}
            </h2>
            <p className="text-xs text-slate-500">
              Location: <span className="font-semibold text-slate-800">{asset.room}</span> · Installed: {asset.installDate}
            </p>
          </div>

          <button 
            onClick={() => setSelectedAssetForDetail(null)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Health Score & Diagnostic Status Banner */}
        <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          isCritical 
            ? 'bg-rose-50 border-rose-200 text-rose-950' 
            : isWarning 
              ? 'bg-amber-50 border-amber-200 text-amber-950' 
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
        }`}>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold">
              {isCritical ? (
                <AlertTriangle className="w-4 h-4 text-rose-600" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              )}
              <span>Health Score: {asset.healthScore} / 100 ({asset.healthStatus.toUpperCase()})</span>
            </div>
            <p className="text-xs leading-relaxed max-w-md">
              {asset.predictiveRiskNotes}
            </p>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-[10px] text-slate-500 block">Next Preventive Due</span>
            <span className="text-xs font-bold text-slate-900">{asset.nextServiceDueDate}</span>
          </div>
        </div>

        {/* Technical & Warranty Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Model Number</span>
            <span className="font-mono font-semibold text-slate-800">{asset.modelNumber}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">Warranty Status</span>
            <span className="font-semibold text-slate-800">{asset.warrantyStatus}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-[10px] text-slate-400 block uppercase font-semibold">UC Shield Coverage</span>
            <span className="font-semibold text-emerald-700">₹10,000 Active</span>
          </div>
        </div>

        {/* Immutable Service History Ledger */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 font-display flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-600" />
              Immutable Service Ledger ({asset.history.length} Verified Records)
            </h3>
            <span className="text-[11px] text-slate-400">
              Blockchain-grade cryptographic record
            </span>
          </div>

          <div className="space-y-3">
            {asset.history.map((record) => (
              <div 
                key={record.id}
                className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5 text-xs shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{record.serviceType}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-purple-700 font-medium">{record.technicianName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">{record.date}</span>
                    <span className="font-mono font-bold text-slate-900">₹{record.cost}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div>
                    <span className="font-semibold text-slate-700">Spare Parts Replaced: </span>
                    <span className="font-mono">{record.partsReplaced}</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>OEM Authenticity Verified</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 p-2 rounded-lg">
                  {record.notes}
                </p>

                {record.photos.length > 0 && (
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 pt-1">
                    <span>Verified Audit Photos:</span>
                    {record.photos.map((p, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={() => setSelectedAssetForDetail(null)}
            className="px-4 py-2 border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            Close Passport
          </button>

          <button
            onClick={() => {
              const pro = preferredPros.find(p => p.category.includes(asset.category.split(' ')[0])) || preferredPros[0];
              setSelectedAssetForDetail(null);
              setSelectedProForRebook(pro);
            }}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            1-Click Book Preferred Service
          </button>
        </div>

      </div>
    </div>
  );
};

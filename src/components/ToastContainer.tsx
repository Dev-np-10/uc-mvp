import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, Zap, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isRefund = toast.type === 'refund';
        const isWarning = toast.type === 'warning';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl border shadow-xl flex items-start justify-between gap-3 animate-in slide-in-from-bottom-2 duration-200 ${
              isRefund
                ? 'bg-slate-900 border-slate-800 text-white'
                : isSuccess
                  ? 'bg-white border-emerald-200 text-slate-900'
                  : isWarning
                    ? 'bg-white border-amber-200 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-start gap-3">
              {isRefund && <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
              {isWarning && <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />}
              {!isRefund && !isSuccess && !isWarning && <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />}

              <div className="space-y-0.5">
                <h4 className="text-xs font-bold leading-snug">
                  {toast.title}
                </h4>
                <p className={`text-[11px] leading-relaxed ${isRefund ? 'text-slate-300' : 'text-slate-600'}`}>
                  {toast.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className={`p-1 rounded-md transition-colors cursor-pointer shrink-0 ${
                isRefund ? 'text-slate-400 hover:text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

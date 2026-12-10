import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { OrderEscrow } from '../types';
import { 
  ShieldCheck, 
  RotateCcw, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Zap, 
  DollarSign, 
  FileText,
  BadgePercent,
  Check,
  ChevronRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const TrustRefundsTab: React.FC = () => {
  const { 
    ordersEscrow, 
    triggerInstantRework, 
    triggerInstantRefund, 
    sharedWalletBalance 
  } = useApp();

  const [selectedOrderForRework, setSelectedOrderForRework] = useState<OrderEscrow | null>(null);
  const [reworkReason, setReworkReason] = useState<string>('');
  const [isSimulatingRefund, setIsSimulatingRefund] = useState<boolean>(false);
  const [refundStep, setRefundStep] = useState<number>(0);
  const [simulatedOrderId, setSimulatedOrderId] = useState<string>('');

  const reworkReasonsList = [
    'Cooling performance dropped after service',
    'Corner tile grout stain still visible',
    'Water droplet dripping from indoor unit',
    'Exhaust vibration sound noticed',
    'Other service quality discrepancy'
  ];

  const handleStartSimulatedRefund = (order: OrderEscrow) => {
    setSimulatedOrderId(order.id);
    setIsSimulatingRefund(true);
    setRefundStep(1); // Validating Escrow
    
    setTimeout(() => {
      setRefundStep(2); // Releasing from Platform Escrow
    }, 1200);

    setTimeout(() => {
      setRefundStep(3); // NPCI / UPI Fast Payout Handshake
    }, 2400);

    setTimeout(() => {
      setRefundStep(4); // Completed
      triggerInstantRefund(order.id);
    }, 3600);
  };

  const handleConfirmRework = () => {
    if (!selectedOrderForRework) return;
    triggerInstantRework(selectedOrderForRework.id, reworkReason || '30-Day Quality Rework Request');
    setSelectedOrderForRework(null);
    setReworkReason('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <span>Radical Service Transparency</span>
            <span aria-hidden="true">·</span>
            <span>Zero-Hassle Resolution</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-display mt-1">
            Automatic Refunds & Instant Rework Guarantee
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mt-1 leading-relaxed">
            Every booking is backed by our 30-Day Quality Escrow. If anything is imperfect, 1-click triggers a free rework inspection within 4 hours, or an automatic 60-second UPI refund with zero customer support friction.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-3.5 py-2 rounded-xl text-xs text-blue-900 font-medium self-start md:self-auto">
          <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
          <span>100% Escrow Protection Active</span>
        </div>
      </div>

      {/* 30-Day Quality Escrow Architecture Diagram */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
          <Zap className="w-4 h-4 text-blue-600" />
          How the 30-Day Customer Escrow Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-500">STEP 01</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <h3 className="text-xs font-bold text-slate-900">Digital Audit Checklist</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Technician completes service and uploads timestamped before/after photos and OEM part serial scans.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-blue-600">STEP 02</span>
              <ShieldCheck className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-xs font-bold text-slate-900">30-Day Escrow Lock</h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Payment is held securely in customer quality escrow. Platform floats pro earnings while you retain full leverage.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-500">STEP 03</span>
              <Clock className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-xs font-bold text-slate-900">Instant Free Rework</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Any cooling drop or dust spot? 1-click schedules a Senior Quality Auditor visit within 4 hours at zero cost.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-500">STEP 04</span>
              <Zap className="w-4 h-4 text-amber-600" />
            </div>
            <h3 className="text-xs font-bold text-slate-900">60-Second Auto-Refund</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              If delayed &gt;30m or unresolved, escrow releases immediately via UPI + ₹100 apology credit directly to wallet.
            </p>
          </div>

        </div>
      </div>

      {/* Escrow Orders & Interactive Action Ledger */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 font-display">
              Escrow Protection Status on Recent Orders
            </h2>
            <p className="text-xs text-slate-500">
              Interactive ledger where you can trigger instant rework guarantees or test automatic escrow refunds.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            {ordersEscrow.length} Orders in History
          </span>
        </div>

        <div className="space-y-4">
          {ordersEscrow.map((order) => {
            const isEscrowActive = order.escrowStatus === 'held-in-escrow';
            const isReworkScheduled = order.escrowStatus === 'rework-scheduled';
            const isRefunded = order.escrowStatus === 'refunded-instant';
            const isClosed = order.escrowStatus === 'closed';

            return (
              <div 
                key={order.id}
                className={`rounded-xl border p-5 transition-all ${
                  isEscrowActive 
                    ? 'border-blue-200 bg-white hover:border-blue-300 shadow-xs' 
                    : isReworkScheduled 
                      ? 'border-purple-200 bg-purple-50/40' 
                      : isRefunded 
                        ? 'border-emerald-200 bg-emerald-50/30' 
                        : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  
                  {/* Order Details */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-slate-900">{order.orderNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500">{order.completedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-600 font-medium">Pro: {order.technicianName}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {order.serviceName}
                    </h3>

                    {/* Escrow Status Pill / Banner */}
                    <div className="flex items-center gap-3 pt-1">
                      {isEscrowActive && (
                        <div className="flex items-center gap-1.5 text-xs text-blue-700 font-semibold">
                          <ShieldCheck className="w-4 h-4 text-blue-600" />
                          <span>Active 30-Day Escrow ({order.escrowDaysRemaining} days remaining)</span>
                        </div>
                      )}

                      {isReworkScheduled && (
                        <div className="flex items-center gap-1.5 text-xs text-purple-700 font-semibold">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span>Priority Inspector En Route: {order.reworkHistory?.inspectorName}</span>
                        </div>
                      )}

                      {isRefunded && (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Auto-Refunded ₹{order.amount} in {order.refundDetails?.timeTakenSeconds || 18}s via UPI</span>
                        </div>
                      )}

                      {isClosed && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Check className="w-4 h-4 text-slate-400" />
                          <span>30-Day Guarantee Completed Without Issues</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="text-right mr-2 hidden sm:block">
                      <span className="text-xs text-slate-400 block">Amount Paid</span>
                      <span className="text-base font-bold text-slate-900 font-mono tabular-nums">
                        ₹{order.amount}
                      </span>
                    </div>

                    {isEscrowActive && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedOrderForRework(order)}
                          className="px-3.5 py-2 bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5 text-blue-700" />
                          1-Click Free Rework
                        </button>
                        <button
                          onClick={() => handleStartSimulatedRefund(order)}
                          className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          Test 60s Auto-Refund
                        </button>
                      </div>
                    )}

                    {isReworkScheduled && (
                      <div className="text-xs font-medium text-purple-800 bg-purple-100/80 px-3 py-1.5 rounded-lg border border-purple-200">
                        {order.reworkHistory?.scheduledInspection}
                      </div>
                    )}

                    {isRefunded && (
                      <div className="text-xs font-mono text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-lg border border-emerald-200">
                        Ref: {order.refundDetails?.bankRef}
                      </div>
                    )}
                  </div>

                </div>

                {/* Refund metadata accordion if refunded */}
                {isRefunded && order.refundDetails && (
                  <div className="mt-4 pt-3 border-t border-emerald-200/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-emerald-50/50 p-3 rounded-lg">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Refund Destination</span>
                      <span className="font-mono font-semibold text-slate-800">{order.refundDetails.upiId}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Processing Speed</span>
                      <span className="font-semibold text-emerald-700">{order.refundDetails.timeTakenSeconds} seconds (Instant)</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Apology Bonus Credit</span>
                      <span className="font-semibold text-purple-700">+₹{order.refundDetails.apologyCredit} Added to Wallet</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">NPCI Settlement</span>
                      <span className="font-mono text-slate-600">Immediate Real-time</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* REWORK MODAL */}
      {selectedOrderForRework && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>30-Day Instant Rework Guarantee</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Request Free Touch-up Inspection
              </h3>
              <p className="text-xs text-slate-500">
                For order <span className="font-mono font-bold text-slate-800">{selectedOrderForRework.orderNumber}</span> ({selectedOrderForRework.serviceName}).
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-700 block">
                Select Quality Issue Encountered:
              </label>
              <div className="space-y-2">
                {reworkReasonsList.map((reason, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReworkReason(reason)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between ${
                      reworkReason === reason 
                        ? 'border-blue-500 bg-blue-50 text-blue-900 font-medium' 
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>{reason}</span>
                    {reworkReason === reason && <Check className="w-4 h-4 text-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600 space-y-1 border border-slate-100">
              <div className="font-semibold text-slate-900">What happens next:</div>
              <div>• Senior Quality Auditor dispatched to arrive within 4 hours.</div>
              <div>• 100% Free of charge under your 30-day quality guarantee.</div>
              <div>• If unresolved, ₹{selectedOrderForRework.amount} escrow refunded immediately.</div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedOrderForRework(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRework}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
              >
                Confirm Priority Rework Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIVE 60-SECOND AUTO-REFUND SIMULATOR MODAL */}
      {isSimulatingRefund && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6 text-center animate-in zoom-in-95">
            
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Zap className="w-8 h-8 animate-bounce text-amber-500" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Automated Escrow Refund Engine
              </h3>
              <p className="text-xs text-slate-500">
                Direct bank-to-bank settlement in progress with zero customer service wait time.
              </p>
            </div>

            {/* Step Progress Indicators */}
            <div className="space-y-3 text-left border border-slate-100 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center gap-3 text-xs">
                {refundStep >= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={refundStep >= 1 ? 'font-semibold text-slate-900' : 'text-slate-400'}>
                  1. Unconditional Escrow Trigger Validated
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                {refundStep >= 2 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={refundStep >= 2 ? 'font-semibold text-slate-900' : 'text-slate-400'}>
                  2. Platform Quality Escrow Released
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                {refundStep >= 3 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={refundStep >= 3 ? 'font-semibold text-slate-900' : 'text-slate-400'}>
                  3. NPCI / UPI Payout to priya.nair@okhdfcbank
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                {refundStep >= 4 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={refundStep >= 4 ? 'font-semibold text-slate-900' : 'text-slate-400'}>
                  4. ₹100 Apology Credit Injected into Household Hub
                </span>
              </div>
            </div>

            {refundStep === 4 ? (
              <button
                onClick={() => setIsSimulatingRefund(false)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                Done · Refund Credited (18s)
              </button>
            ) : (
              <div className="text-xs text-slate-400 font-mono">
                Executing automated escrow transfer...
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

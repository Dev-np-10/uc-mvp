import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  TabType, 
  PreferredPro, 
  HouseholdAsset, 
  SeasonalPass, 
  OrderEscrow, 
  HouseholdMember, 
  SmartNotification,
  ServiceHistoryEntry 
} from '../types';
import {
  INITIAL_PREFERRED_PROS,
  INITIAL_HOUSEHOLD_ASSETS,
  INITIAL_SEASONAL_PASSES,
  INITIAL_ORDERS_ESCROW,
  INITIAL_HOUSEHOLD_MEMBERS,
  INITIAL_SMART_NOTIFICATIONS
} from '../data/mockData';

interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'refund';
  title: string;
  description: string;
}

interface AppContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  preferredPros: PreferredPro[];
  householdAssets: HouseholdAsset[];
  seasonalPasses: SeasonalPass[];
  ordersEscrow: OrderEscrow[];
  householdMembers: HouseholdMember[];
  notifications: SmartNotification[];
  sharedWalletBalance: number;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  
  // 1. Preferred Pro actions
  rebookPro: (proId: string, slot: string, assetId?: string, notes?: string) => void;
  selectedProForChat: PreferredPro | null;
  setSelectedProForChat: (pro: PreferredPro | null) => void;
  selectedProForRebook: PreferredPro | null;
  setSelectedProForRebook: (pro: PreferredPro | null) => void;

  // 2. Trust & Refunds actions
  triggerInstantRework: (orderId: string, reason: string) => void;
  triggerInstantRefund: (orderId: string) => void;

  // 3. Seasonal Passes actions
  redeemSeasonalCredits: (passId: string, assetId: string, amount: number) => void;

  // 4. Asset Passport actions
  addHouseholdAsset: (asset: Omit<HouseholdAsset, 'id' | 'healthScore' | 'healthStatus' | 'daysUntilServiceDue' | 'history'>) => void;
  runAssetDiagnostic: (assetId: string) => void;
  selectedAssetForDetail: HouseholdAsset | null;
  setSelectedAssetForDetail: (asset: HouseholdAsset | null) => void;

  // 5. Household Hub actions
  addHouseholdMember: (name: string, relationship: string, role: 'Co-Admin' | 'Member', phone: string) => void;
  toggleMemberBookingPermission: (memberId: string) => void;

  // Reset demo data
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  
  // Persistent or stateful items
  const [preferredPros, setPreferredPros] = useState<PreferredPro[]>(() => {
    const saved = localStorage.getItem('uc_retention_pros');
    return saved ? JSON.parse(saved) : INITIAL_PREFERRED_PROS;
  });

  const [householdAssets, setHouseholdAssets] = useState<HouseholdAsset[]>(() => {
    const saved = localStorage.getItem('uc_retention_assets');
    return saved ? JSON.parse(saved) : INITIAL_HOUSEHOLD_ASSETS;
  });

  const [seasonalPasses, setSeasonalPasses] = useState<SeasonalPass[]>(() => {
    const saved = localStorage.getItem('uc_retention_passes');
    return saved ? JSON.parse(saved) : INITIAL_SEASONAL_PASSES;
  });

  const [ordersEscrow, setOrdersEscrow] = useState<OrderEscrow[]>(() => {
    const saved = localStorage.getItem('uc_retention_escrow');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS_ESCROW;
  });

  const [householdMembers, setHouseholdMembers] = useState<HouseholdMember[]>(() => {
    const saved = localStorage.getItem('uc_retention_members');
    return saved ? JSON.parse(saved) : INITIAL_HOUSEHOLD_MEMBERS;
  });

  const [notifications, setNotifications] = useState<SmartNotification[]>(INITIAL_SMART_NOTIFICATIONS);
  const [sharedWalletBalance, setSharedWalletBalance] = useState<number>(2850);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modals state
  const [selectedProForChat, setSelectedProForChat] = useState<PreferredPro | null>(null);
  const [selectedProForRebook, setSelectedProForRebook] = useState<PreferredPro | null>(null);
  const [selectedAssetForDetail, setSelectedAssetForDetail] = useState<HouseholdAsset | null>(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('uc_retention_pros', JSON.stringify(preferredPros));
  }, [preferredPros]);

  useEffect(() => {
    localStorage.setItem('uc_retention_assets', JSON.stringify(householdAssets));
  }, [householdAssets]);

  useEffect(() => {
    localStorage.setItem('uc_retention_passes', JSON.stringify(seasonalPasses));
  }, [seasonalPasses]);

  useEffect(() => {
    localStorage.setItem('uc_retention_escrow', JSON.stringify(ordersEscrow));
  }, [ordersEscrow]);

  useEffect(() => {
    localStorage.setItem('uc_retention_members', JSON.stringify(householdMembers));
  }, [householdMembers]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = 'toast_' + Date.now();
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // 1. Rebook Preferred Pro
  const rebookPro = (proId: string, slot: string, assetId?: string, notes?: string) => {
    const pro = preferredPros.find(p => p.id === proId);
    if (!pro) return;

    // Increment user booking count and update last job
    setPreferredPros(prev => prev.map(p => {
      if (p.id === proId) {
        return {
          ...p,
          jobsDoneForUser: p.jobsDoneForUser + 1,
          lastJob: `Direct Rebook: ${slot}`,
          lastJobDate: 'Today'
        };
      }
      return p;
    }));

    // Add new escrow order
    const newOrder: OrderEscrow = {
      id: 'escrow_' + Date.now(),
      orderNumber: 'UC-ORD-' + Math.floor(10000 + Math.random() * 90000),
      serviceName: `Priority Direct Rebook with ${pro.name}`,
      category: pro.category,
      technicianName: pro.name,
      technicianPhoto: pro.photo,
      completedDate: `Scheduled for ${slot}`,
      amount: 699,
      escrowStatus: 'held-in-escrow',
      escrowDaysRemaining: 30,
      guaranteeExpiresOn: 'In 30 Days'
    };

    setOrdersEscrow(prev => [newOrder, ...prev]);

    // If an asset was specified, update its service log
    if (assetId) {
      setHouseholdAssets(prev => prev.map(a => {
        if (a.id === assetId) {
          const newEntry: ServiceHistoryEntry = {
            id: 'h_' + Date.now(),
            date: 'Scheduled: ' + slot,
            serviceType: `1-Click Direct Rebook (${pro.name})`,
            technicianName: pro.name,
            cost: 699,
            invoiceId: newOrder.orderNumber,
            partsReplaced: 'None (Scheduled)',
            oemVerified: true,
            notes: notes || 'Preferred professional booked directly with zero platform fee deduction for technician.',
            photos: [],
            rating: 5
          };
          return {
            ...a,
            healthScore: Math.min(100, a.healthScore + 25),
            healthStatus: 'optimal',
            nextServiceDueDate: 'In 90 Days',
            daysUntilServiceDue: 90,
            history: [newEntry, ...a.history]
          };
        }
        return a;
      }));
    }

    addToast({
      type: 'success',
      title: '1-Click Direct Rebooking Confirmed!',
      description: `${pro.name} is reserved for ${slot}. ₹10,000 damage shield + ₹150 Pro Bonus applied!`
    });
  };

  // 2. Trigger Instant Free Rework
  const triggerInstantRework = (orderId: string, reason: string) => {
    setOrdersEscrow(prev => prev.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          escrowStatus: 'rework-scheduled',
          reworkHistory: {
            requestedAt: 'Just now',
            reason: reason || 'Service touch-up requested under 30-Day Guarantee',
            scheduledInspection: 'Today, 4:00 PM (Priority Inspector Dispatched)',
            inspectorName: 'Devendra Patil (Senior Quality Auditor)',
            status: 'Inspector En Route'
          }
        };
      }
      return order;
    }));

    addToast({
      type: 'info',
      title: 'Instant Rework Guarantee Activated!',
      description: 'Senior Quality Auditor arriving today at 4:00 PM. 100% Free under your 30-Day Protection.'
    });
  };

  // 3. Trigger Instant 60-Second Auto-Refund
  const triggerInstantRefund = (orderId: string) => {
    const targetOrder = ordersEscrow.find(o => o.id === orderId);
    if (!targetOrder) return;

    const refundAmount = targetOrder.amount;
    const apologyCredit = 100;
    const upiId = 'priya.nair@okhdfcbank';
    const bankRef = 'UPI-' + Math.floor(10000000000 + Math.random() * 90000000000);

    setOrdersEscrow(prev => prev.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          escrowStatus: 'refunded-instant',
          refundDetails: {
            refundedAt: 'Just now (Instant Escrow Release)',
            refundAmount,
            apologyCredit,
            upiId,
            bankRef,
            timeTakenSeconds: 18
          }
        };
      }
      return order;
    }));

    // Add apology credit to shared wallet
    setSharedWalletBalance(prev => prev + apologyCredit);

    addToast({
      type: 'refund',
      title: `₹${refundAmount} Instant Refund Credited!`,
      description: `Escrow released to ${upiId} in 18s via ${bankRef}. ₹100 apology credit added to Household Wallet!`
    });
  };

  // 4. Redeem Seasonal Expiring Credits
  const redeemSeasonalCredits = (passId: string, assetId: string, amount: number) => {
    setSeasonalPasses(prev => prev.map(pass => {
      if (pass.id === passId) {
        return {
          ...pass,
          expiringCredits: Math.max(0, pass.expiringCredits - amount)
        };
      }
      return pass;
    }));

    // Update target asset
    setHouseholdAssets(prev => prev.map(a => {
      if (a.id === assetId) {
        return {
          ...a,
          healthScore: 95,
          healthStatus: 'optimal',
          lastServiceDate: 'Today (Pre-Summer Tune-Up)',
          nextServiceDueDate: 'In 120 Days',
          daysUntilServiceDue: 120,
          predictiveRiskNotes: 'Pre-summer tune-up completed with expiring pass credits. Optimal cooling restored.',
          history: [
            {
              id: 'h_redeem_' + Date.now(),
              date: 'Today',
              serviceType: 'Pre-Summer Preventive Audit & Jet Wash',
              technicianName: 'Rajesh Sharma (Priority Dispatch)',
              cost: 0,
              invoiceId: 'UC-PASS-CREDIT-' + Math.floor(1000 + Math.random() * 9000),
              partsReplaced: 'Refrigerant Top-up (Covered by Pass)',
              oemVerified: true,
              notes: `Service paid 100% using ₹${amount} expiring Pre-Summer pass credits before March 15 deadline.`,
              photos: ['Coil Cleansed', 'Cooling Vent 12°C'],
              rating: 5
            },
            ...a.history
          ]
        };
      }
      return a;
    }));

    addToast({
      type: 'success',
      title: `₹${amount} Preventive Credits Redeemed!`,
      description: `Applied to ${householdAssets.find(a => a.id === assetId)?.name || 'Appliance'}. Zero cash spent, breakdown risk eliminated!`
    });
  };

  // 5. Add Household Asset
  const addHouseholdAsset = (assetData: Omit<HouseholdAsset, 'id' | 'healthScore' | 'healthStatus' | 'daysUntilServiceDue' | 'history'>) => {
    const newAsset: HouseholdAsset = {
      ...assetData,
      id: 'asset_' + Date.now(),
      healthScore: 90,
      healthStatus: 'optimal',
      daysUntilServiceDue: 90,
      history: [
        {
          id: 'h_init_' + Date.now(),
          date: 'Registered Today',
          serviceType: 'Digital Passport Activation & Initial Inspection',
          technicianName: 'UC Verified System',
          cost: 0,
          invoiceId: 'UC-PASSPORT-' + Math.floor(10000 + Math.random() * 90000),
          partsReplaced: 'Original OEM Condition',
          oemVerified: true,
          notes: 'Asset registered in Household Digital Passport. Lifetime service log initialized.',
          photos: [],
          rating: 5
        }
      ]
    };

    setHouseholdAssets(prev => [newAsset, ...prev]);

    addToast({
      type: 'success',
      title: 'New Asset Passport Created!',
      description: `${newAsset.name} added to your home vault with UC Extended Shield eligibility.`
    });
  };

  // 6. Run Asset Diagnostic
  const runAssetDiagnostic = (assetId: string) => {
    setHouseholdAssets(prev => prev.map(a => {
      if (a.id === assetId) {
        return {
          ...a,
          healthScore: a.healthStatus === 'critical' ? 88 : a.healthScore,
          healthStatus: 'optimal',
          predictiveRiskNotes: 'Diagnostic completed: Airflow velocity 4.2 m/s, thermal gradient normal, compressor cycle nominal.'
        };
      }
      return a;
    }));

    addToast({
      type: 'info',
      title: 'Digital Diagnostic Completed',
      description: 'Telemetry verified with OEM calibration models. Sensor baseline updated.'
    });
  };

  // 7. Household Hub
  const addHouseholdMember = (name: string, relationship: string, role: 'Co-Admin' | 'Member', phone: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const newMember: HouseholdMember = {
      id: 'm_' + Date.now(),
      name,
      relationship,
      role,
      phone,
      avatar: initials || 'HM',
      bookingsThisYear: 0,
      spendThisYear: 0,
      canBookDirect: true
    };

    setHouseholdMembers(prev => [...prev, newMember]);

    addToast({
      type: 'success',
      title: 'Family Member Invited!',
      description: `${name} can now book using shared household credits and view unified visit calendar.`
    });
  };

  const toggleMemberBookingPermission = (memberId: string) => {
    setHouseholdMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return { ...m, canBookDirect: !m.canBookDirect };
      }
      return m;
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem('uc_retention_pros');
    localStorage.removeItem('uc_retention_assets');
    localStorage.removeItem('uc_retention_passes');
    localStorage.removeItem('uc_retention_escrow');
    localStorage.removeItem('uc_retention_members');
    setPreferredPros(INITIAL_PREFERRED_PROS);
    setHouseholdAssets(INITIAL_HOUSEHOLD_ASSETS);
    setSeasonalPasses(INITIAL_SEASONAL_PASSES);
    setOrdersEscrow(INITIAL_ORDERS_ESCROW);
    setHouseholdMembers(INITIAL_HOUSEHOLD_MEMBERS);
    setSharedWalletBalance(2850);
    addToast({
      type: 'info',
      title: 'Demo Data Reset',
      description: 'Reset all retention metrics, escrow states, and pass credits to initial baseline.'
    });
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      preferredPros,
      householdAssets,
      seasonalPasses,
      ordersEscrow,
      householdMembers,
      notifications,
      sharedWalletBalance,
      toasts,
      addToast,
      removeToast,
      rebookPro,
      selectedProForChat,
      setSelectedProForChat,
      selectedProForRebook,
      setSelectedProForRebook,
      triggerInstantRework,
      triggerInstantRefund,
      redeemSeasonalCredits,
      addHouseholdAsset,
      runAssetDiagnostic,
      selectedAssetForDetail,
      setSelectedAssetForDetail,
      addHouseholdMember,
      toggleMemberBookingPermission,
      resetDemoData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

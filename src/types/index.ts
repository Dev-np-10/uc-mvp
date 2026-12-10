export type TabType = 
  | 'overview' 
  | 'preferred-pros' 
  | 'asset-passport' 
  | 'seasonal-passes' 
  | 'trust-refunds' 
  | 'household-hub';

export interface PreferredPro {
  id: string;
  name: string;
  category: string;
  specialty: string;
  experience: string;
  rating: number;
  reviewsCount: number;
  jobsDoneForUser: number;
  lastJob: string;
  lastJobDate: string;
  photo: string;
  isAvailableToday: boolean;
  currentLocation: string;
  distanceKm: number;
  availableSlots: string[];
  phone: string;
  proBonus: string;
  antiLeakageGuarantees: string[];
  bio: string;
}

export interface ServiceHistoryEntry {
  id: string;
  date: string;
  serviceType: string;
  technicianName: string;
  cost: number;
  invoiceId: string;
  partsReplaced: string;
  oemVerified: boolean;
  notes: string;
  photos: string[];
  rating: number;
}

export interface HouseholdAsset {
  id: string;
  name: string;
  category: 'Air Conditioner' | 'Water Purifier' | 'Kitchen Chimney' | 'Water Geyser' | 'Sofa & Upholstery' | 'Refrigerator' | 'Washing Machine';
  room: string;
  brand: string;
  modelNumber: string;
  serialNumber: string;
  installDate: string;
  healthScore: number; // 0 - 100
  healthStatus: 'optimal' | 'warning' | 'critical';
  lastServiceDate: string;
  nextServiceDueDate: string;
  daysUntilServiceDue: number;
  warrantyStatus: string;
  warrantyExpiry: string;
  ucShieldActive: boolean;
  image: string;
  predictiveRiskNotes: string;
  eligiblePassCredits: number;
  history: ServiceHistoryEntry[];
}

export interface SeasonalPass {
  id: string;
  title: string;
  season: string;
  badge: string;
  status: 'active' | 'expiring-soon' | 'renewable';
  price: number;
  value: number;
  expiringCredits: number;
  creditsExpiryDate: string;
  daysRemaining: number;
  description: string;
  benefits: {
    title: string;
    description: string;
    claimed: boolean;
    remainingUses?: number;
  }[];
  seasonalTimeline: {
    quarter: string;
    name: string;
    timeline: string;
    status: 'completed' | 'current' | 'upcoming';
    details: string;
    highlightPerk?: string;
  }[];
}

export interface OrderEscrow {
  id: string;
  orderNumber: string;
  serviceName: string;
  category: string;
  technicianName: string;
  technicianPhoto: string;
  completedDate: string;
  amount: number;
  escrowStatus: 'held-in-escrow' | 'rework-requested' | 'rework-scheduled' | 'refunded-instant' | 'closed';
  escrowDaysRemaining: number;
  guaranteeExpiresOn: string;
  satisfactionRating?: number;
  reworkHistory?: {
    requestedAt: string;
    reason: string;
    scheduledInspection: string;
    inspectorName: string;
    status: string;
  };
  refundDetails?: {
    refundedAt: string;
    refundAmount: number;
    apologyCredit: number;
    upiId: string;
    bankRef: string;
    timeTakenSeconds: number;
  };
}

export interface HouseholdMember {
  id: string;
  name: string;
  relationship: string;
  role: 'Primary Admin' | 'Co-Admin' | 'Member';
  phone: string;
  avatar: string;
  bookingsThisYear: number;
  spendThisYear: number;
  canBookDirect: boolean;
}

export interface SmartNotification {
  id: string;
  type: 'radar' | 'credit-expiry' | 'predictive' | 'guarantee';
  title: string;
  message: string;
  timestamp: string;
  actionText: string;
  targetTab: TabType;
  urgent?: boolean;
}

import { PreferredPro, HouseholdAsset, SeasonalPass, OrderEscrow, HouseholdMember, SmartNotification } from '../types';

export const INITIAL_PREFERRED_PROS: PreferredPro[] = [
  {
    id: 'pro_1',
    name: 'Rajesh Sharma',
    category: 'AC & HVAC Specialist',
    specialty: 'Daikin, Voltas, Carrier Certified',
    experience: '8+ Years',
    rating: 4.96,
    reviewsCount: 1420,
    jobsDoneForUser: 4,
    lastJob: 'Living Room Daikin AC Foam Clean',
    lastJobDate: '25 Jan 2026',
    photo: '/src/assets/images/technician_rajesh_1796889100733.jpg',
    isAvailableToday: true,
    currentLocation: 'Palm Grove Towers, Tower 4',
    distanceKm: 0.3,
    availableSlots: [
      'Today, 2:30 PM - 3:30 PM',
      'Today, 5:00 PM - 6:00 PM',
      'Tomorrow, 10:00 AM - 11:00 AM',
      'Tomorrow, 3:00 PM - 4:00 PM'
    ],
    phone: '+91 98112 44321',
    proBonus: '₹150 UC Pro Retention Bonus directly credited to Rajesh on completion',
    antiLeakageGuarantees: [
      '₹10,000 Platform Damage Escrow Cover',
      '30-Day Free Rework Guarantee if cooling drops',
      'OEM Barcode Genuine Spare Parts verification',
      'Rajesh receives 100% service fee with 0% commission deduction'
    ],
    bio: 'Top 1% Master HVAC Technician in DLF Gurgaon. Servicing Palm Grove Towers residents for 4 years with verified background check.'
  },
  {
    id: 'pro_2',
    name: 'Sunita Devi',
    category: 'Deep Cleaning & Sanitization Lead',
    specialty: 'Kitchen Degreasing & Bathroom Restoration',
    experience: '6 Years',
    rating: 4.98,
    reviewsCount: 980,
    jobsDoneForUser: 6,
    lastJob: 'Full Kitchen & Chimney Degreasing',
    lastJobDate: '12 Dec 2025',
    photo: '/src/assets/images/technician_sunita_1796889102011.jpg',
    isAvailableToday: true,
    currentLocation: 'Sector 54, Golf Course Rd',
    distanceKm: 1.2,
    availableSlots: [
      'Tomorrow, 9:00 AM - 12:00 PM',
      'Tomorrow, 2:00 PM - 5:00 PM',
      'Saturday, 10:00 AM - 1:00 PM'
    ],
    phone: '+91 98710 99882',
    proBonus: '₹150 UC Pro Retention Bonus directly credited to Sunita',
    antiLeakageGuarantees: [
      'Hospital-grade Diversey certified chemicals only',
      '30-Day Spot Re-cleaning guarantee',
      'Direct in-app tip match from UC Plus pool',
      'Guaranteed replacement crew if emergency strikes'
    ],
    bio: 'Dedicated deep cleaning supervisor with a 99.4% customer satisfaction rate across 980+ homes in Gurgaon.'
  },
  {
    id: 'pro_3',
    name: 'Vikramaditya Rao',
    category: 'Master Electrician & Smart Home',
    specialty: 'Schneider & Havells High-Load Circuits',
    experience: '10 Years',
    rating: 4.93,
    reviewsCount: 1650,
    jobsDoneForUser: 3,
    lastJob: 'MCB Load Balancing & Geyser Wiring',
    lastJobDate: '18 Nov 2025',
    photo: '',
    isAvailableToday: false,
    currentLocation: 'DLF Phase 5 (3.4 km away)',
    distanceKm: 3.4,
    availableSlots: [
      'Thursday, 11:00 AM - 12:00 PM',
      'Friday, 3:00 PM - 4:00 PM',
      'Saturday, 11:30 AM - 12:30 PM'
    ],
    phone: '+91 99532 87611',
    proBonus: '₹150 UC Pro Retention Bonus directly credited to Vikram',
    antiLeakageGuarantees: [
      '₹10,000 Fire & Electrical Surge Warranty',
      'ISI marked fire-retardant wiring only',
      '30-Day Free diagnostic follow-up visit',
      'Zero off-platform risk for complex electrical mains'
    ],
    bio: 'Licensed electrical contractor specializing in smart distribution boards, EV charging ports, and heavy appliances.'
  }
];

export const INITIAL_HOUSEHOLD_ASSETS: HouseholdAsset[] = [
  {
    id: 'asset_1',
    name: 'Daikin 1.5 Ton 5-Star Split AC',
    category: 'Air Conditioner',
    room: 'Living Room',
    brand: 'Daikin',
    modelNumber: 'FTKG50TV16U',
    serialNumber: 'DKN-FTKG50-2022-8819',
    installDate: '15 Mar 2022',
    healthScore: 92,
    healthStatus: 'optimal',
    lastServiceDate: '25 Jan 2026',
    nextServiceDueDate: '25 Apr 2026',
    daysUntilServiceDue: 45,
    warrantyStatus: 'Compressor OEM Under Warranty till 2027',
    warrantyExpiry: '15 Mar 2027',
    ucShieldActive: true,
    image: '/src/assets/images/appliance_passport_ac_1796889102349.jpg',
    predictiveRiskNotes: 'Refrigerant pressure normal (130 PSI). Jet wash completed 45 days ago. Recommended pre-summer coil rinse in April.',
    eligiblePassCredits: 300,
    history: [
      {
        id: 'h_1',
        date: '25 Jan 2026',
        serviceType: 'Jet Foam Deep Service & Gas Audit',
        technicianName: 'Rajesh Sharma',
        cost: 699,
        invoiceId: 'UC-INV-88102',
        partsReplaced: 'None (Preventive)',
        oemVerified: true,
        notes: 'Coil washed with pressure jet. Blower fan cleaned. Drain pipe flushed clear.',
        photos: ['Coil Cleansed', 'Drain Pipe Unclogged'],
        rating: 5
      },
      {
        id: 'h_2',
        date: '14 Aug 2025',
        serviceType: 'Dual Capacitor Replacement & Gas Top-up',
        technicianName: 'Rajesh Sharma',
        cost: 1450,
        invoiceId: 'UC-INV-67219',
        partsReplaced: 'OEM 45+5µF Dual Capacitor (QR: DKN-CAP-09)',
        oemVerified: true,
        notes: 'Old capacitor was reading 28µF, causing compressor trip. Replaced with genuine Daikin part with 180-day warranty.',
        photos: ['Capacitor Bench Test', 'OEM Box QR Scan'],
        rating: 5
      }
    ]
  },
  {
    id: 'asset_2',
    name: 'Voltas 1.0 Ton 3-Star Split AC',
    category: 'Air Conditioner',
    room: 'Master Bedroom',
    brand: 'Voltas',
    modelNumber: '123V-CZQ-2021',
    serialNumber: 'VOLT-123V-CZ-9912',
    installDate: '10 Jun 2021',
    healthScore: 58,
    healthStatus: 'critical',
    lastServiceDate: '22 Apr 2025',
    nextServiceDueDate: 'Overdue by 15 days',
    daysUntilServiceDue: -15,
    warrantyStatus: 'UC Extended Shield Active (Till Dec 2026)',
    warrantyExpiry: '31 Dec 2026',
    ucShieldActive: true,
    image: '/src/assets/images/appliance_passport_ac_1796889102349.jpg',
    predictiveRiskNotes: 'CRITICAL PRE-SUMMER ALERT: Last serviced 322 days ago. Heatwave forecast in 10 days will stress compressor. High risk of cooling failure.',
    eligiblePassCredits: 450,
    history: [
      {
        id: 'h_3',
        date: '22 Apr 2025',
        serviceType: 'Pre-Summer AC Jet Deep Clean',
        technicianName: 'Rajesh Sharma',
        cost: 649,
        invoiceId: 'UC-INV-54109',
        partsReplaced: 'Air Filter Mesh',
        oemVerified: true,
        notes: 'Filters replaced. Copper piping insulated. Outdoor unit descaled.',
        photos: ['Outdoor Fin Clean', 'Cooling Vent 14°C'],
        rating: 5
      }
    ]
  },
  {
    id: 'asset_3',
    name: 'Kent Grand Plus Mineral RO Purifier',
    category: 'Water Purifier',
    room: 'Kitchen',
    brand: 'Kent',
    modelNumber: 'Grand Plus 8L',
    serialNumber: 'KENT-GP-88319-K',
    installDate: '18 Nov 2022',
    healthScore: 74,
    healthStatus: 'warning',
    lastServiceDate: '15 Oct 2025',
    nextServiceDueDate: '25 Mar 2026',
    daysUntilServiceDue: 16,
    warrantyStatus: 'Brand Warranty Expired · UC AMC Active',
    warrantyExpiry: '18 Nov 2023',
    ucShieldActive: true,
    image: '',
    predictiveRiskNotes: 'Sediment filter membrane at 18% remaining life. TDS rejection rate 89.6% (safe, but flow rate reduced from 15L/hr to 10L/hr).',
    eligiblePassCredits: 200,
    history: [
      {
        id: 'h_4',
        date: '15 Oct 2025',
        serviceType: 'RO Comprehensive Service & Carbon Filter Swap',
        technicianName: 'Sanjay Kumar',
        cost: 899,
        invoiceId: 'UC-INV-71029',
        partsReplaced: 'Activated Carbon Block + Post Carbon Filter',
        oemVerified: true,
        notes: 'UV tube checked. TDS adjusted to 90 ppm. Membrane flushed with anti-scalant.',
        photos: ['TDS Meter Test 90ppm', 'Membrane Housing Cleaned'],
        rating: 5
      }
    ]
  },
  {
    id: 'asset_4',
    name: 'Faber 1200 m³/hr Autoclean Chimney',
    category: 'Kitchen Chimney',
    room: 'Kitchen',
    brand: 'Faber',
    modelNumber: 'HOOD-PRIMUS-BK60',
    serialNumber: 'FBR-HOOD-7721',
    installDate: '05 Jan 2023',
    healthScore: 81,
    healthStatus: 'optimal',
    lastServiceDate: '12 Dec 2025',
    nextServiceDueDate: '12 Apr 2026',
    daysUntilServiceDue: 34,
    warrantyStatus: 'Motor Warranty 5 Years (Valid till 2028)',
    warrantyExpiry: '05 Jan 2028',
    ucShieldActive: true,
    image: '',
    predictiveRiskNotes: 'Autoclean heating element operational. Oil collector tray was deep scrubbed 88 days ago by Sunita Devi. Optimal suction.',
    eligiblePassCredits: 150,
    history: [
      {
        id: 'h_5',
        date: '12 Dec 2025',
        serviceType: 'Kitchen Chimney Baffle & Blower Degreasing',
        technicianName: 'Sunita Devi',
        cost: 599,
        invoiceId: 'UC-INV-78891',
        partsReplaced: 'None',
        oemVerified: true,
        notes: 'Caustic-free high-temperature steam degrease. Fan motor vibration measured at 0.02 mm/s.',
        photos: ['Baffle Filters Mirror Clean', 'Oil Tray Cleaned'],
        rating: 5
      }
    ]
  },
  {
    id: 'asset_5',
    name: 'Havells Adonia 25L Storage Geyser',
    category: 'Water Geyser',
    room: 'Master Bathroom',
    brand: 'Havells',
    modelNumber: 'GHWADNWB025',
    serialNumber: 'HVL-ADN25-442',
    installDate: '10 Oct 2021',
    healthScore: 88,
    healthStatus: 'optimal',
    lastServiceDate: '18 Nov 2025',
    nextServiceDueDate: '18 May 2026',
    daysUntilServiceDue: 70,
    warrantyStatus: 'Inner Tank 7 Yr Warranty till 2028',
    warrantyExpiry: '10 Oct 2028',
    ucShieldActive: true,
    image: '',
    predictiveRiskNotes: 'Magnesium anode rod inspected in November with 65% life remaining. Heating element scale level minimal.',
    eligiblePassCredits: 100,
    history: [
      {
        id: 'h_6',
        date: '18 Nov 2025',
        serviceType: 'Geyser Tank Descaling & Thermostat Safety Check',
        technicianName: 'Vikramaditya Rao',
        cost: 499,
        invoiceId: 'UC-INV-76510',
        partsReplaced: 'Safety PRV Valve',
        oemVerified: true,
        notes: 'Descaling completed. Thermostat cutoff verified at 75°C. Earth leakage tested zero mA.',
        photos: ['Descaled Tank Interior', 'Thermostat Test'],
        rating: 5
      }
    ]
  },
  {
    id: 'asset_6',
    name: 'Royal Oak 5-Seater L-Shape Fabric Sofa',
    category: 'Sofa & Upholstery',
    room: 'Living Room',
    brand: 'Royal Oak',
    modelNumber: 'RO-L-SUEDE-GREY',
    serialNumber: 'RO-SF-2023-11',
    installDate: '20 Feb 2023',
    healthScore: 66,
    healthStatus: 'warning',
    lastServiceDate: '02 Aug 2025',
    nextServiceDueDate: 'Overdue by 20 days',
    daysUntilServiceDue: -20,
    warrantyStatus: 'UC Fabric Protection Plan',
    warrantyExpiry: '20 Feb 2027',
    ucShieldActive: true,
    image: '',
    predictiveRiskNotes: 'Due for Quarterly Micro-Deep Clean Foam Shampoo. High dust accumulation in cushion seams. Fabric life extended by 2x with timely wash.',
    eligiblePassCredits: 250,
    history: [
      {
        id: 'h_7',
        date: '02 Aug 2025',
        serviceType: 'Sofa Extraction Foam Shampooing & Sanitization',
        technicianName: 'Sunita Devi',
        cost: 999,
        invoiceId: 'UC-INV-66712',
        partsReplaced: 'None',
        oemVerified: true,
        notes: 'Karcher injection-extraction machine used. Anti-allergen sanitization applied.',
        photos: ['Before & After Color Contrast', 'Extracted Water Tank'],
        rating: 5
      }
    ]
  }
];

export const INITIAL_SEASONAL_PASSES: SeasonalPass[] = [
  {
    id: 'pass_pre_summer',
    title: "Pre-Summer Appliance Health Pass",
    season: 'Spring / Summer 2026',
    badge: 'Expiring Credits Active',
    status: 'expiring-soon',
    price: 699,
    value: 2400,
    expiringCredits: 450,
    creditsExpiryDate: '15 March 2026',
    daysRemaining: 4,
    description: 'Guaranteed zero heatwave breakdowns! Pre-empt summer rush with 2x AC power jet washes, gas pressure audits, and priority 4-hour technician dispatch.',
    benefits: [
      {
        title: '2x High-Pressure AC Jet Deep Cleans',
        description: 'Includes indoor coil foam jet wash, outdoor unit fin blast, and drain pipe unclogging.',
        claimed: true,
        remainingUses: 1
      },
      {
        title: 'Gas Pressure & Leakage Audit',
        description: 'Full digital manifold gauge test for R32/R410A refrigerant and amperage draw check.',
        claimed: false,
        remainingUses: 1
      },
      {
        title: 'RO Water Purifier Membrane Sanitization',
        description: 'Complimentary TDS check, pre-filter sediment membrane flush, and UV intensity check.',
        claimed: false,
        remainingUses: 1
      },
      {
        title: 'Priority Heatwave Dispatch Pass',
        description: 'Guaranteed 4-hour slot availability during peak May heatwaves (42°C+) without rush surcharges.',
        claimed: false,
        remainingUses: 99
      }
    ],
    seasonalTimeline: [
      {
        quarter: 'Phase 1',
        name: 'Early-Bird Pre-Season Diagnostic',
        timeline: 'Feb 15 - Mar 15',
        status: 'current',
        details: '₹450 Preventive Credits usable now to service bedroom AC before summer crunch.',
        highlightPerk: '₹450 credit expires in 4 days!'
      },
      {
        quarter: 'Phase 2',
        name: 'Peak Summer Readiness',
        timeline: 'Mar 16 - Apr 30',
        status: 'upcoming',
        details: 'Full power load test and living room AC final tune-up.'
      },
      {
        quarter: 'Phase 3',
        name: 'Mid-Season Heatwave Shield',
        timeline: 'May 01 - Jun 30',
        status: 'upcoming',
        details: 'Instant emergency rework & 4-hour replacement technician backup.'
      }
    ]
  },
  {
    id: 'pass_micro_clean',
    title: 'Quarterly Micro-Deep Clean Pass',
    season: 'Annual 2026 (4 Seasons)',
    badge: 'Diwali Slot Guaranteed',
    status: 'active',
    price: 1899,
    value: 4600,
    expiringCredits: 300,
    creditsExpiryDate: '30 April 2026',
    daysRemaining: 50,
    description: 'Transform seasonal chaos into effortless micro-rituals. Scheduled quarterly visits prevent grime buildup and guarantee festive slots.',
    benefits: [
      {
        title: 'Q1: Spring Awakening & Balcony Dusting',
        description: 'Balcony floor scrubbing, sliding door track deep vacuuming, ceiling fan blades, and switchboard cleaning.',
        claimed: true,
        remainingUses: 0
      },
      {
        title: 'Q2: Pre-Summer Kitchen & Exhaust Scrub',
        description: 'Baffle filter degrease, refrigerator coil vacuum, kitchen tile grout cleaning, and exhaust fan descale.',
        claimed: false,
        remainingUses: 1
      },
      {
        title: 'Q3: Monsoon Anti-Fungal Defense',
        description: 'Bathroom tile anti-mold sanitization, drain trap unclogging, water tank inspection, and moisture barrier spray.',
        claimed: false,
        remainingUses: 1
      },
      {
        title: 'Q4: Grand Diwali Festive Revival',
        description: 'Complete home deep clean, sofa & mattress injection-extraction shampoo, brass and glass polishing.',
        claimed: false,
        remainingUses: 1
      }
    ],
    seasonalTimeline: [
      {
        quarter: 'Q1 Spring',
        name: 'Spring Refresh & Balcony Revival',
        timeline: 'Feb - Mar',
        status: 'completed',
        details: 'Completed by Sunita Devi on 12 Feb 2026. Living room balcony and all ceiling fans polished.',
        highlightPerk: 'Saved ₹850'
      },
      {
        quarter: 'Q2 Summer',
        name: 'Kitchen Chimney & Pre-Summer Degrease',
        timeline: 'Apr - May',
        status: 'current',
        details: 'Scheduled for 20 April 2026. Focus on kitchen grease, exhaust fans, and fridge condenser coils.'
      },
      {
        quarter: 'Q3 Monsoon',
        name: 'Monsoon Anti-Fungal & Bathroom Shield',
        timeline: 'Jul - Aug',
        status: 'upcoming',
        details: 'Prevent mold, mildew, damp odors, and silverfish around plumbing lines.'
      },
      {
        quarter: 'Q4 Diwali',
        name: 'Grand Diwali Festive Deep Clean',
        timeline: 'Oct - Nov',
        status: 'upcoming',
        details: 'Guaranteed festive booking during Dhanteras/Diwali week with zero peak multipliers.',
        highlightPerk: 'Guaranteed Slot Reserved'
      }
    ]
  }
];

export const INITIAL_ORDERS_ESCROW: OrderEscrow[] = [
  {
    id: 'escrow_1',
    orderNumber: 'UC-ORD-98214',
    serviceName: 'Master Bedroom Bathroom Deep Sanitization & Tile Descaling',
    category: 'Deep Cleaning',
    technicianName: 'Sunita Devi',
    technicianPhoto: '/src/assets/images/technician_sunita_1796889102011.jpg',
    completedDate: '06 Mar 2026 (3 days ago)',
    amount: 749,
    escrowStatus: 'held-in-escrow',
    escrowDaysRemaining: 27,
    guaranteeExpiresOn: '05 April 2026',
    satisfactionRating: 4
  },
  {
    id: 'escrow_2',
    orderNumber: 'UC-ORD-88102',
    serviceName: 'Living Room Daikin AC Jet Foam Clean & Gas Pressure Test',
    category: 'AC & Appliance',
    technicianName: 'Rajesh Sharma',
    technicianPhoto: '/src/assets/images/technician_rajesh_1796889100733.jpg',
    completedDate: '25 Jan 2026 (44 days ago)',
    amount: 699,
    escrowStatus: 'closed',
    escrowDaysRemaining: 0,
    guaranteeExpiresOn: '24 Feb 2026',
    satisfactionRating: 5
  },
  {
    id: 'escrow_3',
    orderNumber: 'UC-ORD-94301',
    serviceName: 'Kitchen Exhaust Fan Deep Degrease & Rewiring',
    category: 'Electrician',
    technicianName: 'Vikramaditya Rao',
    technicianPhoto: '',
    completedDate: '15 Feb 2026 (22 days ago)',
    amount: 499,
    escrowStatus: 'held-in-escrow',
    escrowDaysRemaining: 8,
    guaranteeExpiresOn: '17 March 2026',
    satisfactionRating: 4
  },
  {
    id: 'escrow_4',
    orderNumber: 'UC-ORD-99341',
    serviceName: 'Kitchen RO Sediment Filter Replacement',
    category: 'Water Purifier',
    technicianName: 'Sanjay Kumar',
    technicianPhoto: '',
    completedDate: '28 Feb 2026',
    amount: 549,
    escrowStatus: 'refunded-instant',
    escrowDaysRemaining: 0,
    guaranteeExpiresOn: '30 March 2026',
    refundDetails: {
      refundedAt: '28 Feb 2026, 4:18 PM',
      refundAmount: 549,
      apologyCredit: 100,
      upiId: 'priya.nair@okhdfcbank',
      bankRef: 'UPI-99214481023',
      timeTakenSeconds: 24
    }
  }
];

export const INITIAL_HOUSEHOLD_MEMBERS: HouseholdMember[] = [
  {
    id: 'm_1',
    name: 'Priya Nair',
    relationship: 'Primary Account Holder',
    role: 'Primary Admin',
    phone: '+91 98101 23456',
    avatar: 'PN',
    bookingsThisYear: 8,
    spendThisYear: 6450,
    canBookDirect: true
  },
  {
    id: 'm_2',
    name: 'Rohan Nair',
    relationship: 'Spouse',
    role: 'Co-Admin',
    phone: '+91 98202 34567',
    avatar: 'RN',
    bookingsThisYear: 4,
    spendThisYear: 2890,
    canBookDirect: true
  },
  {
    id: 'm_3',
    name: 'Mrs. Geeta Nair',
    relationship: 'Mother',
    role: 'Member',
    phone: '+91 98303 45678',
    avatar: 'GN',
    bookingsThisYear: 2,
    spendThisYear: 1198,
    canBookDirect: true
  },
  {
    id: 'm_4',
    name: 'Aarav Nair',
    relationship: 'Brother',
    role: 'Member',
    phone: '+91 98404 56789',
    avatar: 'AN',
    bookingsThisYear: 1,
    spendThisYear: 499,
    canBookDirect: false
  }
];

export const INITIAL_SMART_NOTIFICATIONS: SmartNotification[] = [
  {
    id: 'n_1',
    type: 'radar',
    title: 'Rajesh Sharma is 300m away in your society!',
    message: 'Your preferred AC pro is servicing Apt 204 in Palm Grove Towers today. Rebook in 1 click for 2:30 PM with ₹0 convenience charge.',
    timestamp: '12 mins ago',
    actionText: '1-Click Rebook Rajesh',
    targetTab: 'preferred-pros',
    urgent: true
  },
  {
    id: 'n_2',
    type: 'credit-expiry',
    title: '₹450 Pre-Summer Credit Expires in 4 Days',
    message: 'Your Master Bedroom Voltas AC is overdue for servicing. Redeem your expiring pass credit now before March 15 deadline.',
    timestamp: '2 hours ago',
    actionText: 'Redeem Credit on Voltas AC',
    targetTab: 'seasonal-passes',
    urgent: true
  },
  {
    id: 'n_3',
    type: 'predictive',
    title: 'Delhi-NCR Heatwave Forecast: 39°C Expected Next Week',
    message: 'Preventive cooling efficiency drops by 40% when compressors are dusty. Servicing now saves ₹2,200 in mid-summer emergency breakdown fees.',
    timestamp: 'Yesterday',
    actionText: 'Inspect AC Passport',
    targetTab: 'asset-passport'
  },
  {
    id: 'n_4',
    type: 'guarantee',
    title: '₹749 Escrow Active on Bathroom Cleaning',
    message: 'Sunita Devi completed your bathroom clean 3 days ago. You have 27 days left under the Instant Free Rework Guarantee.',
    timestamp: '2 days ago',
    actionText: 'View Escrow & Rework Status',
    targetTab: 'trust-refunds'
  }
];

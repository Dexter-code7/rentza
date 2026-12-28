const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const { sequelize } = require('./config/db');
const User = require('./models/User');
const Property = require('./models/Property');
const PropertyVisit = require('./models/PropertyVisit');
const PropertyLease = require('./models/PropertyLease');
const Product = require('./models/Product');
const Quotation = require('./models/Quotation');
const Order = require('./models/Order');
const WalletTransaction = require('./models/WalletTransaction');
const BidRequest = require('./models/BidRequest');
const Bid = require('./models/Bid');
const Wishlist = require('./models/Wishlist');

const INITIAL_PROPERTIES = [
  {
    id: 'PROP-MUM-101',
    title: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
    category: 'penthouses',
    categoryName: 'Penthouse',
    type: 'Entire Home',
    location: 'Worli Sea Face, Mumbai',
    city: 'Mumbai',
    bhk: '3 BHK',
    carpetArea: '2,450 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 145000,
    securityDeposit: 290000,
    cashbackPercentage: 2.5,
    cashbackAmount: 3625,
    rating: 4.95,
    reviewsCount: 38,
    isFeatured: true,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['Sea View', 'Private Infinity Pool', 'Italian Marble', 'Home Automation', '2 Covered Car Parks', 'Clubhouse Access', '24/7 Concierge'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Breathtaking high-floor penthouse perched right on Worli Sea Face. Features floor-to-ceiling panoramic glass windows, bespoke Italian modular kitchen, smart lighting, automated blinds, and unmatched sunsets over the Arabian Sea. Rent through Rentza and earn direct cashback deposited to your wallet on lease confirmation.',
    leaseTerms: 'Minimum 11-Month Registered Lease direct through Rentza Verified Partner.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 28500000,
      monthlyEquityPercentage: 20,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-MUM-102',
    title: 'The Glasshouse - Minimalist 1 BHK Serviced Apartment',
    category: 'flats',
    categoryName: 'Serviced Flat',
    type: 'Serviced Apartment',
    location: 'Bandra West, Pali Hill, Mumbai',
    city: 'Mumbai',
    bhk: '1 BHK',
    carpetArea: '780 sq.ft',
    furnishing: 'Fully Furnished & Curated',
    monthlyRent: 68000,
    securityDeposit: 136000,
    cashbackPercentage: 2.0,
    cashbackAmount: 1360,
    rating: 4.96,
    reviewsCount: 54,
    isFeatured: true,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['Prime Pali Hill Address', 'Lush Green View', 'Valet Parking', 'Washer & Dryer', 'Smart Lock Access', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'A rare find in Bandra West Pali Hill neighborhood. Chic boutique aesthetics, quiet green pocket, footsteps away from celebrity cafes and seaside promenades. Perfect for creative executives and couples.',
    leaseTerms: 'Transparent direct digital lease. 2.0% cashback bonus.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 14500000,
      monthlyEquityPercentage: 20,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-MUM-103',
    title: 'Hiranandani Gardens - High-Rise 2 BHK Luxury Flat',
    category: 'flats',
    categoryName: 'Furnished Flat',
    type: 'Gated Society Flat',
    location: 'Powai, Hiranandani Gardens, Mumbai',
    city: 'Mumbai',
    bhk: '2 BHK',
    carpetArea: '1,120 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 72000,
    securityDeposit: 144000,
    cashbackPercentage: 3.0,
    cashbackAmount: 2160,
    rating: 4.91,
    reviewsCount: 46,
    isFeatured: false,
    isInstantBook: false,
    availableFrom: 'Within 5 Days',
    amenities: ['Powai Lake View', 'Olympic Size Pool', 'Clubhouse & Squash Court', 'Piped Gas', 'Covered Parking', 'High Speed Elevators'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Magnificent neoclassical apartment overlooking the scenic Powai Lake in Hiranandani Gardens. Features designer interiors, modern home appliances, wooden flooring in master suite, and 24/7 security.',
    leaseTerms: '11-Month registered lease. Instant 3.0% cashback credited to Rentza wallet upon agreement completion.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 16500000,
      monthlyEquityPercentage: 20,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-MUM-104',
    title: 'Hive Co-Living - Private Studio Suite & Work Lounge',
    category: 'coliving',
    categoryName: 'Co-Living Studio',
    type: 'Private Studio',
    location: 'Andheri West (Near Metro & Versova), Mumbai',
    city: 'Mumbai',
    bhk: '1 RK / Studio',
    carpetArea: '480 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 32000,
    securityDeposit: 32000,
    cashbackPercentage: 2.5,
    cashbackAmount: 800,
    rating: 4.87,
    reviewsCount: 68,
    isFeatured: true,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['High Speed Fiber WiFi', 'Daily Housekeeping', 'Community Rooftop', 'Electricity & Water Included', 'Smart Lock'],
    images: [
      'https://images.unsplash.com/photo-1502005229762-ee1b2da97306?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Centrally located in buzzing Andheri West. Ideal for media, film, tech professionals and students wanting a plug-and-play lifestyle with zero broker hassle and high cashback.',
    leaseTerms: 'No lock-in after 3 months. Instant 2.5% cashback on booking.'
  },

  // --- PUNE PROPERTIES ---
  {
    id: 'PROP-PUN-101',
    title: 'Koregaon Park Green Boulevard - Premium 3 BHK Garden Flat',
    category: 'flats',
    categoryName: 'Furnished Flat',
    type: 'Residential Flat',
    location: 'Lane 7, Koregaon Park, Pune',
    city: 'Pune',
    bhk: '3 BHK',
    carpetArea: '1,820 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 58000,
    securityDeposit: 116000,
    cashbackPercentage: 2.0,
    cashbackAmount: 1160,
    rating: 4.94,
    reviewsCount: 41,
    isFeatured: true,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['Lush Tree-Lined View', 'Spacious Balcony', 'Teak Wood Furniture', 'ACs in All Rooms', 'Covered Parking', 'Gated Society Gym'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Immaculate boutique home located in the prestigious Koregaon Park. Quiet, leafy neighborhood walking distance from top cafes and organic bakeries. Styled with custom handcrafted wooden furnishings and ample sunlight.',
    leaseTerms: 'Direct lease via Rentza Partner. Receive 2.0% cashback directly to your wallet.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 12500000,
      monthlyEquityPercentage: 20,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-PUN-102',
    title: 'The Viman Pinnacle - High-Rise 2 BHK Smart Apartment',
    category: 'apartments',
    categoryName: 'Apartment',
    type: 'Gated Society Flat',
    location: 'Viman Nagar (Near Phoenix Marketcity), Pune',
    city: 'Pune',
    bhk: '2 BHK',
    carpetArea: '1,280 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 42000,
    securityDeposit: 84000,
    cashbackPercentage: 3.0,
    cashbackAmount: 1260,
    rating: 4.89,
    reviewsCount: 52,
    isFeatured: true,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['Infinity Swimming Pool', 'Gym & Clubhouse', '5 Min to Pune Airport & Tech Parks', 'Smart Door Lock', '24/7 Security'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Prime Viman Nagar location perfect for corporate professionals, IT executives, and couples. Modern modular layout with branded appliances, king-sized beds, and access to luxury society amenities.',
    leaseTerms: '11-Month agreement with verified lease + 3.0% instant cashback.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 9500000,
      monthlyEquityPercentage: 20,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-PUN-103',
    title: 'Baner Urban Sanctuary - Designer 3 BHK Duplex Penthouse',
    category: 'penthouses',
    categoryName: 'Penthouse',
    type: 'Duplex Penthouse',
    location: 'Baner-Pashan Link Road, Pune',
    city: 'Pune',
    bhk: '3 BHK',
    carpetArea: '2,200 sq.ft',
    furnishing: 'Fully Furnished',
    monthlyRent: 75000,
    securityDeposit: 150000,
    cashbackPercentage: 2.5,
    cashbackAmount: 1875,
    rating: 4.97,
    reviewsCount: 29,
    isFeatured: true,
    isInstantBook: false,
    availableFrom: 'Next Week',
    amenities: ['Private Rooftop Terrace', 'Hill View of Baner Hills', 'Modular Kitchen with Dishwasher', 'EV Charging Station', '2 Parking Spots'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Luxurious duplex penthouse situated against the backdrop of the Baner hills. Features a private landscaped terrace, double-height ceiling in the living lounge, walk-in closets, and complete smart home controls.',
    leaseTerms: 'Registered digital agreement. ₹1,875 cashback reward deposited to wallet.',
    rentToBuy: {
      enabled: true,
      registeredBuyoutPrice: 18500000,
      monthlyEquityPercentage: 22,
      lockinMonths: 12,
      exitRefundRate: 50,
      exitPropertyCreditRate: 25,
      exitEventCreditRate: 25
    }
  },
  {
    id: 'PROP-PUN-104',
    title: 'Hinjawadi Tech Tribe - Premium Co-Living Suite',
    category: 'coliving',
    categoryName: 'Co-Living Space',
    type: 'Private Suite',
    location: 'Hinjawadi Phase 1 (Near Tech Hubs), Pune',
    city: 'Pune',
    bhk: '1 RK / Private Suite',
    carpetArea: '420 sq.ft',
    furnishing: 'Fully Furnished (All-Inclusive)',
    monthlyRent: 19500,
    securityDeposit: 19500,
    cashbackPercentage: 3.0,
    cashbackAmount: 585,
    rating: 4.88,
    reviewsCount: 88,
    isFeatured: false,
    isInstantBook: true,
    availableFrom: 'Immediately',
    amenities: ['All Utility Bills Included', 'High-Speed Wi-Fi', 'Gaming Zone & PS5 Lounge', 'Coworking Desks', 'Daily Housekeeping', 'Cafeteria'],
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Designed exclusively for IT engineers and startup professionals in Hinjawadi IT Park. Walk to major tech companies, enjoy community events, and earn 3% monthly cashback.',
    leaseTerms: 'Flexible rolling lease with instant 3% cashback.'
  }
];

const INITIAL_VISITS = [
  {
    id: 'VISIT-100',
    propertyId: 'PROP-MUM-101',
    propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
    location: 'Worli Sea Face, Mumbai',
    city: 'Mumbai',
    clientName: 'User Customer',
    phone: '+91 98765 43210',
    email: 'user@rentza.com',
    visitDate: '2026-11-15',
    visitSlot: '11:30 AM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Within 7 days',
    status: 'Confirmed',
    notes: 'Requested high-floor penthouse walkthrough. Interested in Rent-to-Buy terms.',
    agentName: 'Vikram Malhotra',
    agentPhone: '+91 98201 55432',
    agentEmail: 'vikram.m@rentza.com',
    meetingInstructions: 'Concierge Vikram will meet you at Tower A reception desk.'
  },
  {
    id: 'VISIT-101',
    propertyId: 'PROP-MUM-101',
    propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
    location: 'Worli Sea Face, Mumbai',
    city: 'Mumbai',
    clientName: 'Vikramaditya Singhania',
    phone: '+91 98201 44552',
    email: 'vikram.singhania@apexcorp.in',
    visitDate: '2026-11-16',
    visitSlot: '04:30 PM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Within 7 days',
    status: 'Confirmed',
    notes: 'Interested in 2-year registered corporate lease. Needs 2 covered car parks.',
    agentName: 'Vikram Malhotra',
    agentPhone: '+91 98201 55432',
    agentEmail: 'vikram.m@rentza.com',
    meetingInstructions: 'Meet at Main Lobby. Concierge will escort to private elevator.'
  },
  {
    id: 'VISIT-102',
    propertyId: 'PROP-PUN-101',
    propertyTitle: 'Koregaon Park Green Boulevard - Premium 3 BHK Garden Flat',
    location: 'Lane 7, Koregaon Park, Pune',
    city: 'Pune',
    clientName: 'Aishwarya Deshmukh',
    phone: '+91 98902 33119',
    email: 'aishwarya.d@designstudio.com',
    visitDate: '2026-11-17',
    visitSlot: '11:00 AM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Within 15 days',
    status: 'Confirmed',
    notes: 'Creative director relocating from Bengaluru. Loves lush garden view.',
    agentName: 'Ananya Deshmukh',
    agentPhone: '+91 98902 33119',
    agentEmail: 'ananya.d@rentza.com',
    meetingInstructions: 'Meet at Lane 7 entrance gate. Concierge Ananya will accompany you.'
  },
  {
    id: 'VISIT-103',
    propertyId: 'PROP-MUM-102',
    propertyTitle: 'The Glasshouse - Minimalist 1 BHK Serviced Apartment',
    location: 'Bandra West, Pali Hill, Mumbai',
    city: 'Mumbai',
    clientName: 'Rohan Mehra',
    phone: '+91 98119 88776',
    email: 'rohan.mehra@fintechlabs.co',
    visitDate: '2026-11-18',
    visitSlot: '06:00 PM',
    tourType: 'Live Guided Video Tour',
    urgency: 'Immediate',
    status: 'Confirmed',
    notes: 'Overseas returnee from Singapore, requested live HD video tour.',
    agentName: 'Vikram Malhotra',
    agentPhone: '+91 98201 55432',
    agentEmail: 'vikram.m@rentza.com',
    meetingInstructions: 'Video stream will be initiated on WhatsApp Video at 06:00 PM.'
  },
  {
    id: 'VISIT-104',
    propertyId: 'PROP-PUN-104',
    propertyTitle: 'Hinjawadi Tech Tribe - Premium Co-Living Suite',
    location: 'Hinjawadi Phase 1, Pune',
    city: 'Pune',
    clientName: 'Saurabh Kulkarni',
    phone: '+91 97665 44112',
    email: 'saurabh.k@tcscloud.in',
    visitDate: '2026-11-14',
    visitSlot: '02:00 PM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Within 7 days',
    status: 'Completed',
    notes: 'Software architect at Hinjawadi Phase 1. Inspected co-working lounge & gym.',
    agentName: 'Priya Nair',
    agentPhone: '+91 98220 99881',
    agentEmail: 'priya.n@rentza.com',
    meetingInstructions: 'Completed tour. Tenant application initiated.'
  },
  {
    id: 'VISIT-105',
    propertyId: 'PROP-MUM-103',
    propertyTitle: 'Hiranandani Gardens - High-Rise 2 BHK Luxury Flat',
    location: 'Powai, Hiranandani Gardens, Mumbai',
    city: 'Mumbai',
    clientName: 'Dr. Sameer Joshi',
    phone: '+91 98210 77665',
    email: 'dr.sameer@hiranandanihospital.org',
    visitDate: '2026-11-19',
    visitSlot: '01:00 PM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Within 7 days',
    status: 'Pending',
    notes: 'Senior consultant doctor at nearby hospital. Desires quiet lake view flat.'
  },
  {
    id: 'VISIT-106',
    propertyId: 'PROP-PUN-103',
    propertyTitle: 'Baner Urban Sanctuary - Designer 3 BHK Duplex Penthouse',
    location: 'Baner-Pashan Link Road, Pune',
    city: 'Pune',
    clientName: 'Kunal & Meera Shah',
    phone: '+91 98600 44332',
    email: 'kunal.shah@techinvest.in',
    visitDate: '2026-11-20',
    visitSlot: '10:30 AM',
    tourType: 'In-Person Physical Visit with Rentza Specialist',
    urgency: 'Immediate',
    status: 'Confirmed',
    notes: 'Inquiring about Rent-to-Buy registered valuation lock and terrace garden.',
    agentName: 'Priya Nair',
    agentPhone: '+91 98220 99881',
    agentEmail: 'priya.n@rentza.com',
    meetingInstructions: 'Concierge Priya will meet clients at Tower 2 Clubhouse.'
  }
];

const INITIAL_LEASES = [
  {
    id: 'LEASE-MUM-801',
    propertyId: 'PROP-MUM-101',
    propertyTitle: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
    location: 'Worli Sea Face, Mumbai',
    city: 'Mumbai',
    tenantName: 'Siddharth Oberoi',
    tenantPhone: '+91 98200 99881',
    tenantEmail: 'siddharth.o@oberoi.com',
    monthlyRent: 145000,
    securityDeposit: 290000,
    leaseMonths: 12,
    cashbackPercentage: 2.5,
    cashbackAmount: 3625,
    leaseStartDate: '2026-11-01',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-11-02',
    notes: '2.5% monthly rent cashback credited to Rentza wallet. Rent-to-Buy Option active.'
  },
  {
    id: 'LEASE-MUM-802',
    propertyId: 'PROP-MUM-102',
    propertyTitle: 'The Glasshouse - Minimalist 1 BHK Serviced Apartment',
    location: 'Bandra West, Pali Hill, Mumbai',
    city: 'Mumbai',
    tenantName: 'Natasha & Arman Singhania',
    tenantPhone: '+91 98119 44332',
    tenantEmail: 'natasha.singhania@breezelabs.co',
    monthlyRent: 68000,
    securityDeposit: 136000,
    leaseMonths: 11,
    cashbackPercentage: 2.0,
    cashbackAmount: 1360,
    leaseStartDate: '2026-11-05',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-11-06',
    notes: '2.0% resident cashback reward credited directly to digital wallet.'
  },
  {
    id: 'LEASE-MUM-803',
    propertyId: 'PROP-MUM-103',
    propertyTitle: 'Hiranandani Gardens - High-Rise 2 BHK Luxury Flat',
    location: 'Powai, Hiranandani Gardens, Mumbai',
    city: 'Mumbai',
    tenantName: 'Dr. Rajesh Kothari',
    tenantPhone: '+91 98204 11223',
    tenantEmail: 'dr.kothari@lilavati.in',
    monthlyRent: 72000,
    securityDeposit: 144000,
    leaseMonths: 24,
    cashbackPercentage: 3.0,
    cashbackAmount: 2160,
    leaseStartDate: '2026-10-15',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-10-16',
    notes: 'Long-term corporate lease. 3.0% rent cashback verified and credited.'
  },
  {
    id: 'LEASE-PUN-801',
    propertyId: 'PROP-PUN-101',
    propertyTitle: 'Koregaon Park Green Boulevard - Premium 3 BHK Garden Flat',
    location: 'Lane 7, Koregaon Park, Pune',
    city: 'Pune',
    tenantName: 'Ananya Roy',
    tenantPhone: '+91 99201 88776',
    tenantEmail: 'ananya.roy@designworks.com',
    monthlyRent: 58000,
    securityDeposit: 116000,
    leaseMonths: 11,
    cashbackPercentage: 2.0,
    cashbackAmount: 1160,
    leaseStartDate: '2026-10-25',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-10-26',
    notes: 'Digital tenancy agreement verified. 2.0% first-month cashback paid.'
  },
  {
    id: 'LEASE-PUN-802',
    propertyId: 'PROP-PUN-102',
    propertyTitle: 'The Viman Pinnacle - High-Rise 2 BHK Smart Apartment',
    location: 'Viman Nagar, Pune',
    city: 'Pune',
    tenantName: 'Neha & Ankit Bansal',
    tenantPhone: '+91 99220 55443',
    tenantEmail: 'bansal.it@infosys.com',
    monthlyRent: 42000,
    securityDeposit: 84000,
    leaseMonths: 11,
    cashbackPercentage: 3.0,
    cashbackAmount: 1260,
    leaseStartDate: '2026-11-05',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-11-06',
    notes: 'Registered digital agreement. 3.0% cashback transferred to tenant wallet.'
  },
  {
    id: 'LEASE-PUN-803',
    propertyId: 'PROP-PUN-103',
    propertyTitle: 'Baner Urban Sanctuary - Designer 3 BHK Duplex Penthouse',
    location: 'Baner-Pashan Link Road, Pune',
    city: 'Pune',
    tenantName: 'Rajeev Malhotra',
    tenantPhone: '+91 98450 11223',
    tenantEmail: 'rajeev.m@venturecapital.in',
    monthlyRent: 75000,
    securityDeposit: 150000,
    leaseMonths: 24,
    cashbackPercentage: 2.5,
    cashbackAmount: 1875,
    leaseStartDate: '2026-11-10',
    agreementStatus: 'Signed & Registered',
    cashbackStatus: 'Approved & Credited',
    creditedDate: '2026-11-11',
    notes: 'Long-term corporate lease. Rent-to-Buy Option locked at ₹1.85 Cr valuation.'
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'PRD-001',
    name: 'Premium Banquet Chair',
    sku: 'FURN-CHR-001',
    category: 'Furniture',
    catId: 'furniture',
    price: 500.00,
    deposit: 200.00,
    delivery: 100.00,
    stock: 250,
    reserved: 80,
    status: 'Available',
    description: 'Elevate your event with our premium banquet chairs. Sturdy gold-finished frame and high-density foam seat upholstered in stain-resistant fabric.',
    features: ['Heavy-duty steel frame with gold powder coating', '2.5-inch thick high-density seat cushion', 'Stackable design (up to 10 chairs)', 'Weight capacity: 500 lbs'],
    images: ['https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-002',
    name: 'Crystal Luxury Chandelier',
    sku: 'LGT-CHND-002',
    category: 'Lighting',
    catId: 'lighting',
    price: 5000.00,
    deposit: 2500.00,
    delivery: 500.00,
    stock: 24,
    reserved: 12,
    status: 'Available',
    description: 'Ornate multi-tier crystal chandelier engineered for wedding canopies, ballroom centers, and luxury receptions.',
    features: ['Real optical crystal prisms', 'Warm white dimmable LED installation', 'Certified rigging mounts included'],
    images: ['https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-003',
    name: 'Clear-Span German Wedding Tent',
    sku: 'TNT-CLR-003',
    category: 'Tents',
    catId: 'tents',
    price: 35000.00,
    deposit: 10000.00,
    delivery: 2000.00,
    stock: 10,
    reserved: 6,
    status: 'Available',
    description: 'All-weather, wind-resistant German architectural clear top tent. Accommodates 300-500 guests with complete panoramic sky view.',
    features: ['Fire-retardant clear PVC membrane', 'Heavy duty extruded aluminum framing', 'Full weather & rain sealing'],
    images: ['https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-004',
    name: 'Floral Staging Archway',
    sku: 'DCR-ARCH-004',
    category: 'Decoration',
    catId: 'decor',
    price: 8500.00,
    deposit: 3000.00,
    delivery: 400.00,
    stock: 16,
    reserved: 4,
    status: 'Available',
    description: 'Handcrafted circular botanical and floral archway customized for engagement stages, wedding mandaps, and entrance photo-ops.',
    features: ['High-density silk artificial florals', 'Gold powder-coated steel structure', 'Freestanding weighted bases'],
    images: ['https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-005',
    name: 'Royal Round Table (10 Pax)',
    sku: 'FURN-TBL-005',
    category: 'Furniture',
    catId: 'furniture',
    price: 1200.00,
    deposit: 500.00,
    delivery: 150.00,
    stock: 60,
    reserved: 25,
    status: 'Available',
    description: 'Sturdy 72-inch round folding dining table. Comfortably seats 10-12 adults with generous legroom.',
    features: ['72-inch solid core plywood with vinyl bullnose edge', 'Locking wishbone steel legs', 'Easy clean surface'],
    images: ['https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-006',
    name: 'Architectural LED Dance Floor',
    sku: 'LGT-DNC-006',
    category: 'Lighting',
    catId: 'lighting',
    price: 15000.00,
    deposit: 5000.00,
    delivery: 800.00,
    stock: 8,
    reserved: 3,
    status: 'Available',
    description: 'Interactive RGB LED dance floor panels with DMX sound sync and infinity mirror visual effects.',
    features: ['Toughened tempered glass paneling', 'Load capacity 800kg per panel', 'Sound-responsive controller'],
    images: ['https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-007',
    name: 'Concert Line-Array Sound & DJ Rig',
    sku: 'AUD-LNA-007',
    category: 'Audio & AV',
    catId: 'audio',
    price: 22000.00,
    deposit: 8000.00,
    delivery: 1200.00,
    stock: 6,
    reserved: 2,
    status: 'Available',
    description: 'Dual 18-inch subwoofer and line-array PA system engineered for 800+ guest sangeet nights and corporate townhalls.',
    features: ['12,000W RMS clarity output', 'Pioneer CDJ-3000 console compatible', 'Dedicated audio engineer included'],
    images: ['https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-008',
    name: 'Velvet Chesterfield VIP Lounge Sofa',
    sku: 'FURN-SOF-008',
    category: 'Furniture',
    catId: 'furniture',
    price: 3800.00,
    deposit: 1500.00,
    delivery: 400.00,
    stock: 30,
    reserved: 10,
    status: 'Available',
    description: 'Deep-tufted emerald and ivory velvet 3-seater Chesterfield sofas for VIP bridal lounges and executive greenrooms.',
    features: ['Plush velvet upholstery', 'Brass nailhead trim', 'Stain-guard treated fabric'],
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-009',
    name: 'Copper & Brass Royal Chafing Set',
    sku: 'CAT-CHF-009',
    category: 'Catering',
    catId: 'catering',
    price: 950.00,
    deposit: 400.00,
    delivery: 150.00,
    stock: 120,
    reserved: 40,
    status: 'Available',
    description: 'Hand-hammered copper and stainless steel induction chafing dishes with hydraulic soft-close glass lids.',
    features: ['8-liter food-grade 304 steel pan', 'Hydraulic 90-degree glass lid', 'Induction & sterno compatible'],
    images: ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80']
  },
  {
    id: 'PRD-010',
    name: 'Modular Concert Stage & Truss (24x16 ft)',
    sku: 'STG-TRS-010',
    category: 'Staging',
    catId: 'staging',
    price: 28000.00,
    deposit: 10000.00,
    delivery: 2000.00,
    stock: 5,
    reserved: 2,
    status: 'Available',
    description: 'Heavy-duty aluminum box-truss stage deck with anti-slip matte black finish and safety skirting.',
    features: ['Adjustable 2ft to 5ft elevation', '2,000 kg/sqm load rating', 'Integrated ramp & dual stairs'],
    images: ['https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80']
  }
];

const INITIAL_QUOTES = [
  {
    id: 'QT-2026-001',
    quoteNumber: 'QT-2026-001',
    clientName: 'Rahul Sharma',
    clientEmail: 'rahul.sharma@weddingbells.com',
    clientPhone: '+91 98200 44321',
    employeeName: 'Neha Gupta',
    eventTitle: 'Sharma Wedding Reception - Worli',
    eventDate: '2026-11-20',
    eventLocation: 'Worli Sea Face, Mumbai',
    expectedValue: 85000.00,
    status: 'Approved',
    items: [
      { name: 'Premium Banquet Chair', qty: 100, price: 500 },
      { name: 'Floral Staging Archway', qty: 2, price: 8500 },
      { name: 'Royal Round Table', qty: 15, price: 1200 }
    ],
    notes: 'Quotation verified and approved by Account Manager. Order conversion completed.'
  },
  {
    id: 'QT-2026-002',
    quoteNumber: 'QT-2026-002',
    clientName: 'Priya Singhal',
    clientEmail: 'priya.singhal@grandevents.in',
    clientPhone: '+91 98199 55667',
    employeeName: 'Arjun Das',
    eventTitle: 'Fintech Leadership Gala 2026',
    eventDate: '2026-12-05',
    eventLocation: 'Koregaon Park, Pune',
    expectedValue: 142000.00,
    status: 'Sent',
    items: [
      { name: 'Architectural LED Dance Floor', qty: 2, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 6, price: 5000 },
      { name: 'Premium Banquet Chair', qty: 150, price: 500 }
    ],
    notes: 'Proposal sent to procurement team. Client reviewing acoustic and power specs.'
  },
  {
    id: 'QT-2026-003',
    quoteNumber: 'QT-2026-003',
    clientName: 'User Customer',
    clientEmail: 'user@rentza.com',
    clientPhone: '+91 98765 43210',
    employeeName: 'Neha Gupta',
    eventTitle: 'Luxury Tents & Seating for Reception',
    eventDate: '2026-11-25',
    eventLocation: 'Bandra West, Mumbai',
    expectedValue: 38500.00,
    status: 'Pending Review',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 1, price: 35000 },
      { name: 'Floral Staging Archway', qty: 1, price: 8500 }
    ],
    notes: 'Submitted via Customer Portal. Awaiting round-robin sales consultant review.'
  },
  {
    id: 'QT-2026-004',
    quoteNumber: 'QT-2026-004',
    clientName: 'Reliance Retail Media',
    clientEmail: 'corporate@relianceretail.com',
    clientPhone: '+91 98200 99112',
    employeeName: 'Vikram Malhotra',
    eventTitle: 'Festival Brand Showcase BKC',
    eventDate: '2026-12-12',
    eventLocation: 'Jio World Convention Centre, BKC Mumbai',
    expectedValue: 280000.00,
    status: 'Pending Review',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 4, price: 35000 },
      { name: 'Architectural LED Dance Floor', qty: 3, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 8, price: 5000 }
    ],
    notes: 'High-value enterprise lead. Dedicated corporate account manager assigned.'
  },
  {
    id: 'QT-2026-005',
    quoteNumber: 'QT-2026-005',
    clientName: 'Serum Institute Events',
    clientEmail: 'hospitality@seruminstitute.com',
    clientPhone: '+91 98900 11445',
    employeeName: 'Ananya Deshmukh',
    eventTitle: 'Global Healthcare Symposium Banquet',
    eventDate: '2026-12-18',
    eventLocation: 'Hadapsar, Pune',
    expectedValue: 195000.00,
    status: 'Approved',
    items: [
      { name: 'Royal Round Table (10 Pax)', qty: 30, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 300, price: 500 },
      { name: 'Crystal Luxury Chandelier', qty: 4, price: 5000 }
    ],
    notes: 'Signed proposal received. Delivery fleet allocated from Pune central depot.'
  },
  {
    id: 'QT-2026-006',
    quoteNumber: 'QT-2026-006',
    clientName: 'Veritas Technologies',
    clientEmail: 'veritas.events@veritas.com',
    clientPhone: '+91 98500 88221',
    employeeName: 'Priya Nair',
    eventTitle: 'Tech Arena & Hackathon Lounge',
    eventDate: '2026-11-30',
    eventLocation: 'Hinjawadi Phase 2, Pune',
    expectedValue: 65000.00,
    status: 'Sent',
    items: [
      { name: 'Architectural LED Dance Floor', qty: 1, price: 15000 },
      { name: 'Royal Round Table (10 Pax)', qty: 15, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 60, price: 500 }
    ],
    notes: 'Quotation sent. Awaiting vendor code creation from finance desk.'
  }
];

const INITIAL_ORDERS = [
  {
    id: '#ORD-092',
    orderNumber: 'ORD-092',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul.sharma@weddingbells.com',
    customerPhone: '+91 98200 44321',
    eventDate: '2026-11-20',
    deliveryAddress: 'Worli Sea Face, Mumbai',
    totalAmount: 85000.00,
    depositAmount: 15000.00,
    cashbackEarned: 2125.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Premium Banquet Chair', qty: 100, price: 500 },
      { name: 'Floral Staging Archway', qty: 2, price: 8500 },
      { name: 'Royal Round Table (10 Pax)', qty: 15, price: 1200 }
    ],
    notes: 'Advance security deposit received. Delivery truck scheduled for 09:00 AM.'
  },
  {
    id: '#ORD-093',
    orderNumber: 'ORD-093',
    customerName: 'User Customer',
    customerEmail: 'user@rentza.com',
    customerPhone: '+91 98765 43210',
    eventDate: '2026-11-22',
    deliveryAddress: 'Lane 7, Koregaon Park, Pune',
    totalAmount: 18400.00,
    depositAmount: 5000.00,
    cashbackEarned: 460.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Royal Round Table (10 Pax)', qty: 10, price: 1200 },
      { name: 'Crystal Luxury Chandelier', qty: 1, price: 5000 }
    ],
    notes: 'Tenant confirmed booking with Rentza Wallet coins redeemed.'
  },
  {
    id: '#ORD-094',
    orderNumber: 'ORD-094',
    customerName: 'Neha Gupta',
    customerEmail: 'neha.events@pune.co',
    customerPhone: '+91 99221 11223',
    eventDate: '2026-10-20',
    deliveryAddress: 'Viman Nagar, Pune',
    totalAmount: 32000.00,
    depositAmount: 8000.00,
    cashbackEarned: 800.00,
    status: 'Completed',
    paymentStatus: 'Paid',
    items: [
      { name: 'Architectural LED Dance Floor', qty: 1, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 2, price: 5000 }
    ],
    notes: 'Event successfully concluded. Deposit refunded and verified review recorded.'
  },
  {
    id: '#ORD-095',
    orderNumber: 'ORD-095',
    customerName: 'Aditya Birla Capital Events',
    customerEmail: 'corporate@abcapital.in',
    customerPhone: '+91 98204 88771',
    eventDate: '2026-11-28',
    deliveryAddress: 'Jio World Convention Centre, BKC Mumbai',
    totalAmount: 145000.00,
    depositAmount: 30000.00,
    cashbackEarned: 3625.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 2, price: 35000 },
      { name: 'Crystal Luxury Chandelier', qty: 5, price: 5000 },
      { name: 'Premium Banquet Chair', qty: 100, price: 500 }
    ],
    notes: 'Annual Leadership Summit. White-glove setup and AV integration requested.'
  },
  {
    id: '#ORD-096',
    orderNumber: 'ORD-096',
    customerName: 'Poonawalla Stables & Charity',
    customerEmail: 'events@poonawallastud.com',
    customerPhone: '+91 98901 22334',
    eventDate: '2026-12-02',
    deliveryAddress: 'Pune Racecourse Grounds, Camp Pune',
    totalAmount: 210000.00,
    depositAmount: 50000.00,
    cashbackEarned: 5250.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 3, price: 35000 },
      { name: 'Architectural LED Dance Floor', qty: 3, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 8, price: 5000 },
      { name: 'Royal Round Table (10 Pax)', qty: 20, price: 1200 }
    ],
    notes: 'Annual Gala evening. Crew dispatch planned 24 hours in advance.'
  },
  {
    id: '#ORD-097',
    orderNumber: 'ORD-097',
    customerName: 'Mehra-Kapoor Sangeet',
    customerEmail: 'kapoor.weddings@outlook.com',
    customerPhone: '+91 98112 55441',
    eventDate: '2026-12-08',
    deliveryAddress: 'Grand Hyatt Ballroom, Santacruz Mumbai',
    totalAmount: 185000.00,
    depositAmount: 40000.00,
    cashbackEarned: 4625.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Floral Staging Archway', qty: 4, price: 8500 },
      { name: 'Architectural LED Dance Floor', qty: 2, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 6, price: 5000 },
      { name: 'Premium Banquet Chair', qty: 180, price: 500 }
    ],
    notes: 'High-profile celebrity sangeet gala. Priority logistics coordinator assigned.'
  },
  {
    id: '#ORD-098',
    orderNumber: 'ORD-098',
    customerName: 'Tata Consultancy Services',
    customerEmail: 'procurement@tcs.com',
    customerPhone: '+91 98220 11998',
    eventDate: '2026-10-18',
    deliveryAddress: 'TCS Sahyadri Park, Hinjawadi Phase 2, Pune',
    totalAmount: 92000.00,
    depositAmount: 20000.00,
    cashbackEarned: 2300.00,
    status: 'Completed',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 1, price: 35000 },
      { name: 'Royal Round Table (10 Pax)', qty: 15, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 80, price: 500 }
    ],
    notes: 'Quarterly tech townhall. Teardown inspected and deposit refunded.'
  },
  {
    id: '#ORD-099',
    orderNumber: 'ORD-099',
    customerName: 'Godrej Properties Media',
    customerEmail: 'marketing@godrejproperties.com',
    customerPhone: '+91 98205 66772',
    eventDate: '2026-11-26',
    deliveryAddress: 'Godrej Platinum Towers, Powai Mumbai',
    totalAmount: 125000.00,
    depositAmount: 25000.00,
    cashbackEarned: 3125.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 2, price: 35000 },
      { name: 'Floral Staging Archway', qty: 2, price: 8500 },
      { name: 'Royal Round Table (10 Pax)', qty: 12, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 45, price: 500 }
    ],
    notes: 'Luxury showflat launch gala. Setup delivery confirmed for morning inspection.'
  },
  {
    id: '#ORD-100',
    orderNumber: 'ORD-100',
    customerName: 'Zomato Live Festival Desk',
    customerEmail: 'festivals@zomato.com',
    customerPhone: '+91 98101 44558',
    eventDate: '2026-12-14',
    deliveryAddress: 'Mahalaxmi Racecourse, South Mumbai',
    totalAmount: 340000.00,
    depositAmount: 70000.00,
    cashbackEarned: 8500.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 5, price: 35000 },
      { name: 'Architectural LED Dance Floor', qty: 4, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 10, price: 5000 },
      { name: 'Royal Round Table (10 Pax)', qty: 30, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 200, price: 500 }
    ],
    notes: 'VIP Lounge & Dining Pavilions setup. Comprehensive insurance verified.'
  },
  {
    id: '#ORD-101',
    orderNumber: 'ORD-101',
    customerName: 'Sunita & Vivek Deshmukh',
    customerEmail: 'vivek.d@deshmukhagro.in',
    customerPhone: '+91 98902 44119',
    eventDate: '2026-10-12',
    deliveryAddress: 'Orchid Banquet Lawns, Baner Pune',
    totalAmount: 68000.00,
    depositAmount: 15000.00,
    cashbackEarned: 1700.00,
    status: 'Completed',
    paymentStatus: 'Paid',
    items: [
      { name: 'Floral Staging Archway', qty: 2, price: 8500 },
      { name: 'Royal Round Table (10 Pax)', qty: 15, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 65, price: 500 }
    ],
    notes: 'Traditional wedding reception. Customer left a 5-star verified review.'
  },
  {
    id: '#ORD-102',
    orderNumber: 'ORD-102',
    customerName: 'Bajaj Auto Executive Retreat',
    customerEmail: 'corporate@bajajauto.co.in',
    customerPhone: '+91 99220 88771',
    eventDate: '2026-10-28',
    deliveryAddress: 'JW Marriott Pavilion, Senapati Bapat Road, Pune',
    totalAmount: 48000.00,
    depositAmount: 10000.00,
    cashbackEarned: 1200.00,
    status: 'Completed',
    paymentStatus: 'Paid',
    items: [
      { name: 'Architectural LED Dance Floor', qty: 1, price: 15000 },
      { name: 'Crystal Luxury Chandelier', qty: 3, price: 5000 },
      { name: 'Premium Banquet Chair', qty: 36, price: 500 }
    ],
    notes: 'Executive retreat banquet. Equipment returned in flawless condition.'
  },
  {
    id: '#ORD-103',
    orderNumber: 'ORD-103',
    customerName: 'Rohit & Natasha Singhal',
    customerEmail: 'rohit.singhal@sterling.in',
    customerPhone: '+91 98203 11229',
    eventDate: '2026-11-24',
    deliveryAddress: 'Carter Road Promenade Club, Bandra West, Mumbai',
    totalAmount: 75000.00,
    depositAmount: 15000.00,
    cashbackEarned: 1875.00,
    status: 'In Progress',
    paymentStatus: 'Paid',
    items: [
      { name: 'Clear-Span German Wedding Tent', qty: 1, price: 35000 },
      { name: 'Floral Staging Archway', qty: 2, price: 8500 },
      { name: 'Royal Round Table (10 Pax)', qty: 10, price: 1200 },
      { name: 'Premium Banquet Chair', qty: 22, price: 500 }
    ],
    notes: 'Silver Jubilee anniversary banquet. Beachfront delivery permits cleared.'
  }
];

async function seedDatabase() {
  console.log('--- Starting Investor-Ready Database Seeder ---');

  // 1. Seed / Upsert Users
  const userSeeds = [
    {
      name: 'Admin User',
      email: 'admin@rentza.com',
      password: '1234',
      role: 'Admin',
      phone: '+91 98000 11111',
      status: 'Active',
      cashbackEnabled: true,
      walletBalance: 50000.00
    },
    {
      name: 'User Customer',
      email: 'user@rentza.com',
      password: '1234',
      role: 'Customer',
      phone: '+91 98765 43210',
      status: 'Active',
      cashbackEnabled: true,
      walletBalance: 3625.00
    },
    {
      name: 'Siddharth Oberoi',
      email: 'siddharth.o@oberoi.com',
      password: '1234',
      role: 'Customer',
      phone: '+91 98200 99881',
      status: 'Active',
      cashbackEnabled: true,
      walletBalance: 12500.00
    },
    {
      name: 'Priya Singhal',
      email: 'priya.singhal@grandevents.in',
      password: '1234',
      role: 'Customer',
      phone: '+91 98199 55667',
      status: 'Active',
      cashbackEnabled: true,
      walletBalance: 8200.00
    },
    {
      name: 'Vikram Malhotra',
      email: 'vikram.m@rentza.com',
      password: '1234',
      role: 'Employee',
      phone: '+91 98201 55432',
      status: 'Active'
    },
    {
      name: 'Ananya Deshmukh',
      email: 'ananya.d@rentza.com',
      password: '1234',
      role: 'Employee',
      phone: '+91 98902 33119',
      status: 'Active'
    },
    {
      name: 'Karan Singhania',
      email: 'karan.s@rentza.com',
      password: '1234',
      role: 'Employee',
      phone: '+91 98119 77884',
      status: 'Active'
    },
    {
      name: 'Priya Nair',
      email: 'priya.n@rentza.com',
      password: '1234',
      role: 'Employee',
      phone: '+91 98220 99881',
      status: 'Active'
    },
    {
      name: 'Vendor Two',
      email: 'vendor2@gmail.com',
      password: '1234',
      role: 'Vendor',
      phone: '+91 98111 22334',
      status: 'Active',
      karmaScore: 98
    },
    {
      name: 'Decor Crafts Mumbai',
      email: 'decor.crafts@mumbaievents.com',
      password: '1234',
      role: 'Vendor',
      phone: '+91 98202 33445',
      status: 'Active',
      karmaScore: 95
    }
  ];

  for (const u of userSeeds) {
    const existing = await User.findOne({ where: { email: u.email } });
    if (!existing) {
      await User.create(u);
    } else {
      await existing.update(u);
    }
  }
  console.log(`✓ Seeded ${userSeeds.length} verified accounts (Admins, Residents, Planners, Staff, Vendors)`);

  const primaryUser = await User.findOne({ where: { email: 'user@rentza.com' } });

  // 2. Seed / Upsert Properties
  for (const prop of INITIAL_PROPERTIES) {
    const existing = await Property.findByPk(prop.id);
    if (!existing) {
      await Property.create(prop);
    } else {
      await existing.update(prop);
    }
  }
  console.log(`✓ Upserted ${INITIAL_PROPERTIES.length} prime properties with 2%-3% investor-grade cashback`);

  // 3. Seed / Upsert Products
  for (const prod of INITIAL_PRODUCTS) {
    const existing = await Product.findByPk(prod.id);
    if (!existing) {
      await Product.create(prod);
    } else {
      await existing.update(prod);
    }
  }
  console.log(`✓ Upserted ${INITIAL_PRODUCTS.length} rental inventory assets`);

  // 4. Seed / Upsert Visits
  for (const visit of INITIAL_VISITS) {
    const existing = await PropertyVisit.findByPk(visit.id);
    if (!existing) {
      await PropertyVisit.create(visit);
    } else {
      await existing.update(visit);
    }
  }
  console.log(`✓ Upserted ${INITIAL_VISITS.length} prospective tour schedules & concierge assignments`);

  // 5. Seed / Upsert Leases
  for (const lease of INITIAL_LEASES) {
    const existing = await PropertyLease.findByPk(lease.id);
    if (!existing) {
      await PropertyLease.create(lease);
    } else {
      await existing.update(lease);
    }
  }
  console.log(`✓ Upserted ${INITIAL_LEASES.length} residential leases with verified cashback & rent rolls`);

  // 6. Seed / Upsert Quotations
  for (const q of INITIAL_QUOTES) {
    const existing = await Quotation.findByPk(q.id);
    if (!existing) {
      await Quotation.create({ ...q, userId: primaryUser ? primaryUser.id : null });
    } else {
      await existing.update({ ...q, userId: primaryUser ? primaryUser.id : null });
    }
  }
  console.log(`✓ Upserted ${INITIAL_QUOTES.length} high-value enterprise quotations`);

  // 7. Seed / Upsert Orders
  for (const ord of INITIAL_ORDERS) {
    const existing = await Order.findByPk(ord.id);
    if (!existing) {
      await Order.create({ ...ord, userId: primaryUser ? primaryUser.id : null });
    } else {
      await existing.update({ ...ord, userId: primaryUser ? primaryUser.id : null });
    }
  }
  console.log(`✓ Upserted ${INITIAL_ORDERS.length} event rental orders across Mumbai & Pune`);

  // 8. Seed Initial Wallet Transactions
  if (primaryUser) {
    await WalletTransaction.destroy({ where: { userId: primaryUser.id } });
    await WalletTransaction.create({
      userId: primaryUser.id,
      amount: 3625.00,
      type: 'Credit',
      status: 'Available',
      description: 'Rent Cashback Reward: The Skyview Horizon - 3 BHK Luxury Penthouse (2.5%)'
    });
    await WalletTransaction.create({
      userId: primaryUser.id,
      amount: 460.00,
      type: 'Credit',
      status: 'Available',
      description: 'Event Rental Cashback: Royal Round Tables & Lighting (#ORD-093)'
    });
    await WalletTransaction.create({
      userId: primaryUser.id,
      amount: 1360.00,
      type: 'Credit',
      status: 'Available',
      description: 'Lease Renewal Bonus: Bandra Sea View Suite (2.0%)'
    });
    await WalletTransaction.create({
      userId: primaryUser.id,
      amount: 1820.00,
      type: 'Debit',
      status: 'Used',
      description: 'Redeemed on Event Booking #ORD-093 (Koregaon Park Reception)'
    });
    console.log('✓ Synchronized customer wallet transactions');

    // 9. Seed Wishlist Items for Demo User
    const wishlistCount = await Wishlist.count({ where: { userId: primaryUser.id } });
    if (wishlistCount === 0) {
      await Wishlist.bulkCreate([
        {
          userId: primaryUser.id,
          itemId: 'PROP-MUM-101',
          itemType: 'property',
          title: 'The Skyview Horizon - 3 BHK Luxury Penthouse',
          price: 145000.00,
          image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
          category: 'Penthouse',
          location: 'Worli Sea Face, Mumbai'
        },
        {
          userId: primaryUser.id,
          itemId: 'PROP-PUN-102',
          itemType: 'property',
          title: 'The Forest Enclave - 3 BHK Garden Villa',
          price: 85000.00,
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          category: 'Villa',
          location: 'Koregaon Park Annexe, Pune'
        },
        {
          userId: primaryUser.id,
          itemId: 'PRD-002',
          itemType: 'product',
          title: 'Crystal Luxury Chandelier',
          price: 5000.00,
          image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&w=800&q=80',
          category: 'Lighting',
          location: 'Mumbai & Pune Hubs'
        }
      ]);
      console.log('✓ Seeded 3 demo wishlist items');
    }
  }

  // 10. Seed Vendor Bid Requests & Bids
  const bidReqCount = await BidRequest.count();
  if (bidReqCount === 0) {
    const vendor2 = await User.findOne({ where: { email: 'vendor2@gmail.com' } });
    const decorVendor = await User.findOne({ where: { email: 'decor.crafts@mumbaievents.com' } });

    const createdRequests = await BidRequest.bulkCreate([
      {
        title: 'BKC Corporate Tech Summit - Audio, Stage & 400 Seating',
        description: 'Require full 24x16 ft stage deck, line-array audio, and 400 gold banquet chairs with overnight rigging at Jio World Convention Centre.',
        location: 'BKC, Mumbai',
        maxCost: 185000.00,
        eventDate: '2026-12-28',
        status: 'Open'
      },
      {
        title: 'Koregaon Park Royal Sangeet - Clear-Span Marquee & Chandeliers',
        description: 'Weatherproof German clear-span tent (60x40 ft) with 8 multi-tier crystal chandeliers and LED dance floor.',
        location: 'Koregaon Park, Pune',
        maxCost: 240000.00,
        eventDate: '2027-01-10',
        status: 'Open'
      },
      {
        title: 'Alibaug Beachside Destination Wedding Decor & Lounge',
        description: '20 Chesterfield VIP velvet sofas, floral staging archways, and ambient fairy-light canopy setup for 2 days.',
        location: 'Mandwa Jetty, Alibaug',
        maxCost: 130000.00,
        eventDate: '2027-01-18',
        status: 'Open'
      },
      {
        title: 'Hinjawadi IT Park Annual Awards Gala Logistics',
        description: 'Complete catering chafing setup (60 units), 30 round tables, and stage lighting truss.',
        location: 'Hinjawadi Phase 2, Pune',
        maxCost: 110000.00,
        eventDate: '2026-12-15',
        status: 'Awarded'
      }
    ]);

    if (vendor2 && decorVendor && createdRequests.length >= 4) {
      await Bid.bulkCreate([
        {
          bidRequestId: createdRequests[0].id,
          vendorId: vendor2.id,
          bidAmount: 168000.00,
          proposal: 'Includes dedicated 6-member rigging crew, backup silent DG set, and same-night teardown.',
          status: 'Pending'
        },
        {
          bidRequestId: createdRequests[0].id,
          vendorId: decorVendor.id,
          bidAmount: 174500.00,
          proposal: 'Premium gold-finish chairs with ivory cushions and acoustic engineer on-site.',
          status: 'Pending'
        },
        {
          bidRequestId: createdRequests[1].id,
          vendorId: decorVendor.id,
          bidAmount: 215000.00,
          proposal: 'German Roder clear-span marquee with white ceiling draping and 8 optical crystal chandeliers.',
          status: 'Pending'
        },
        {
          bidRequestId: createdRequests[3].id,
          vendorId: vendor2.id,
          bidAmount: 98500.00,
          proposal: 'All 60 copper chafing dishes + 30 round tables delivered 12 hours prior to event.',
          status: 'Accepted'
        }
      ]);
    }
    console.log('✓ Seeded 4 vendor tender requests and 4 competitive vendor bids');
  }

  console.log('--- Investor-Ready Database Seeding Complete ---');
}

module.exports = { seedDatabase };

if (require.main === module) {
  sequelize.sync({ alter: true })
    .then(() => seedDatabase())
    .then(() => {
      console.log('Seeder finished successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seeder failed:', err);
      process.exit(1);
    });
}

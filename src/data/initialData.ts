import { ServiceItem, Booking, Appointment } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    name: 'Turnkey Event Management & Brand Activation',
    category: 'event-management',
    categoryName: 'Event Management & Activation',
    iconName: 'Megaphone',
    shortDesc: 'End-to-end concept design, experiential activation, crowd flow, and stage execution.',
    fullDesc: 'We take complete control of your corporate event, concert, product launch, or brand activation. Our expert production directors coordinate artist logistics, security, protocol, layout aesthetics, and live crowd engagement.',
    features: [
      'Comprehensive Event Masterplan & 3D Site Renderings',
      'Protocol, Ushering & Experiential Brand Ambassadors',
      'Permits, Licensing & Health & Safety Compliance',
      'Live Stage Direction & Timekeeping Management'
    ],
    priceStarting: 1500,
    unit: 'per event project',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    popular: true,
    badge: 'Popular Choice'
  },
  {
    id: 'srv-2',
    name: 'Concert & Arena Line Array Sound System',
    category: 'sound-system',
    categoryName: 'Sound System Hire',
    iconName: 'Volume2',
    shortDesc: 'Stadia-grade active line array sound systems with digital mixing racks and wireless mics.',
    fullDesc: 'Crystal clear high-fidelity audio engineered for crowds from 200 to 20,000+. Includes high-output dual 18" subwoofers, precision line array tops, Allen & Heath / Behringer digital mixers, and Sennheiser/Shure wireless mic arrays.',
    features: [
      'Active Dual 18" Subwoofers & 12" Line Array Tops',
      '32-Channel Digital Stage Box & Mixing Console',
      'Shure ULXD Wireless Handheld & Lapel Mics',
      'Dedicated Acoustic Tuning & FOH Audio Engineers'
    ],
    priceStarting: 800,
    unit: 'per day hire',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    popular: true,
    badge: 'High Impact'
  },
  {
    id: 'srv-3',
    name: 'Corporate & Acoustic Indoor PA Systems',
    category: 'sound-system',
    categoryName: 'Sound System Hire',
    iconName: 'Radio',
    shortDesc: 'Sleek, low-profile PA setups ideal for conferences, AGMs, weddings, and awards nights.',
    fullDesc: 'Designed for speech clarity and smooth background music without visual clutter. Complete with feedback suppressors, bluetooth audio routing, and wireless presenter pods.',
    features: [
      'Ultra-compact Column Array Speakers',
      'Feedback Suppression & DSP Audio Processing',
      'Seamless Multi-Zone Volume Control',
      'Discreet Wiring & Clean Aesthetic Setup'
    ],
    priceStarting: 350,
    unit: 'per day hire',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-4',
    name: 'Modular Stage Construction & Trussing Rig',
    category: 'stage-lighting',
    categoryName: 'Stage & Lighting Services',
    iconName: 'Layers',
    shortDesc: 'Heavy-duty aluminum goalpost/roof truss rigs with custom wooden/skirted stage decking.',
    fullDesc: 'Sturdy, certified modular staging customized to any height and dimensions. Built with anti-slip deck coating, heavy-duty safety railings, stairs, and structural roof trussing.',
    features: [
      'Heavy-Duty Aluminum Box Truss Structure (12x8m / Custom)',
      'Height Adjustable Decking (0.5m to 2.0m)',
      'Black Heavyweight Pleated Stage Skirting',
      'Ramp Access & Safety Railings Included'
    ],
    priceStarting: 650,
    unit: 'per event build',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'srv-5',
    name: 'Intelligent Concert & Architectural Lighting',
    category: 'stage-lighting',
    categoryName: 'Stage & Lighting Services',
    iconName: 'Zap',
    shortDesc: 'DMX controlled beam/spot moving heads, hazers, LED uplighters, and CO2 jet effects.',
    fullDesc: 'Transform any venue into a dynamic light show. Controlled via Avolites / MA Lighting console with custom programmed light sequences synced to your event schedule.',
    features: [
      'Beam 350W & Spot 300W Moving Heads',
      'High-Power Wireless Battery LED Mood Uplighters',
      'Hazer Machines & Special FX Jets',
      'Professional Lighting Designer & Console Operator'
    ],
    priceStarting: 500,
    unit: 'per day hire',
    image: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-6',
    name: 'Indoor & Outdoor P2.9 High-Res LED Video Wall',
    category: 'screens-projector',
    categoryName: 'Screens & Projector Hire',
    iconName: 'Tv',
    shortDesc: 'Ultra-bright seamless LED video screens with seamless video processing and seamless aspect ratios.',
    fullDesc: 'Stunning visual clarity even in direct sunlight. Perfect for main stage backdrops, live camera feeds, sponsor loops, and multi-window presentation broadcasting.',
    features: [
      'P2.9mm Fine Pixel Pitch (Indoor & Outdoor Waterproof)',
      'Novastar 4K Video Processor & Seamless Switcher',
      'Custom Rigging (Flown or Ground Supported)',
      'Live Camera Feed Integration (HD SDI / HDMI)'
    ],
    priceStarting: 900,
    unit: 'per day hire',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    popular: true,
    badge: 'Best Visuals'
  },
  {
    id: 'srv-7',
    name: 'High-Lumen Laser Projectors & Fast-Fold Screens',
    category: 'screens-projector',
    categoryName: 'Screens & Projector Hire',
    iconName: 'Monitor',
    shortDesc: '10,000+ ANSI lumen laser projectors with dual front/rear projection screens.',
    fullDesc: 'High-contrast 4K laser projection solutions for breakout rooms, keynotes, and gala dinners. Reliable setup with backup media servers and HDMI extenders.',
    features: [
      '10,000+ ANSI Lumen Laser Projectors',
      '150" to 220" Fast-Fold Dual-Fabric Projection Screens',
      'Wireless ClickShare Presenter Dongles',
      'HDMI Signal Distribution Racks'
    ],
    priceStarting: 300,
    unit: 'per day hire',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-8',
    name: 'Temporary Event Power & Generator Distribution',
    category: 'electrical',
    categoryName: 'Electrical Installations & Repair',
    iconName: 'Power',
    shortDesc: 'Ultra-silent diesel power generators (45kVA to 250kVA) with certified 3-phase distros.',
    fullDesc: 'Ensure zero downtime for your high-stakes event. Includes heavy-duty rubber cable ramps, three-phase distribution boards, and automatic transfer switches.',
    features: [
      'Super Silent 100kVA Sound-Proof Generator',
      'Certified Master Distribution Boards & Breakers',
      'Heavy-Duty Cable Protectors & Yellow Jacket Ramps',
      'Licensed On-Site Electrical Engineers'
    ],
    priceStarting: 450,
    unit: 'per event day',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-9',
    name: 'Commercial & Domestic Electrical Repair & Wiring',
    category: 'electrical',
    categoryName: 'Electrical Installations & Repair',
    iconName: 'Wrench',
    shortDesc: 'Fault finding, rewiring, circuit breaker upgrades, and venue electrical safety checks.',
    fullDesc: 'Our certified electricians provide emergency repairs, safety audits, distribution board upgrades, and LED lighting retrofits for venues, offices, and residential properties.',
    features: [
      'Comprehensive Electrical Diagnostic & Thermal Imaging',
      'Sub-panel & Circuit Breaker Replacement',
      'Indoor & Outdoor Security Lighting Wiring',
      'Energy Efficiency Audits & Compliance Certification'
    ],
    priceStarting: 120,
    unit: 'per callout service',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-10',
    name: 'Marquee Tent & Portable Air Conditioning Systems',
    category: 'air-conditioning',
    categoryName: 'Air Conditioning Installation & Servicing',
    iconName: 'Wind',
    shortDesc: 'High-capacity mobile AC units and spot coolers engineered for marquee tents and auditoriums.',
    fullDesc: 'Keep your guests comfortable regardless of external weather. High-capacity package AC units with flexible ducting that delivers whisper-quiet climate control.',
    features: [
      '10-Ton to 25-Ton Mobile Package HVAC Units',
      'Insulated Fabric Air Ducts & Floor Grilles',
      'Digital Thermostats & Rapid Chill Down Technology',
      'Full On-Site HVAC Maintenance Crew'
    ],
    priceStarting: 550,
    unit: 'per day rental',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
    badge: 'Climate Tech'
  },
  {
    id: 'srv-11',
    name: 'HVAC Installation, Preventative Maintenance & Servicing',
    category: 'air-conditioning',
    categoryName: 'Air Conditioning Installation & Servicing',
    iconName: 'Thermometer',
    shortDesc: 'Split system & VRF air conditioner installation, gas refills, filter cleaning, and diagnostics.',
    fullDesc: 'Expert AC maintenance for commercial complexes and residential homes. We handle R410A/R32 refrigerant top-ups, compressor repairs, chemical cleaning, and scheduled service contracts.',
    features: [
      'Deep Chemical Clean & Antibacterial Coil Treatment',
      'Refrigerant Pressure Testing & Gas Top-up',
      'Inverter Compressor & PCB Board Repairs',
      'Preventative Bi-Annual Service Agreements'
    ],
    priceStarting: 90,
    unit: 'per AC unit service',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'srv-12',
    name: '24/7 Dedicated Technical & Equipment Standby Support',
    category: 'technical-support',
    categoryName: 'Technical & Equipment Support',
    iconName: 'ShieldCheck',
    shortDesc: 'On-site senior technicians, sound operators, lighting designers, and emergency quick-response crew.',
    fullDesc: 'Never risk equipment failure during a live show or critical operational cycle. Our certified crew stays on standby to handle live cueing, troubleshooting, and emergency equipment replacement.',
    features: [
      'Senior Live Sound & System Technicians',
      'Certified Master Electrician Standby Crew',
      'Immediate Backup Equipment Dispatch Van',
      'Real-Time Live Signal Monitoring'
    ],
    priceStarting: 250,
    unit: 'per day crew shift',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'OJ-9821',
    customerName: 'Sarah Jenkins',
    email: 'sarah.j@apexcorporate.com',
    phone: '+254 712 345 678',
    company: 'Apex Corporate Solutions',
    services: [
      { id: 'srv-2', name: 'Concert & Arena Line Array Sound System', category: 'sound-system' },
      { id: 'srv-6', name: 'Indoor & Outdoor P2.9 High-Res LED Video Wall', category: 'screens-projector' }
    ],
    eventType: 'Annual Leadership Summit & Awards Night',
    venueLocation: 'Nairobi Serena Hotel Ballroom',
    eventDate: '2026-09-15',
    durationDays: 2,
    customRequirements: 'Require 32ft x 12ft LED screen stage backdrop and dual wireless lapel mics.',
    estimatedCost: 3400,
    status: 'Confirmed',
    createdAt: '2026-08-20',
    assignedEngineer: 'David Omondi (Lead Audio)'
  },
  {
    id: 'OJ-8430',
    customerName: 'Marcus Vance',
    email: 'm.vance@soundwave-ent.com',
    phone: '+254 722 987 654',
    company: 'Soundwave Entertainment',
    services: [
      { id: 'srv-4', name: 'Modular Stage Construction & Trussing Rig', category: 'stage-lighting' },
      { id: 'srv-5', name: 'Intelligent Concert & Architectural Lighting', category: 'stage-lighting' }
    ],
    eventType: 'Outdoor Youth Music Activation Festival',
    venueLocation: 'Ngong Racecourse Grounds',
    eventDate: '2026-10-02',
    durationDays: 1,
    customRequirements: 'Goalpost roof truss 10m x 8m with hazers and CO2 jet cannons.',
    estimatedCost: 1150,
    status: 'Pending Review',
    createdAt: '2026-08-28'
  },
  {
    id: 'OJ-7104',
    customerName: 'Dr. Evelyn Wanjiku',
    email: 'wanjiku@grandhorizon.co.ke',
    phone: '+254 733 112 233',
    company: 'Grand Horizon Hospital',
    services: [
      { id: 'srv-11', name: 'HVAC Installation, Preventative Maintenance & Servicing', category: 'air-conditioning' },
      { id: 'srv-9', name: 'Commercial & Domestic Electrical Repair & Wiring', category: 'electrical' }
    ],
    eventType: 'Facility HVAC & Electrical Infrastructure Overhaul',
    venueLocation: 'Grand Horizon Clinic Wings A & B',
    eventDate: '2026-09-05',
    durationDays: 3,
    customRequirements: 'Servicing 14 Split AC units and testing main distribution boards.',
    estimatedCost: 1620,
    status: 'In Progress',
    createdAt: '2026-08-15',
    assignedEngineer: 'Peter Kimani (Chief Electrician)'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-4102',
    customerName: 'Captain Anthony Ray',
    email: 'anthony@skylogistics.org',
    phone: '+254 701 445 566',
    preferredDate: '2026-09-02',
    preferredTimeSlot: '10:00 AM - 11:00 AM',
    meetingType: 'On-Site Assessment',
    topic: 'Staging & Electrical Power Setup for Hangar Launch Event',
    notes: 'Need technical assessment of 3-phase power load at Wilson Airport Hangar 4.',
    status: 'Scheduled',
    createdAt: '2026-08-27'
  },
  {
    id: 'APT-3890',
    customerName: 'Brenda Mutua',
    email: 'brenda.m@vibrantbrand.co.ke',
    phone: '+254 799 887 766',
    preferredDate: '2026-09-04',
    preferredTimeSlot: '02:00 PM - 03:00 PM',
    meetingType: 'Video Consultation',
    topic: 'Experiential Activation Strategy for Product Launch',
    notes: 'Discuss interactive sound & LED display concepts.',
    status: 'Pending',
    createdAt: '2026-08-29'
  }
];

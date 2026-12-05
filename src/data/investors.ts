export interface KeyMetric {
  value: string;
  label: string;
  category: 'Management-Reported' | 'Proposed Target' | 'Verification Pending';
  note?: string;
}

export interface DivisionItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  status: 'Existing Operation' | 'Planned Expansion';
  description: string;
  highlights: string[];
  image: string;
  logo?: string;
}

export interface RevenueStream {
  division: string;
  monthlyRevenue: string;
  minLakh: number;
  maxLakh: number;
  status: 'Management-Reported' | 'Pending Verification';
  note: string;
}

export interface AllocationItem {
  purpose: string;
  percentage: number;
  amountRange: string;
  color: string;
  description: string;
}

export const investorHeroData = {
  eyebrow: 'Investor Relations • Beautyverse Private Limited',
  headline: 'Korean Aesthetics, From Chennai to the World',
  supportingText:
    'Beautyverse Private Limited is building an integrated Korean aesthetics ecosystem combining aesthetic technologies, professional education, beauty services, and future clinic expansion.',
  categories: ['Aesthetics', 'Academy', 'Salon', 'Clinics'],
  metrics: [
    {
      value: '₹22–35 Lakh',
      label: 'Monthly Revenue',
      category: 'Management-Reported',
      note: 'Subject to documentary verification',
    },
    {
      value: '₹10 Lakh',
      label: 'Avg. Monthly Profit',
      category: 'Management-Reported',
      note: 'Subject to documentary verification',
    },
    {
      value: '1,000+',
      label: 'Students Trained',
      category: 'Management-Reported',
      note: 'Subject to documentary verification',
    },
    {
      value: '70+',
      label: 'Machine Installations (3 Mos)',
      category: 'Management-Reported',
      note: 'Subject to documentary verification',
    },
    {
      value: '₹2–5 Crore',
      label: 'Proposed Fundraising',
      category: 'Proposed Target',
      note: 'Capital raise requirement',
    },
    {
      value: '24–36 Months',
      label: 'Target Payback Period',
      category: 'Proposed Target',
      note: 'Management target, not guaranteed',
    },
  ] as KeyMetric[],
};

export const divisionsData: DivisionItem[] = [
  {
    id: 'technologies',
    number: '01',
    title: 'SK Korean Aesthetic Technologies',
    shortTitle: 'Aesthetic Technologies',
    status: 'Existing Operation',
    description:
      'Korean aesthetic machines, equipment supply, installation, and servicing for salons, clinics, and beauty professionals.',
    highlights: [
      'Aesthetic equipment supply & sourcing',
      'End-to-end installation & technical servicing',
      '70+ machine installations reported in 3 months (subject to verification)',
    ],
    image: '/image copy.png',
    logo: '/ChatGPT Image Jul 31, 2026, 11_39_50 AM.png',
  },
  {
    id: 'academy',
    number: '02',
    title: 'SK International Institute of Skills',
    shortTitle: 'Skills Academy',
    status: 'Existing Operation',
    description:
      'Professional beauty and aesthetic education, including international training opportunities and hands-on Korean technique mastery.',
    highlights: [
      '1,000+ students trained (management-reported, subject to verification)',
      'Structured curriculum with international training pathways',
      'Pipeline of certified talent for salons and franchise partners',
    ],
    image: '/image.png',
    logo: '/Academy_Logo-removebg-preview.png',
  },
  {
    id: 'salon',
    number: '03',
    title: 'SK Korean Luxury Unisex Salon',
    shortTitle: 'Luxury Unisex Salon',
    status: 'Existing Operation',
    description:
      'Premium Korean-inspired beauty and salon services delivering high-touch client experiences and recurring service revenue.',
    highlights: [
      'Flagship Korean-inspired unisex beauty destination in Chennai',
      'Live showcase for SK equipment and trained professionals',
      'High-repeat consumer service model',
    ],
    image: '/salon-cover.jpeg',
    logo: '/SK LOGO.png',
  },
  {
    id: 'clinics',
    number: '04',
    title: 'Korean Aesthetic Clinics',
    shortTitle: 'Aesthetic Clinics',
    status: 'Planned Expansion',
    description:
      'Planned expansion into Korean-inspired aesthetic clinics combining clinical skincare protocols, advanced devices, and trained specialists.',
    highlights: [
      'Natural forward integration from salon & equipment divisions',
      'Doctor & clinic partnership ecosystem',
      'Scalable clinical treatment model for India & abroad',
    ],
    image: '/image.png',
  },
];

export const performanceData = {
  headline: 'Three Existing Revenue Streams. One Expanding Vision.',
  overallMonthlyRevenue: '₹22–35 Lakh',
  averageMonthlyProfit: '₹10 Lakh',
  streams: [
    {
      division: 'SK Korean Luxury Unisex Salon',
      monthlyRevenue: '₹6–10 Lakh',
      minLakh: 6,
      maxLakh: 10,
      status: 'Management-Reported',
      note: 'Historical monthly revenue range reported by management; subject to audit verification.',
    },
    {
      division: 'SK International Institute of Skills',
      monthlyRevenue: '₹8–10 Lakh',
      minLakh: 8,
      maxLakh: 10,
      status: 'Management-Reported',
      note: 'Historical monthly revenue range reported by management; subject to audit verification.',
    },
    {
      division: 'SK Korean Aesthetic Technologies (Machines)',
      monthlyRevenue: 'Pending Verification',
      minLakh: 0,
      maxLakh: 0,
      status: 'Pending Verification',
      note: 'Exact standalone machine revenue figure from the management presentation is pending documentary verification before publication. Included within the ₹22–35 Lakh overall group monthly revenue.',
    },
  ] as RevenueStream[],
};

export const visionPillars = [
  {
    title: 'Pan-India Franchise Rollout',
    region: 'India',
    tag: 'Proposed Expansion',
    description:
      'Structured franchise opportunities across major Indian metros and Tier-1/Tier-2 cities backed by central branding and systems.',
  },
  {
    title: 'International Academy Expansion',
    region: 'Global',
    tag: 'Proposed Expansion',
    description:
      'Extending SK International Institute of Skills into international markets with standardized Korean aesthetics curricula.',
  },
  {
    title: 'Machine Distribution & Exports',
    region: 'Cross-Border',
    tag: 'Proposed Expansion',
    description:
      'Scaling Korean aesthetic machine distribution, inventory capacity, and B2B exports to partner clinics and salons.',
  },
  {
    title: 'Medical Aesthetic Equipment Division',
    region: 'Clinical B2B',
    tag: 'Proposed Expansion',
    description:
      'Dedicated medical aesthetic equipment division partnering with dermatologists, doctors, and clinical practices.',
  },
  {
    title: 'Korean-Inspired Clinics & Salons',
    region: 'India & Abroad',
    tag: 'Proposed Expansion',
    description:
      'Expanding flagship Korean-inspired salons and launching dedicated Korean aesthetic clinics.',
  },
  {
    title: 'International Market Entry',
    region: 'Global Footprint',
    tag: 'Proposed Expansion',
    description:
      'Building global brand registration, international partnerships, and cross-border operational readiness from Chennai.',
  },
];

export const franchiseOpportunities = [
  {
    id: 'academy-franchise',
    title: 'Academy Franchise',
    subtitle: 'Education & Skill Development',
    description:
      'Launch a branded SK International Institute training center with centralized academic and admissions support.',
    features: [
      'Professional beauty and aesthetic training programs',
      'UK LAPT certification pathway (subject to verification of applicable recognition claims)',
      'Dedicated trainer onboarding and curriculum support',
      'Centralized marketing and student admissions funnel',
    ],
    franchiseeRevenue: 'Student tuition fees, certification batches, and advanced workshops',
    beautyverseRevenue: 'Franchise fees, royalty/certification share, and training kit supply',
  },
  {
    id: 'medical-equipment',
    title: 'Medical Equipment',
    subtitle: 'B2B Aesthetic Technology Distribution',
    description:
      'Partner in distributing Korean aesthetic and medical-grade equipment to clinics, salons, and practitioners.',
    features: [
      'Aesthetic equipment distribution network',
      'Doctor and clinic B2B partnerships',
      'Technical installation and after-sales service support',
      'International export readiness',
    ],
    franchiseeRevenue: 'Equipment sales margins, clinic supply contracts, and AMC servicing',
    beautyverseRevenue: 'Wholesale equipment supply, licensing, and international export volume',
  },
  {
    id: 'korean-clinics',
    title: 'Korean Clinics',
    subtitle: 'Planned Clinical Expansion',
    description:
      'Establish Korean-inspired aesthetic clinics powered by SK protocols, trained specialists, and proprietary equipment.',
    features: [
      'Korean-inspired aesthetic treatment services',
      'Integrated professional treatment ecosystem',
      'Curated Korean products and clinical techniques',
      'Structured clinic launch & operational playbook',
    ],
    franchiseeRevenue: 'High-margin aesthetic procedures, skincare packages, and retail',
    beautyverseRevenue: 'Brand licensing, equipment outfitting, product supply, and ongoing royalties',
  },
];

export const marketSegments = [
  {
    title: 'Beauty Salons',
    description:
      'Growing consumer demand for premium unisex grooming, Korean hair & skin rituals, and standardized service quality.',
  },
  {
    title: 'Skin Care Clinics',
    description:
      'Shift toward non-invasive, technology-assisted skin rejuvenation and Korean glass-skin treatment protocols.',
  },
  {
    title: 'Dermatology & Aesthetic Services',
    description:
      'Rising adoption of clinical aesthetic procedures supported by specialized devices and trained practitioners.',
  },
  {
    title: 'Beauty Professionals',
    description:
      'Expanding workforce seeking structured, internationally oriented skill certification and career-ready training.',
  },
];

export const competitiveAdvantages = [
  {
    dimension: 'Ecosystem Integration',
    competitors: 'Typically operate in a single vertical (only salon, only academy, or only equipment trading).',
    beautyverse: 'Combines Services, Education, and Aesthetic Technology under one unified brand group.',
  },
  {
    dimension: 'Talent & Staffing Pipeline',
    competitors: 'Face high recruitment costs and inconsistent service training across outlets.',
    beautyverse: 'Trains professionals in-house via SK International Institute, creating a ready talent pipeline.',
  },
  {
    dimension: 'Equipment & Capex Advantage',
    competitors: 'Depend on third-party equipment vendors with higher markups and slower servicing.',
    beautyverse: 'Direct Korean aesthetic technology sourcing, installation, and servicing capabilities.',
  },
  {
    dimension: 'Korean Aesthetics Positioning',
    competitors: 'Generic salon or clinic positioning with limited differentiation.',
    beautyverse: 'Focused Korean-inspired aesthetics identity across services, training, and technology.',
  },
];

export const fundAllocation: AllocationItem[] = [
  {
    purpose: 'Franchise rollout in India and abroad',
    percentage: 30,
    amountRange: '₹60L – ₹1.50 Cr',
    color: '#D4AF37',
    description: 'Flagship setup support, franchise onboarding, and domestic & international expansion.',
  },
  {
    purpose: 'Machine stock and exports',
    percentage: 25,
    amountRange: '₹50L – ₹1.25 Cr',
    color: '#E5C158',
    description: 'Scaling Korean aesthetic equipment inventory and cross-border export fulfillment.',
  },
  {
    purpose: 'Medical equipment division',
    percentage: 20,
    amountRange: '₹40L – ₹1.00 Cr',
    color: '#B89228',
    description: 'Building clinical-grade equipment lines and doctor/clinic partnership infrastructure.',
  },
  {
    purpose: 'Brand, global registration, and marketing',
    percentage: 15,
    amountRange: '₹30L – ₹75L',
    color: '#8C6D1A',
    description: 'Intellectual property, international brand registration, and investor/franchise marketing.',
  },
  {
    purpose: 'Team, training, and systems',
    percentage: 10,
    amountRange: '₹20L – ₹50L',
    color: '#634D12',
    description: 'Leadership hiring, ERP/reporting systems, and trainer capacity building.',
  },
];

export const investmentStructures = [
  {
    option: 'Option A',
    title: 'Group Investment',
    subtitle: 'Beautyverse Private Limited (Parent Entity)',
    description:
      'Direct equity participation in Beautyverse Private Limited, providing diversified exposure across the entire ecosystem — Technologies, Academy, Salon, and planned Korean Aesthetic Clinics.',
    highlights: [
      'Exposure to all existing and upcoming business divisions',
      'Aligned with group-level franchise and international expansion',
      'Structured at parent-company valuation subject to definitive agreements',
    ],
  },
  {
    option: 'Option B',
    title: 'Business-Specific Investment',
    subtitle: 'Selected Vertical / Division Participation',
    description:
      'Targeted investment into a specific business division (such as Academy Franchise, Medical Equipment Division, or Korean Clinics), subject to the final legal and corporate structure.',
    highlights: [
      'Focused capital deployment into a chosen growth vertical',
      'Clear ring-fenced unit economics and milestone tracking',
      'Subject to final legal structuring and definitive agreements',
    ],
  },
];

export const investorProtections = [
  {
    title: 'Equity Participation',
    description: 'Equity allocation structured on an agreed pre-money valuation following mutual due diligence.',
  },
  {
    title: 'Potential Dividends',
    description: 'Dividend distributions based on actual realized profits and applicable board/statutory approvals.',
  },
  {
    title: 'Milestone-Linked Tranches',
    description: 'Staged fund releases tied to pre-agreed operational and expansion milestones.',
  },
  {
    title: 'Proposed Investor Reporting',
    description: 'Regular financial and operational performance updates shared with participating investors.',
  },
  {
    title: 'Annual Audit Arrangements',
    description: 'Structured annual financial audit processes to uphold corporate transparency and governance.',
  },
  {
    title: 'Board-Level Participation',
    description: 'Board representation or observer rights where mutually agreed in definitive investment terms.',
  },
  {
    title: 'Exit & Buyback Options',
    description: 'Potential exit pathways or share buyback arrangements, subject to definitive legal agreements.',
  },
];

export const whyConsiderPoints = [
  {
    number: '01',
    title: 'Existing Business Operations',
    description: 'Not a concept-stage pitch — built on active revenue-generating operations in Chennai.',
  },
  {
    number: '02',
    title: 'Multiple Revenue Streams',
    description: 'Diversified income across B2C salon services, professional education, and B2B equipment.',
  },
  {
    number: '03',
    title: 'Aesthetic Technology Capabilities',
    description: 'Direct sourcing, installation, and servicing of Korean aesthetic machines.',
  },
  {
    number: '04',
    title: 'Professional Education Ecosystem',
    description: 'Structured academy generating tuition revenue while training industry-ready specialists.',
  },
  {
    number: '05',
    title: 'Franchise Expansion Model',
    description: 'Capital-efficient growth across Academy, Medical Equipment, and Korean Clinic verticals.',
  },
  {
    number: '06',
    title: 'International Business Ambitions',
    description: 'Clear roadmap for global brand registration, exports, and international academy presence.',
  },
  {
    number: '07',
    title: 'Central Marketing & Support',
    description: 'Unified brand identity, centralized admissions/marketing, and operational playbooks.',
  },
];

export const investorContactInfo = {
  company: 'Beautyverse Private Limited',
  brand: 'SK Beauty-Verse',
  location: 'Chennai, India',
  founder: 'S Karthik',
  investorContact: 'M Sushmitha',
  email: 'sushmitha@skbeautyverse.com',
  website: 'https://www.beautyversepvtltd.com',
  socials: [
    { label: 'SK Salon Instagram', href: 'https://www.instagram.com/skkoreanluxuryunisexsalon/' },
    { label: 'SK Academy Instagram', href: 'https://www.instagram.com/skbeautyverseacademy/' },
    { label: 'SK Technologies Instagram', href: 'https://www.instagram.com/skkoreanaesthetictechnologies/' },
  ],
};

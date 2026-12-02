export interface VerticalCard {
  title: string;
  text: string;
  image?: boolean;
  icon?: string;
}

export interface IndustryStep {
  title: string;
  text: string;
}

export interface IndustryListItem {
  title: string;
  text: string;
}

export interface IndustryBullet {
  title: string;
  text: string;
}

export interface IndustryStat {
  number: string;
  label: string;
}

export interface IndustryData {
  key: string;
  path: string;
  title: string;
  desc: string;
  hero: {
    breadcrumb: { label: string; href: string }[];
    h1: string;
    p: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  verticals: {
    h2: string;
    sub: string;
    cards: VerticalCard[];
  };
  how: {
    h2: string;
    sub: string;
    steps: IndustryStep[];
  };
  why: {
    h2: string;
    paragraphs: string[];
    list: IndustryListItem[];
  };
  stats: IndustryStat[];
  affiliates: {
    h2: string;
    paragraphs: string[];
    bullets: IndustryBullet[];
  };
  cta: {
    h2: string;
    p: string;
  };
}

// CMS-managed industries data with inline fallback
import { cmsIndustries } from './cms-loader.ts';

const inlineIndustries: Record<string, IndustryData> = {
  insurance: {
    key: 'insurance',
    path: '/insurance',
    title: 'Insurance Pay Per Call | Three Sixty Nine',
    desc: 'Drive qualified insurance calls with Three Sixty Nine. Auto, health, life, home & Medicare insurance leads delivered in real-time through our pay-per-call network.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Insurance', href: '/insurance' }
      ],
      h1: 'Insurance Pay Per Call',
      p: 'Connect with high-intent insurance shoppers actively seeking auto, health, life, home, and Medicare coverage. Our qualified calls convert 3x better than digital leads.', // VERIFY: "3x better" sample claim
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote Insurance Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Insurance Verticals We Cover',
      sub: 'High-converting pay-per-call campaigns across every major insurance line',
      cards: [
        { title: 'Auto Insurance', text: 'Capture drivers actively shopping for better auto insurance rates. Our campaigns target consumers comparing quotes, resulting in high-intent inbound calls with strong close rates.', image: true, icon: 'car' },
        { title: 'Health Insurance', text: 'Connect with individuals and families searching for health coverage during open enrollment and special enrollment periods. ACA, marketplace, and private plan leads available.', image: true, icon: 'heart-pulse' },
        { title: 'Life Insurance', text: 'Reach consumers actively researching term life, whole life, and universal life policies. Our callers have high purchase intent and are ready to speak with licensed agents.', image: true, icon: 'shield' },
        { title: 'Home Insurance', text: 'Generate qualified calls from homeowners looking to insure their property, bundle policies, or switch providers for better rates. New homebuyers and refinancers included.', image: true, icon: 'house' },
        { title: 'Medicare', text: 'Connect with Medicare-eligible seniors exploring Advantage, Supplement, and Part D plans. Peak volume during AEP and OEP with year-round SEP opportunities.', image: true, icon: 'users' },
        { title: 'Commercial Insurance', text: 'Business owners seeking general liability, workers\' comp, professional liability, and commercial auto coverage. High-value calls with significant policy premiums.', image: true, icon: 'building-2' }
      ]
    },
    how: {
      h2: 'How Insurance Pay Per Call Works',
      sub: 'A simple, transparent process from setup to conversion',
      steps: [
        { title: 'Define Your Criteria', text: 'Set your target insurance lines, geographic areas, call duration requirements, and daily call caps to match your capacity.' },
        { title: 'We Drive Calls', text: 'Our affiliates use search, social, display, and native advertising to reach consumers actively shopping for insurance quotes.' },
        { title: 'Calls Route to You', text: 'Qualified calls are routed to your agents in real-time via our intelligent call distribution system with IVR pre-qualification.' },
        { title: 'Track & Optimize', text: 'Monitor conversions, call recordings, and ROI in your dashboard. Our team continuously optimizes for higher conversion rates.' }
      ]
    },
    why: {
      h2: 'Why Insurance Companies Choose Three Sixty Nine',
      paragraphs: [
        'Insurance is one of the most competitive verticals in digital marketing. Traditional lead generation methods deliver shared, low-quality leads that waste your agents\' time. Pay-per-call changes the equation entirely.',
        'With Three Sixty Nine, you receive exclusive, inbound calls from consumers who have actively expressed interest in purchasing insurance coverage. Every call is pre-qualified through our IVR system to ensure it meets your specific criteria.'
      ],
      list: [
        { title: 'Exclusive calls', text: 'never shared with competing agents' },
        { title: 'IVR pre-qualification', text: 'callers confirm intent before connecting' },
        { title: 'Real-time routing', text: 'calls delivered instantly to your team' },
        { title: 'Compliance focused', text: 'TCPA and DNC list compliant' },
        { title: 'Geo-targeting', text: 'calls from your licensed states only' }
      ]
    },
    stats: [
      { number: '850K+', label: 'Insurance Calls Delivered' }, // VERIFY: sample stat
      { number: '42%', label: 'Avg. Close Rate' }, // VERIFY: sample stat
      { number: '200+', label: 'Insurance Partners' }, // VERIFY: sample stat
      { number: '$180', label: 'Avg. Revenue Per Call' } // VERIFY: sample stat
    ],
    affiliates: {
      h2: 'Affiliates: Earn Top Payouts on Insurance Offers',
      paragraphs: [
        'Insurance is one of the highest-paying verticals in pay-per-call marketing. Our network offers exclusive insurance campaigns with industry-leading payouts for qualified calls.',
        'Whether you drive traffic through search, social media, display, or content marketing, our insurance offers deliver exceptional earnings per call.'
      ],
      bullets: [
        { title: 'Payouts up to $50-$150+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'Auto, health, life, home & Medicare campaigns available', text: '' },
        { title: 'Weekly payouts with transparent tracking dashboard', text: '' },
        { title: 'Custom landing pages and creative assets provided', text: '' },
        { title: 'Dedicated affiliate manager for campaign optimization', text: '' }
      ]
    },
    cta: {
      h2: 'Start Generating Insurance Calls Today',
      p: 'Whether you\'re an insurance carrier, agency, or affiliate — our network delivers results. Get set up in 24 hours.'
    }
  },

  finance: {
    key: 'finance',
    path: '/finance',
    title: 'Finance Pay Per Call | Three Sixty Nine',
    desc: 'Generate qualified finance calls — debt relief, tax, loans, credit repair. Pay-per-call marketing by Three Sixty Nine.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Finance', href: '/finance' }
      ],
      h1: 'Finance Pay Per Call',
      p: 'Connect with consumers seeking debt relief, tax help, loans, and credit repair. High-intent calls that convert into clients.',
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote Finance Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Finance Verticals We Cover',
      sub: 'Premium pay-per-call campaigns across major financial service categories',
      cards: [
        { title: 'Debt Relief', text: 'Reach consumers with credit card debt, medical bills, and personal loans who are searching for consolidation and settlement programs.' },
        { title: 'Tax Services', text: 'Connect with taxpayers needing preparation, IRS debt resolution, and back-tax filing. Peak season and year-round campaigns.' },
        { title: 'Personal Loans', text: 'Generate calls from borrowers seeking personal loans and lines of credit. Pre-qualified callers with verified intent signals.' },
        { title: 'Mortgage & Refinance', text: 'Home buyers and owners looking to refinance or get pre-approved. High-value calls with significant revenue potential.' },
        { title: 'Credit Repair', text: 'Consumers looking to improve credit scores, dispute inaccuracies, and rebuild credit history. Motivated and ready to act.' },
        { title: 'Financial Planning', text: 'Individuals seeking retirement planning, investment advice, and wealth management. High-net-worth prospects with long-term value.' }
      ]
    },
    how: {
      h2: 'How It Works',
      sub: 'From setup to qualified conversations — a streamlined process',
      steps: [
        { title: 'Set Parameters', text: 'Define target services, geo markets, call duration minimums, and volume caps.' },
        { title: 'Generate Demand', text: 'Our publishers use search, content, and social to reach consumers seeking financial solutions.' },
        { title: 'Pre-Qualify & Route', text: 'IVR verifies caller intent and routes qualified calls directly to your sales team.' },
        { title: 'Convert & Scale', text: 'Close deals, track ROI in real-time, and scale winning campaigns with data insights.' }
      ]
    },
    why: {
      h2: 'Why Financial Services Choose Us',
      paragraphs: [
        'Traditional form-based leads are shared, outdated, and low-intent. Pay-per-call delivers a live, motivated consumer ready to discuss their needs.'
      ],
      list: [
        { title: 'TCPA compliant', text: 'strict regulatory guidelines followed' },
        { title: 'State-level targeting', text: 'calls from licensed markets only' },
        { title: 'Call recording', text: 'full transparency on every conversation' },
        { title: 'Flexible pricing', text: 'pay per qualified call, not clicks' }
      ]
    },
    stats: [
      { number: '620K+', label: 'Finance Calls Delivered' }, // VERIFY: sample stat
      { number: '38%', label: 'Avg. Conversion Rate' }, // VERIFY: sample stat
      { number: '150+', label: 'Finance Partners' }, // VERIFY: sample stat
      { number: '$220', label: 'Avg. Revenue Per Call' } // VERIFY: sample stat
    ],
    affiliates: {
      h2: 'Affiliates: Top Payouts on Finance Offers',
      paragraphs: [
        'Finance is one of the highest-paying verticals in pay-per-call. Debt relief, tax, and mortgage campaigns deliver exceptional earnings for publishers who reach consumers seeking financial help.',
        'Whether you drive traffic through search, social, email, or content marketing, our finance offers deliver outstanding revenue per call.'
      ],
      bullets: [
        { title: 'Payouts up to $80–$200+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'Debt relief, tax, loan & mortgage campaigns available', text: '' },
        { title: 'Weekly payouts with real-time tracking dashboard', text: '' },
        { title: 'High-converting landing pages and creatives provided', text: '' },
        { title: 'Dedicated affiliate manager for campaign optimization', text: '' }
      ]
    },
    cta: {
      h2: 'Start Generating Finance Calls Today',
      p: 'Connect with motivated consumers seeking financial solutions. Get set up in 24 hours.'
    }
  },

  homeServices: {
    key: 'homeServices',
    path: '/home-services',
    title: 'Home Services Pay Per Call | Three Sixty Nine',
    desc: 'Generate qualified home service calls — HVAC, plumbing, roofing, pest control, and more. Pay-per-call by Three Sixty Nine.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Home Services', href: '/home-services' }
      ],
      h1: 'Home Services Pay Per Call',
      p: 'Connect with homeowners who need immediate help — HVAC, plumbing, roofing, electrical, pest control, and more. Urgent calls with the highest conversion rates.',
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote Home Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Home Service Categories',
      sub: 'High-intent calls from homeowners who need help now',
      cards: [
        { title: 'HVAC', text: 'Emergency heating and cooling repairs, AC installations, furnace replacements, and seasonal maintenance. Urgent calls with strong close rates year-round.' },
        { title: 'Plumbing', text: 'Burst pipes, clogged drains, water heater failures, and sewer line issues. Homeowners calling for immediate plumbing service in their area.' },
        { title: 'Roofing', text: 'Storm damage repairs, roof replacements, leak inspections, and gutter services. High-value jobs from homeowners ready to hire a contractor.' },
        { title: 'Electrical', text: 'Panel upgrades, wiring repairs, outlet installations, and emergency electrical work. Safety-critical calls with high urgency and intent to hire.' },
        { title: 'Pest Control', text: 'Termite inspections, rodent removal, bed bug treatment, and general pest management. Recurring service potential with high customer lifetime value.' },
        { title: 'Cleaning & Restoration', text: 'Water damage restoration, mold remediation, carpet cleaning, and move-out cleaning. Emergency and scheduled service calls available.' }
      ]
    },
    how: {
      h2: 'How It Works',
      sub: 'Simple setup, immediate results',
      steps: [
        { title: 'Set Service Area', text: 'Define your zip codes, service radius, categories, and hours of operation for call routing.' },
        { title: 'We Drive Calls', text: 'Our publishers reach homeowners searching for services in your area through search and local advertising.' },
        { title: 'Calls Connect Live', text: 'Qualified homeowners are connected directly to your dispatch team in real-time during business hours.' },
        { title: 'Book & Complete Jobs', text: 'Schedule appointments, complete jobs, and grow your business. Track everything in your dashboard.' }
      ]
    },
    why: {
      h2: 'Why Home Service Companies Choose Us',
      paragraphs: [
        'Home service calls are the most valuable leads in the industry — when a homeowner picks up the phone, they need help NOW. Unlike form fills that go cold within minutes, pay-per-call delivers a live conversation with someone ready to book.'
      ],
      list: [
        { title: 'Urgent callers', text: 'homeowners with immediate service needs' },
        { title: 'Geo-targeted', text: 'only calls from your actual service area' },
        { title: 'No shared leads', text: 'exclusive calls routed only to you' },
        { title: 'Pay for results', text: 'only charged for qualified calls' },
        { title: 'Scalable', text: 'increase volume as your team grows' }
      ]
    },
    stats: [
      { number: '480K+', label: 'Home Service Calls' }, // VERIFY: sample stat
      { number: '52%', label: 'Booking Rate' }, // VERIFY: sample stat
      { number: '180+', label: 'Service Partners' }, // VERIFY: sample stat
      { number: '$350', label: 'Avg. Job Value' } // VERIFY: sample stat
    ],
    affiliates: {
      h2: 'Affiliates: Earn Top Payouts on Home Service Offers',
      paragraphs: [
        'Home services is one of the most urgent and high-converting verticals. Homeowners with a broken furnace or burst pipe need help NOW — and they\'re calling immediately after clicking your ad.',
        'Drive search, local, or content traffic to our home service campaigns and earn outstanding payouts on every qualified call.'
      ],
      bullets: [
        { title: 'Payouts up to $30–$120+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'HVAC, plumbing, roofing, electrical & more campaigns available', text: '' },
        { title: 'Geo-targeted campaigns to maximize call value in your traffic region', text: '' },
        { title: 'Weekly payouts with transparent real-time dashboard', text: '' },
        { title: 'Free call tracking numbers and landing pages included', text: '' }
      ]
    },
    cta: {
      h2: 'Fill Your Schedule With Qualified Jobs',
      p: 'Stop chasing leads. Start answering calls from homeowners ready to hire. Get set up in 24 hours.'
    }
  },

  realEstate: {
    key: 'realEstate',
    path: '/real-estate',
    title: 'Real Estate Pay Per Call | Three Sixty Nine',
    desc: 'Generate qualified real estate calls — buyers, sellers, investors, and property management leads through pay-per-call marketing.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Real Estate', href: '/real-estate' }
      ],
      h1: 'Real Estate Pay Per Call',
      p: 'Connect with motivated buyers, sellers, and investors actively looking to make real estate decisions. High-value calls that close deals.',
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote RE Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Real Estate Categories',
      sub: 'Qualified calls across every real estate segment',
      cards: [
        { title: 'Home Buyers', text: 'First-time and experienced buyers actively searching for properties, seeking agents, and ready to schedule viewings in their target markets.' },
        { title: 'Home Sellers', text: 'Homeowners looking to list their property, get a home valuation, or explore selling options. Connect with motivated sellers ready for a listing appointment.' },
        { title: 'Commercial Real Estate', text: 'Business owners and investors seeking office space, retail locations, industrial properties, and commercial leasing opportunities.' },
        { title: 'Real Estate Investors', text: 'Active investors looking for rental properties, fix-and-flip opportunities, REITs, and wholesale deals in high-growth markets.' },
        { title: 'Property Management', text: 'Landlords seeking professional property management services for residential and commercial portfolios. Recurring revenue clients.' },
        { title: 'Mortgage Pre-Approval', text: 'Buyers looking to get pre-approved before house hunting. Connect them with your lending partners or in-house mortgage team.' }
      ]
    },
    how: {
      h2: 'How It Works',
      sub: 'From inquiry to closed deal — a seamless four-step process',
      steps: [
        { title: 'Set Your Market', text: 'Define target zip codes, property types, buyer/seller preferences, and daily call volume caps.' },
        { title: 'We Generate Demand', text: 'Publishers target motivated real estate searchers through Google, social, and content in your market.' },
        { title: 'Calls Route to You', text: 'Qualified buyers and sellers connect directly to your agents in real-time for immediate consultation.' },
        { title: 'Close & Scale', text: 'Schedule showings and listing appointments, close deals, and track ROI per call in your dashboard.' }
      ]
    },
    why: {
      h2: 'Why Real Estate Professionals Choose Us',
      paragraphs: [
        'In real estate, speed matters. The first agent to connect with a motivated buyer or seller wins the listing. Pay-per-call eliminates the lag of form submissions and delivers live conversations with people ready to act.'
      ],
      list: [
        { title: 'Motivated prospects', text: 'callers with genuine intent to buy or sell' },
        { title: 'Market-specific', text: 'calls from your target neighborhoods and zip codes' },
        { title: 'First-contact advantage', text: 'be the first agent they speak with' },
        { title: 'Scalable volume', text: 'grow call volume as your team expands' },
        { title: 'ROI tracking', text: 'measure cost per appointment and closed deal' }
      ]
    },
    stats: [
      { number: '320K+', label: 'Real Estate Calls' }, // VERIFY: sample stat
      { number: '35%', label: 'Appointment Rate' }, // VERIFY: sample stat
      { number: '120+', label: 'Agent Partners' }, // VERIFY: sample stat
      { number: '$8,500', label: 'Avg. Commission Value' } // VERIFY: sample stat
    ],
    affiliates: {
      h2: 'Affiliates: Earn Big on Real Estate Offers',
      paragraphs: [
        'Real estate calls generate some of the largest commissions in pay-per-call marketing. A single closed deal can mean thousands in revenue — and we share that value with our top publishers.',
        'Drive buyer, seller, or investor traffic and earn exceptional payouts every time a qualified prospect connects with a real estate professional.'
      ],
      bullets: [
        { title: 'Payouts up to $60–$180+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'Buyer, seller, investor & property management campaigns', text: '' },
        { title: 'Market-specific campaigns to maximize call relevance', text: '' },
        { title: 'Weekly payouts with transparent earnings tracking', text: '' },
        { title: 'Dedicated account manager and ready-to-use landing pages', text: '' }
      ]
    },
    cta: {
      h2: 'Close More Deals With Qualified Calls',
      p: 'Stop competing for shared leads. Start talking to motivated buyers and sellers today.'
    }
  },

  travel: {
    key: 'travel',
    path: '/travel',
    title: 'Travel Pay Per Call | Three Sixty Nine',
    desc: 'Generate qualified travel calls — flights, hotels, vacation packages, cruises, and travel insurance leads through pay-per-call marketing.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Travel', href: '/travel' }
      ],
      h1: 'Travel Pay Per Call',
      p: 'Connect with travelers ready to book flights, hotels, vacation packages, and cruises. Inbound calls from people planning their next trip right now.',
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote Travel Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Travel Categories We Cover',
      sub: 'High-intent calls from travelers ready to book',
      cards: [
        { title: 'Flights', text: 'Travelers searching for domestic and international flights, last-minute deals, business class upgrades, and multi-city itineraries ready to book over the phone.' },
        { title: 'Hotels & Resorts', text: 'Guests looking for hotel reservations, all-inclusive resorts, boutique stays, and group bookings. High booking values with upsell potential.' },
        { title: 'Vacation Packages', text: 'Families and couples seeking complete vacation packages including flights, accommodation, activities, and transfers. Premium booking values.' },
        { title: 'Cruises', text: 'Cruise enthusiasts searching for Caribbean, Mediterranean, Alaska, and river cruise deals. High-value bookings with significant commission potential.' },
        { title: 'Car Rentals', text: 'Travelers needing rental vehicles at airports and destinations. Quick booking calls with add-on insurance and upgrade opportunities.' },
        { title: 'Travel Insurance', text: 'Travelers seeking trip protection, medical coverage abroad, and cancellation insurance before their upcoming journeys.' }
      ]
    },
    how: {
      h2: 'How It Works',
      sub: 'From travel search to booking confirmation — a proven four-step process',
      steps: [
        { title: 'Configure Campaigns', text: 'Set travel categories, destination markets, booking value thresholds, and call volume targets.' },
        { title: 'We Reach Travelers', text: 'Publishers target travel searchers at their moment of highest booking intent across search and social.' },
        { title: 'Calls Connect Live', text: 'Travelers are routed directly to your booking agents for immediate, personalised itinerary assistance.' },
        { title: 'Book & Earn', text: 'Complete bookings, upsell add-ons, and scale your most profitable campaigns with real-time analytics.' }
      ]
    },
    why: {
      h2: 'Why Travel Companies Choose Us',
      paragraphs: [
        'Complex travel bookings require human interaction. When travelers need to coordinate flights, hotels, activities, and special requests, they prefer speaking with a real person. Pay-per-call captures these high-value callers at their moment of highest intent.'
      ],
      list: [
        { title: 'High booking values', text: 'average travel call worth $500-$5,000+' }, // VERIFY: sample stat
        { title: 'Complex itineraries', text: 'callers who need agent assistance' },
        { title: 'Seasonal campaigns', text: 'peak season and off-season optimization' },
        { title: 'Upsell opportunities', text: 'insurance, upgrades, and add-ons' },
        { title: '24/7 call routing', text: 'travelers book at all hours' }
      ]
    },
    stats: [
      { number: '380K+', label: 'Travel Calls Delivered' }, // VERIFY: sample stat
      { number: '45%', label: 'Booking Rate' }, // VERIFY: sample stat
      { number: '90+', label: 'Travel Partners' }, // VERIFY: sample stat
      { number: '$1,200', label: 'Avg. Booking Value' } // VERIFY: sample stat
    ],
    affiliates: {
      h2: 'Affiliates: Earn Top Payouts on Travel Offers',
      paragraphs: [
        'Travel is one of the highest-ticket verticals in pay-per-call. Average bookings of $500–$5,000+ mean publishers earn outstanding commissions for every qualified traveler they connect with an agent.',
        'Run search ads, travel blogs, email campaigns, or social content — our travel offers monetise virtually every audience.'
      ],
      bullets: [
        { title: 'Payouts up to $40–$150+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'Flights, hotels, cruises, packages & insurance campaigns', text: '' },
        { title: 'Seasonal and year-round campaign options available', text: '' },
        { title: 'Weekly payouts and real-time call tracking dashboard', text: '' },
        { title: 'Travel-focused landing pages and creatives provided free', text: '' }
      ]
    },
    cta: {
      h2: 'Start Booking More Travelers Today',
      p: 'Connect with travelers ready to book their next adventure. Get set up in 24 hours.'
    }
  },

  rehab: {
    key: 'rehab',
    path: '/rehab',
    title: 'Rehab & Treatment Centers Pay Per Call | Three Sixty Nine',
    desc: 'Generate qualified rehab and addiction treatment calls. Connect with individuals seeking help for substance abuse, mental health, and recovery programs.',
    hero: {
      breadcrumb: [
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/#industries' },
        { label: 'Rehab', href: '/rehab' }
      ],
      h1: 'Rehab & Treatment Centers',
      p: 'Help people find the care they need. Connect your treatment center with individuals and families actively seeking addiction recovery, detox, and mental health programs.',
      primaryLabel: 'Start Getting Calls',
      primaryHref: '/contact',
      secondaryLabel: 'Promote Rehab Offers',
      secondaryHref: '/affiliates'
    },
    verticals: {
      h2: 'Treatment Categories We Serve',
      sub: 'Connecting people in need with the right treatment facilities',
      cards: [
        { title: 'Drug Rehabilitation', text: 'Individuals seeking inpatient and outpatient drug rehab programs for substance use disorders including opioids, stimulants, and prescription drug dependencies.' },
        { title: 'Alcohol Treatment', text: 'People looking for alcohol detox, rehabilitation, and long-term recovery programs. Callers include individuals and concerned family members seeking help.' },
        { title: 'Detox Centers', text: 'Individuals needing medically supervised detoxification before entering a rehab program. Urgent calls requiring immediate intake assessment.' },
        { title: 'Mental Health', text: 'People seeking treatment for depression, anxiety, PTSD, and co-occurring disorders. Dual-diagnosis programs that address both addiction and mental health.' },
        { title: 'Sober Living', text: 'Individuals transitioning from treatment who need structured sober living environments. Long-term residential placement with ongoing support services.' },
        { title: 'Intervention Services', text: 'Families seeking professional intervention specialists to help loved ones accept treatment. High emotional urgency with strong conversion potential.' }
      ]
    },
    how: {
      h2: 'How It Works',
      sub: 'A compassionate, compliant approach to connecting people with care',
      steps: [
        { title: 'Define Your Programs', text: 'Specify treatment types, insurance accepted, bed availability, geographic focus, and intake hours.' },
        { title: 'We Reach Those in Need', text: 'Our publishers create compassionate, compliant campaigns reaching individuals and families searching for treatment options.' },
        { title: 'Calls Connect to Your Team', text: 'Pre-screened callers are routed to your intake coordinators for immediate assessment and admission conversations.' },
        { title: 'Help People Recover', text: 'Your team guides callers through the admission process, verifies insurance, and begins the journey to recovery.' }
      ]
    },
    why: {
      h2: 'Why Treatment Centers Choose Us',
      paragraphs: [
        'When someone reaches out for addiction or mental health help, timing is critical. A phone call represents the moment of highest motivation — and connecting that person with your facility immediately can be the difference between treatment and continued suffering.',
        'Three Sixty Nine understands the sensitivity of this vertical. All our rehab campaigns are fully compliant with LegitScript, HIPAA guidelines, and platform-specific advertising policies.' // VERIFY: LegitScript / HIPAA claims
      ],
      list: [
        { title: 'Compliance first', text: 'LegitScript certified, HIPAA-aware campaigns' }, // VERIFY: certification claims
        { title: 'Insurance verification', text: 'callers pre-screened for coverage when possible' },
        { title: '24/7 call routing', text: 'people seek help at all hours' },
        { title: 'Compassionate messaging', text: 'ethical, non-exploitative ad copy' },
        { title: 'High admission rates', text: 'motivated callers ready for treatment' }
      ]
    },
    stats: [
      { number: '250K+', label: 'Treatment Calls' }, // VERIFY: sample stat
      { number: '28%', label: 'Admission Rate' }, // VERIFY: sample stat
      { number: '85+', label: 'Treatment Partners' }, // VERIFY: sample stat
      { number: '100%', label: 'Compliance Rate' } // VERIFY: sample claim
    ],
    affiliates: {
      h2: 'Affiliates: Earn Top Payouts on Rehab Offers',
      paragraphs: [
        'Rehab and addiction treatment is one of the most meaningful — and highest-paying — verticals in pay-per-call. Every qualified call you generate has the potential to change a life and deliver significant earnings.',
        'We work exclusively with compliant, ethical publishers who drive genuine help-seeking traffic through search, content, and awareness campaigns.'
      ],
      bullets: [
        { title: 'Payouts up to $100–$300+ per qualified call', text: '' }, // VERIFY: sample payout range
        { title: 'Drug rehab, alcohol treatment, detox & mental health campaigns', text: '' },
        { title: 'LegitScript-compliant campaigns — safe for all major platforms', text: '' }, // VERIFY: compliance claim
        { title: 'Weekly payouts with real-time call tracking dashboard', text: '' },
        { title: 'Compassionate, compliant creatives and landing pages provided', text: '' }
      ]
    },
    cta: {
      h2: 'Help More People Find Treatment',
      p: 'Fill your beds with qualified admissions. Connect with individuals and families seeking help today.'
    }
  }
};

export const industries: Record<string, IndustryData> =
  (cmsIndustries && Object.keys(cmsIndustries).length > 0
    ? cmsIndustries
    : inlineIndustries) as Record<string, IndustryData>;

/**
 * BUILTRAA - Verified Dual-Audience Pitch Deck Content
 * Two tailored 11-slide presentations:
 * 1. INVESTOR DECK ('investor'): Business opportunity, market, model, traction & investment ask.
 * 2. SALES DECK ('sales'): Jobsite workflows, live product proof, outcomes & demo booking.
 *
 * Rules applied:
 * - Verified facts only (Builtraa ERP + Builtraa Network)
 * - Demo figures explicitly tagged as DEMO DATA
 * - Unverified items explicitly tagged as [CONFIRM]
 * - Plain, confident, projector-readable English (no buzzwords)
 */

export const TRACKS = {
  investor: {
    id: 'investor',
    label: 'Investor Deck',
    tag: 'Investor Deck',
    shortLabel: 'Investor',
    description: 'Market opportunity, business model, defensibility, team & investment ask.',
  },
  sales: {
    id: 'sales',
    label: 'Sales Deck',
    tag: 'Product & Sales Deck',
    shortLabel: 'Sales / Product',
    description: 'Live product workflows, outcomes, real screenshots & demo booking.',
  },
};

export const DECK_CONTENT = {
  // ============================================================================
  // TRACK 1: INVESTOR DECK (11 SLIDES)
  // ============================================================================
  investor: [
    // 01. TITLE
    {
      slideNumber: 1,
      id: 'title',
      sectionTag: '01 / Title: Builtraa',
      tag: 'Investor Presentation',
      headline: 'Builtraa connects contractor hiring with daily construction project delivery.',
      oneliner:
        'One platform with two connected parts: Builtraa ERP for projects, materials, and HR, and Builtraa Network for finding vetted contractors.',
      heroSlot: 'engineer-white-hero',
      heroDesc: 'Construction engineer holding hard hat',
      heroBadge: 'CORE • Investor & Buyer Overview',
      heroCaption: 'Builtraa ERP + Builtraa Network',
    },

    // 02. THE PROBLEM
    {
      slideNumber: 2,
      id: 'problem',
      sectionTag: '02 / The Problem',
      tag: 'CORE • Market Pain',
      headline: 'Construction teams lose time when site, store, and HR disconnect.',
      subheadline:
        'Field engineers, procurement teams, and HR still run high-value projects across scattered emails, spreadsheets, and chat apps.',
      cards: [
        {
          num: '01',
          metric: 'Approval Delays',
          title: 'RFIs & Submittals Stall in Email',
          desc: 'Critical project questions, submittals, and transmittals sit buried in disconnected inboxes.',
        },
        {
          num: '02',
          metric: 'Stock Gaps',
          title: 'Materials & GRNs Lack Tracking',
          desc: 'Site material requests rarely tie cleanly to vendor RFQs, Purchase Orders, and warehouse stock.',
        },
        {
          num: '03',
          metric: 'Payroll Friction',
          title: 'Attendance & HR Run on Paper',
          desc: 'Manual site attendance, leave, and clearance records delay monthly payroll and compliance.',
        },
        {
          num: '04',
          metric: 'Sourcing Gap',
          title: 'Subcontractor Hiring Is Manual',
          desc: 'Owners and GCs still rely on slow phone referrals to find qualified trade partners.',
        },
      ],
      footnote: 'Observed across GCC labor-intensive workflows and US commercial construction teams.',
    },

    // 03. THE SOLUTION
    {
      slideNumber: 3,
      id: 'solution',
      sectionTag: '03 / The Solution',
      tag: 'CORE • ERP + Network',
      headline: 'Builtraa unites project delivery, materials, HR, and contractor discovery.',
      subheadline:
        'A two-part cloud platform built with role-based access (Super Admin), global search (Ctrl+K), notifications, and customizable KPIs.',
      heroSlot: 'builtraa_mockup_transparent_4x',
      isProductMockup: true,
      callouts: [
        {
          num: '01',
          title: 'Project Delivery Tools',
          desc: 'Daily Log, Schedule, Tasks, Documents, RFIs, Submittals, Transmittals, and Punch Lists.',
        },
        {
          num: '02',
          title: 'Material Management',
          desc: 'Procurement Queue, RFQ/Quotations, Purchase Orders, Deliveries, GRN Receipts, and Inventory.',
        },
        {
          num: '03',
          title: 'HR & Administration',
          desc: 'Employees, Attendance, Leave, Payroll, Loans, Clearance Forms, Vehicles, and IT Assets.',
        },
        {
          num: '04',
          title: 'Builtraa Network',
          desc: 'Public marketplace for finding contractors across 4 trades, 4 sectors, and 51 US regions.',
        },
      ],
      stats: [
        { label: 'Platform Parts', value: 'ERP + Network', confirmed: true },
        { label: 'Access Control', value: 'Role-Based (RBAC)', confirmed: true },
        { label: 'Marketplace Map', value: '51 US Regions', confirmed: true },
      ],
    },

    // 04. HOW IT WORKS
    {
      slideNumber: 4,
      id: 'how-it-works',
      sectionTag: '04 / How It Works',
      tag: 'CORE • Connected Flow',
      headline: 'One connected workflow takes projects from site request to payroll.',
      subheadline:
        'Operational actions on site flow directly into approvals, procurement, workforce payroll, and executive reporting.',
      nodes: [
        {
          id: 'site',
          num: '01',
          name: 'Site & Logs',
          desc: 'Teams log daily work, live weather, GPS site boundaries, RFIs, and material requests.',
        },
        {
          id: 'approve',
          num: '02',
          name: 'Approvals & RFIs',
          desc: 'Managers route submittals, transmittals, EOT extensions, and permits with full audit trails.',
        },
        {
          id: 'procure',
          num: '03',
          name: 'Procurement & GRN',
          desc: 'Requests convert into vendor RFQs, Purchase Orders, deliveries, GRN receipts, and stock.',
        },
        {
          id: 'payroll',
          num: '04',
          name: 'HR & Reporting',
          desc: 'Attendance syncs to payroll, leave, and clearances while dashboards track total project cost.',
        },
      ],
      networkStrip: {
        label: 'Builtraa Network',
        steps: [
          'Filter by Trade & Sector',
          'Select Company Type',
          'Explore 51 US Regions',
          'Find Your Next Contractor',
        ],
      },
    },

    // NEW INVESTOR SLIDE A1: PRODUCT PROOF (ANNOTATED SCREENSHOTS)
    {
      componentKey: 'SlideA1ProductProof',
      id: 'investor-product-proof',
      sectionTag: 'Product Proof',
      tag: 'INVESTOR • Built Software',
      headline: 'Live software spans project controls, procurement, HR, and hiring.',
      subheadline:
        'Working multi-module product—not a concept deck. Captures reflect Bahrain DEMO DATA and the 51-region US Network.',
    },

    // 05. KEY BENEFITS
    {
      slideNumber: 5,
      id: 'key-benefits',
      sectionTag: '05 / Key Benefits',
      tag: 'INVESTOR • Value & Retention',
      headline: 'Teams gain faster approvals, tighter stock control, and cleaner payroll.',
      subheadline:
        'Combining top-of-funnel contractor discovery with deep daily ERP workflows drives multi-module retention.',
      cards: [
        {
          num: '01',
          title: 'Traceable Approvals',
          desc: 'RFIs, submittals, EOT extensions, and permits stay logged with clear audit trails.',
          slot: 'architects-blueprints',
        },
        {
          num: '02',
          title: 'Controlled Material Spend',
          desc: 'Linked Procurement Queues, POs, GRNs, and Accounts & Bills prevent duplicate orders.',
          slot: 'heavy-equipment',
        },
        {
          num: '03',
          title: 'Unified HR & Compliance',
          desc: 'Attendance, leave, loans, disciplinary logs, and clearance forms feed monthly payroll.',
          slot: 'construction-pm-tablet',
        },
        {
          num: '04',
          title: 'Two-Part Platform Moat',
          desc: 'Builtraa Network feeds contractor discovery while Builtraa ERP powers daily project execution.',
          slot: 'tower-cranes',
        },
      ],
    },

    // 06. WHO IT SERVES
    {
      slideNumber: 6,
      id: 'who-it-serves',
      sectionTag: '06 / Who It Serves',
      tag: 'CORE • Target Users',
      headline: 'Role-based workspaces serve every stakeholder from jobsite to head office.',
      subheadline:
        'Built for GCC labor-and-compliance heavy contractors and US firms sourcing trades across 51 regions.',
      tiles: [
        {
          role: 'General Contractors',
          desc: 'Run daily logs, RFIs, submittals, budgets, contracts, and site teams in one place.',
          slot: 'commercial-building',
        },
        {
          role: 'Project Managers',
          desc: 'Monitor workflow KPIs, EOT extensions, permits, observations, and punch lists.',
          slot: 'construction-pm-tablet',
        },
        {
          role: 'HR & Admin Teams',
          desc: 'Manage employees, attendance, payroll, clearance forms, vehicles, and IT assets.',
          slot: 'engineers-meeting',
        },
        {
          role: 'Procurement & Stores',
          desc: 'Handle procurement queues, RFQs, POs, deliveries, GRNs, vendors, and inventory.',
          slot: 'heavy-equipment',
        },
        {
          role: 'Architects & Consultants',
          desc: 'Collaborate on drawings, CAD tenders, submittals, RFIs, and technical observations.',
          slot: 'architects-blueprints',
        },
        {
          role: 'Clients & Owners',
          desc: 'Track contract values, variations, project progress, and find vetted contractors.',
          slot: 'tower-cranes',
        },
      ],
    },

    // 07. BUSINESS MODEL
    {
      slideNumber: 7,
      id: 'business-model',
      sectionTag: '07 / Business Model',
      tag: 'CORE • [CONFIRM] Pricing',
      headline: 'Builtraa combines recurring ERP subscriptions with marketplace listing revenue.',
      subheadline:
        'Three candidate monetization models currently structured for customer validation—no unverified revenue figures assumed.',
      viewTag: 'Investor View',
      streams: [
        {
          num: '01',
          title: 'Option A: Tiered SaaS Subscriptions',
          desc: 'Recurring monthly or annual plans priced per project, per user, or by company size.',
          validation: '[CONFIRM] Pricing & Tiers',
        },
        {
          num: '02',
          title: 'Option B: Modular Enterprise Licensing',
          desc: 'Core Project ERP license with paid add-ons for full HR/Payroll and Material Management.',
          validation: '[CONFIRM] Package Rates',
        },
        {
          num: '03',
          title: 'Option C: Freemium Directory + Upgrades',
          desc: 'Free contractor profiles on Builtraa Network with paid featured placement and lead tools.',
          validation: '[CONFIRM] Marketplace Tiers',
        },
        {
          num: '04',
          title: 'Implementation & Onboarding Services',
          desc: 'Optional setup for cost codes, employee records, and custom role permissions.',
          validation: '[CONFIRM] Setup Fees',
        },
      ],
      sideCard: {
        title: 'Revenue Strategy [CONFIRM]',
        desc: 'Confirm primary beachhead currency (BHD / USD), target ACV, and gross margin assumptions before investor distribution.',
        metrics: [
          { label: 'Target ACV', value: '[CONFIRM]' },
          { label: 'Gross Margin', value: '[CONFIRM]' },
        ],
      },
    },

    // 08. MARKET AND TRACTION
    {
      slideNumber: 8,
      id: 'proof',
      sectionTag: '08 / Market & Traction',
      tag: 'INVESTOR • Sourced Data & Demo Proof',
      headline: 'A built, multi-module platform targeting digitizing GCC and US construction.',
      subheadline:
        'Product modules are live and demonstrable; market sizing and paying customer metrics require verified data room confirmation.',
      mode: 'investor',
      investor: {
        stats: [
          {
            value: '[CONFIRM TAM]',
            label: 'Total Addressable Market',
            note: 'Sourced GCC & US construction software spend',
          },
          {
            value: '[CONFIRM SAM]',
            label: 'Serviceable Market',
            note: 'Target GCs, consultants & specialty trades',
          },
          {
            value: '[CONFIRM SOM]',
            label: 'Obtainable Market',
            note: 'Initial beachhead region target',
          },
        ],
        tractionPlaceholders: [
          { label: 'Paying Customers', value: '[CONFIRM Count]' },
          { label: 'Current ARR / MRR', value: '[CONFIRM Revenue]' },
          { label: 'Demo Site Value (DEMO DATA)', value: 'BHD 4.3M (Manama)' },
        ],
        points: [
          'DEMO DATA (Bahrain): 21 employees, 21 project sites, BHD 27,162 monthly payroll.',
          'DEMO DATA Project: "Manama Central Cold Storage Facility" (5 RFIs, 11 submittals, 5 tasks).',
          'Builtraa Network: Public contractor directory live across 51 US regions (50 states + DC).',
        ],
      },
    },

    // NEW INVESTOR SLIDE A2: GO-TO-MARKET & ROADMAP
    {
      componentKey: 'SlideA2GtmRoadmap',
      id: 'investor-gtm-roadmap',
      sectionTag: 'Go-to-Market & Roadmap',
      tag: 'INVESTOR • Growth Plan',
      headline: 'We acquire contractors via Network profiles and expand into ERP.',
      subheadline:
        'Combining direct B2B sales with organic subcontractor onboarding and a 3-horizon product roadmap [CONFIRM].',
    },

    // 09. ALTERNATIVES AND COMPETITION
    {
      slideNumber: 9,
      id: 'alternatives',
      sectionTag: '09 / Alternatives',
      tag: 'CORE • Competitive Landscape',
      headline: 'Teams today juggle spreadsheets, WhatsApp, and disconnected point software.',
      subheadline:
        'Named competitor comparisons marked [CONFIRM] until verified feature-by-feature audits are completed.',
      viewTag: 'Competitive Matrix',
      columns: ['B2B Directory', 'Project PM & RFIs', 'Material & GRN', 'HR & Payroll', 'GPS & Site Logs'],
      rows: [
        {
          name: 'Spreadsheets & WhatsApp',
          scores: [false, false, false, false, false],
          tradeoff: 'Zero license cost, but files vanish, approvals stall, and no audit trail exists.',
        },
        {
          name: 'Legacy ERPs [CONFIRM Names]',
          scores: [false, true, true, true, false],
          tradeoff: 'Heavy implementation cost; site teams often avoid complex desktop interfaces.',
        },
        {
          name: 'Point PM Tools [CONFIRM Names]',
          scores: [false, true, false, false, true],
          tradeoff: 'Good for field tasks, but miss HR/payroll, GRNs, and public contractor discovery.',
        },
        {
          name: 'Builtraa (ERP + Network)',
          scores: [true, true, true, true, true],
          tradeoff: 'Connects field PM, procurement/GRN, full HR/payroll, and contractor marketplace.',
          isBuiltraa: true,
        },
      ],
    },

    // 10. TEAM
    {
      slideNumber: 10,
      id: 'team',
      sectionTag: '10 / Team',
      tag: 'INVESTOR • [CONFIRM] Leadership',
      headline: 'Built by domain operators combining construction knowledge with cloud engineering.',
      subheadline:
        'Individual founder names, founding date, and prior track records marked [CONFIRM] for verification.',
      members: [
        {
          role: 'Founder / CEO [CONFIRM]',
          focus: 'Strategy & Market Growth',
          desc: 'Insert verified founder name, years in construction/SaaS, and prior ventures.',
          slot: 'construction-pm-tablet',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Engineering & Product Lead [CONFIRM]',
          focus: 'ERP & Marketplace Architecture',
          desc: 'Leads development of Project, Material, HR, and Builtraa Network modules.',
          slot: 'engineers-meeting',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Construction Ops Advisor [CONFIRM]',
          focus: 'GCC & US Field Compliance',
          desc: 'Guides RFI, submittal, EOT, GRN, and HR clearance workflows.',
          slot: 'architects-blueprints',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Commercial & Sales Lead [CONFIRM]',
          focus: 'Customer Onboarding & Network',
          desc: 'Drives contractor adoption and B2B directory growth across target regions.',
          slot: 'commercial-building',
          badge: '[CONFIRM Bio]',
        },
      ],
      teamNote: '[CONFIRM] Founding date, full-time headcount, and advisor credentials.',
    },

    // NEW INVESTOR SLIDE A3: FINANCIAL MODEL & UNIT ECONOMICS
    {
      componentKey: 'SlideA3Financials',
      id: 'investor-financials',
      sectionTag: 'Financial Model',
      tag: 'INVESTOR • [CONFIRM] Projections',
      headline: 'Recurring SaaS subscriptions drive predictable margins as site usage scales.',
      subheadline:
        'Structured 3-year financial framework and unit economics—all unconfirmed figures marked [CONFIRM].',
    },

    // NEW INVESTOR SLIDE A4: THE ASK & USE OF FUNDS
    {
      componentKey: 'SlideA4TheAsk',
      id: 'investor-the-ask',
      sectionTag: 'The Ask & Use of Funds',
      tag: 'INVESTOR • [CONFIRM] Round',
      headline: 'We are raising capital to scale customer acquisition and product.',
      subheadline:
        'Capital allocation focused on commercializing a built ERP and marketplace platform.',
    },

    // 11. NEXT STEP
    {
      slideNumber: 11,
      id: 'next-step',
      sectionTag: '11 / Next Step',
      tag: 'CORE • Book Demo or Discuss Investment',
      headline: 'Book a live project demo or discuss partnering on growth.',
      subheadline:
        'Review our live product modules in a 30-minute walkthrough or connect regarding our upcoming funding round.',
      mode: 'investor',
      askBox: {
        round: '[CONFIRM Round Stage]',
        target: '[CONFIRM Raise Amount & Terms]',
        useOfFunds: [
          '[CONFIRM] Grow paying ERP customers in target beachhead market',
          '[CONFIRM] Expand Builtraa Network contractor listings and active regions',
          '[CONFIRM] Scale product, onboarding, and regional sales team',
        ],
      },
      primaryCta: {
        badge: 'For Investors',
        title: "Let's Talk Investment",
        desc: 'Discuss our product roadmap, verified traction metrics, target market focus, and funding terms [CONFIRM].',
        cta: "Let's Talk Investment",
        type: 'investor',
      },
      secondaryCta: {
        badge: 'Looking for a Product Walkthrough?',
        title: 'Switch to Sales Deck',
        desc: 'View the customer walkthrough with live screenshots and jobsite workflows.',
        cta: 'View Sales Deck',
      },
    },
  ],

  // ============================================================================
  // TRACK 2: SALES / CUSTOMER DECK (11 SLIDES)
  // ============================================================================
  sales: [
    // 01. TITLE
    {
      slideNumber: 1,
      id: 'title',
      sectionTag: '01 / Title: Builtraa',
      tag: 'Product & Sales Overview',
      headline: 'One platform for construction projects, materials, workforce, and hiring.',
      oneliner:
        'Run daily site logs, RFIs, procurement, and HR payroll in Builtraa ERP—and find vetted contractors on Builtraa Network.',
      heroSlot: 'engineer-white-hero',
      heroDesc: 'Construction engineer holding hard hat',
      heroBadge: 'CORE • For Construction Teams',
      heroCaption: 'Builtraa ERP + Builtraa Network',
    },

    // 02. THE PROBLEM
    {
      slideNumber: 2,
      id: 'problem',
      sectionTag: '02 / The Problem',
      tag: 'CORE • Daily Site Challenges',
      headline: 'Construction teams lose time when site, store, and HR disconnect.',
      subheadline:
        'When field engineers, storekeepers, and HR use separate tools, approvals stall and managers lose visibility.',
      cards: [
        {
          num: '01',
          metric: 'Inbox Bottlenecks',
          title: 'RFIs & Submittals Get Buried',
          desc: 'Site questions, submittals, and transmittals stall in long email chains.',
        },
        {
          num: '02',
          metric: 'Material Blind Spots',
          title: 'Site Requests Miss Warehouse Stock',
          desc: 'Material requests, vendor RFQs, Purchase Orders, and GRNs live in separate sheets.',
        },
        {
          num: '03',
          metric: 'Payroll Delays',
          title: 'Attendance & HR Take Too Long',
          desc: 'Paper attendance, leave forms, and employee clearances slow down monthly payroll.',
        },
        {
          num: '04',
          metric: 'Slow Sourcing',
          title: 'Finding Trades Takes Phone Calls',
          desc: 'Sourcing architects, engineers, and contractors across regions lacks one clear directory.',
        },
      ],
      footnote: 'Designed for general contractors, project managers, HR, procurement, and consultants.',
    },

    // 03. THE SOLUTION
    {
      slideNumber: 3,
      id: 'solution',
      sectionTag: '03 / The Solution',
      tag: 'CORE • One Connected System',
      headline: 'Builtraa unites project delivery, materials, HR, and contractor discovery.',
      subheadline:
        'Manage jobsites and back-office operations in Builtraa ERP with role-based permissions and global search (Ctrl+K).',
      heroSlot: 'construction-pm-tablet',
      isProductMockup: false,
      callouts: [
        {
          num: '01',
          title: 'Project Controls',
          desc: 'Daily Log, Schedule, Tasks, Documents, RFIs, Submittals, Transmittals, and Punch List.',
        },
        {
          num: '02',
          title: 'Material & Asset Control',
          desc: 'Procurement Queue, RFQs, Purchase Orders, Deliveries, GRN Receipts, and Inventory.',
        },
        {
          num: '03',
          title: 'HR & Administration',
          desc: 'Employees, Attendance, Leave, Payroll, Loans, Clearance Forms, Vehicles, and IT Assets.',
        },
        {
          num: '04',
          title: 'Builtraa Network',
          desc: 'Public directory to filter trades, company types, sectors, and 51 US regions.',
        },
      ],
      stats: [
        { label: 'Global Search', value: 'Ctrl + K', confirmed: true },
        { label: 'Access Control', value: 'Role-Based', confirmed: true },
        { label: 'Site Verification', value: 'GPS & Weather', confirmed: true },
      ],
    },

    // 04. HOW IT WORKS
    {
      slideNumber: 4,
      id: 'how-it-works',
      sectionTag: '04 / How It Works',
      tag: 'CORE • 4-Step Workflow',
      headline: 'One connected workflow takes projects from site request to payroll.',
      subheadline:
        'Keep site engineers, procurement officers, HR, and project managers working from the same live records.',
      nodes: [
        {
          id: 'site',
          num: '01',
          name: 'Log Site & Requests',
          desc: 'Field teams record Daily Logs, live weather, GPS boundaries, RFIs, and Material Requests.',
        },
        {
          id: 'approve',
          num: '02',
          name: 'Route Approvals',
          desc: 'Managers review Submittals, Transmittals, EOT Extensions, and Permits with full audit trails.',
        },
        {
          id: 'procure',
          num: '03',
          name: 'Order & Receive Stock',
          desc: 'Procurement sends RFQs, issues Purchase Orders, tracks deliveries, and logs GRNs.',
        },
        {
          id: 'payroll',
          num: '04',
          name: 'Sync Payroll & Report',
          desc: 'Site attendance feeds HR Payroll while dashboards track contract, variation, and total value.',
        },
      ],
      networkStrip: {
        label: 'Need a Contractor?',
        steps: [
          'Pick Trade & Sector',
          'Filter Company Type',
          'Check 51 US Regions Map',
          'Find Your Next Contractor',
        ],
      },
    },

    // NEW SALES SLIDE B1: PROJECT & PROCUREMENT WALKTHROUGH
    {
      componentKey: 'SlideB1ProjectProcurement',
      id: 'sales-project-procurement',
      sectionTag: 'Project & Material Walkthrough',
      tag: 'CUSTOMER • Core ERP',
      headline: 'Keep daily logs, RFIs, materials, and GRNs on one screen.',
    },

    // NEW SALES SLIDE B2: HR, ADMIN & BUILTRAA NETWORK WALKTHROUGH
    {
      componentKey: 'SlideB2HrNetwork',
      id: 'sales-hr-network',
      sectionTag: 'HR, Admin & Network',
      tag: 'CUSTOMER • Workforce & Hiring',
      headline: 'Automate HR payroll internally and source contractors publicly.',
    },

    // 05. KEY BENEFITS
    {
      slideNumber: 5,
      id: 'key-benefits',
      sectionTag: '05 / Key Benefits',
      tag: 'CUSTOMER • Practical Outcomes',
      headline: 'Teams gain faster approvals, tighter stock control, and cleaner payroll.',
      subheadline:
        'Built to give office and jobsite teams clear accountability without juggling separate spreadsheets.',
      cards: [
        {
          num: '01',
          title: 'Faster Project Approvals',
          desc: 'Track RFIs, submittals, transmittals, and EOT extensions with clear audit trails.',
          slot: 'architects-blueprints',
        },
        {
          num: '02',
          title: 'Tighter Material Control',
          desc: 'Link Material Requests to RFQs, POs, GRN receipts, inventory, and Accounts & Bills.',
          slot: 'heavy-equipment',
        },
        {
          num: '03',
          title: 'Cleaner Monthly Payroll',
          desc: 'Connect daily attendance, leave, loans, and salary increments directly to payroll.',
          slot: 'construction-pm-tablet',
        },
        {
          num: '04',
          title: 'Clear Financial Context',
          desc: 'View contract value, variations, total value, and cost codes on one project dashboard.',
          slot: 'commercial-building',
        },
      ],
    },

    // 06. WHO IT SERVES
    {
      slideNumber: 6,
      id: 'who-it-serves',
      sectionTag: '06 / Who It Serves',
      tag: 'CORE • Built for Every Role',
      headline: 'Role-based workspaces serve every stakeholder from jobsite to head office.',
      subheadline:
        'Super Admins configure permissions so each team member—including Employee View—sees only what they need.',
      tiles: [
        {
          role: 'Contractors',
          desc: 'Run Daily Logs, Tasks, Cost Codes, Contracts, Vehicles, and IT Assets in one place.',
          slot: 'commercial-building',
        },
        {
          role: 'Project Managers',
          desc: 'Track Workflow KPIs, Progress, EOT Extensions, Permits, Observations, and Punch Lists.',
          slot: 'construction-pm-tablet',
        },
        {
          role: 'HR & Admin',
          desc: 'Manage Employees, Attendance, Leave, Payroll, Loans, Clearance Forms, and Audit Logs.',
          slot: 'engineers-meeting',
        },
        {
          role: 'Procurement Teams',
          desc: 'Control Procurement Queue, RFQs, Purchase Orders, Deliveries, GRNs, and Vendors.',
          slot: 'heavy-equipment',
        },
        {
          role: 'Consultants',
          desc: 'Review RFIs, Submittals, CAD Tenders, Documents, and site Observations.',
          slot: 'architects-blueprints',
        },
        {
          role: 'Clients & Owners',
          desc: 'Monitor project progress, variations, and source contractors on Builtraa Network.',
          slot: 'tower-cranes',
        },
      ],
    },

    // 07. BUSINESS MODEL
    {
      slideNumber: 7,
      id: 'business-model',
      sectionTag: '07 / Business Model',
      tag: 'CORE • [CONFIRM] Plans',
      headline: 'Builtraa combines recurring ERP subscriptions with marketplace listing revenue.',
      subheadline:
        'Flexible commercial options currently being finalized—[CONFIRM] final pricing with our team during your demo.',
      viewTag: 'Customer Plans',
      streams: [
        {
          num: '01',
          title: 'Option A: Tiered SaaS Plans',
          desc: 'Monthly or annual subscription scaled by active projects, users, or company tier.',
          validation: '[CONFIRM] Plan Rates',
        },
        {
          num: '02',
          title: 'Option B: Modular ERP Suite',
          desc: 'Start with Project Controls and add Material Management or HR & Payroll as needed.',
          validation: '[CONFIRM] Module Pricing',
        },
        {
          num: '03',
          title: 'Option C: Builtraa Network Access',
          desc: 'List your company profile or search trades across 51 US regions with optional upgrades.',
          validation: '[CONFIRM] Listing Tiers',
        },
        {
          num: '04',
          title: 'Guided Project Onboarding',
          desc: 'Configure cost codes, user roles, and sample workflows for your first active site.',
          validation: '[CONFIRM] Onboarding Scope',
        },
      ],
      sideCard: {
        title: 'Tailored to Your Team',
        desc: 'We walk through your exact project count, HR needs, and procurement workflow before recommending a plan.',
        metrics: [
          { label: 'Live Demo', value: '30 Minutes' },
          { label: 'Final Pricing', value: '[CONFIRM]' },
        ],
      },
    },

    // 08. PRODUCT PROOF
    {
      slideNumber: 8,
      id: 'proof',
      sectionTag: '08 / Product Proof',
      tag: 'CUSTOMER • Live Screenshots (With DEMO DATA)',
      headline: 'Live software built for real projects, procurement, HR, and hiring.',
      subheadline:
        'Actual captures from Builtraa ERP & Network. Metrics shown in captures reflect our Bahrain DEMO DATA environment.',
      mode: 'sales',
      sales: {
        screens: [
          {
            slot: 'project-dashboard',
            label: 'Project Dashboard (DEMO DATA)',
            desc: 'Manama Central Cold Storage Facility (BHD 4.3M): GPS boundary, live weather, 5 RFIs, 11 submittals, 5 tasks.',
          },
          {
            slot: 'procurement',
            label: 'Material & Procurement Queue',
            desc: 'Track Procurement Queue, vendor RFQs, Purchase Orders, Deliveries, Material Master, and GRN Receipts.',
          },
          {
            slot: 'hr-dashboard',
            label: 'HR & Payroll Suite (DEMO DATA)',
            desc: 'Bahrain demo company: 21 employees, 21 project sites, BHD 27,162 monthly payroll, Attendance, Leave & Loans.',
          },
          {
            slot: 'directory',
            label: 'Builtraa Network Marketplace',
            desc: '"Find Your Next Contractor" — filter 4 trades, 4 company types, 4 market sectors, and 51 US regions.',
          },
        ],
      },
    },

    // NEW SALES SLIDE B3: REAL USE CASE (DEMO DATA) & SECURITY / RBAC
    {
      componentKey: 'SlideB3UseCaseSecurity',
      id: 'sales-use-case-security',
      sectionTag: 'Use Case & Security',
      tag: 'CUSTOMER • DEMO DATA + RBAC',
      headline: 'See how 21 sites run securely with role-based access control.',
      subheadline:
        'Modeled on a Bahrain contractor (DEMO DATA) with enterprise permissions protecting sensitive payroll and budgets.',
    },

    // 09. ALTERNATIVES AND COMPETITION
    {
      slideNumber: 9,
      id: 'alternatives',
      sectionTag: '09 / Alternatives',
      tag: 'CORE • Today vs. Builtraa',
      headline: 'Teams today juggle spreadsheets, WhatsApp, and disconnected point software.',
      subheadline:
        'See how Builtraa replaces fragmented tools. Named external competitors marked [CONFIRM].',
      viewTag: 'Before & After',
      columns: ['B2B Directory', 'Project PM & RFIs', 'Material & GRN', 'HR & Payroll', 'GPS & Site Logs'],
      rows: [
        {
          name: 'Spreadsheets & WhatsApp',
          scores: [false, false, false, false, false],
          tradeoff: 'Free to start, but approvals get lost and teams waste hours reconciling files.',
        },
        {
          name: 'Legacy ERPs [CONFIRM Names]',
          scores: [false, true, true, true, false],
          tradeoff: 'Complex setup and rigid screens that site engineers often avoid using.',
        },
        {
          name: 'Point PM Tools [CONFIRM Names]',
          scores: [false, true, false, false, true],
          tradeoff: 'Helpful for field tasks, but leave procurement, GRN, and HR in separate apps.',
        },
        {
          name: 'Builtraa (ERP + Network)',
          scores: [true, true, true, true, true],
          tradeoff: 'One login for Daily Logs, RFIs, Procurement/GRN, HR/Payroll, and Contractor Hiring.',
          isBuiltraa: true,
        },
      ],
    },

    // 10. TEAM
    {
      slideNumber: 10,
      id: 'team',
      sectionTag: '10 / Team',
      tag: 'CUSTOMER • [CONFIRM] Support & Domain',
      headline: 'Built by domain operators combining construction knowledge with cloud engineering.',
      subheadline:
        'Backed by product, engineering, and construction workflow specialists [CONFIRM team bios].',
      members: [
        {
          role: 'Leadership [CONFIRM]',
          focus: 'Construction Tech Vision',
          desc: 'Dedicated to building practical tools for contractors, PMs, HR, and procurement.',
          slot: 'construction-pm-tablet',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Product & Engineering [CONFIRM]',
          focus: 'Cloud ERP & Marketplace',
          desc: 'Delivers role-based access, Ctrl+K search, KPI customization, and live updates.',
          slot: 'engineers-meeting',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Construction Ops [CONFIRM]',
          focus: 'GCC & US Workflows',
          desc: 'Aligns RFIs, submittals, EOTs, GRNs, and HR clearances to real site standards.',
          slot: 'architects-blueprints',
          badge: '[CONFIRM Bio]',
        },
        {
          role: 'Onboarding & Success [CONFIRM]',
          focus: 'Guided Team Rollout',
          desc: 'Helps configure cost codes, projects, and user roles for your team.',
          slot: 'commercial-building',
          badge: '[CONFIRM Bio]',
        },
      ],
      teamNote: '[CONFIRM] Verified team names, bios, and regional support hours.',
    },

    // NEW SALES SLIDE B4: IMPLEMENTATION, ONBOARDING & FAQ
    {
      componentKey: 'SlideB4OnboardingFaq',
      id: 'sales-onboarding-faq',
      sectionTag: 'Onboarding & FAQ',
      tag: 'CUSTOMER • Smooth Rollout',
      headline: 'Go live without disrupting active jobsites—answers to key questions.',
    },

    // 11. NEXT STEP
    {
      slideNumber: 11,
      id: 'next-step',
      sectionTag: '11 / Next Step',
      tag: 'CORE • Book Demo or Discuss Investment',
      headline: 'Book a live project demo or discuss partnering on growth.',
      subheadline:
        'See Builtraa ERP and Builtraa Network in action with a personalized 30-minute walkthrough.',
      mode: 'sales',
      stepsToStart: [
        {
          num: '01',
          title: 'Book a 30-Min Live Demo',
          desc: 'Walk through Project Controls, Procurement/GRN, HR/Payroll, and Builtraa Network.',
        },
        {
          num: '02',
          title: 'Confirm Your Scope [CONFIRM]',
          desc: 'Review your active sites, user roles, and preferred pricing structure.',
        },
        {
          num: '03',
          title: 'Pilot Project Setup [CONFIRM]',
          desc: 'Launch on a live project with cost codes, GPS boundary, and team permissions.',
        },
      ],
      primaryCta: {
        badge: 'For Construction Companies & Contractors',
        title: 'Book a Demo',
        desc: 'Schedule a live walkthrough of our Project Dashboard, Material Management, HR Suite, and Contractor Network.',
        cta: 'Book a Demo',
        type: 'product',
      },
      secondaryCta: {
        badge: 'Evaluating as an Investor?',
        title: "Let's Talk Investment",
        desc: 'Switch to the Investor Deck for market placeholders, business model options, and ask.',
        cta: 'View Investor Deck',
      },
    },
  ],
};

// Backward-compatible export
export const SLIDES_DATA = DECK_CONTENT.sales;

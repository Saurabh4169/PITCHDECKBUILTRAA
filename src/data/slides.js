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
      headline: 'Construction runs on high budgets, yet daily operations stay disconnected.',
      subheadline:
        'Field engineers, storekeepers, HR, and executives work in separate tools—causing delays, cost overruns, and poor visibility.',
      cards: [
        {
          num: '01',
          metric: 'Siloed Software',
          title: 'Projects Run on Disconnected Tools',
          desc: 'Firms stitch together email, WhatsApp, and Excel—creating costly data silos across every jobsite.',
        },
        {
          num: '02',
          metric: 'Margin Leakage',
          title: 'Poor Visibility Erodes Project Profits',
          desc: 'Delayed daily logs, untracked site tasks, and late approvals hide schedule and budget risks.',
        },
        {
          num: '03',
          metric: 'Supply-Chain Friction',
          title: 'Procurement Lacks End-to-End Control',
          desc: 'Site material requests rarely connect cleanly to vendor RFQs, Purchase Orders, and delivery receipts.',
        },
        {
          num: '04',
          metric: 'Workforce Complexity',
          title: 'HR and Payroll Remain Manual',
          desc: 'Managing site attendance, leave, employee loans, and clearances on paper wastes administrative hours.',
        },
        {
          num: '05',
          metric: 'Legacy ERP Failure',
          title: 'Heavy Software Fails Field Adoption',
          desc: 'Traditional ERPs are expensive and rigid, pushing site engineers and foremen back to chat apps.',
        },
        {
          num: '06',
          metric: 'Fragmented Hiring',
          title: 'No Unified B2B Trade Marketplace',
          desc: 'Owners and general contractors lack one verified network to source contractors by trade and region.',
        },
      ],
      footnote: 'Structural industry challenges observed across GCC and US commercial construction.',
    },

    // 03. THE SOLUTION
    {
      slideNumber: 3,
      id: 'solution',
      sectionTag: '03 / The Solution',
      tag: 'CORE • 52 Built ERP Modules + Network',
      headline: 'One connected platform for projects, materials, HR, and contractor hiring.',
      subheadline:
        'Builtraa replaces disconnected spreadsheets with 52 live ERP modules and a public contractor marketplace—protected by 17-role RBAC and instant Ctrl+K search.',
      heroSlot: 'builtraa_mockup_transparent_4x',
      isProductMockup: true,
      callouts: [
        {
          num: '01',
          badge: '14 Project Tools',
          title: 'Project Controls & Gantt Schedule',
          desc: 'WBS Gantt schedules (Import/Export), Tasks, Documents, RFIs with overdue tracking, Submittals, and Punch Lists.',
        },
        {
          num: '02',
          badge: '13 Log Trackers',
          title: '13-Part Daily Site Logs',
          desc: 'Capture manpower, equipment, weather, safety & quality observations, delays, deliveries, and labour overtime.',
        },
        {
          num: '03',
          badge: 'Live Cost Control',
          title: 'Division Budgets & Variance',
          desc: 'Track Original vs. Revised Budgets, Committed & Direct Costs, Pending Exposure, Snapshots, and Budget Lock.',
        },
        {
          num: '04',
          badge: '13 Supply Modules',
          title: 'Material & GRN Supply Chain',
          desc: 'PM-approved Material Requests, Procurement Queue, Vendor RFQs, POs, Deliveries, GRNs, Inventory, and Bills.',
        },
        {
          num: '05',
          badge: '17 HR Modules',
          title: 'HR, Passports & Payroll Suite',
          desc: 'Site-wise attendance, Passport IN/OUT & <30-day visa alerts, 3-tier leave, clearance forms, and payroll.',
        },
        {
          num: '06',
          badge: '8 Admin + Network',
          title: 'Admin, CAD Viewer & Network',
          desc: 'Cost Codes, Tenders & CAD Viewer, Vehicles, IT Assets—plus 51-region US contractor discovery.',
        },
      ],
      stats: [
        { label: 'ERP Modules (8+17+13+14)', value: '52 Modules', confirmed: true },
        { label: 'Daily Site Log Trackers', value: '13 Trackers', confirmed: true },
        { label: 'Global Search & Access', value: 'Ctrl+K • 17 Roles', confirmed: true },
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

    // NEW INVESTOR SLIDE A1: PRODUCT PROOF (CLEAN PRACTICAL FLOWS, NO DEMO DATA)
    {
      componentKey: 'SlideA1ProductProof',
      id: 'investor-product-proof',
      sectionTag: 'Product Proof',
      tag: 'INVESTOR • Built Platform',
      headline: 'Live software spans project controls, procurement, HR, and hiring.',
      subheadline:
        'Click any pillar below to see how Builtraa connects daily jobsite work, materials, HR, and contractor discovery.',
    },

    // 05. KEY BENEFITS
    {
      slideNumber: 5,
      id: 'key-benefits',
      sectionTag: '05 / Key Benefits',
      tag: 'INVESTOR • Value & Retention',
      headline: 'Six operational outcomes driving adoption, retention, and expansion.',
      subheadline:
        'Every workflow connects field actions to financial and HR control—creating multi-module stickiness across projects.',
      cards: [
        {
          num: '01',
          title: 'Traceable Project Approvals',
          desc: 'RFIs (Avg. Age & Overdue), Submittals, and EOT extensions stay logged with audit trails.',
          flow: [
            { step: 'Trigger', label: 'Site RFI / Submittal', detail: 'Logged with priority & due date' },
            { step: 'Process', label: 'Routed Ownership', detail: 'Avg. age & overdue tracking' },
            { step: 'Outcome', label: 'Zero Lost Approvals', detail: 'Full audit trail for disputes' },
          ],
        },
        {
          num: '02',
          title: 'Controlled Material Spend',
          desc: 'Linked Material Requests, PM queues, RFQs, POs, and GRNs stop duplicate orders.',
          flow: [
            { step: 'Trigger', label: 'Site Material Request', detail: 'Site-coded item requisition' },
            { step: 'Process', label: 'PM Queue → RFQ → PO', detail: 'Vendor quote comparison' },
            { step: 'Outcome', label: 'Verified GRN & Stock', detail: 'Synced to Accounts & Bills' },
          ],
        },
        {
          num: '03',
          title: 'Unified HR & Compliance',
          desc: 'Attendance, Passport IN/OUT, 30-day visa alerts, and clearances feed payroll.',
          flow: [
            { step: 'Trigger', label: 'Daily Site Attendance', detail: 'Automated 10:30 AM cutoff' },
            { step: 'Process', label: 'Leave, Loans & Visas', detail: 'Multi-tier approvals & alerts' },
            { step: 'Outcome', label: 'Clean Monthly Payroll', detail: 'Clearance & audit ready' },
          ],
        },
        {
          num: '04',
          title: 'Real-Time Budget Variance',
          desc: 'Track Original vs. Revised Budgets, Committed & Direct Costs, and Budget Lock.',
          flow: [
            { step: 'Trigger', label: 'Division Cost Codes', detail: 'Labor, Material, Equipment' },
            { step: 'Process', label: 'Exposure & Changes', detail: 'Snapshots & forecasting' },
            { step: 'Outcome', label: 'Protected Margins', detail: 'Budget Lock & variance view' },
          ],
        },
        {
          num: '05',
          title: '13-Part Site Accountability',
          desc: 'Daily Logs track weather, manpower, equipment, safety, quality, and delays.',
          flow: [
            { step: 'Trigger', label: '13 Daily Log Modules', detail: 'GPS boundary & weather' },
            { step: 'Process', label: 'Safety & Quality NCRs', detail: 'Punch list & overtime logs' },
            { step: 'Outcome', label: 'Executive Visibility', detail: 'Live site-to-office sync' },
          ],
        },
        {
          num: '06',
          title: 'Two-Part Platform Moat',
          desc: 'Builtraa Network drives contractor discovery while ERP locks in daily execution.',
          flow: [
            { step: 'Trigger', label: '51-Region US Network', detail: 'Filter trades, types & sectors' },
            { step: 'Process', label: 'Tenders & CAD Viewer', detail: 'Super Admin RBAC & Ctrl+K' },
            { step: 'Outcome', label: 'Compounding Retention', detail: 'Discovery + ERP in one' },
          ],
        },
      ],
    },

    // 06. WHO IT SERVES (8 VERIFIED ROLES MATCHING SALES DECK)
    {
      slideNumber: 6,
      id: 'who-it-serves',
      sectionTag: '06 / Who It Serves',
      tag: 'CORE • All 17 Roles + Partners',
      headline: 'Dedicated tools for every role—from site foremen to managing directors.',
      subheadline:
        'Builtraa’s 17 built-in roles ensure each team member gets the exact workflows they need without clutter.',
      tiles: [
        {
          role: 'Project Directors & Managers',
          rolesTag: 'Executive & PM',
          desc: 'Track Workflow KPIs, WBS Gantt schedules, EOT extensions, permits, budgets, and final sign-offs.',
        },
        {
          role: 'Site Engineers & Supervisors',
          rolesTag: 'Field Ops',
          desc: 'Submit 13-part Daily Logs, tasks, RFIs, Material Requests, and GPS-geofenced site updates.',
        },
        {
          role: 'Safety & Quality Surveyors',
          rolesTag: 'HSE & QS',
          desc: 'Log safety & quality observations, inspections, punch lists, cost estimation, and variance.',
        },
        {
          role: 'Document Controllers',
          rolesTag: 'Docs & CAD',
          desc: 'Manage project documents, submittals, transmittals, and DWG/DXF drawing revision comparisons.',
        },
        {
          role: 'Purchase Managers & Store Keepers',
          rolesTag: 'Supply Chain',
          desc: 'Process Procurement Queues, vendor RFQs, POs, deliveries, GRN receipts, and site inventory.',
        },
        {
          role: 'HR & Admin Teams',
          rolesTag: 'People & Assets',
          desc: 'Run attendance, 3-tier leave, <30-day visa alerts, clearances, fleet vehicles, and IT assets.',
        },
        {
          role: 'Accounts & Accountants',
          rolesTag: 'Finance',
          desc: 'Reconcile monthly payroll, employee loans, leave salary, vendor bills, and 11-division cost codes.',
        },
        {
          role: 'Owners, Architects & Consultants',
          rolesTag: 'External',
          desc: 'Monitor contract values, variations, and source vetted contractors across 51 US regions.',
        },
      ],
    },

    // 07. BUSINESS MODEL (CLEAN QUALITATIVE INVESTOR MONETIZATION)
    {
      slideNumber: 7,
      id: 'business-model',
      sectionTag: '07 / Business Model',
      tag: 'INVESTOR • Dual-Engine Revenue',
      headline: 'Builtraa combines recurring ERP subscriptions with marketplace revenue.',
      subheadline:
        'A scalable monetization strategy pairing predictable B2B SaaS contracts with high-upside commercial directory tiers.',
      viewTag: 'Investor View',
      hideConfirmNote: true,
      streams: [
        {
          num: '01',
          title: 'Tiered SaaS Subscriptions',
          desc: 'Predictable monthly or annual recurring plans scaled by active project sites, user seats, or company tier.',
          badge: 'Recurring SaaS',
        },
        {
          num: '02',
          title: 'Modular Enterprise Licensing',
          desc: 'Expand core Project ERP accounts into company-wide Material Management, GRN, and full HR/Payroll suites.',
          badge: 'Expansion ACV',
        },
        {
          num: '03',
          title: 'Builtraa Network Premium Tiers',
          desc: 'Free contractor profiles drive directory volume; paid tiers unlock priority placement and verified badges.',
          badge: 'Marketplace',
        },
        {
          num: '04',
          title: 'Guided Enterprise Onboarding',
          desc: 'Structured setup for 11-division cost codes, 17-role permissions, and multi-site rollouts.',
          badge: 'Services',
        },
      ],
      sideCard: {
        title: 'Capital-Efficient Growth',
        desc: 'Builtraa Network acts as a low-CAC acquisition funnel into high-retention, multi-module ERP contracts.',
        metrics: [
          { label: 'Revenue Model', value: 'Recurring SaaS' },
          { label: 'Expansion Path', value: 'Multi-Module' },
        ],
      },
    },

    // 08. MARKET AND TRACTION (CLEAN QUALITATIVE INVESTOR VIEW)
    {
      slideNumber: 8,
      id: 'proof',
      sectionTag: '08 / Market & Traction',
      tag: 'INVESTOR • Market Opportunity',
      headline: 'A built, 52-module platform targeting digitizing GCC and US construction.',
      subheadline:
        'Construction is a massive global sector still moving off spreadsheets and chat apps onto unified cloud platforms.',
      mode: 'investor',
      investor: {
        stats: [
          {
            value: 'Global Shift',
            label: 'Total Market Tailwind',
            note: 'Rapid cloud adoption across construction',
          },
          {
            value: 'GCC + US Focus',
            label: 'Target Beachhead',
            note: 'Mid-market GCs, trades & developers',
          },
          {
            value: '52 Modules',
            label: 'Platform Readiness',
            note: 'Live ERP + 51-region US Network built',
          },
        ],
        tractionPlaceholders: [
          { label: 'Product Status', value: 'Built & Live' },
          { label: 'Core Coverage', value: '52 ERP Modules' },
          { label: 'Marketplace Map', value: '51 US Regions' },
        ],
        points: [
          'Complete product built across Project Controls, Material/GRN, HR/Payroll, and CAD Viewer.',
          'Strong secular tailwinds: contractors replacing paper logs and WhatsApp with mobile/web tools.',
          'Detailed market sizing and commercial metrics available inside the Investor Data Room.',
        ],
      },
    },

    // NEW INVESTOR SLIDE A2: GO-TO-MARKET & ROADMAP
    {
      componentKey: 'SlideA2GtmRoadmap',
      id: 'investor-gtm-roadmap',
      sectionTag: 'Go-to-Market & Roadmap',
      tag: 'INVESTOR • Growth Strategy',
      headline: 'We acquire contractors via Network profiles and expand into ERP.',
      subheadline:
        'Combining direct B2B sales with organic subcontractor onboarding and a clear 3-stage product roadmap.',
    },

    // 09. ALTERNATIVES AND COMPETITION
    {
      slideNumber: 9,
      id: 'alternatives',
      sectionTag: '09 / Alternatives',
      tag: 'CORE • Competitive Landscape',
      headline: 'Teams today juggle spreadsheets, WhatsApp, and disconnected point software.',
      subheadline:
        'Existing tools solve only one piece of the puzzle—none connect public contractor discovery with full ERP execution.',
      viewTag: 'Competitive Matrix',
      columns: ['B2B Directory', 'Project PM & RFIs', 'Material & GRN', 'HR & Payroll', 'GPS & CAD Tools'],
      rows: [
        {
          name: 'Spreadsheets & WhatsApp',
          scores: [false, false, false, false, false],
          tradeoff: 'Zero license cost, but files vanish, approvals stall, and no audit trail exists.',
        },
        {
          name: 'Legacy Enterprise ERPs',
          scores: [false, true, true, true, false],
          tradeoff: 'Heavy implementation cost; site teams often avoid complex desktop interfaces.',
        },
        {
          name: 'Single-Point Field Apps',
          scores: [false, true, false, false, true],
          tradeoff: 'Good for field tasks, but miss HR/payroll, GRNs, and public contractor discovery.',
        },
        {
          name: 'Builtraa (ERP + Network)',
          scores: [true, true, true, true, true],
          tradeoff: 'Connects field PM, procurement/GRN, full HR/payroll, CAD Viewer, and contractor marketplace.',
          isBuiltraa: true,
        },
      ],
    },

    // 10. TEAM
    {
      slideNumber: 10,
      id: 'team',
      sectionTag: '10 / Team',
      tag: 'INVESTOR • Leadership & Domain',
      headline: 'Built by domain operators combining construction knowledge with cloud engineering.',
      subheadline:
        'A focused leadership team uniting hands-on jobsite operations with scalable SaaS product delivery.',
      members: [
        {
          role: 'Founder & Executive Leadership',
          focus: 'Strategy & Market Growth',
          desc: 'Drives company vision, investor relations, and strategic commercial partnerships.',
          slot: 'construction-pm-tablet',
          badge: 'Data Room Bio',
        },
        {
          role: 'Product & Cloud Engineering',
          focus: '52-Module ERP & Network',
          desc: 'Architected Builtraa’s Project, Material, HR, CAD Viewer, and Network systems.',
          slot: 'engineers-meeting',
          badge: 'Core Engineering',
        },
        {
          role: 'Construction Operations',
          focus: 'GCC & US Field Workflows',
          desc: 'Aligns RFIs, submittals, EOTs, GRNs, and HR clearances to real site standards.',
          slot: 'architects-blueprints',
          badge: 'Domain Expertise',
        },
        {
          role: 'Commercial & Growth',
          focus: 'Contractor Onboarding & Scale',
          desc: 'Leads B2B customer acquisition, onboarding, and regional marketplace liquidity.',
          slot: 'commercial-building',
          badge: 'GTM Execution',
        },
      ],
      teamNote: 'Full executive biographies, credentials, and advisory board profiles available in the Investor Data Room.',
    },

    // NEW INVESTOR SLIDE A3: FINANCIAL MODEL & UNIT ECONOMICS
    {
      componentKey: 'SlideA3Financials',
      id: 'investor-financials',
      sectionTag: 'Financial Model',
      tag: 'INVESTOR • Unit Economics',
      headline: 'Recurring SaaS subscriptions drive strong margins as site usage scales.',
      subheadline:
        'Built on a capital-efficient cloud architecture where each new site and module compounds account value.',
    },

    // NEW INVESTOR SLIDE A4: THE ASK & USE OF FUNDS
    {
      componentKey: 'SlideA4TheAsk',
      id: 'investor-the-ask',
      sectionTag: 'The Ask & Use of Funds',
      tag: 'INVESTOR • Capital Partnership',
      headline: 'Partnering with investors to scale a built construction platform.',
      subheadline:
        'Capital goes directly into commercializing a finished 52-module ERP and 51-region marketplace.',
    },

    // 11. NEXT STEP
    {
      slideNumber: 11,
      id: 'next-step',
      sectionTag: '11 / Next Step',
      tag: 'CORE • Book Demo or Discuss Investment',
      headline: 'Discuss partnering on growth or see the live platform.',
      subheadline:
        'Review our live 52-module product in a 30-minute walkthrough or connect to access the Investor Data Room.',
      mode: 'investor',
      askBox: {
        round: 'Seed / Strategic Growth Round',
        target: 'Terms & Allocation in Data Room',
        useOfFunds: [
          'Grow paying ERP customers across priority commercial markets',
          'Expand Builtraa Network contractor listings and regional density',
          'Scale mobile field engineering and customer onboarding',
        ],
      },
      primaryCta: {
        badge: 'For Investors',
        title: "Let's Talk Investment",
        desc: 'Schedule a founder briefing to inspect the live platform, financial model, and growth roadmap.',
        cta: "Let's Talk Investment",
        type: 'investor',
      },
      secondaryCta: {
        badge: 'Looking for a Product Walkthrough?',
        title: 'Switch to Sales Deck',
        desc: 'View the customer walkthrough covering daily workflows and jobsite benefits.',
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
      tag: 'CORE • Daily Jobsite Challenges',
      headline: 'Why construction teams lose time, money, and visibility every week.',
      subheadline:
        'When your site team, warehouse, HR, and contractors use separate tools, small delays quickly turn into expensive project bottlenecks.',
      cards: [
        {
          num: '01',
          metric: 'Slow Approvals',
          title: 'Drawings and Questions Wait in Email',
          desc: 'RFIs, submittals, and approvals sit unread in long email threads while crews wait on site.',
        },
        {
          num: '02',
          metric: 'Missing Site Updates',
          title: 'Paper Logs and WhatsApp Hide Delays',
          desc: 'Handwritten daily reports and scattered chat messages make it hard to track real site progress.',
        },
        {
          num: '03',
          metric: 'Material & Stock Leaks',
          title: 'Site Orders Don’t Match Store Stock',
          desc: 'Material requests, vendor quotes, Purchase Orders, and delivery receipts live in separate spreadsheets.',
        },
        {
          num: '04',
          metric: 'Payroll Delays',
          title: 'Manual Attendance Slows Down Payroll',
          desc: 'Paper attendance sheets, leave forms, and employee clearances take days to check every month.',
        },
        {
          num: '05',
          metric: 'Unclear Budgets & Assets',
          title: 'Costs, Vehicles, and Equipment Slip',
          desc: 'Variations, schedule extensions, fleet vehicles, and site tools are tracked across disconnected files.',
        },
        {
          num: '06',
          metric: 'Slow Contractor Hiring',
          title: 'Finding Reliable Trades Takes Weeks',
          desc: 'General contractors and owners still rely on phone calls and referrals to find vetted subcontractors.',
        },
      ],
      footnote: 'Built to solve everyday coordination challenges for contractors, project managers, HR, and procurement.',
    },

    // 03. THE SOLUTION
    {
      slideNumber: 3,
      id: 'solution',
      sectionTag: '03 / The Solution',
      tag: 'CORE • 52+ Live Modules',
      headline: 'One connected system for projects, budgets, materials, HR, and hiring.',
      subheadline:
        'Give site engineers, storekeepers, HR, and management 52+ connected modules with instant Ctrl+K search and Super Admin permissions.',
      heroSlot: 'construction-pm-tablet',
      isProductMockup: false,
      callouts: [
        {
          num: '01',
          badge: '14 Project Tools',
          title: 'Schedules, RFIs & Punch Lists',
          desc: 'WBS Gantt schedules (Import/Export), Tasks, Submittals, Transmittals, and RFIs with overdue tracking.',
        },
        {
          num: '02',
          badge: '13 Log Trackers',
          title: 'Complete Daily Site Logs',
          desc: 'Log manpower, equipment, weather, safety & quality observations, delays, visitors, and overtime.',
        },
        {
          num: '03',
          badge: 'Live Cost Control',
          title: 'Budgets, Exposure & Variance',
          desc: 'Track Original vs. Revised Budgets, Committed & Direct Costs, Forecasting, Snapshots, and Budget Lock.',
        },
        {
          num: '04',
          badge: '13 Supply Modules',
          title: 'Material Requests to GRN',
          desc: 'PM approval queue, vendor RFQs, Purchase Orders, Deliveries, GRN receipts, Inventory, and Bills.',
        },
        {
          num: '05',
          badge: '17 HR Modules',
          title: 'HR, Attendance & Clearances',
          desc: 'Site-wise attendance, Passport IN/OUT & 30-day visa alerts, multi-tier leave, loans, and payroll.',
        },
        {
          num: '06',
          badge: '8 Admin + Network',
          title: 'Admin, CAD Viewer & Hiring',
          desc: 'Cost Codes, Tenders & CAD Viewer, Vehicles, IT Assets—plus 51-region US contractor search.',
        },
      ],
      stats: [
        { label: 'Connected ERP Tools', value: '52+ Modules', confirmed: true },
        { label: 'Daily Log Categories', value: '13 Trackers', confirmed: true },
        { label: 'Global Search & Access', value: 'Ctrl+K • RBAC', confirmed: true },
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

    // 05. KEY BENEFITS (SALES - SHARPENED VERIFIED CAPABILITIES)
    {
      slideNumber: 5,
      id: 'key-benefits',
      sectionTag: '05 / Key Benefits',
      tag: 'CUSTOMER • Practical Outcomes',
      headline: 'Six practical outcomes your site, store, HR, and finance teams gain.',
      subheadline:
        'Click any benefit below to see how Builtraa connects daily field actions into clean, automated results.',
      cards: [
        {
          num: '01',
          title: 'Faster RFI, Submittal & EOT Approvals',
          desc: 'Track RFIs (Avg. Age & overdue days), Submittals, Transmittals, and EOT extensions.',
          flow: [
            { step: 'Input', label: 'Site RFI / Submittal', detail: 'Logged with priority & due date' },
            { step: 'Workflow', label: 'Routed Ownership', detail: 'Avg. age & overdue alerts' },
            { step: 'Result', label: 'Faster Sign-Offs', detail: 'Nothing buried in email' },
          ],
        },
        {
          num: '02',
          title: 'Zero-Leakage Material & GRN Control',
          desc: 'Link Material Requests to PM approval, vendor RFQs, POs, GRNs, and Inventory.',
          flow: [
            { step: 'Input', label: 'Site Material Request', detail: 'Site-coded item requisition' },
            { step: 'Workflow', label: 'PM Queue → RFQ → PO', detail: 'Compare supplier quotes' },
            { step: 'Result', label: 'Verified GRN & Stock', detail: 'Synced to Accounts & Bills' },
          ],
        },
        {
          num: '03',
          title: 'Automated HR, Visas & Monthly Payroll',
          desc: 'GPS attendance cutoffs, 3-tier leave, <30-day visa alerts, clearances, and payroll.',
          flow: [
            { step: 'Input', label: 'Site-Wise Attendance', detail: '9 AM Leave & 10:30 AM cutoff' },
            { step: 'Workflow', label: '3-Tier Leave & Visas', detail: 'PD → Director → MD + Passport IN/OUT' },
            { step: 'Result', label: 'Error-Free Payroll', detail: 'Loans & clearances synced' },
          ],
        },
        {
          num: '04',
          title: 'Real-Time Budget & Cost Variance',
          desc: '11-division Cost Codes tracking Committed & Direct Costs, Exposure, and Budget Lock.',
          flow: [
            { step: 'Input', label: '11-Division Cost Codes', detail: 'Labor, Material, Equipment, Subcontract' },
            { step: 'Workflow', label: 'Variance & Forecasting', detail: 'Snapshots & change history' },
            { step: 'Result', label: 'Budget Lock Control', detail: 'Spot cost overruns early' },
          ],
        },
        {
          num: '05',
          title: 'GPS Workforce & 13-Part Daily Logs',
          desc: 'Live geofenced check-ins plus weather, machinery, safety, quality, and overtime logs.',
          flow: [
            { step: 'Input', label: 'GPS Geofence Check-In', detail: 'Verified site radius + weather' },
            { step: 'Workflow', label: '13 Daily Log Modules', detail: 'Safety, quality, delays & overtime' },
            { step: 'Result', label: 'Full Site Accountability', detail: 'Consultant-ready daily reports' },
          ],
        },
        {
          num: '06',
          title: 'CAD Viewer, 17-Role RBAC & Hiring',
          desc: 'In-browser DWG/DXF revision compare, AI BOQ, Ctrl+K search, and 51-region US Network.',
          flow: [
            { step: 'Input', label: 'DWG/DXF CAD Viewer', detail: 'Layers & revision compare' },
            { step: 'Workflow', label: '17 Roles & Ctrl+K', detail: 'Super Admin access control' },
            { step: 'Result', label: 'One Unified System', detail: 'Plus vetted contractor hiring' },
          ],
        },
      ],
    },

    // 06. WHO IT SERVES (SALES - ALL VERIFIED ROLES)
    {
      slideNumber: 6,
      id: 'who-it-serves',
      sectionTag: '06 / Who It Serves',
      tag: 'CORE • All 17 Roles + Partners',
      headline: 'Dedicated tools for every role—from site foremen to managing directors.',
      subheadline:
        'Builtraa’s 17 built-in roles ensure each team member gets the exact workflows they need without clutter.',
      tiles: [
        {
          role: 'Project Directors & Managers',
          rolesTag: 'Executive & PM',
          desc: 'Track Workflow KPIs, WBS Gantt schedules, EOT extensions, permits, budgets, and final sign-offs.',
        },
        {
          role: 'Site Engineers & Supervisors',
          rolesTag: 'Field Ops',
          desc: 'Submit 13-part Daily Logs, tasks, RFIs, Material Requests, and GPS-geofenced site updates.',
        },
        {
          role: 'Safety & Quality Surveyors',
          rolesTag: 'HSE & QS',
          desc: 'Log safety & quality observations, inspections, punch lists, cost estimation, and variance.',
        },
        {
          role: 'Document Controllers',
          rolesTag: 'Docs & CAD',
          desc: 'Manage project documents, submittals, transmittals, and DWG/DXF drawing revision comparisons.',
        },
        {
          role: 'Purchase Managers & Store Keepers',
          rolesTag: 'Supply Chain',
          desc: 'Process Procurement Queues, vendor RFQs, POs, deliveries, GRN receipts, and site inventory.',
        },
        {
          role: 'HR & Admin Teams',
          rolesTag: 'People & Assets',
          desc: 'Run attendance, 3-tier leave, <30-day visa alerts, clearances, fleet vehicles, and IT assets.',
        },
        {
          role: 'Accounts & Accountants',
          rolesTag: 'Finance',
          desc: 'Reconcile monthly payroll, employee loans, leave salary, vendor bills, and 11-division cost codes.',
        },
        {
          role: 'Owners, Architects & Consultants',
          rolesTag: 'External',
          desc: 'Monitor contract values, variations, and source vetted contractors across 51 US regions.',
        },
      ],
    },

    // 07. BUSINESS MODEL (SALES - NO PRICING / NO CONFIRM TAGS)
    {
      slideNumber: 7,
      id: 'business-model',
      sectionTag: '07 / Business Model',
      tag: 'CUSTOMER • Flexible Adoption',
      headline: 'Adopt what your sites need today and scale as your business grows.',
      subheadline:
        'Start with core project delivery or company-wide operations—tailored to your active sites and team structure.',
      viewTag: 'Modular Platform',
      hideConfirmNote: true,
      streams: [
        {
          num: '01',
          title: 'Core Project & Site Workspace',
          desc: 'Daily Logs, WBS Gantt Schedule, Tasks, RFIs, Submittals, Punch Lists, and Budget Controls.',
          badge: 'Project Suite',
        },
        {
          num: '02',
          title: 'Material & Procurement Suite',
          desc: 'Connect site Material Requests to PM approvals, vendor RFQs, Purchase Orders, GRNs, and Inventory.',
          badge: 'Supply Chain',
        },
        {
          num: '03',
          title: 'HR, Workforce & Compliance Suite',
          desc: 'GPS Workforce Tracker, automated attendance cutoffs, 3-tier leave, visa alerts, clearances, and payroll.',
          badge: 'Workforce & HR',
        },
        {
          num: '04',
          title: 'Administration, CAD & Builtraa Network',
          desc: '17-role RBAC, DWG/DXF CAD Viewer, Vehicles & IT Assets, plus public 51-region contractor discovery.',
          badge: 'Enterprise & Network',
        },
      ],
      sideCard: {
        title: 'Tailored to Your Projects',
        desc: 'During your live walkthrough, we configure the exact modules, user roles, and rollout plan that fit your active jobsites.',
        metrics: [
          { label: 'Live Walkthrough', value: '30 Minutes' },
          { label: 'Deployment', value: 'Cloud Ready' },
        ],
      },
    },

    // 08. PRODUCT PROOF (SALES - HIGH-IMPACT OPERATIONAL FLOWS, NO DEMO DATA)
    {
      slideNumber: 8,
      id: 'proof',
      sectionTag: '08 / Product Proof',
      tag: 'CUSTOMER • Live Capabilities',
      headline: 'See how every department stays connected from day one to handover.',
      subheadline:
        'Explore the four core operational workflows built inside Builtraa—designed to eliminate daily jobsite bottlenecks.',
      mode: 'sales',
      sales: {
        screens: [
          {
            slot: 'project-dashboard',
            label: 'Project Command & Cost Control',
            desc: 'GPS boundary, live weather, 13-part Daily Logs, RFIs, Submittals, Gantt Schedule & Budget Lock.',
          },
          {
            slot: 'procurement',
            label: 'Zero-Leakage Material Supply Chain',
            desc: 'Site Material Requests → PM Approval → Vendor RFQs → POs → GRN Delivery Receipts & Inventory.',
          },
          {
            slot: 'hr-dashboard',
            label: 'GPS Attendance, Visas & Payroll',
            desc: 'Geofenced check-in, 9 AM/10:30 AM cutoffs, 3-tier leave, <30-day visa alerts & clearances.',
          },
          {
            slot: 'directory',
            label: 'CAD Viewer, Assets & Network',
            desc: 'In-browser DWG/DXF revision compare, AI BOQ, Vehicles/IT Assets & 51-region contractor map.',
          },
        ],
      },
    },

    // NEW SALES SLIDE B3: REAL USE CASES & SECURITY / RBAC (NO DEMO DATA, CALM WHITE UI)
    {
      componentKey: 'SlideB3UseCaseSecurity',
      id: 'sales-use-case-security',
      sectionTag: 'Use Cases & Security',
      tag: 'CUSTOMER • Real Applications + RBAC',
      headline: 'Built for every project type—protected by role-based access control.',
      subheadline:
        'Practical construction use cases backed by 17-role Super Admin permissions, audit trails, and Ctrl+K search.',
    },

    // 09. ALTERNATIVES AND COMPETITION (SALES - CLEAN, NO CONFIRM)
    {
      slideNumber: 9,
      id: 'alternatives',
      sectionTag: '09 / Alternatives',
      tag: 'CORE • Today vs. Builtraa',
      headline: 'Teams today juggle spreadsheets, WhatsApp, and disconnected point software.',
      subheadline:
        'See how Builtraa replaces fragmented tools with one connected system for site, store, HR, and hiring.',
      viewTag: 'Before & After',
      columns: ['B2B Directory', 'Project PM & RFIs', 'Material & GRN', 'HR & Payroll', 'GPS & CAD Tools'],
      rows: [
        {
          name: 'Spreadsheets & WhatsApp',
          scores: [false, false, false, false, false],
          tradeoff: 'Free to start, but approvals get lost and teams waste hours reconciling files.',
        },
        {
          name: 'Legacy Enterprise ERPs',
          scores: [false, true, true, true, false],
          tradeoff: 'Complex setup and rigid screens that site engineers often avoid using.',
        },
        {
          name: 'Separate Point Apps',
          scores: [false, true, false, false, true],
          tradeoff: 'Helpful for field tasks, but leave procurement, GRN, and HR in separate apps.',
        },
        {
          name: 'Builtraa (ERP + Network)',
          scores: [true, true, true, true, true],
          tradeoff: 'One login for Daily Logs, RFIs, Procurement/GRN, HR/Payroll, CAD Viewer & Contractor Hiring.',
          isBuiltraa: true,
        },
      ],
    },

    // NEW SALES SLIDE B4: IMPLEMENTATION, ONBOARDING & FAQ (NO CONFIRM)
    {
      componentKey: 'SlideB4OnboardingFaq',
      id: 'sales-onboarding-faq',
      sectionTag: 'Onboarding & FAQ',
      tag: 'CUSTOMER • Smooth Rollout',
      headline: 'Go live without disrupting active jobsites—answers to key questions.',
    },

    // 11. NEXT STEP (SALES - CLEAN, NO CONFIRM)
    {
      slideNumber: 11,
      id: 'next-step',
      sectionTag: '11 / Next Step',
      tag: 'CORE • Book Your Demo',
      headline: 'See Builtraa running on your real construction workflow.',
      subheadline:
        'Book a personalized 30-minute walkthrough of Project Controls, Material Procurement, HR & Payroll, and Builtraa Network.',
      mode: 'sales',
      stepsToStart: [
        {
          num: '01',
          title: 'Book a 30-Min Live Demo',
          desc: 'Walk through the exact ERP modules and workflows your project teams need most.',
        },
        {
          num: '02',
          title: 'Map Your Roles & Cost Codes',
          desc: 'Review your active sites, 17-role permissions, and approval routing.',
        },
        {
          num: '03',
          title: 'Launch on Your Active Sites',
          desc: 'Go live with GPS boundaries, Daily Logs, RFIs, Procurement, and HR.',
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
        desc: 'Switch to the Investor Deck for market opportunity, business model, and ask.',
        cta: 'View Investor Deck',
      },
    },
  ],
};

// Backward-compatible export
export const SLIDES_DATA = DECK_CONTENT.sales;

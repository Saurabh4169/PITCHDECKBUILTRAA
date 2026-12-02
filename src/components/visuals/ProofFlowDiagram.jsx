import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  CloudSun,
  FileText,
  CheckSquare,
  ShieldCheck,
  ArrowRight,
  Package,
  ClipboardList,
  ShoppingCart,
  Truck,
  Warehouse,
  Users,
  Clock,
  Wallet,
  FileCheck,
  Search,
  Building2,
  Hammer,
  Globe2,
  Layers,
} from 'lucide-react';

const INVESTOR_FLOWS = [
  {
    badge: 'DEMO DATA • Bahrain Project',
    title: 'Project Control & Field-to-Finance Flow',
    subtitle: 'Manama Central Cold Storage Facility (BHD 4.3M Total Value)',
    stages: [
      {
        step: 'Stage 01',
        label: 'Live Site Context',
        icon: MapPin,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: MapPin, text: 'GPS Site Boundary' },
          { icon: CloudSun, text: 'Live Weather Sync' },
          { icon: ClipboardList, text: 'Daily Site Logs' },
        ],
      },
      {
        step: 'Stage 02',
        label: 'Project Workflows',
        icon: FileText,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: FileText, text: '5 RFIs & 11 Submittals' },
          { icon: CheckSquare, text: '5 Active Tasks & Punch List' },
          { icon: ShieldCheck, text: 'EOT Extensions & Permits' },
        ],
      },
      {
        step: 'Stage 03',
        label: 'Financial & Audit Control',
        icon: Wallet,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: Wallet, text: 'Contract + Variation Value' },
          { icon: FileCheck, text: 'BHD 4.3M Total (DEMO)' },
          { icon: ShieldCheck, text: 'Complete Audit Trail' },
        ],
      },
    ],
    footerNote: 'Super Admin RBAC • Global Search (Ctrl+K) • Customizable KPIs',
  },
  {
    badge: 'Supply Chain Workflow',
    title: 'Site Request to GRN & Inventory Flow',
    subtitle: 'Connected Material Management eliminating duplicate orders & stock leaks',
    pipeline: [
      { num: '01', title: 'Site Material Request', detail: 'Field engineer submits item & quantity', icon: ClipboardList },
      { num: '02', title: 'Procurement Queue', detail: 'Central review & Material Master check', icon: Package },
      { num: '03', title: 'Vendor RFQ / Quotes', detail: 'Compare supplier pricing & lead times', icon: Search },
      { num: '04', title: 'Purchase Order (PO)', detail: 'Approved PO issued to selected vendor', icon: ShoppingCart },
      { num: '05', title: 'Delivery & GRN', detail: 'Receipts (GRN) verified on site', icon: Truck },
      { num: '06', title: 'Inventory & Bills', detail: 'Stock updated & linked to Accounts', icon: Warehouse },
    ],
    footerNote: 'Includes Operational Assets Request, Asset List & Vendor Directory',
  },
  {
    badge: 'DEMO DATA • Bahrain Company',
    title: 'Attendance-to-Payroll & Compliance Flow',
    subtitle: '21 Employees • 21 Project Sites • BHD 27,162 Monthly Payroll',
    stages: [
      {
        step: 'Stage 01',
        label: 'Workforce & Sites',
        icon: Users,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: Users, text: '21 Employees (DEMO)' },
          { icon: MapPin, text: '21 Project Sites (DEMO)' },
          { icon: ShieldCheck, text: 'Employee Self-View' },
        ],
      },
      {
        step: 'Stage 02',
        label: 'Daily Tracking & Forms',
        icon: Clock,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: Clock, text: 'Attendance & Leave' },
          { icon: FileText, text: 'Loans & Salary Increments' },
          { icon: FileCheck, text: 'Digital & Clearance Forms' },
        ],
      },
      {
        step: 'Stage 03',
        label: 'Payroll & Governance',
        icon: Wallet,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: Wallet, text: 'BHD 27,162 Payroll (DEMO)' },
          { icon: ClipboardList, text: 'Disciplinary & Rejoining' },
          { icon: ShieldCheck, text: 'Payroll Settings & Audit Logs' },
        ],
      },
    ],
    footerNote: 'Covers Ticket Management, Meeting Arrangements & HR Reports',
  },
  {
    badge: 'Public Marketplace',
    title: 'Contractor Discovery & Matching Flow',
    subtitle: '"Find Your Next Contractor" across 51 US Regions (50 States + DC)',
    stages: [
      {
        step: 'Filter 01',
        label: 'Trades & Company Types',
        icon: Hammer,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: Hammer, text: 'Design, PM, Demolition, Earthwork' },
          { icon: Building2, text: 'Architects, Consultants, Engineers' },
          { icon: Users, text: 'General Contractors' },
        ],
      },
      {
        step: 'Filter 02',
        label: 'Market Sectors',
        icon: Building2,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: Building2, text: 'Commercial & Healthcare' },
          { icon: Package, text: 'Industrial & Energy' },
          { icon: Globe2, text: 'Infrastructure Projects' },
        ],
      },
      {
        step: 'Result',
        label: '51 US Regions Map',
        icon: Globe2,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: MapPin, text: '50 US States + DC Map' },
          { icon: Search, text: 'Targeted Partner Match' },
          { icon: CheckSquare, text: 'Find Your Next Contractor' },
        ],
      },
    ],
    footerNote: 'Public marketplace connecting project owners & GCs with vetted specialists',
  },
];

const SALES_FLOWS = [
  // 0: Project Command & Cost Control (No Demo Data, Pure Practical Use)
  {
    badge: 'Project Delivery Use',
    title: 'From Daily Site Activity to Cost & Schedule Control',
    subtitle: 'Give project managers and site engineers one connected workspace for every active jobsite',
    stages: [
      {
        step: 'Field Input',
        label: '13-Part Daily Site Logs',
        icon: MapPin,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: MapPin, text: 'GPS Site Boundary & Weather' },
          { icon: ClipboardList, text: 'Manpower, Machinery & Work' },
          { icon: ShieldCheck, text: 'Safety, Quality & Delay Logs' },
        ],
      },
      {
        step: 'Coordination',
        label: 'Approvals & Scheduling',
        icon: FileText,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: FileText, text: 'RFIs (Avg. Age & Overdue)' },
          { icon: CheckSquare, text: 'Submittals, MAC & IR Tracking' },
          { icon: Layers, text: 'WBS Gantt Schedule & Punch List' },
        ],
      },
      {
        step: 'Financial Control',
        label: 'Division Budgets & Lock',
        icon: Wallet,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: Wallet, text: 'Committed vs. Direct Costs' },
          { icon: FileCheck, text: 'Pending Exposure & Snapshots' },
          { icon: ShieldCheck, text: 'Budget Lock & Audit Trail' },
        ],
      },
    ],
    footerNote: '17-Role RBAC • Global Search (Ctrl+K) • EOT Extensions & Permits',
  },

  // 1: Material & Procurement Supply Chain
  {
    badge: 'Procurement Use',
    title: 'Zero-Leakage Material Request to GRN & Billing',
    subtitle: 'Prevent duplicate orders, unapproved buying, and missing site deliveries',
    pipeline: [
      { num: '01', title: 'Site Material Request', detail: 'Site engineer submits coded request', icon: ClipboardList },
      { num: '02', title: 'PM Approval Queue', detail: 'Project Manager reviews & approves', icon: Package },
      { num: '03', title: 'Vendor RFQ / Quotes', detail: 'Purchasing compares supplier bids', icon: Search },
      { num: '04', title: 'Purchase Order (PO)', detail: 'Official PO issued to chosen vendor', icon: ShoppingCart },
      { num: '05', title: 'Delivery & GRN Receipt', detail: 'Storekeeper verifies site delivery', icon: Truck },
      { num: '06', title: 'Inventory & Accounts', detail: 'Warehouse stock & supplier bills synced', icon: Warehouse },
    ],
    footerNote: 'Also tracks Operational Assets Requests, Tool Inventory & Vendor Directory',
  },

  // 2: HR, Workforce & Compliance Use (No Demo Data)
  {
    badge: 'HR & Workforce Use',
    title: 'GPS Attendance, Visa Compliance & Payroll Closing',
    subtitle: 'Eliminate paper timesheets, missed visa renewals, and manual payroll math',
    stages: [
      {
        step: 'Site Check-In',
        label: 'GPS & Automated Cutoffs',
        icon: Users,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: MapPin, text: 'GPS Geofence Site Attendance' },
          { icon: Clock, text: '9 AM Leave & 10:30 AM Cutoff' },
          { icon: Users, text: 'Staff, Fixed & Hourly Workers' },
        ],
      },
      {
        step: 'Approvals & Visas',
        label: 'Leave & Compliance Alerts',
        icon: FileCheck,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: CheckSquare, text: '3-Tier Leave (PD → D → MD)' },
          { icon: ShieldCheck, text: 'Passport IN/OUT Custody' },
          { icon: FileText, text: '< 30-Day Visa Expiry Alerts' },
        ],
      },
      {
        step: 'Payroll & Exit',
        label: 'Accurate Pay & Clearances',
        icon: Wallet,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: Wallet, text: 'Payroll, Loans & Increments' },
          { icon: ClipboardList, text: 'Accounts/IT/Store Clearances' },
          { icon: ShieldCheck, text: 'Employee Self-View & Reports' },
        ],
      },
    ],
    footerNote: 'Includes Disciplinary Logs, Travel Tickets, Digital Forms & Audit Logs',
  },

  // 3: CAD Viewer, Admin & Builtraa Network
  {
    badge: 'Admin & Contractor Hiring',
    title: 'In-Browser CAD Tools & Public Contractor Network',
    subtitle: 'Review DWG drawings internally and source vetted specialists across 51 US regions',
    stages: [
      {
        step: 'Design & Tenders',
        label: 'In-Browser CAD Viewer',
        icon: Layers,
        color: 'bg-brand/5 border-brand/25 text-brand',
        nodes: [
          { icon: Layers, text: 'DWG/DXF Layers & Light Theme' },
          { icon: FileCheck, text: 'Compare Drawing Revisions' },
          { icon: FileText, text: 'AI BOQ & Tender Preparation' },
        ],
      },
      {
        step: 'Company Assets',
        label: 'Admin & Cost Control',
        icon: Building2,
        color: 'bg-sky-50 border-sky-200 text-sky-700',
        nodes: [
          { icon: Wallet, text: '11-Division Master Cost Codes' },
          { icon: Truck, text: 'Fleet Vehicles & IT Assets' },
          { icon: ShieldCheck, text: '17-Role Access Permissions' },
        ],
      },
      {
        step: 'Hiring Network',
        label: 'Builtraa Network',
        icon: Globe2,
        color: 'bg-emerald-50 border-emerald-200 text-emerald-700',
        nodes: [
          { icon: Hammer, text: '4 Trades & 4 Company Types' },
          { icon: Building2, text: '4 Industry Market Sectors' },
          { icon: MapPin, text: '51 US Regions Interactive Map' },
        ],
      },
    ],
    footerNote: 'Connects internal project execution with public contractor discovery',
  },
];

export default function ProofFlowDiagram({ activeIndex = 0, salesClean = false }) {
  const flows = salesClean ? SALES_FLOWS : INVESTOR_FLOWS;
  const flow = flows[activeIndex] || flows[0];

  return (
    <div className="w-full h-full min-h-[340px] bg-white rounded-2xl border border-gray-200/90 shadow-xl p-5 flex flex-col justify-between relative overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-grid opacity-50 pointer-events-none" />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${salesClean ? 's' : 'i'}-${activeIndex}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 flex-1 flex flex-col justify-between space-y-4"
        >
          {/* Diagram Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-150">
            <div>
              <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand/10 text-brand mb-1">
                {flow.badge}
              </span>
              <h3 className="font-heading font-extrabold text-base sm:text-lg text-ink leading-tight">
                {flow.title}
              </h3>
              <p className="font-sans text-xs text-charcoal/75 mt-0.5">
                {flow.subtitle}
              </p>
            </div>
          </div>

          {/* Diagram Body */}
          {flow.pipeline ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-auto">
              {flow.pipeline.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.num}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="relative bg-gray-50/90 hover:bg-white rounded-xl border border-gray-200/90 hover:border-brand/40 p-3 transition-all flex flex-col justify-between shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[10px] font-black text-brand bg-brand/10 px-2 py-0.5 rounded-full">
                        {item.num}
                      </span>
                      <Icon size={15} className="text-brand" />
                    </div>
                    <h4 className="font-heading font-bold text-xs text-ink leading-snug">
                      {item.title}
                    </h4>
                    <p className="font-sans text-[11px] text-charcoal/75 mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 my-auto items-stretch">
              {flow.stages.map((stage, sIdx) => {
                const StageIcon = stage.icon;
                return (
                  <motion.div
                    key={stage.step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sIdx * 0.08 }}
                    className="relative bg-gray-50/80 rounded-2xl border border-gray-200/90 p-3.5 flex flex-col justify-between"
                  >
                    {sIdx < flow.stages.length - 1 && (
                      <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-5 h-5 rounded-full bg-white border border-brand/40 text-brand items-center justify-center shadow-sm">
                        <ArrowRight size={11} strokeWidth={2.5} />
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {stage.step}
                        </span>
                        <div className={`w-7 h-7 rounded-lg border flex items-center justify-center ${stage.color}`}>
                          <StageIcon size={14} />
                        </div>
                      </div>

                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-ink mb-2.5">
                        {stage.label}
                      </h4>

                      <div className="space-y-1.5">
                        {stage.nodes.map((node, nIdx) => {
                          const NodeIcon = node.icon;
                          return (
                            <div
                              key={nIdx}
                              className="flex items-center gap-2 bg-white rounded-lg px-2.5 py-2 border border-gray-200/80 text-[11px] font-medium text-ink shadow-2xs"
                            >
                              <NodeIcon size={12} className="text-brand flex-shrink-0" />
                              <span className="leading-tight">{node.text}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Diagram Footer */}
          <div className="pt-2.5 border-t border-gray-150 flex items-center justify-between text-[10px] font-mono text-gray-500">
            <span>{flow.footerNote}</span>
            <span className="text-brand font-bold">Operational Workflow</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

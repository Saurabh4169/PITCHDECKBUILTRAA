import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import ProofFlowDiagram from '../components/visuals/ProofFlowDiagram';
import { ShieldCheck, LayoutDashboard, Package, Users, Globe2 } from 'lucide-react';

const MODULES = [
  {
    id: 'project-dashboard',
    title: 'Project Command & Cost Control',
    badge: '14 Project Tools + 13 Daily Logs',
    icon: LayoutDashboard,
  },
  {
    id: 'procurement',
    title: 'Zero-Leakage Material Supply Chain',
    badge: '13 Material & GRN Modules',
    icon: Package,
  },
  {
    id: 'hr-dashboard',
    title: 'GPS Attendance, Visas & Payroll',
    badge: '17 HR & Compliance Modules',
    icon: Users,
  },
  {
    id: 'directory',
    title: 'CAD Viewer, Assets & Network',
    badge: '8 Admin Tools + 51 US Regions',
    icon: Globe2,
  },
];

export default function SlideA1ProductProof({
  data,
  slideNumber = 5,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const [selected, setSelected] = useState(0);

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag="INVESTOR • Platform Architecture"
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center my-auto space-y-4">
        <motion.div
          className="space-y-1 max-w-3xl"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data?.sectionTag || 'Product Proof'} • {data?.tag || 'Built Software'}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data?.headline || 'Live software spans project controls, procurement, HR, and hiring.'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data?.subheadline || 'Click any pillar below to see how Builtraa connects daily jobsite work, materials, HR, and contractor discovery.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 4 Module Selectors */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-2">
            <div className="space-y-2">
              {MODULES.map((m, idx) => {
                const Icon = m.icon;
                const isActive = selected === idx;
                return (
                  <motion.button
                    key={m.id}
                    whileHover={{ x: 3 }}
                    onClick={() => setSelected(idx)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20'
                        : 'bg-white text-ink border-gray-200 hover:border-brand/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={15} className={isActive ? 'text-white' : 'text-brand'} />
                      <span className="font-heading font-bold text-xs sm:text-sm">{m.title}</span>
                    </div>
                    <span
                      className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {m.badge}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-emerald-800">
              <ShieldCheck size={15} className="text-emerald-600 flex-shrink-0" />
              <span>52 Built ERP Modules + 51-Region Network</span>
            </div>
          </div>

          {/* Right: Clean Operational Flowchart (No Demo Data) */}
          <div className="lg:col-span-8 flex justify-center">
            <ProofFlowDiagram activeIndex={selected} salesClean={true} />
          </div>
        </div>
      </div>
    </Slide>
  );
}

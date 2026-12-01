import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import ProofFlowDiagram from '../components/visuals/ProofFlowDiagram';
import { ShieldCheck, LayoutDashboard, Package, Users, Globe2 } from 'lucide-react';

const SCREENS = [
  {
    slot: 'project-dashboard',
    title: 'Project Dashboard (DEMO DATA)',
    badge: 'BHD 4.3M • Manama Cold Storage',
    icon: LayoutDashboard,
  },
  {
    slot: 'procurement',
    title: 'Material & Procurement Queue',
    badge: 'Supply Chain Control',
    icon: Package,
  },
  {
    slot: 'hr-dashboard',
    title: 'HR & Payroll Suite (DEMO DATA)',
    badge: '21 Employees • BHD 27,162 Payroll',
    icon: Users,
  },
  {
    slot: 'directory',
    title: 'Builtraa Network Marketplace',
    badge: '51 US Regions Map',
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
      viewTag="INVESTOR • System Architecture"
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
            {data?.subheadline || 'Working multi-module product—not a concept deck. Flows reflect Bahrain DEMO DATA and the 51-region US Network.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 4 Module Selectors */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-2">
            <div className="space-y-2">
              {SCREENS.map((s, idx) => {
                const Icon = s.icon;
                const isActive = selected === idx;
                return (
                  <motion.button
                    key={s.slot}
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
                      <span className="font-heading font-bold text-xs sm:text-sm">{s.title}</span>
                    </div>
                    <span
                      className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {s.badge}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-emerald-800">
              <ShieldCheck size={15} className="text-emerald-600 flex-shrink-0" />
              <span>Interactive Flowcharts • DEMO DATA Labeled</span>
            </div>
          </div>

          {/* Right: Interactive Flowchart Diagram */}
          <div className="lg:col-span-8 flex justify-center">
            <ProofFlowDiagram activeIndex={selected} />
          </div>
        </div>
      </div>
    </Slide>
  );
}

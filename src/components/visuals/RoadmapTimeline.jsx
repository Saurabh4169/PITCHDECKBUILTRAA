import React from 'react';
import { motion } from 'framer-motion';
import { Network, Smartphone, Building, Sparkles, CheckCircle2 } from 'lucide-react';

const HORIZONS = [
  {
    phase: 'Horizon 1',
    title: 'Directory & Network Density',
    status: 'Active Expansion',
    statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: Network,
    points: [
      'Scale verified contractor listings across key regional hubs',
      'Enrich portfolio showcases with verifiable client references',
      'Refine multi-criteria trade and market sector indexing',
    ],
  },
  {
    phase: 'Horizon 2',
    title: 'Deepened Project Management',
    status: 'Core Development',
    statusColor: 'bg-brand/10 text-brand border-brand/20',
    icon: Smartphone,
    points: [
      'Expanded mobile and tablet field workflows for site foremen',
      'Offline-first sync capabilities for remote construction sites',
      'Enhanced in-browser BIM / CAD viewer integrations',
    ],
  },
  {
    phase: 'Horizon 3',
    title: 'Integrated Enterprise Ecosystem',
    status: 'Operational Scale',
    statusColor: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: Building,
    points: [
      'Multi-entity enterprise financial cost code synchronization',
      'Automated RFQ quotation matrices & vendor bidding comparisons',
      'Subcontractor pre-qualification & safety compliance auditing',
    ],
  },
  {
    phase: 'Horizon 4',
    title: 'Intelligent Jobsite Analytics',
    status: 'Future Vision',
    statusColor: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: Sparkles,
    points: [
      'Predictive site delay flags based on historical daily log trends',
      'Automated material re-order triggers from project schedules',
      'AI-assisted submittal and technical specification verification',
    ],
  },
];

export default function RoadmapTimeline() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {HORIZONS.map((h, idx) => {
        const Icon = h.icon;
        return (
          <motion.div
            key={h.phase}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col justify-between hover:border-brand/40 transition-colors"
          >
            <div>
              {/* Header with Phase and Status */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {h.phase}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold ${h.statusColor}`}>
                  {h.status}
                </span>
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 text-ink flex items-center justify-center flex-shrink-0">
                  <Icon size={16} strokeWidth={2.2} />
                </div>
                <h4 className="font-heading font-bold text-sm text-ink leading-snug">
                  {h.title}
                </h4>
              </div>

              {/* Bullet Points */}
              <div className="space-y-2 pt-1 border-t border-gray-100">
                {h.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-1.5 text-xs text-charcoal/80 leading-relaxed">
                    <CheckCircle2 size={12} className="text-brand flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span>Evolutionary Horizon</span>
              <span>0{idx + 1} / 04</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

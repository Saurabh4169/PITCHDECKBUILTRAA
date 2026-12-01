import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import StatBand from '../components/StatBand';
import { DECK_CONTENT } from '../data/slides';
import {
  FolderGit2,
  ClipboardList,
  Wallet,
  ShoppingCart,
  Users,
  ShieldCheck,
} from 'lucide-react';

export default function Slide03Solution({
  data: propData,
  slideNumber = 3,
  totalSlides = 15,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[2] || DECK_CONTENT.sales[2];
  const calloutIcons = [
    FolderGit2,
    ClipboardList,
    Wallet,
    ShoppingCart,
    Users,
    ShieldCheck,
  ];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-between my-auto space-y-4 py-1">
        {/* Title Header */}
        <motion.div
          className="text-left max-w-4xl space-y-1.5"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink leading-tight">
            {data.headline}
          </h2>

          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.subheadline}
          </p>
        </motion.div>

        {/* 6-Pillar Solution Grid (3x2) Showcasing All Verified Builtraa Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {data.callouts.map((item, idx) => {
            const Icon = calloutIcons[idx % calloutIcons.length];
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ delay: 0.05 * idx, duration: 0.35 }}
                className="group relative bg-white p-4 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-xl hover:border-brand/40 transition-all flex flex-col justify-between overflow-hidden"
              >
                {/* Top Hover Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand to-brand/40 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black text-brand bg-brand/10 px-2.5 py-0.5 rounded-full">
                        {item.num}
                      </span>
                      {item.badge && (
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-gray-100 text-brand group-hover:bg-brand group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                      <Icon size={16} strokeWidth={2.2} />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-sm sm:text-base text-ink leading-snug group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-charcoal/80 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stat Band */}
        <div className="w-full rounded-2xl overflow-hidden">
          <StatBand stats={data.stats} />
        </div>
      </div>
    </Slide>
  );
}

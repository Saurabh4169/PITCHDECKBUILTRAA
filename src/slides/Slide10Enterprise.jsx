import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import { SLIDES_DATA } from '../data/slides';
import ScreenshotFrame from '../components/ScreenshotFrame';
import { ShieldCheck, Users, PackageCheck, CheckCircle2 } from 'lucide-react';

export default function Slide10Enterprise({
  slideNumber = 10,
  totalSlides = 18,
  currentTrack = 'all',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = SLIDES_DATA[9];
  const [activeTab, setActiveTab] = useState(0);

  const categoryIcons = [ShieldCheck, Users, PackageCheck];

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      <div className="w-full flex flex-col justify-center space-y-4 my-auto">
        {/* Header Block */}
        <motion.div
          className="space-y-1.5 max-w-3xl"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
              {data.tag}
            </span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            Supporting the <span className="text-brand">Business Behind Every Project.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
            {data.leadText}
          </p>
        </motion.div>

        {/* Real Screenshot + 3 Categorized Enterprise Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Actual HR Dashboard & Admin Screenshot */}
          <motion.div
            className="lg:col-span-7 flex justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-full shadow-xl rounded-2xl overflow-hidden border border-gray-200">
              <ScreenshotFrame
                slot="hr-dashboard"
                label="Builtraa Enterprise Administration & HR Suite"
                recommendedSize="1280 × 720 px"
                className="w-full h-[320px] sm:h-[350px]"
              />
            </div>
          </motion.div>

          {/* Right: Functional Categories Tabs & Cards */}
          <motion.div
            className="lg:col-span-5 space-y-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* 3 Tab Selector Buttons */}
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-gray-100 rounded-xl">
              {data.categories.map((cat, idx) => {
                const Icon = categoryIcons[idx];
                const isActive = activeTab === idx;
                return (
                  <button
                    key={cat.title}
                    onClick={() => setActiveTab(idx)}
                    className={`py-1.5 px-2 text-[11px] font-heading font-bold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer truncate ${
                      isActive
                        ? 'bg-white text-brand shadow-sm'
                        : 'text-gray-600 hover:text-ink'
                    }`}
                  >
                    <Icon size={12} />
                    <span className="truncate">{cat.badge}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Category Items Box */}
            <div className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-sm min-h-[220px]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-heading font-bold text-sm text-ink">
                  {data.categories[activeTab].title}
                </h4>
                <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-brand/10 text-brand font-bold">
                  {data.categories[activeTab].badge}
                </span>
              </div>

              <div className="space-y-1.5 pt-1">
                {data.categories[activeTab].items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs text-charcoal/85 p-1.5 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <CheckCircle2 size={13} className="text-brand flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Procurement / Supply Chain Callout */}
            <div className="text-[11px] font-mono text-gray-500 bg-gray-50 rounded-xl p-2.5 border border-gray-150 flex items-center justify-between">
              <span>Complete Procurement Queue to GRN Receipts</span>
              <span className="font-bold text-brand">Real-Time Audits</span>
            </div>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}

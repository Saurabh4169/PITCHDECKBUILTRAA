import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
import ProofFlowDiagram from '../components/visuals/ProofFlowDiagram';
import { DECK_CONTENT } from '../data/slides';
import {
  LayoutDashboard,
  ShoppingCart,
  Calendar,
  Globe2,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
  Target,
  Layers,
} from 'lucide-react';

export default function Slide08Proof({
  data: propData,
  slideNumber = 8,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[7] || DECK_CONTENT.sales[7];
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const screenIcons = [LayoutDashboard, Globe2, ShoppingCart, Calendar];

  const isInvestorMode = currentTrack === 'investor';

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      viewTag={isInvestorMode ? 'Investor Market & Traction' : 'Live Product Proof'}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      {isInvestorMode && data.investor ? (
        (() => {
          const infographicNodes = [
            {
              num: '01',
              title: 'Global Cloud Shift',
              desc: 'Rapid cloud adoption as contractors replace paper logs and WhatsApp.',
              icon: TrendingUp,
              ring: '#475569',
              angle: -54,
              textLeft: 304,
              textTop: 32,
              textWidth: 380,
            },
            {
              num: '02',
              title: 'GCC + US Beachhead',
              desc: 'Targeting mid-market GCs, specialty trades, and developers.',
              icon: Target,
              ring: '#0F172A',
              angle: -27,
              textLeft: 364,
              textTop: 104,
              textWidth: 350,
            },
            {
              num: '03',
              title: '52-Module ERP Live',
              desc: 'Built across Project Controls, Material/GRN, HR/Payroll, and CAD Viewer.',
              icon: Layers,
              ring: '#E11D48',
              angle: 0,
              textLeft: 386,
              textTop: 194,
              textWidth: 340,
            },
            {
              num: '04',
              title: '51-Region US Network',
              desc: 'Public contractor directory built across 51 US regions for live diligence.',
              icon: Globe2,
              ring: '#0D9488',
              angle: 27,
              textLeft: 364,
              textTop: 284,
              textWidth: 350,
            },
            {
              num: '05',
              title: 'Investor Data Room',
              desc: 'Full market sizing and commercial metrics available inside Data Room.',
              icon: ShieldCheck,
              ring: '#334155',
              angle: 54,
              textLeft: 304,
              textTop: 356,
              textWidth: 380,
            },
          ];

          const cx = 135;
          const cy = 220;
          const arcR = 148;
          const badgeR = 200;

          return (
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
              {/* Left Column: Compact Classy Heading + Key Readiness Cards */}
              <motion.div
                className="lg:col-span-5 flex flex-col justify-center space-y-5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                      {data.sectionTag} • {data.tag}
                    </span>
                  </div>

                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink tracking-tight leading-[1.15]">
                    {data.headline}
                  </h2>

                  <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                    {data.subheadline}
                  </p>
                </div>

                {/* 3 Clean Readiness Highlight Cards */}
                <div className="grid grid-cols-3 gap-2.5">
                  {data.investor.tractionPlaceholders.map((tr, i) => (
                    <div
                      key={i}
                      className="bg-white border border-gray-200/90 rounded-2xl p-3 shadow-xs text-center"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500 block">
                        {tr.label}
                      </span>
                      <span className="font-heading text-xs font-bold text-ink block mt-1">
                        {tr.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500 pt-1">
                  <ShieldCheck size={14} className="text-brand flex-shrink-0" />
                  <span>Verified product readiness • Full metrics in Investor Data Room</span>
                </div>
              </motion.div>

              {/* Right Column: Modern Circular Radial Infographic */}
              <div className="lg:col-span-7 flex items-center justify-center">
                {/* Desktop Radial Infographic */}
                <div className="hidden lg:block w-full max-w-[730px] h-[440px] relative select-none">
                  <svg
                    viewBox="0 0 730 440"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    {/* Left segmented decorative arcs around center hub */}
                    <path
                      d="M 44 128 A 128 128 0 0 1 130 92"
                      fill="none"
                      stroke="#475569"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 10 212 A 128 128 0 0 1 38 140"
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 38 300 A 128 128 0 0 1 10 228"
                      fill="none"
                      stroke="#E11D48"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 130 348 A 128 128 0 0 1 44 312"
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Right connector arc */}
                    <path
                      d={`M ${cx + arcR * Math.cos((-54 * Math.PI) / 180)} ${
                        cy + arcR * Math.sin((-54 * Math.PI) / 180)
                      } A ${arcR} ${arcR} 0 0 1 ${
                        cx + arcR * Math.cos((54 * Math.PI) / 180)
                      } ${cy + arcR * Math.sin((54 * Math.PI) / 180)}`}
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="2.5"
                    />

                    {/* Radial connector lines */}
                    {infographicNodes.map((node) => {
                      const rad = (node.angle * Math.PI) / 180;
                      const x1 = cx + arcR * Math.cos(rad);
                      const y1 = cy + arcR * Math.sin(rad);
                      const x2 = cx + (badgeR - 28) * Math.cos(rad);
                      const y2 = cy + (badgeR - 28) * Math.sin(rad);
                      return (
                        <line
                          key={node.num}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={node.ring}
                          strokeWidth="2"
                          strokeOpacity="0.45"
                        />
                      );
                    })}
                  </svg>

                  {/* Center Elevated Circle */}
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    style={{ left: cx - 98, top: cy - 98 }}
                    className="absolute w-[196px] h-[196px] rounded-full bg-gradient-to-b from-white to-slate-50 shadow-[0_18px_45px_rgba(15,23,42,0.10)] border border-gray-200/80 flex flex-col items-center justify-center text-center px-4"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-brand mb-1">
                      Built &amp; Live
                    </span>
                    <h3 className="font-heading font-extrabold text-lg text-ink leading-tight tracking-tight">
                      MARKET &amp;
                      <br />
                      TRACTION
                    </h3>
                    <div className="flex items-center gap-1.5 mt-2.5">
                      {infographicNodes.map((n) => (
                        <span
                          key={n.num}
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: n.ring }}
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* 5 Radial Nodes + Text Callouts */}
                  {infographicNodes.map((node, i) => {
                    const Icon = node.icon;
                    const rad = (node.angle * Math.PI) / 180;
                    const dotX = cx + arcR * Math.cos(rad);
                    const dotY = cy + arcR * Math.sin(rad);
                    const badgeX = cx + badgeR * Math.cos(rad);
                    const badgeY = cy + badgeR * Math.sin(rad);

                    return (
                      <React.Fragment key={node.num}>
                        <div
                          style={{
                            left: dotX - 8,
                            top: dotY - 8,
                            borderColor: node.ring,
                          }}
                          className="absolute w-4 h-4 rounded-full bg-white border-[3px] shadow-xs"
                        />

                        <motion.div
                          initial={{ scale: 0.85, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.35, delay: 0.08 * i }}
                          whileHover={{ scale: 1.07 }}
                          style={{
                            left: badgeX - 29,
                            top: badgeY - 29,
                            backgroundColor: node.ring,
                          }}
                          className="absolute w-[58px] h-[58px] rounded-full shadow-[0_10px_24px_rgba(15,23,42,0.14)] flex items-center justify-center"
                        >
                          <div className="w-[42px] h-[42px] rounded-full bg-white flex items-center justify-center shadow-inner">
                            <Icon size={19} style={{ color: node.ring }} strokeWidth={2} />
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: 0.08 * i + 0.08 }}
                          style={{ left: node.textLeft, top: node.textTop, width: node.textWidth }}
                          className="absolute"
                        >
                          <div
                            className="font-heading font-extrabold text-xs tracking-wide uppercase"
                            style={{ color: node.ring }}
                          >
                            {node.num} • {node.title}
                          </div>
                          <p className="font-sans text-[11.5px] text-charcoal/80 leading-snug mt-0.5">
                            {node.desc}
                          </p>
                        </motion.div>
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Mobile / Tablet Fallback */}
                <div className="lg:hidden w-full space-y-2.5">
                  {infographicNodes.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.num}
                        className="flex items-center gap-3.5 bg-white border border-gray-200 rounded-2xl p-3.5 shadow-xs"
                      >
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: node.ring }}
                        >
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                            <Icon size={16} style={{ color: node.ring }} />
                          </div>
                        </div>
                        <div>
                          <div
                            className="font-heading font-extrabold text-xs uppercase"
                            style={{ color: node.ring }}
                          >
                            {node.num} • {node.title}
                          </div>
                          <p className="font-sans text-xs text-charcoal/80 mt-0.5">
                            {node.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()
      ) : (
      <div className="w-full flex flex-col justify-between my-auto space-y-4">
        {/* Top Header */}
        <motion.div
          className="space-y-1 max-w-3xl"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-ink tracking-tight">
            {data.headline}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/80">
            {data.subheadline}
          </p>
        </motion.div>

        {/* SALES DECK MODE: LIVE PRODUCT SCREENSHOTS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Column: Stacked Screen Selectors */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2">
              <div className="space-y-2">
                {data.sales.screens.map((screen, idx) => {
                  const ScreenIcon = screenIcons[idx] || LayoutDashboard;
                  const isSelected = activeScreenIndex === idx;
                  return (
                    <motion.button
                      key={screen.slot}
                      whileHover={{ x: 3 }}
                      onClick={() => setActiveScreenIndex(idx)}
                      className={`w-full p-3 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20'
                          : 'bg-white text-ink border-gray-200 hover:bg-gray-50 hover:border-brand/40'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-brand/10 text-brand'
                        }`}
                      >
                        <ScreenIcon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-bold text-xs sm:text-sm leading-tight">
                          {screen.label}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 line-clamp-2 leading-snug ${
                            isSelected ? 'text-white/85' : 'text-gray-500'
                          }`}
                        >
                          {screen.desc}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-xs text-emerald-800">
                <ShieldCheck size={16} className="text-emerald-600 flex-shrink-0" />
                <span>End-to-End Jobsite & Office Workflows</span>
              </div>
            </div>

            {/* Right Column: Interactive Flowchart Diagram */}
            <div className="lg:col-span-8 flex justify-center">
              <ProofFlowDiagram activeIndex={activeScreenIndex} salesClean={true} />
            </div>
          </div>
        </div>
      )}
    </Slide>
  );
}

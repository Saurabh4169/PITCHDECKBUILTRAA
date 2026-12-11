import React from 'react';
import { motion } from 'framer-motion';
import Slide from '../components/Slide';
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

  const isInvestor = currentTrack === 'investor';

  return (
    <Slide
      page={slideNumber}
      totalPages={totalSlides}
      theme="white"
      currentTrack={currentTrack}
      onSelectTrack={onSelectTrack}
      onOpenDrawer={onOpenDrawer}
    >
      {isInvestor ? (
        <div className="w-full flex flex-col justify-center my-auto space-y-7 py-2">
          {/* Top Editorial Header + Inline Minimal Stat Strip (No Boxes/Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-5 border-b border-gray-200">
            <motion.div
              className="lg:col-span-7 space-y-1.5"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                  {data.sectionTag} • {data.tag}
                </span>
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-[34px] text-ink leading-[1.12] tracking-tight">
                {data.headline}
              </h2>

              <p className="font-sans text-xs sm:text-sm text-charcoal/75 leading-relaxed max-w-2xl">
                {data.subheadline}
              </p>
            </motion.div>

            {/* Clean Typographic Stat Strip (No Pink Box) */}
            {data.stats && (
              <motion.div
                className="lg:col-span-5 grid grid-cols-3 divide-x divide-gray-200"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {data.stats.map((st, idx) => (
                  <div key={idx} className="px-3 first:pl-0 last:pr-0">
                    <div className="font-heading font-extrabold text-lg sm:text-xl text-brand tracking-tight leading-tight">
                      {st.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-gray-500 mt-0.5 leading-snug">
                      {st.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Card-Free Architectural 3x2 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7">
            {data.callouts.map((item, idx) => {
              const Icon = calloutIcons[idx % calloutIcons.length];
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="group border-t-2 border-gray-200 hover:border-brand transition-colors pt-4 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-brand">
                        {item.num}
                      </span>
                      {item.badge && (
                        <>
                          <span className="text-gray-300">/</span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                            {item.badge}
                          </span>
                        </>
                      )}
                    </div>
                    <Icon
                      size={17}
                      strokeWidth={2}
                      className="text-gray-400 group-hover:text-brand transition-colors flex-shrink-0"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-base text-ink leading-snug group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-[13px] text-charcoal/75 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      ) : (
      <div className="w-full flex flex-col justify-center my-auto space-y-6 py-2">
        {/* Title Header + Short Inline Stats Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-4 border-b border-gray-200">
          <motion.div
            className="lg:col-span-8 space-y-1.5"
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

            <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[21px] xl:text-[24px] lg:whitespace-nowrap text-ink leading-[1.15] tracking-tight">
              {data.headline}
            </h2>

            <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              {data.subheadline}
            </p>
          </motion.div>

          {/* Short Clean Stats (No Pink Bar) */}
          {data.stats && (
            <motion.div
              className="lg:col-span-4 grid grid-cols-3 divide-x divide-gray-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {data.stats.map((st, idx) => (
                <div key={idx} className="px-3 first:pl-0 last:pr-0">
                  <div className="font-heading font-extrabold text-base sm:text-lg text-brand tracking-tight leading-tight">
                    {st.value}
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-gray-500 mt-0.5 leading-snug">
                    {st.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Sales Deck: Alternating Horizontal Circle Infographic (Desktop) */}
        {(() => {
          const nodeColors = ['#0D9488', '#0284C7', '#1E3A5F', '#E11D48', '#4F46E5', '#334155'];
          const xPositions = [110, 278, 446, 614, 782, 950];
          const cy = 155;
          const innerR = 44;
          const arcR = 50;

          return (
            <>
              <div className="hidden lg:block w-full max-w-[1060px] h-[310px] mx-auto mt-12 relative select-none">
                <svg
                  viewBox="0 0 1060 310"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {/* Left & Right Terminal Line + Endpoints */}
                  <circle cx="24" cy={cy} r="5.5" fill="#fff" stroke="#475569" strokeWidth="2.5" />
                  <line x1="30" y1={cy} x2={xPositions[0] - innerR} y2={cy} stroke="#475569" strokeWidth="2.2" />

                  <line x1={xPositions[5] + innerR} y1={cy} x2="1030" y2={cy} stroke="#475569" strokeWidth="2.2" />
                  <circle cx="1036" cy={cy} r="5.5" fill="#fff" stroke="#475569" strokeWidth="2.5" />

                  {/* Connectors between adjacent nodes */}
                  {xPositions.slice(0, -1).map((x, idx) => (
                    <line
                      key={idx}
                      x1={x + innerR}
                      y1={cy}
                      x2={xPositions[idx + 1] - innerR}
                      y2={cy}
                      stroke="#475569"
                      strokeWidth="2.2"
                    />
                  ))}

                  {/* Per-node thin dark circle + colored alternating half-arc + triangle pointer */}
                  {xPositions.map((cx, idx) => {
                    const color = nodeColors[idx % nodeColors.length];
                    const isTop = idx % 2 === 0;
                    const arcPath = isTop
                      ? `M ${cx - arcR} ${cy} A ${arcR} ${arcR} 0 0 1 ${cx + arcR} ${cy}`
                      : `M ${cx - arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${cx + arcR} ${cy}`;
                    const pointerPoints = isTop
                      ? `${cx - 7},${cy - arcR - 4} ${cx + 7},${cy - arcR - 4} ${cx},${cy - arcR - 13}`
                      : `${cx - 7},${cy + arcR + 4} ${cx + 7},${cy + arcR + 4} ${cx},${cy + arcR + 13}`;

                    return (
                      <g key={idx}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={innerR}
                          fill="#ffffff"
                          stroke="#475569"
                          strokeWidth="2"
                        />
                        <path
                          d={arcPath}
                          fill="none"
                          stroke={color}
                          strokeWidth="5.5"
                          strokeLinecap="round"
                        />
                        <polygon points={pointerPoints} fill={color} />
                      </g>
                    );
                  })}
                </svg>

                {/* 6 Elevated Center Icon Circles + Alternating Top/Bottom Text */}
                {data.callouts.map((item, idx) => {
                  const Icon = calloutIcons[idx % calloutIcons.length];
                  const cx = xPositions[idx];
                  const color = nodeColors[idx % nodeColors.length];
                  const isTop = idx % 2 === 0;

                  return (
                    <React.Fragment key={item.num}>
                      {/* Elevated Colored Circle with White Icon */}
                      <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.35, delay: 0.06 * idx }}
                        whileHover={{ scale: 1.07 }}
                        style={{
                          left: cx - 35,
                          top: cy - 35,
                          backgroundColor: color,
                        }}
                        className="absolute w-[70px] h-[70px] rounded-full shadow-[0_10px_24px_rgba(15,23,42,0.18)] flex items-center justify-center text-white"
                      >
                        <Icon size={26} strokeWidth={2} />
                      </motion.div>

                      {/* Alternating Top / Bottom Text Block */}
                      <motion.div
                        initial={{ opacity: 0, y: isTop ? -8 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.06 * idx + 0.08 }}
                        style={{
                          left: cx - 120,
                          top: isTop ? 8 : 222,
                        }}
                        className="absolute w-[240px] text-center px-1"
                      >
                        <div
                          className="font-heading font-extrabold text-xs uppercase tracking-wide leading-tight"
                          style={{ color }}
                        >
                          {item.num}. {item.title}
                        </div>
                        <p className="font-sans text-xs text-charcoal/85 leading-snug mt-1">
                          {item.desc}
                        </p>
                      </motion.div>
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Mobile / Tablet Fallback */}
              <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.callouts.map((item, idx) => {
                  const Icon = calloutIcons[idx % calloutIcons.length];
                  const color = nodeColors[idx % nodeColors.length];
                  return (
                    <div
                      key={item.num}
                      className="flex items-start gap-3 bg-white border border-gray-200 rounded-2xl p-3.5 shadow-xs"
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
                        style={{ backgroundColor: color }}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <div
                          className="font-heading font-bold text-xs uppercase"
                          style={{ color }}
                        >
                          {item.num}. {item.title}
                        </div>
                        <p className="font-sans text-xs text-charcoal/80 mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          );
        })()}

      </div>
      )}
    </Slide>
  );
}

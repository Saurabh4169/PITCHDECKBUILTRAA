import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowRight, Briefcase, Sparkles } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

const CAPABILITY_CHIPS = [
  'HR & Payroll',
  'Procurement',
  'Inventory',
  'Contractor Network',
];

export default function Slide01Title({
  slideNumber = 1,
  totalSlides = 15,
  currentTrack = 'investor',
  onSelectTrack,
  onOpenDrawer,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isInvestor = currentTrack === 'investor';

  // Typewriter state for eyebrow (replays on mount & track switch)
  const eyebrowText = isInvestor
    ? '01 / INVESTOR OVERVIEW'
    : '01 / PRODUCT & SALES OVERVIEW';
  const [typedLength, setTypedLength] = useState(
    shouldReduceMotion ? eyebrowText.length : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedLength(eyebrowText.length);
      return;
    }
    setTypedLength(0);
    let idx = 0;
    const intervalMs = Math.max(18, Math.floor(620 / eyebrowText.length));
    const timer = setInterval(() => {
      idx += 1;
      setTypedLength(idx);
      if (idx >= eyebrowText.length) {
        clearInterval(timer);
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [eyebrowText, shouldReduceMotion]);

  // Subtle mouse parallax for the device mockup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const laptopX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-10, 10]);
  const laptopY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-7, 7]);
  const phoneX = useTransform(smoothX, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-18, 18]);
  const phoneY = useTransform(smoothY, [-0.5, 0.5], shouldReduceMotion ? [0, 0] : [-12, 12]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleExploreInvestor = () => {
    if (onSelectTrack) {
      onSelectTrack('investor', 1); // Launch Investor Deck at Slide 02
    }
  };

  const handleViewSales = () => {
    if (onSelectTrack) {
      onSelectTrack('sales', 0); // Switch to Sales Deck from Page 01
    }
  };

  // Word-by-word headline lines
  const headlineLines = isInvestor
    ? [
        [{ text: 'Building', highlight: false }, { text: 'the', highlight: false }],
        [{ text: 'Digital', highlight: true }, { text: 'Backbone', highlight: true }],
        [{ text: 'of', highlight: false }, { text: 'Construction.', highlight: false }],
      ]
    : [
        [{ text: 'Build', highlight: false }, { text: 'together,', highlight: false }],
        [{ text: 'deliver', highlight: true }, { text: 'on', highlight: true }, { text: 'time.', highlight: true }],
      ];

  let wordCounter = 0;

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="slide-stage relative w-full h-full min-h-[100dvh] lg:min-h-screen flex flex-col justify-between overflow-y-auto lg:overflow-hidden select-none bg-white text-ink"
      aria-label={`Slide ${slideNumber} of ${totalSlides}`}
    >
      {/* Background Layer: Fading Faint Grid + Pink Radial Glow + Subtle Blueprint Building */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Faint blueprint grid fading toward edges */}
        <div
          className="absolute inset-0 bg-blueprint-grid opacity-75"
          style={{
            maskImage:
              'radial-gradient(ellipse 85% 80% at 50% 50%, black 42%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 80% at 50% 50%, black 42%, transparent 100%)',
          }}
        />

        {/* Soft pink radial glow behind right-side mockup */}
        <div
          className="hidden lg:block absolute right-[4%] top-1/2 -translate-y-1/2 w-[720px] h-[520px] rounded-full blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 0, 79, 0.14) 0%, rgba(245, 0, 79, 0.04) 55%, transparent 75%)',
          }}
        />

        {/* Subtle blueprint-style architectural building line drawing in bottom-left corner (away from mockup) */}
        <svg
          viewBox="0 0 360 300"
          fill="none"
          aria-hidden="true"
          className="hidden md:block absolute -left-4 -bottom-4 w-[320px] lg:w-[380px] h-auto text-ink opacity-[0.055]"
        >
          {/* Tower 1 */}
          <rect x="70" y="52" width="84" height="230" stroke="currentColor" strokeWidth="1.2" />
          <line x1="70" y1="90" x2="154" y2="90" stroke="currentColor" strokeWidth="0.9" />
          <line x1="70" y1="128" x2="154" y2="128" stroke="currentColor" strokeWidth="0.9" />
          <line x1="70" y1="166" x2="154" y2="166" stroke="currentColor" strokeWidth="0.9" />
          <line x1="70" y1="204" x2="154" y2="204" stroke="currentColor" strokeWidth="0.9" />
          <line x1="70" y1="242" x2="154" y2="242" stroke="currentColor" strokeWidth="0.9" />
          <line x1="112" y1="52" x2="112" y2="282" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
          {/* Roof spire / crane */}
          <line x1="112" y1="18" x2="112" y2="52" stroke="currentColor" strokeWidth="1.2" />
          <line x1="88" y1="28" x2="176" y2="28" stroke="currentColor" strokeWidth="1.2" />
          <line x1="112" y1="18" x2="170" y2="28" stroke="currentColor" strokeWidth="0.9" />
          {/* Tower 2 */}
          <rect x="168" y="102" width="96" height="180" stroke="currentColor" strokeWidth="1.2" />
          <line x1="168" y1="138" x2="264" y2="138" stroke="currentColor" strokeWidth="0.9" />
          <line x1="168" y1="174" x2="264" y2="174" stroke="currentColor" strokeWidth="0.9" />
          <line x1="168" y1="210" x2="264" y2="210" stroke="currentColor" strokeWidth="0.9" />
          <line x1="168" y1="246" x2="264" y2="246" stroke="currentColor" strokeWidth="0.9" />
          <line x1="216" y1="102" x2="216" y2="282" stroke="currentColor" strokeWidth="0.9" />
          {/* Ground datum & dimension ticks */}
          <line x1="24" y1="282" x2="340" y2="282" stroke="currentColor" strokeWidth="1.2" />
          <line x1="36" y1="40" x2="36" y2="282" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" />
          <circle cx="36" cy="52" r="3" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* Top Header Bar */}
      <div className="relative z-30">
        <Header
          isDark={false}
          currentTrack={currentTrack}
          onSelectTrack={onSelectTrack}
          onOpenDrawer={onOpenDrawer}
        />
      </div>

      {/* Main Content Area: 12-Column Grid (~1500px wide, 45% Left Text / 55% Right Mockup) */}
      <main className="relative z-20 flex-1 flex items-center px-5 sm:px-10 lg:px-14 w-full max-w-[1500px] mx-auto py-4 pb-20 min-[900px]:pb-4">
        <div className="w-full grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 min-[900px]:gap-6 items-center">
          {/* LEFT (~45%): Text Block Vertically Centered with Laptop Mockup */}
          <div className="min-[900px]:col-span-5 min-[900px]:pr-2">
            {/* Eyebrow: Typewriter + Pulsing Pink Dot (20px below) */}
            <div className="inline-flex items-center gap-2.5 min-h-[20px] mb-[20px]">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulse flex-shrink-0" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand">
                {eyebrowText.slice(0, typedLength)}
                {!shouldReduceMotion && typedLength < eyebrowText.length && (
                  <span className="inline-block w-[2px] h-3.5 bg-brand ml-0.5 align-middle animate-pulse" />
                )}
              </span>
            </div>

            {/* Headline: clamp(36px, 3.4vw, 64px), line-height 1.12, -0.02em, weight 800, 3 forced lines (24px below) */}
            <h1
              className="font-heading font-extrabold text-ink mb-[24px]"
              style={{
                fontSize: 'clamp(36px, 3.4vw, 64px)',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                fontWeight: 800,
              }}
            >
              {headlineLines.map((line, lineIdx) => {
                const isHighlightLine = line.every((w) => w.highlight);
                return (
                  <span
                    key={`${currentTrack}-line-${lineIdx}`}
                    className="block whitespace-normal min-[900px]:whitespace-nowrap"
                  >
                    <span className="inline-block relative">
                      {line.map((word, wIdx) => {
                        const myIndex = wordCounter++;
                        const wordDelay = shouldReduceMotion ? 0 : 0.12 + myIndex * 0.08;
                        const wordAnimate =
                          word.highlight && !shouldReduceMotion
                            ? {
                                y: '0%',
                                opacity: 1,
                                filter: 'blur(0px)',
                                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                              }
                            : { y: '0%', opacity: 1, filter: 'blur(0px)' };

                        const wordTransition =
                          word.highlight && !shouldReduceMotion
                            ? {
                                y: { duration: 0.5, delay: wordDelay, ease: EASE },
                                opacity: { duration: 0.5, delay: wordDelay, ease: EASE },
                                filter: { duration: 0.5, delay: wordDelay, ease: EASE },
                                backgroundPosition: {
                                  duration: 5.5,
                                  repeat: Infinity,
                                  ease: 'linear',
                                  delay: 1.2,
                                },
                              }
                            : {
                                duration: shouldReduceMotion ? 0 : 0.5,
                                delay: wordDelay,
                                ease: EASE,
                              };

                        return (
                          <React.Fragment key={`${currentTrack}-w-${myIndex}`}>
                            {wIdx > 0 && ' '}
                            <span className="inline-block overflow-hidden align-bottom pb-[0.12em]">
                              <motion.span
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { y: '105%', opacity: 0, filter: 'blur(6px)' }
                                }
                                animate={wordAnimate}
                                transition={wordTransition}
                                className={`inline-block ${
                                  word.highlight
                                    ? 'bg-gradient-to-r from-brand via-rose-400 to-brand bg-[length:200%_100%] bg-clip-text text-transparent'
                                    : ''
                                }`}
                              >
                                {word.text}
                              </motion.span>
                            </span>
                          </React.Fragment>
                        );
                      })}

                      {/* Self-drawing 4px underline beneath "Digital Backbone" only */}
                      {isHighlightLine && isInvestor && (
                        <motion.span
                          aria-hidden="true"
                          initial={shouldReduceMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.55,
                            delay: shouldReduceMotion ? 0 : 0.72,
                            ease: EASE,
                          }}
                          className="absolute left-0 right-0 bottom-[0.04em] h-[4px] rounded-full bg-gradient-to-r from-brand via-rose-400 to-brand/60 origin-left"
                        />
                      )}
                    </span>
                  </span>
                );
              })}
            </h1>

            {/* Subheading: 19px, max-width 520px (20px below) */}
            <motion.p
              key={`${currentTrack}-sub`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 0.85,
                ease: EASE,
              }}
              className="font-sans text-[19px] text-slate-700 leading-[1.45] max-w-[520px] mb-[20px]"
            >
              {isInvestor
                ? 'Connected cloud ERP and contractor network built for modern construction.'
                : 'One connected platform for site logs, procurement, HR payroll, and contractor hiring.'}
            </motion.p>

            {/* Capability Chips (32px below) */}
            <motion.div
              key={`${currentTrack}-chips`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 1.0,
                ease: EASE,
              }}
              className="flex flex-wrap items-center gap-2 mb-[32px]"
            >
              {CAPABILITY_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold text-slate-700 bg-slate-100/90 border border-slate-200/90"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              key={`${currentTrack}-ctas`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : 1.15,
                ease: EASE,
              }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExploreInvestor}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-brand text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-[0_12px_28px_-8px_rgba(245,0,79,0.45)] hover:shadow-[0_16px_32px_-8px_rgba(245,0,79,0.55)] transition-shadow cursor-pointer"
              >
                <Briefcase size={15} strokeWidth={2.2} />
                <span>Explore Investor Deck</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.3}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>

              <motion.button
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleViewSales}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-ink font-heading font-bold text-xs sm:text-sm tracking-wide border border-slate-300 hover:border-brand/60 hover:text-brand shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <Sparkles size={15} strokeWidth={2.2} className="text-brand" />
                <span>View Sales Deck</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.3}
                  className="text-slate-400 group-hover:text-brand transition-all duration-200 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT (~55%): 7/12 columns, Static Laptop + Phone after clean entrance */}
          <div className="min-[900px]:col-span-7 flex items-center justify-center min-[900px]:justify-end">
            <div className="relative w-full max-w-[495px] lg:max-w-[555px] xl:max-w-[615px] pt-2 pb-4 lg:pr-2">
              {/* Laptop: Slides in from right first, then stays completely still */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : 0.2,
                  ease: EASE,
                }}
                className="relative w-[92%] mr-auto"
              >
                <img
                  src="/images/hero-laptop-clean.png"
                  alt="Builtraa Cloud ERP Dashboard"
                  className="w-full h-auto object-contain drop-shadow-[0_26px_48px_rgba(15,23,42,0.12)]"
                />
              </motion.div>

              {/* Phone: Follows after Laptop, then stays completely still */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : 0.4,
                  ease: EASE,
                }}
                className="absolute right-0 bottom-2 w-[23%] z-20"
              >
                <img
                  src="/images/hero-phone-clean.png"
                  alt="Builtraa Mobile App"
                  className="w-full h-auto object-contain drop-shadow-[0_24px_40px_rgba(15,23,42,0.18)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer Bar (Duplicate "Page 01" hidden, legible text) */}
      <div className="relative z-30">
        <Footer
          currentPage={slideNumber}
          totalPages={totalSlides}
          isDark={false}
          hidePageNumber={true}
        />
      </div>
    </section>
  );
}

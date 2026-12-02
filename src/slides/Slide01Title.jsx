import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { DECK_CONTENT } from '../data/slides';
import { ArrowRight, Briefcase, Sparkles } from 'lucide-react';

export default function Slide01Title({
  data: propData,
  slideNumber = 1,
  totalSlides = 11,
  currentTrack = 'sales',
  onSelectTrack,
  onOpenDrawer,
}) {
  const data = propData || DECK_CONTENT[currentTrack]?.[0] || DECK_CONTENT.sales[0];

  const handleLaunchDeck = (trackId) => {
    if (onSelectTrack) {
      onSelectTrack(trackId, 1); // Switch to chosen deck and advance to Slide 02
    }
  };

  return (
    <section
      className="slide-stage relative w-full h-full min-h-[100dvh] lg:min-h-screen flex flex-col justify-between overflow-y-auto lg:overflow-hidden select-none bg-white text-ink"
      aria-label={`Slide ${slideNumber} of ${totalSlides}`}
    >
      {/* Subtle Blueprint Grid Background */}
      <div className="absolute inset-0 pointer-events-none bg-blueprint-grid opacity-60" />

      {/* Top Header Bar */}
      <div className="relative z-30">
        <Header
          isDark={false}
          currentTrack={currentTrack}
          onSelectTrack={onSelectTrack}
          onOpenDrawer={onOpenDrawer}
        />
      </div>

      {/* Main Content Area: Left Editorial + Right Middle Product Mockup */}
      <main className="relative z-20 flex-1 flex items-center px-4 sm:px-10 md:px-14 lg:px-16 w-full max-w-7xl mx-auto py-4 pb-20 lg:pb-4">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div
            className="lg:col-span-5 space-y-5"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
          {/* Section Eyebrow */}
          <div className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-brand">
              {data.sectionTag} • {data.tag}
            </span>
          </div>

          {/* Builtraa + UXDLab Logos */}
          <div className="pt-0.5 flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Builtraa"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
            <div className="w-[1px] h-8 bg-gray-300" />
            <img
              src="/uxdlab-logo.png"
              alt="UXDLab"
              className="h-7 sm:h-8 md:h-9 w-auto object-contain"
            />
          </div>

          {/* Big Bold Editorial Headline */}
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-[54px] text-ink leading-[1.08] tracking-tight">
            {currentTrack === 'investor' ? (
              <>
                Building the <span className="text-brand">Digital Backbone</span> of Construction.
              </>
            ) : (
              <>
                Build together, <br />
                <span className="text-brand">deliver on time.</span>
              </>
            )}
          </h1>

          {/* Clear One-Line Description */}
          <p className="font-sans text-base sm:text-lg text-charcoal/85 max-w-xl leading-relaxed">
            {data.oneliner}
          </p>

          {/* ONLY TWO PREMIUM BUTTONS: Investor Deck & Sales Deck */}
          <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            {[
              {
                id: 'investor',
                title: 'Investor Deck',
                subtitle: 'Market, Model & Ask',
                Icon: Briefcase,
              },
              {
                id: 'sales',
                title: 'Sales Deck',
                subtitle: 'Product & Live Demo',
                Icon: Sparkles,
              },
            ].map(({ id, title, subtitle, Icon }) => {
              const isActive = currentTrack === id;
              return (
                <motion.button
                  key={id}
                  whileHover={{ y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLaunchDeck(id)}
                  className={`group relative overflow-hidden flex items-center justify-between px-4 py-3.5 rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-brand text-white shadow-[0_18px_36px_-10px_rgba(245,0,79,0.45)] ring-1 ring-brand'
                      : 'bg-white/90 hover:bg-white text-ink backdrop-blur-md border border-gray-200/90 hover:border-brand/50 shadow-sm hover:shadow-lg'
                  }`}
                >
                  {/* Subtle hover sheen sweep */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                  <div className="relative z-10 flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-brand/10 text-brand group-hover:bg-brand/15'
                      }`}
                    >
                      <Icon size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <span className="font-heading font-extrabold text-[15px] tracking-tight block leading-tight">
                        {title}
                      </span>
                      <span
                        className={`text-[11px] font-medium block mt-0.5 ${
                          isActive ? 'text-white/85' : 'text-gray-500'
                        }`}
                      >
                        {subtitle}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:translate-x-0.5 ${
                      isActive
                        ? 'bg-white text-brand'
                        : 'bg-gray-100 text-ink group-hover:bg-brand group-hover:text-white'
                    }`}
                  >
                    <ArrowRight size={14} strokeWidth={2.4} />
                  </div>
                </motion.button>
              );
            })}
          </div>
          </motion.div>

          {/* Right Middle: Reduced Size & Shifted Further Right */}
          <motion.div
            className="lg:col-span-7 flex items-center justify-end lg:translate-x-12 xl:translate-x-20"
            initial={{ opacity: 0, x: 25, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/hero-devices-clean.png"
              alt="Builtraa ERP Web and Mobile Platform"
              className="w-full max-w-[420px] lg:max-w-[520px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(15,23,42,0.09)]"
            />
          </motion.div>
        </div>
      </main>

      {/* Bottom Footer Bar */}
      <div className="relative z-30">
        <Footer currentPage={slideNumber} totalPages={totalSlides} isDark={false} />
      </div>
    </section>
  );
}

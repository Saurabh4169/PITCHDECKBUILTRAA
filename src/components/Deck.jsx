import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import NavControls from './NavControls';
import SlideOverviewDrawer from './presentation/SlideOverviewDrawer';
import ContactModal from './presentation/ContactModal';

/**
 * Deck Component
 * Full-Screen Presentation Stage with smooth directional slide transitions.
 */
export default function Deck({ deckControls }) {
  const shouldReduceMotion = useReducedMotion();
  const CurrentSlideComponent = deckControls.CurrentSlideComponent;

  const slideVariants = {
    enter: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 36 : -36,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.3, ease: 'easeOut' },
      },
    },
    exit: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -36 : 36,
      opacity: 0,
      transition: {
        x: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.2, ease: 'easeIn' },
      },
    }),
  };

  const slideProps = {
    data: deckControls.currentSlideData,
    slideNumber: deckControls.currentTrackIndex + 1,
    totalSlides: deckControls.totalSlides,
    currentTrack: deckControls.currentTrack,
    onSelectTrack: deckControls.setTrack,
    onOpenDrawer: () => deckControls.setIsDrawerOpen(true),
    onOpenModal: deckControls.openModal,
    onNext: deckControls.nextSlide,
  };

  return (
    <div
      className="deck-viewport relative w-screen h-[100dvh] min-h-[100dvh] bg-white flex flex-col overflow-hidden select-none"
      onTouchStart={deckControls.handleTouchStart}
      onTouchEnd={deckControls.handleTouchEnd}
    >
      {/* Full-bleed Slide Container */}
      <div className="relative w-full h-full flex-1 overflow-hidden flex flex-col">
        <AnimatePresence custom={deckControls.direction} mode="wait">
          <motion.div
            key={`slide-${deckControls.currentTrack}-${deckControls.currentTrackIndex}`}
            custom={deckControls.direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full flex flex-col"
          >
            {CurrentSlideComponent && <CurrentSlideComponent {...slideProps} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Bottom Nav Controls */}
      <NavControls
        current={deckControls.currentTrackIndex + 1}
        total={deckControls.totalSlides}
        currentTrack={deckControls.currentTrack}
        onSelectTrack={deckControls.setTrack}
        onHome={() => deckControls.goToSlide(0)}
        onNext={deckControls.nextSlide}
        onPrev={deckControls.prevSlide}
        onOpenDrawer={() => deckControls.setIsDrawerOpen(true)}
        hasNext={deckControls.hasNext}
        hasPrev={deckControls.hasPrev}
        isFullscreen={deckControls.isFullscreen}
        onToggleFullscreen={deckControls.toggleFullscreen}
      />

      {/* Slide Overview Drawer Modal */}
      <SlideOverviewDrawer
        isOpen={deckControls.isDrawerOpen}
        onClose={() => deckControls.setIsDrawerOpen(false)}
        activeSlides={deckControls.activeSlides}
        currentTrackIndex={deckControls.currentTrackIndex}
        onSelectSlide={deckControls.goToSlide}
        currentTrack={deckControls.currentTrack}
        onSelectTrack={deckControls.setTrack}
      />

      {/* Contact / Inquiry Modal */}
      <ContactModal
        isOpen={deckControls.contactModal.isOpen}
        type={deckControls.contactModal.type}
        onClose={deckControls.closeModal}
      />
    </div>
  );
}

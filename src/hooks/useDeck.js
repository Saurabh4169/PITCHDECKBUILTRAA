import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { DECK_CONTENT, TRACKS } from '../data/slides';

/**
 * useDeck Hook
 * Powers dual-presentation switching between:
 * - 'investor': 11-slide Investor Deck
 * - 'sales': 11-slide Product / Sales Deck
 * Supports keyboard navigation, touch swipes, fullscreen mode,
 * slide overview drawer, and contact modal.
 */
export function useDeck(allSlideComponents = [], componentMap = {}) {
  const getInitialState = () => {
    if (typeof window === 'undefined') {
      return { track: 'sales', slideIndex: 0 };
    }
    const hash = window.location.hash.replace('#', '');
    const params = new URLSearchParams(hash);
    const trackParam = params.get('track');
    const slideParam = parseInt(params.get('slide'), 10);

    const validTrack = TRACKS[trackParam] ? trackParam : 'sales';

    const directSlideMatch = hash.match(/^slide-(\d+)$/);
    if (directSlideMatch) {
      const num = parseInt(directSlideMatch[1], 10);
      return {
        track: 'sales',
        slideIndex: Math.min(Math.max(0, num - 1), allSlideComponents.length - 1),
      };
    }

    const initialIndex =
      !isNaN(slideParam) && slideParam >= 1
        ? Math.min(slideParam - 1, allSlideComponents.length - 1)
        : 0;
    return { track: validTrack, slideIndex: initialIndex };
  };

  const initialState = getInitialState();
  const [currentTrack, setCurrentTrack] = useState(initialState.track);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(initialState.slideIndex);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [contactModal, setContactModal] = useState({ isOpen: false, type: 'product' });

  // Active 11-slide data for the selected track ('investor' or 'sales')
  const activeSlideData = useMemo(() => {
    return DECK_CONTENT[currentTrack] || DECK_CONTENT.sales;
  }, [currentTrack]);

  const activeSlides = useMemo(() => {
    return activeSlideData.map((data, idx) => {
      const componentIndex = (data.slideNumber || idx + 1) - 1;
      const ResolvedComponent =
        (data.componentKey && componentMap[data.componentKey]) ||
        allSlideComponents[componentIndex];
      return {
        Component: ResolvedComponent,
        data,
        originalSlideNumber: idx + 1,
      };
    });
  }, [activeSlideData, allSlideComponents, componentMap]);

  const totalSlides = activeSlides.length;

  useEffect(() => {
    if (currentTrackIndex >= totalSlides) {
      setCurrentTrackIndex(Math.max(0, totalSlides - 1));
    }
  }, [totalSlides, currentTrackIndex]);

  // Sync state to URL hash
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentNum = currentTrackIndex + 1;
      window.location.hash = `track=${currentTrack}&slide=${currentNum}`;
    }
  }, [currentTrack, currentTrackIndex]);

  // Listen for browser hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const params = new URLSearchParams(hash);
      const trackParam = params.get('track');
      const slideParam = parseInt(params.get('slide'), 10);

      if (trackParam && TRACKS[trackParam] && trackParam !== currentTrack) {
        setCurrentTrack(trackParam);
      }
      if (!isNaN(slideParam) && slideParam >= 1) {
        const targetIndex = slideParam - 1;
        if (targetIndex !== currentTrackIndex && targetIndex < totalSlides) {
          setDirection(targetIndex > currentTrackIndex ? 1 : -1);
          setCurrentTrackIndex(targetIndex);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentTrack, currentTrackIndex, totalSlides]);

  // Switch track (always starts at Page 1 unless a specific targetIndex is passed)
  const setTrack = useCallback((newTrack, targetIndex = 0) => {
    if (TRACKS[newTrack]) {
      setCurrentTrack(newTrack);
      if (typeof targetIndex === 'number') {
        setDirection(1);
        setCurrentTrackIndex(targetIndex);
      }
    }
  }, []);

  const cycleTrack = useCallback(() => {
    const nextKey = currentTrack === 'investor' ? 'sales' : 'investor';
    setTrack(nextKey);
  }, [currentTrack, setTrack]);

  // Navigation handlers
  const goToSlide = useCallback(
    (index) => {
      if (index >= 0 && index < totalSlides && index !== currentTrackIndex) {
        setDirection(index > currentTrackIndex ? 1 : -1);
        setCurrentTrackIndex(index);
        setIsDrawerOpen(false);
      }
    },
    [currentTrackIndex, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentTrackIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentTrackIndex((prev) => prev + 1);
    } else if (currentTrack === 'investor') {
      // After Investor Deck Page 15, seamlessly start Sales Deck from its Home Page (01)
      setDirection(1);
      setCurrentTrack('sales');
      setCurrentTrackIndex(0);
    }
  }, [currentTrack, currentTrackIndex, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentTrackIndex > 0) {
      setDirection(-1);
      setCurrentTrackIndex((prev) => prev - 1);
    } else if (currentTrack === 'sales') {
      // Stepping back from Sales Deck Page 01 returns to Investor Deck Page 15
      const investorLastIdx = Math.max(0, (DECK_CONTENT.investor?.length || 15) - 1);
      setDirection(-1);
      setCurrentTrack('investor');
      setCurrentTrackIndex(investorLastIdx);
    }
  }, [currentTrack, currentTrackIndex]);

  // Fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Modal handlers
  const openModal = useCallback((type = 'product') => {
    setContactModal({ isOpen: true, type });
  }, []);

  const closeModal = useCallback(() => {
    setContactModal({ isOpen: false, type: 'product' });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'o' || e.key === 'O' || e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setIsDrawerOpen((prev) => !prev);
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        cycleTrack();
      } else if (e.key === 'Escape') {
        if (contactModal.isOpen) {
          closeModal();
        } else if (isDrawerOpen) {
          setIsDrawerOpen(false);
        } else if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    nextSlide,
    prevSlide,
    goToSlide,
    totalSlides,
    toggleFullscreen,
    cycleTrack,
    isDrawerOpen,
    contactModal.isOpen,
    closeModal,
  ]);

  // Touch Swipe
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  return {
    currentTrack,
    setTrack,
    cycleTrack,
    currentTrackInfo: TRACKS[currentTrack] || TRACKS.sales,
    currentTrackIndex,
    currentSlideNumber: activeSlides[currentTrackIndex]?.originalSlideNumber || 1,
    currentSlideData: activeSlides[currentTrackIndex]?.data || DECK_CONTENT.sales[0],
    CurrentSlideComponent: activeSlides[currentTrackIndex]?.Component,
    activeSlides,
    totalSlides,
    direction,
    nextSlide,
    prevSlide,
    goToSlide,
    hasNext: currentTrackIndex < totalSlides - 1 || currentTrack === 'investor',
    hasPrev: currentTrackIndex > 0 || currentTrack === 'sales',
    isFullscreen,
    toggleFullscreen,
    isDrawerOpen,
    setIsDrawerOpen,
    contactModal,
    openModal,
    closeModal,
    handleTouchStart,
    handleTouchEnd,
  };
}

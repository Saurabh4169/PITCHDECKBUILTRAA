import { useState, useEffect } from 'react';

/**
 * useScale Hook
 * Scales the 1280x720 fixed-aspect stage to fit the current viewport.
 * Below 768px wide, toggles `isMobile: true` for a stacked layout.
 */
export function useScale(baseWidth = 1280, baseHeight = 720) {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowSize.width < 768;

  const availableWidth = Math.max(windowSize.width - 48, 320);
  const availableHeight = Math.max(windowSize.height - 48, 240);

  const scaleX = availableWidth / baseWidth;
  const scaleY = availableHeight / baseHeight;
  const scale = Math.min(scaleX, scaleY);

  return {
    scale,
    isMobile,
    windowWidth: windowSize.width,
    windowHeight: windowSize.height,
    baseWidth,
    baseHeight,
  };
}

'use client';

import { useEffect } from 'react';

/**
 * One document-level listener that feeds the cursor position to whichever
 * .spotlight card is under the pointer, for the soft orange hover glow.
 */
const SpotlightEffect = () => {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        '.spotlight',
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      target.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return null;
};

export default SpotlightEffect;

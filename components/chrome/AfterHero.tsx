'use client';

import { useEffect, useState, type ReactNode } from 'react';

/**
 * Shows its children once the hero has left the screen. The hero has its own
 * buttons, and a second one on top of them only crowds the first screen.
 * Opacity, not a transform: a transform would stop `fixed` children from
 * sticking to the screen.
 */
export function AfterHero({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero-stage');
    if (!hero) return setShown(true);
    const io = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`transition-[opacity,visibility] duration-300 ${shown ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      {children}
    </div>
  );
}

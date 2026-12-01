'use client';

import { useEffect, useRef, useState } from 'react';

export function useWorkflowPlayback() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(motion.matches);
    const updateHidden = () => setHidden(document.hidden);
    updateMotion();
    updateHidden();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(element);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateHidden);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateHidden);
    };
  }, []);

  return { ref, playing: visible && !hidden, reduced };
}

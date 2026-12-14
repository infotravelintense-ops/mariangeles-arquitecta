'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.35 });

  useEffect(() => {
    if (!window?.matchMedia?.('(pointer: fine)')?.matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      setHovering(!!el?.closest?.('a, button, [data-cursor], input, textarea, label'));
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ translateX: sx, translateY: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
      >
        <motion.div
          animate={{
            width: hovering ? 56 : 26,
            height: hovering ? 56 : 26,
            opacity: hovering ? 1 : 0.55,
            scale: clicking ? 0.8 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="rounded-full border border-[var(--color-terracotta)]"
          style={{ marginLeft: '-50%', marginTop: '-50%', transform: 'translate(-50%,-50%)' }}
        />
      </motion.div>
      <motion.div
        style={{ translateX: x, translateY: y }}
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
      >
        <div
          className="w-1.5 h-1.5 rounded-full bg-[var(--color-terracotta)]"
          style={{ transform: 'translate(-50%,-50%)' }}
        />
      </motion.div>
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('pc_loaded')) {
      setShow(false);
      return;
    }
    document.body.classList.add('overflow-hidden');
    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100));
      setCount(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem('pc_loaded', '1');
      document.body.classList.remove('overflow-hidden');
    }, 950);
    return () => clearTimeout(t);
  }, [leaving]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          animate={leaving ? { y: '-100%' } : { y: 0 }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-[var(--color-charcoal)] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-16 h-16 md:w-20 md:h-20"
          >
            <Image src="/brand/logo_mark_white.png" alt="Pérez Cabrera Arquitectos" fill className="object-contain" priority sizes="80px" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 font-display text-sm tracking-[0.35em] uppercase text-white/70"
          >
            Pérez Cabrera
          </motion.p>
          <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-3">
            <div className="w-40 md:w-56 h-px bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-[var(--color-terracotta)]"
                style={{ width: `${count}%` }}
              />
            </div>
            <span className="font-mono text-xs text-white/40 tabular-nums">{count}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

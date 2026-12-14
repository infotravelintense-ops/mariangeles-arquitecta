'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface PageHeroProps {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ image, alt, eyebrow, title, subtitle }: PageHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section ref={ref} className="relative h-[65vh] md:h-[75vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover animate-hero-breathe"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 section-padding">
        <div className="max-content">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-8 h-px gold-rule" />
              <span className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>{eyebrow}</span>
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.02] max-w-4xl"
            style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-5 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </motion.div>
    </section>
  );
}

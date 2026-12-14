'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLang } from '@/lib/lang-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Phone } from 'lucide-react';

const navLinks = [
  { href: '/proyectos', key: 'nav.proyectos' },
  { href: '/estudio', key: 'nav.estudio' },
  { href: '/servicios', key: 'nav.servicios' },
  { href: '/contacto', key: 'nav.contacto' },
];

export function Header() {
  const { t, lang, setLang } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [isHeroPage, setIsHeroPage] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window?.scrollY ?? 0;
      setScrolled(y > 60);
      setHidden(y > 300 && y > lastY);
      setLastY(y);
    };
    // Detect if we're on a page with a dark hero
    const path = window?.location?.pathname ?? '';
    const heroPages = ['/proyectos', '/estudio', '/servicios', '/metodologia', '/contacto', '/faq'];
    setIsHeroPage(path === '/' || heroPages.some((p: string) => path === p || path?.startsWith?.(p + '/')));
    window?.addEventListener?.('scroll', onScroll, { passive: true });
    return () => window?.removeEventListener?.('scroll', onScroll);
  }, [lastY]);

  useEffect(() => {
    if (isOpen) {
      document?.body?.classList?.add?.('overflow-hidden');
    } else {
      document?.body?.classList?.remove?.('overflow-hidden');
    }
    return () => document?.body?.classList?.remove?.('overflow-hidden');
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          hidden && !isOpen ? '-translate-y-full' : 'translate-y-0'
        } ${scrolled ? 'bg-[var(--color-ivory)]/90 backdrop-blur-md shadow-sm' : 'bg-transparent'} ${!scrolled && isHeroPage ? 'text-white' : ''}`}
        style={!scrolled && isHeroPage ? { textShadow: '0 1px 4px rgba(0,0,0,0.5)' } : undefined}
      >
        <div className="max-content section-padding">
          <div className="flex items-center justify-between h-20 md:h-24">
            <Link href="/" className="relative z-50 flex items-center gap-3 group" onClick={() => setIsOpen(false)} data-cursor>
              <span className="relative block w-9 h-9 md:w-10 md:h-10 transition-transform duration-500 group-hover:rotate-[-6deg]">
                <Image
                  src={(!scrolled && isHeroPage) || isOpen ? '/brand/logo_mark_white.png' : '/brand/logo_mark_black.png'}
                  alt="Pérez Cabrera Arquitectos"
                  fill
                  className="object-contain"
                  priority
                  sizes="40px"
                />
              </span>
              <span className={`font-display text-base md:text-lg tracking-[0.16em] font-medium leading-none hidden sm:block ${(!scrolled && isHeroPage) || isOpen ? 'text-white' : 'text-[var(--color-charcoal)]'}`}>
                PÉREZ CABRERA
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks?.map?.((link: any) => (
                <Link
                  key={link?.href}
                  href={link?.href ?? '/'}
                  className={`text-sm tracking-widest uppercase transition-colors duration-300 ${!scrolled && isHeroPage ? 'text-white hover:text-white/80' : 'text-[var(--color-charcoal)]/70 hover:text-[var(--color-charcoal)]'}`}
                >
                  {t(link?.key ?? '')}
                </Link>
              )) ?? []}
              <button
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className={`text-xs tracking-widest uppercase transition-all duration-300 ml-4 px-4 py-1.5 rounded-btn ${!scrolled && isHeroPage ? 'text-white hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)] bg-black/30 border border-white/30' : 'text-[var(--color-charcoal)]/60 hover:text-[var(--color-gold)] hover:border-[var(--color-gold)]/50 border border-[var(--color-charcoal)]/20'}`}
              >
                {lang === 'es' ? 'EN' : 'ES'}
              </button>
            </nav>

            <button
              className="lg:hidden relative z-50 p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-[var(--color-ivory)]" />
              ) : (
                <Menu className={`w-6 h-6 ${!scrolled && isHeroPage ? 'text-white' : 'text-[var(--color-charcoal)]'}`} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[var(--color-charcoal)] flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks?.map?.((link: any, i: number) => (
                <motion.div
                  key={link?.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={link?.href ?? '/'}
                    onClick={() => setIsOpen(false)}
                    className="font-display text-3xl md:text-5xl text-[var(--color-ivory)] hover:text-[var(--color-gold-light)] transition-colors tracking-wide"
                  >
                    {t(link?.key ?? '')}
                  </Link>
                </motion.div>
              )) ?? []}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center gap-6 mt-8"
              >
                <button
                  onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                  className="text-sm tracking-widest uppercase text-[var(--color-ivory)]/60 hover:text-[var(--color-gold-light)] hover:border-[var(--color-gold-light)]/50 transition-all duration-300 border border-[var(--color-ivory)]/20 px-5 py-2 rounded-btn"
                >
                  {lang === 'es' ? 'English' : 'Español'}
                </button>
                <a
                  href="https://www.instagram.com/perezcabreraarq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-ivory)]/50 hover:text-[var(--color-ivory)] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="tel:+34661126073"
                  className="text-[var(--color-ivory)]/50 hover:text-[var(--color-ivory)] transition-colors"
                  aria-label="Teléfono"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

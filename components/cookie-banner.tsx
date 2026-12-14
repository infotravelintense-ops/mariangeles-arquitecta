'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '@/lib/lang-context';

export function CookieBanner() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('pc_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('pc_cookie_consent', 'accepted');
    setShow(false);
  };

  const reject = () => {
    localStorage.setItem('pc_cookie_consent', 'rejected');
    setShow(false);
  };

  if (pathname?.startsWith?.('/admin')) return null;
  if (!show) return null;

  const text = lang === 'es'
    ? 'Utilizamos cookies propias y de análisis para mejorar tu experiencia. Puedes aceptarlas, rechazarlas o consultar nuestra'
    : 'We use our own and analytics cookies to improve your experience. You can accept, reject or read our';
  const policyLabel = lang === 'es' ? 'política de cookies' : 'cookie policy';
  const acceptLabel = lang === 'es' ? 'Aceptar' : 'Accept';
  const rejectLabel = lang === 'es' ? 'Rechazar' : 'Reject';

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[60] bg-[var(--color-charcoal)] text-white/80 border-t border-white/10 p-4 md:px-8 md:py-5"
      style={{ animation: 'pc-fade-up 0.4s ease-out' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4">
        <p className="text-sm leading-relaxed flex-1">
          {text}{' '}
          <Link href="/politica-de-cookies" className="underline hover:text-[var(--color-gold-light)] transition-colors">
            {policyLabel}
          </Link>.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={reject}
            className="rounded-btn px-5 py-2 text-xs tracking-widest uppercase border border-white/30 hover:border-white/60 transition-colors"
          >
            {rejectLabel}
          </button>
          <button
            onClick={accept}
            className="btn-lux rounded-btn px-5 py-2 text-xs tracking-widest uppercase bg-[var(--color-gold)] text-white hover:bg-[var(--color-gold-light)]"
          >
            {acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

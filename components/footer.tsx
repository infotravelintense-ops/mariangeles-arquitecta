'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLang } from '@/lib/lang-context';
import { useSettings, instagramHandle } from '@/lib/settings-context';
import { Instagram } from 'lucide-react';

export function Footer() {
  const { t, lang } = useLang();
  const s = useSettings();

  return (
    <footer className="bg-[var(--color-charcoal)] text-[var(--color-ivory)]">
      {/* Info Section */}
      <div className="section-padding py-16">
        <div className="max-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="relative w-[190px] h-[92px] -ml-1 mb-4">
                <Image
                  src="/brand/logo_full_white.png"
                  alt="Pérez Cabrera Arquitectos"
                  fill
                  className="object-contain object-left"
                  sizes="190px"
                />
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                {lang === 'es' ? 'Estudio de Arquitectura' : 'Architecture Studio'}<br />
                Palma de Mallorca
              </p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/30 mb-4">{lang === 'es' ? 'Contacto' : 'Contact'}</p>
              <p className="text-sm text-white/60 leading-relaxed" suppressHydrationWarning>
                {s.contact_address}
              </p>
              <p className="text-sm text-white/60 mt-3">
                {s.contact_phone1 && (<><span suppressHydrationWarning>{s.contact_phone1}</span><br /></>)}
                {s.contact_phone2 && (<><span suppressHydrationWarning>{s.contact_phone2}</span><br /></>)}
                <span suppressHydrationWarning>{s.contact_email}</span>
              </p>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/30 mb-4">{lang === 'es' ? 'Redes' : 'Social'}</p>
              <a
                href={s.contact_instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 text-sm text-white/60 hover:text-[var(--color-gold-light)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {instagramHandle(s.contact_instagram) || '@perezcabreraarq'}
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <p className="text-xs text-white/30" suppressHydrationWarning>
                © 2026 Pérez Cabrera Arquitectos. {t('footer.rights')}.
              </p>
              <span className="text-xs text-white/20">·</span>
              <a href="https://adsventas.es" target="_blank" rel="noopener noreferrer" className="text-xs text-white/20 hover:text-[var(--color-gold-light)] transition-colors">
                {lang === 'es' ? 'Desarrollado por' : 'Developed by'} AdsVentas
              </a>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/aviso-legal" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {t('footer.legal')}
              </Link>
              <Link href="/politica-de-privacidad" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {t('footer.privacy')}
              </Link>
              <Link href="/politica-de-cookies" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {t('footer.cookies')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

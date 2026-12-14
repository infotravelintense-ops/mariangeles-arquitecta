'use client';
import { PageWrapper } from '@/components/page-wrapper';
import { useLang } from '@/lib/lang-context';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
export function NotFoundClient() {
  const { t } = useLang();
  return (
    <PageWrapper>
      <section className="min-h-[80vh] flex items-center justify-center section-padding bg-[var(--color-ivory)]">
        <div className="text-center">
          <p className="font-mono text-8xl md:text-[12rem] text-[var(--color-stone)]/20 leading-none">404</p>
          <h1 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] -mt-8 md:-mt-16">{t('notfound.title')}</h1>
          <p className="mt-4 text-[var(--color-charcoal)]/50 max-w-md mx-auto">{t('notfound.text')}</p>
          <Link href="/" className="inline-flex items-center gap-2 mt-8 text-sm tracking-widest uppercase text-[var(--color-terracotta)] hover:text-[var(--color-charcoal)] transition-colors">
            <ArrowLeft className="w-4 h-4" /> {t('notfound.back')}
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
}

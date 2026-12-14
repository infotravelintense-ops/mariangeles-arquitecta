'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import type { JournalArticle } from '@/data/journal';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function JournalClient({ articles = [] }: { articles?: JournalArticle[] }) {
  const { t, lang } = useLang();
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <PageWrapper>
      <PageHero
        image="/metodologia/mat_05_visita_centro.jpg"
        alt={lang === 'es' ? 'Reflexiones sobre arquitectura' : 'Reflections on architecture'}
        eyebrow="Journal"
        title={lang === 'es' ? 'Reflexiones, procesos y materiales' : 'Reflections, processes and materials'}
        subtitle={t('journal.subtitle')}
      />

      {/* Featured article */}
      {featured && (
        <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
          <div className="max-content">
            <FadeIn>
              <Link href={`/journal/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)]">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title[lang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 text-xs mb-4">
                    <span className="tracking-[0.3em] uppercase text-[var(--color-gold)]">{featured.category[lang]}</span>
                    <span className="text-[var(--color-warm-gray)] font-mono">{featured.date}</span>
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors leading-[1.1]">
                    {featured.title[lang]}
                  </h2>
                  <p className="mt-4 text-[var(--color-charcoal)]/60 leading-relaxed">{featured.excerpt[lang]}</p>
                  <span className="mt-6 link-underline inline-flex items-center gap-1 text-xs tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] pb-1">
                    {t('journal.readmore')} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Rest of articles */}
      <section className="pb-24 md:pb-40 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {rest.map((article: JournalArticle, i: number) => (
              <FadeIn key={article.slug} delay={i * 0.08}>
                <Link href={`/journal/${article.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)]">
                    <Image
                      src={article.coverImage}
                      alt={article.title[lang]}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="mt-5">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="tracking-[0.3em] uppercase text-[var(--color-gold)]">{article.category[lang]}</span>
                      <span className="text-[var(--color-warm-gray)] font-mono">{article.date}</span>
                    </div>
                    <h2 className="font-display text-xl md:text-2xl tracking-tight text-[var(--color-charcoal)] mt-3 group-hover:text-[var(--color-gold)] transition-colors">
                      {article.title[lang]}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--color-charcoal)]/60 leading-relaxed">{article.excerpt[lang]}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

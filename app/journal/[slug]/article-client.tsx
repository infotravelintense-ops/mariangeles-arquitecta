'use client';
import { PageWrapper } from '@/components/page-wrapper';
import { useLang } from '@/lib/lang-context';
import type { JournalArticle } from '@/data/journal';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export function ArticleClient({ article, related = [] }: { article: JournalArticle; related?: JournalArticle[] }) {
  const { t, lang } = useLang();

  if (!article) {
    return <PageWrapper><div className="pt-40 pb-20 text-center section-padding"><p>Artículo no encontrado</p></div></PageWrapper>;
  }

  const content = article?.content?.[lang] ?? '';

  return (
    <PageWrapper>
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image src={article?.coverImage ?? ''} alt={article?.title?.[lang] ?? ''} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 pb-12 section-padding">
          <div className="max-content">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 text-xs text-white/80 mb-3">
                <span className="tracking-widest uppercase">{article?.category?.[lang] ?? ''}</span>
                <span className="font-mono">{article?.date ?? ''}</span>
              </div>
              <h1 className="font-display text-3xl md:text-5xl text-white tracking-tight max-w-3xl">{article?.title?.[lang] ?? ''}</h1>
            </motion.div>
          </div>
        </div>
      </section>

      <article className="py-16 md:py-24 section-padding bg-[var(--color-ivory)]">
        <div
          className="max-w-[700px] mx-auto project-rich-text"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>

      {(related?.length ?? 0) > 0 && (
        <section className="py-16 section-padding bg-[var(--color-sand)]/30">
          <div className="max-content">
            <h3 className="font-display text-2xl tracking-tight text-[var(--color-charcoal)] mb-8">{t('journal.related')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related?.map?.((r: JournalArticle) => (
                <Link key={r?.slug} href={`/journal/${r?.slug ?? ''}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lux bg-[var(--color-sand)]">
                    <Image src={r?.coverImage ?? ''} alt={r?.title?.[lang] ?? ''} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="50vw" />
                  </div>
                  <p className="mt-3 font-display text-lg text-[var(--color-charcoal)] group-hover:text-[var(--color-terracotta)] transition-colors">{r?.title?.[lang] ?? ''}</p>
                </Link>
              )) ?? []}
            </div>
          </div>
        </section>
      )}

      <section className="py-8 section-padding bg-[var(--color-ivory)] text-center">
        <Link href="/journal" className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors">
          <ArrowLeft className="w-4 h-4" /> {t('journal.title')}
        </Link>
      </section>
    </PageWrapper>
  );
}

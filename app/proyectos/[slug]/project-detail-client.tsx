'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { useLang } from '@/lib/lang-context';
import { type Project, type ProjectImage } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, X, MapPin, Calendar, Tag, Info, ArrowUpRight } from 'lucide-react';

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }: {
  images: ProjectImage[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const img = images?.[currentIndex];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white z-10" aria-label="Cerrar">
        <X className="w-8 h-8" />
      </button>
      <button
        onClick={(e) => { e?.stopPropagation?.(); onPrev(); }}
        className="absolute left-4 md:left-8 text-white/80 hover:text-white z-10"
        aria-label="Anterior"
      >
        <ArrowLeft className="w-8 h-8" />
      </button>
      <button
        onClick={(e) => { e?.stopPropagation?.(); onNext(); }}
        className="absolute right-4 md:right-8 text-white/80 hover:text-white z-10"
        aria-label="Siguiente"
      >
        <ArrowRight className="w-8 h-8" />
      </button>
      <div className="relative w-[90vw] h-[85vh]" onClick={(e) => e?.stopPropagation?.()}>
        {img && (
          <Image
            src={img?.src ?? ''}
            alt={img?.alt ?? ''}
            fill
            className="object-contain"
            sizes="90vw"
            priority
          />
        )}
      </div>
      <p className="absolute bottom-6 text-white/70 text-xs font-mono">
        {(currentIndex ?? 0) + 1} / {images?.length ?? 0}
      </p>
    </motion.div>
  );
}

export function ProjectDetailClient({ project, nextProject }: { project?: Project; nextProject?: Project }) {
  const { t, lang } = useLang();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => {
      const len = project?.images?.length ?? 1;
      return prev !== null ? ((prev - 1 + len) % len) : null;
    });
  }, [project?.images?.length]);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => {
      const len = project?.images?.length ?? 1;
      return prev !== null ? ((prev + 1) % len) : null;
    });
  }, [project?.images?.length]);

  if (!project) {
    return (
      <PageWrapper>
        <div className="pt-40 pb-20 section-padding text-center">
          <p className="text-[var(--color-warm-gray)]">Proyecto no encontrado</p>
          <Link href="/proyectos" className="mt-4 inline-block text-[var(--color-terracotta)]">Volver</Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <Image
          src={project?.coverImage ?? ''}
          alt={project?.title?.[lang] ?? ''}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />
        <div className="absolute bottom-0 left-0 right-0 pb-12 md:pb-20 section-padding">
          <div className="max-content">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="font-mono text-sm text-white/80">{project?.number}</p>
              <h1 className="font-display text-3xl md:text-5xl lg:text-6xl text-white tracking-tight mt-2">
                {project?.title?.[lang] ?? ''}
              </h1>
              {project?.subtitle && (
                <p className="font-display text-xl md:text-2xl text-white/70 mt-2">
                  {project?.subtitle?.[lang] ?? ''}
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info + Description */}
      <section className="py-16 md:py-24 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--color-terracotta)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)]">{t('projects.location')}</p>
                  <p className="text-sm text-[var(--color-charcoal)] mt-1">{project?.location?.[lang] ?? ''}</p>
                </div>
              </div>
              {project?.year && (
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[var(--color-terracotta)] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)]">{t('projects.year')}</p>
                    <p className="text-sm text-[var(--color-charcoal)] mt-1">{project.year}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <Tag className="w-4 h-4 text-[var(--color-terracotta)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)]">{t('projects.category')}</p>
                  <p className="text-sm text-[var(--color-charcoal)] mt-1">{project?.category?.[lang] ?? ''}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Info className="w-4 h-4 text-[var(--color-terracotta)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)]">{t('projects.status')}</p>
                  <p className="text-sm text-[var(--color-charcoal)] mt-1">{project?.status?.[lang] ?? ''}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              {project?.description?.[lang] && (
                <div
                  className="project-rich-text text-lg text-[var(--color-charcoal)]/80 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: project?.description?.[lang] ?? '' }}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-8 md:py-12 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project?.images?.map?.((img: ProjectImage, i: number) => (
              <motion.div
                key={img?.src ?? i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
                className={`relative cursor-pointer overflow-hidden rounded-lux bg-[var(--color-sand)] ${
                  i === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
                onClick={() => openLightbox(i)}
              >
                <Image
                  src={img?.src ?? ''}
                  alt={img?.alt ?? ''}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes={i === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                />
              </motion.div>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* Next project */}
      {nextProject && (
        <Link href={`/proyectos/${nextProject?.slug ?? ''}`} className="group block">
          <section className="relative h-[50vh] overflow-hidden">
            <Image
              src={nextProject?.coverImage ?? ''}
              alt={nextProject?.title?.[lang] ?? ''}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
              <p className="text-xs tracking-widest uppercase text-white/70">{t('projects.next')}</p>
              <p className="font-display text-3xl md:text-5xl text-white mt-3 tracking-tight">
                {nextProject?.title?.[lang] ?? ''}
              </p>
              <p className="text-sm text-white/80 mt-2">{nextProject?.subtitle?.[lang] ?? ''}</p>
            </div>
          </section>
        </Link>
      )}

      {/* Back */}
      <section className="py-12 section-padding bg-[var(--color-ivory)] text-center">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {t('projects.back')}
        </Link>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={project?.images ?? []}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}

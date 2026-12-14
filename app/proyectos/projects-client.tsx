'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { useLang } from '@/lib/lang-context';
import { type Project } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin } from 'lucide-react';

const categories = [
  { slug: 'all', es: 'Todos', en: 'All' },
  { slug: 'obra-nueva', es: 'Obra nueva', en: 'New construction' },
  { slug: 'reformas', es: 'Reformas', en: 'Renovations' },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/proyectos/${project?.slug ?? ''}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lux bg-[var(--color-sand)] shadow-lux">
          <Image
            src={project?.coverImage ?? ''}
            alt={project?.title?.[lang] ?? ''}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/10 transition-colors duration-500" />
        </div>
        <div className="mt-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--color-terracotta)]">{project?.number ?? ''}</span>
            <span className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)]">{project?.category?.[lang] ?? ''}</span>
          </div>
          <h3 className="font-display text-lg md:text-xl tracking-tight text-[var(--color-charcoal)] mt-2 group-hover:text-[var(--color-terracotta)] transition-colors">
            {project?.title?.[lang] ?? ''}
          </h3>
          <p className="text-sm text-[var(--color-warm-gray)] mt-1 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {project?.subtitle?.[lang] ?? project?.location?.[lang] ?? ''}
            {project?.year ? ` · ${project.year}` : ''}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function ProjectsClient({ projects = [] }: { projects?: Project[] }) {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? projects : projects?.filter?.((p: Project) => p?.categorySlug === filter) ?? [];

  return (
    <PageWrapper>
      <section className="pt-32 md:pt-40 pb-24 md:pb-40 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px gold-rule" />
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">Portfolio</p>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight text-[var(--color-charcoal)] leading-[1.02]">
            {t('projects.title')}
          </h1>
          <p className="mt-6 text-lg text-[var(--color-charcoal)]/60 max-w-2xl leading-relaxed">
            {t('projects.subtitle')}
          </p>
          <div className="flex items-center gap-3 mt-10 flex-wrap">
            {categories?.map?.((cat: any) => (
              <button
                key={cat?.slug}
                onClick={() => setFilter(cat?.slug ?? 'all')}
                data-cursor
                className={`rounded-btn text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-300 border ${
                  filter === cat?.slug
                    ? 'bg-[var(--color-charcoal)] text-[var(--color-ivory)] border-[var(--color-charcoal)]'
                    : 'bg-transparent text-[var(--color-charcoal)]/60 hover:text-[var(--color-charcoal)] hover:border-[var(--color-gold)]/50 border-[var(--color-stone)]/30'
                }`}
              >
                {cat?.[lang] ?? ''}
              </button>
            )) ?? []}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-16">
            {filtered?.map?.((project: Project, i: number) => (
              <ProjectCard key={project?.slug ?? i} project={project} index={i} />
            )) ?? []}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}

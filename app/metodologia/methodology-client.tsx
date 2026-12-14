'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Eye, Compass, Paintbrush, Ruler, Hammer, Package } from 'lucide-react';

const phases = [
  { num: '01', key: 'method.phase1', icon: Eye, images: ['/reforma_palma/rp_metodo_toma_datos_01.jpg', '/reforma_palma/rp_metodo_toma_datos_02.jpg'] },
  { num: '02', key: 'method.phase2', icon: Compass, images: ['/metodologia/mat_07_render_cocina.jpg'] },
  { num: '03', key: 'method.phase3', icon: Paintbrush, images: ['/metodologia/mat_05_visita_centro.jpg', '/metodologia/mat_01_mecanismos_fontini.jpg', '/metodologia/mat_10_expo_suelos.jpg'] },
  { num: '04', key: 'method.phase4', icon: Ruler, images: [] },
  { num: '05', key: 'method.phase5', icon: Hammer, images: ['/reforma_palma/rp_proceso_demolicion_01.jpg', '/reforma_palma/rp_proceso_tabiqueria_01.jpg', '/reforma_palma/rp_proceso_instalaciones_01.jpg'] },
  { num: '06', key: 'method.phase6', icon: Package, images: ['/reforma_palma/rp_resultado_01.jpg', '/reforma_palma/rp_proceso_acabados_01.jpg'] },
];

export function MethodologyClient() {
  const { t, lang } = useLang();
  return (
    <PageWrapper>
      <PageHero
        image="/metodologia/mat_05_visita_centro.jpg"
        alt={t('method.title')}
        eyebrow={lang === 'es' ? 'Metodología' : 'Methodology'}
        title={t('method.title')}
        subtitle={t('method.subtitle')}
      />

      {/* Introduction */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px gold-rule" />
                <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                  {lang === 'es' ? 'Nuestro proceso' : 'Our process'}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-tight">
                {lang === 'es' ? 'Seis fases, un solo compromiso' : 'Six phases, one commitment'}
              </h2>
              <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Cada proyecto sigue un camino claro y estructurado, pero nunca rígido. Estas seis fases nos permiten acompañarte desde la primera idea hasta la entrega de llaves, con transparencia en cada paso y comunicación constante.'
                  : 'Every project follows a clear and structured path, but never a rigid one. These six phases allow us to accompany you from the initial idea to the handover of keys, with transparency at every step and constant communication.'}
              </p>
              <p className="mt-4 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Mariángeles dirige personalmente cada fase. No delegamos el proyecto en terceros: la misma persona que escucha tu idea es la que supervisa la colocación de la última pieza de mobiliario.'
                  : 'Mariángeles personally leads every phase. We don\'t delegate the project to third parties: the same person who listens to your idea oversees the placement of the last piece of furniture.'}
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-3 gap-6 text-center">
                {[
                  { num: '6', label: lang === 'es' ? 'Fases de proyecto' : 'Project phases' },
                  { num: '48h', label: lang === 'es' ? 'Respuesta máxima' : 'Max response time' },
                  { num: '1×', label: lang === 'es' ? 'Visita semanal a obra' : 'Weekly site visit' },
                ].map((s) => (
                  <div key={s.num}>
                    <span className="font-display italic text-4xl md:text-5xl text-gold-gradient">{s.num}</span>
                    <p className="mt-2 text-xs tracking-wider uppercase text-[var(--color-warm-gray)]">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="pb-24 md:pb-40 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="space-y-24 md:space-y-32">
            {phases?.map?.((phase: any, i: number) => {
              const Icon = phase?.icon;
              const isEven = i % 2 === 0;
              return (
                <FadeIn key={phase?.num ?? i}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${!isEven ? 'lg:direction-rtl' : ''}`}>
                    <div className={!isEven ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="font-display italic text-5xl text-gold-gradient">{phase?.num}</span>
                        {Icon && <Icon className="w-5 h-5 text-[var(--color-warm-gray)]" />}
                      </div>
                      <h2 className="font-display text-2xl md:text-4xl tracking-tight text-[var(--color-charcoal)]">
                        {t(`${phase?.key ?? ''}.title`)}
                      </h2>
                      <p className="text-sm tracking-widest uppercase text-[var(--color-warm-gray)] mt-2">
                        {t(`${phase?.key ?? ''}.subtitle`)}
                      </p>
                      <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                        {t(`${phase?.key ?? ''}.text`)}
                      </p>
                    </div>
                    <div className={`${!isEven ? 'lg:order-1' : ''} ${(phase?.images?.length ?? 0) > 0 ? 'grid gap-3' : ''} ${(phase?.images?.length ?? 0) > 1 ? 'grid-cols-2' : ''}`}>
                      {phase?.images?.map?.((src: string, j: number) => (
                        <div key={src ?? j} className={`relative overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)] ${(phase?.images?.length ?? 0) > 1 && j === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'}`}>
                          <Image src={src ?? ''} alt={`${t(`${phase?.key ?? ''}.title`)} - imagen ${j + 1}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                        </div>
                      )) ?? []}
                    </div>
                  </div>
                </FadeIn>
              );
            }) ?? []}
          </div>
        </div>
      </section>

      {/* Commitment strip */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/30">
        <div className="max-content text-center">
          <FadeIn>
            <p className="font-display italic text-2xl md:text-4xl text-[var(--color-charcoal)] leading-tight max-w-3xl mx-auto">
              {lang === 'es'
                ? '"No delegamos. La misma persona que escucha tu idea es la que supervisa la entrega de llaves."'
                : '"We don\'t delegate. The same person who listens to your idea oversees the handover of keys."'}
            </p>
            <p className="mt-6 text-sm text-[var(--color-gold)] tracking-widest uppercase">
              Mª de los Ángeles Pérez Cabrera
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mt-12">
              <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
                {lang === 'es' ? 'Cuéntanos tu proyecto' : 'Tell us about your project'} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}

'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Award, Calendar, Building } from 'lucide-react';

export function MariangelesClient() {
  const { t, lang } = useLang();
  return (
    <PageWrapper>
      <PageHero
        image="/reforma_palma/rp_metodo_toma_datos_01.jpg"
        alt={t('about.title')}
        eyebrow={lang === 'es' ? 'La arquitecta' : 'The architect'}
        title={t('about.title')}
        subtitle={t('about.role')}
      />

      {/* Bio section */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lux shadow-lux">
                <Image
                  src="/brand/retrato_mariangeles.jpg"
                  alt="Mª de los Ángeles Pérez Cabrera"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </FadeIn>
            <div className="lg:pt-6">
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-px gold-rule" />
                  <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                    {lang === 'es' ? 'Biografía' : 'Biography'}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl tracking-tight text-[var(--color-charcoal)]">
                  {lang === 'es' ? 'Proyectar desde la escucha' : 'Designing from listening'}
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="mt-8 text-lg text-[var(--color-charcoal)]/70 leading-[1.85]">
                  {t('about.p1')}
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="mt-5 text-lg text-[var(--color-charcoal)]/70 leading-[1.85]">
                  {t('about.p2')}
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <p className="mt-5 text-lg text-[var(--color-charcoal)]/70 leading-[1.85]">
                  {t('about.p3')}
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/20">
        <div className="max-content">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px gold-rule" />
              <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                {lang === 'es' ? 'Trayectoria' : 'Career'}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)]">
              {lang === 'es' ? 'Más de una década en Mallorca' : 'Over a decade in Mallorca'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {[
              { icon: Calendar, year: '2013', es: 'Llegada a Mallorca y primeros proyectos colaborativos en la isla.', en: 'Arrival in Mallorca and first collaborative projects on the island.' },
              { icon: Building, year: '2018', es: 'Fundación del estudio propio. Dirección independiente de todos los proyectos.', en: 'Founded own studio. Independent management of all projects.' },
              { icon: MapPin, year: '2019–23', es: 'Consolidación en vivienda contemporánea y reforma integral por toda Mallorca.', en: 'Consolidation in contemporary housing and full renovation across Mallorca.' },
              { icon: Award, year: '2024–26', es: '+19 proyectos completados en 10+ municipios de la isla.', en: '19+ projects completed across 10+ municipalities on the island.' },
            ].map((m, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-8 rounded-lux bg-white/60 border border-[var(--color-stone)]/15 shadow-lux">
                  <m.icon className="w-5 h-5 text-[var(--color-gold)] mb-4" />
                  <span className="font-display italic text-2xl text-gold-gradient">{m.year}</span>
                  <p className="mt-3 text-sm text-[var(--color-charcoal)]/70 leading-relaxed">{lang === 'es' ? m.es : m.en}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* On-site images */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] mb-12">
              {lang === 'es' ? 'En obra' : 'On site'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FadeIn>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lux shadow-lux">
                <Image src="/reforma_palma/rp_metodo_toma_datos_02.jpg" alt={lang === 'es' ? 'Mariángeles revisando planos con cliente' : 'Mariángeles reviewing plans with client'} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lux shadow-lux">
                <Image src="/reforma_palma/rp_proceso_tabiqueria_01.jpg" alt={lang === 'es' ? 'Supervisión de obra' : 'Construction supervision'} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <p className="mt-8 text-lg text-[var(--color-charcoal)]/60 leading-relaxed max-w-3xl">
              {lang === 'es'
                ? 'Presencia semanal en cada obra. Supervisión directa de demoliciones, instalaciones, tabiquería, acabados y cada detalle constructivo. La dirección de obra no se delega.'
                : 'Weekly presence at every site. Direct supervision of demolitions, installations, partitions, finishes and every construction detail. Construction management is never delegated.'}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy quote */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/30">
        <div className="max-content text-center">
          <FadeIn>
            <p className="font-display italic text-2xl md:text-4xl text-[var(--color-charcoal)] leading-tight max-w-3xl mx-auto">
              {lang === 'es'
                ? '"Cada proyecto es distinto porque cada cliente lo es. Lo que permanece es el compromiso con la calidad, el detalle y el acompañamiento completo."'
                : '"Every project is different because every client is. What remains is the commitment to quality, detail and complete accompaniment."'}
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mt-12">
              <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
                {lang === 'es' ? 'Contactar con el estudio' : 'Contact the studio'} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}

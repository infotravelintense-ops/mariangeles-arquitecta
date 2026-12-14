'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Compass, Sun, Mountain, Hammer } from 'lucide-react';

const projects = [
  { title: 'Campos', image: '/campos/campos_ext_05.jpg', slug: 'campos' },
  { title: 'Santa Margalida', image: '/santa_margalida/sm_ext_01.jpg', slug: 'santa-margalida' },
  { title: 'Montuïri', image: '/montuiri/montuiri_01.jpg', slug: 'montuiri' },
  { title: 'Santa Ponça', image: '/santa_ponca/sp_01.jpg', slug: 'santa-ponca' },
];

export function ServiceDetailClient() {
  const { lang } = useLang();

  return (
    <PageWrapper>
      <PageHero
        image="/santa_margalida/sm_ext_01.jpg"
        alt={lang === 'es' ? 'Obra nueva' : 'New construction'}
        eyebrow={lang === 'es' ? 'Servicios' : 'Services'}
        title={lang === 'es' ? 'Obra nueva' : 'New construction'}
        subtitle={lang === 'es' ? 'Viviendas que nacen del lugar: su orientación, su topografía, su luz.' : 'Homes born from the site: its orientation, its topography, its light.'}
      />

      {/* Description */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px gold-rule" />
                <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                  {lang === 'es' ? 'Obra nueva residencial' : 'Residential new builds'}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-tight">
                {lang === 'es' ? 'Proyectar desde el lugar' : 'Designing from the site'}
              </h2>
              <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Proyectamos viviendas unifamiliares, adosadas y promociones residenciales en Mallorca. Cada proyecto nace del lugar: su orientación, su topografía, sus vistas y su relación con el entorno.'
                  : 'We design detached houses, townhouses and residential developments in Mallorca. Each project is born from the site: its orientation, topography, views and relationship with the surroundings.'}
              </p>
              <p className="mt-4 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Trabajamos desde el anteproyecto hasta la dirección de obra, con presencia semanal en cada construcción. Tramitamos licencias, coordinamos la constructora y supervisamos cada fase hasta la entrega de llaves.'
                  : 'We work from the preliminary design to construction management, with weekly presence at every build. We process permits, coordinate the builder and supervise every phase until handover.'}
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Compass, es: 'Estudio del lugar', en: 'Site study', desc: { es: 'Orientación, vistas, topografía y normativa urbanística.', en: 'Orientation, views, topography and planning regulations.' } },
                  { icon: Sun, es: 'Diseño bioclimático', en: 'Bioclimatic design', desc: { es: 'Ventilación cruzada, captación solar y aislamiento eficiente.', en: 'Cross ventilation, solar gain and efficient insulation.' } },
                  { icon: Mountain, es: 'Integración paisajística', en: 'Landscape integration', desc: { es: 'Materiales autóctonos y respeto al entorno natural.', en: 'Local materials and respect for the natural environment.' } },
                  { icon: Hammer, es: 'Dirección de obra', en: 'Construction mgmt.', desc: { es: 'Visitas semanales, control de calidad y coordinación integral.', en: 'Weekly visits, quality control and full coordination.' } },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-lux bg-[var(--color-sand)]/30 border border-[var(--color-stone)]/15">
                    <item.icon className="w-5 h-5 text-[var(--color-gold)] mb-3" />
                    <h3 className="font-display text-base text-[var(--color-charcoal)] mb-2">{lang === 'es' ? item.es : item.en}</h3>
                    <p className="text-xs text-[var(--color-charcoal)]/60 leading-relaxed">{lang === 'es' ? item.desc.es : item.desc.en}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/20">
        <div className="max-content">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] mb-12">
              {lang === 'es' ? 'Proyectos de obra nueva' : 'New build projects'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects?.map?.((p: any, i: number) => (
              <FadeIn key={p?.slug ?? i} delay={i * 0.1}>
                <Link href={`/proyectos/${p?.slug ?? ''}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)]">
                    <Image src={p?.image ?? ''} alt={p?.title ?? ''} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                  <p className="mt-3 font-display text-lg text-[var(--color-charcoal)] group-hover:text-[var(--color-terracotta)] transition-colors">{p?.title ?? ''}</p>
                </Link>
              </FadeIn>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 section-padding bg-[var(--color-ivory)] text-center">
        <FadeIn>
          <p className="font-display text-2xl md:text-3xl text-[var(--color-charcoal)] mb-8">
            {lang === 'es' ? '¿Tienes un terreno y quieres construir?' : 'Do you have a plot and want to build?'}
          </p>
          <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
            {lang === 'es' ? 'Cuéntanos tu proyecto' : 'Tell us about your project'} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}

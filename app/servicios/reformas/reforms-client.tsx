'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Layers, Paintbrush, Wrench, Eye } from 'lucide-react';

const projects = [
  { title: 'Reforma Palma', image: '/reforma_palma/rp_resultado_01.jpg', slug: 'reforma-palma' },
  { title: 'Calvià Vila', image: '/dossier_proyectos/calvia_vila/calvia_vila_00.jpg', slug: 'calvia-vila' },
  { title: 'Manacor', image: '/dossier_proyectos/manacor/manacor_00.jpg', slug: 'manacor' },
];

export function ReformsClient() {
  const { lang } = useLang();

  return (
    <PageWrapper>
      <PageHero
        image="/reforma_palma/rp_resultado_01.jpg"
        alt={lang === 'es' ? 'Reformas integrales' : 'Full renovations'}
        eyebrow={lang === 'es' ? 'Servicios' : 'Services'}
        title={lang === 'es' ? 'Reformas integrales' : 'Full renovations'}
        subtitle={lang === 'es' ? 'Transformar un espacio existente con criterio arquitectónico.' : 'Transforming an existing space with architectural criteria.'}
      />

      {/* Content */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px gold-rule" />
                <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                  {lang === 'es' ? 'Reforma integral' : 'Full renovation'}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-tight">
                {lang === 'es' ? 'Otra forma de vivir tu espacio' : 'Another way to live your space'}
              </h2>
              <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Transformar un espacio existente requiere tanto criterio como construir desde cero. Redistribuimos, seleccionamos materiales, dirigimos cada fase y acompañamos al cliente en cada decisión. Reforma parcial, integral o llave en mano.'
                  : 'Transforming an existing space requires as much judgement as building from scratch. We redesign layouts, select materials, direct every phase and accompany the client in every decision. Partial, full or turnkey renovation.'}
              </p>
              <p className="mt-4 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Nos encargamos de la tramitación de licencias, la coordinación con la constructora, el seguimiento de las instalaciones y el control de calidad de cada acabado. Presencia semanal en obra garantizada.'
                  : 'We handle permit processing, coordination with the builder, monitoring of installations and quality control of every finish. Guaranteed weekly site presence.'}
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Layers, es: 'Redistribución', en: 'Layout redesign', desc: { es: 'Nuevas distribuciones adaptadas a cómo vives realmente.', en: 'New layouts adapted to how you actually live.' } },
                  { icon: Paintbrush, es: 'Materiales', en: 'Materials', desc: { es: 'Selección y asesoramiento en acabados, carpinterías e iluminación.', en: 'Selection and advice on finishes, joinery and lighting.' } },
                  { icon: Wrench, es: 'Instalaciones', en: 'Installations', desc: { es: 'Electricidad, fontanería, climatización — todo renovado y actualizado.', en: 'Electricity, plumbing, HVAC — all renewed and updated.' } },
                  { icon: Eye, es: 'Supervisión directa', en: 'Direct supervision', desc: { es: 'Presencia semanal en obra y control de calidad riguroso.', en: 'Weekly site presence and rigorous quality control.' } },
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
              {lang === 'es' ? 'Reformas realizadas' : 'Completed renovations'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects?.map?.((p: any, i: number) => (
              <FadeIn key={p?.slug ?? i} delay={i * 0.1}>
                <Link href={`/proyectos/${p?.slug ?? ''}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)]">
                    <Image src={p?.image ?? ''} alt={p?.title ?? ''} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="33vw" />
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
            {lang === 'es' ? '¿Quieres transformar tu vivienda?' : 'Want to transform your home?'}
          </p>
          <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
            {lang === 'es' ? 'Cuéntanos tu proyecto' : 'Tell us about your project'} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}

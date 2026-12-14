'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Lightbulb, Palette, Sofa, Gem } from 'lucide-react';

const galleryImages = [
  '/metodologia/mat_01_mecanismos_fontini.jpg',
  '/metodologia/mat_03_interruptores_jung.jpg',
  '/metodologia/mat_09_lamas_roble.jpg',
  '/metodologia/mat_02_placas_marmol.jpg',
  '/reforma_palma/rp_resultado_03.jpg',
  '/dossier_proyectos/manacor/manacor_01.jpg',
];

export function InteriorClient() {
  const { lang } = useLang();

  return (
    <PageWrapper>
      <PageHero
        image="/reforma_palma/rp_resultado_03.jpg"
        alt={lang === 'es' ? 'Interiorismo' : 'Interior design'}
        eyebrow={lang === 'es' ? 'Servicios' : 'Services'}
        title={lang === 'es' ? 'Interiorismo' : 'Interior design'}
        subtitle={lang === 'es' ? 'Cada pieza, cada textura, cada punto de luz — con intención.' : 'Every piece, every texture, every light point — with intention.'}
      />

      {/* Content */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <FadeIn>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px gold-rule" />
                <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                  {lang === 'es' ? 'Diseño de interiores' : 'Interior design'}
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-tight">
                {lang === 'es' ? 'Espacios con carácter' : 'Spaces with character'}
              </h2>
              <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'El interiorismo forma parte natural de nuestro trabajo. Seleccionamos acabados, mecanismos, iluminación, mobiliario y cada pieza que da coherencia a un espacio.'
                  : 'Interior design is a natural part of our work. We select finishes, fittings, lighting, furniture and every piece that gives coherence to a space.'}
              </p>
              <p className="mt-4 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                {lang === 'es'
                  ? 'Acompañamos al cliente en las visitas a proveedores y centros de materiales para que cada elección sea consciente y personal. Trabajamos con una red de proveedores de confianza en Mallorca y península.'
                  : 'We accompany the client to supplier and material centre visits so every choice is conscious and personal. We work with a trusted network of suppliers in Mallorca and mainland Spain.'}
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Palette, es: 'Acabados', en: 'Finishes', desc: { es: 'Pavimentos, revestimientos, pinturas y texturas seleccionados con criterio.', en: 'Floors, wall coverings, paints and textures selected with criteria.' } },
                  { icon: Lightbulb, es: 'Iluminación', en: 'Lighting', desc: { es: 'Proyecto de iluminación natural y artificial para cada estancia.', en: 'Natural and artificial lighting design for every room.' } },
                  { icon: Sofa, es: 'Mobiliario', en: 'Furniture', desc: { es: 'Propuestas de mobiliario que complementan la arquitectura.', en: 'Furniture proposals that complement the architecture.' } },
                  { icon: Gem, es: 'Detalles', en: 'Details', desc: { es: 'Mecanismos, griferías, tiradores — los detalles que marcan la diferencia.', en: 'Switches, taps, handles — the details that make the difference.' } },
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

      {/* Gallery */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/20">
        <div className="max-content">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] mb-12">
              {lang === 'es' ? 'Materiales y detalles' : 'Materials and details'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages?.map?.((src: string, i: number) => (
              <FadeIn key={src ?? i} delay={i * 0.05}>
                <div className="relative aspect-square overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)]">
                  <Image src={src ?? ''} alt={lang === 'es' ? `Detalle de interiorismo ${i + 1}` : `Interior design detail ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 50vw, 33vw" />
                </div>
              </FadeIn>
            )) ?? []}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 section-padding bg-[var(--color-ivory)] text-center">
        <FadeIn>
          <p className="font-display text-2xl md:text-3xl text-[var(--color-charcoal)] mb-8">
            {lang === 'es' ? '¿Buscas un interiorismo con criterio?' : 'Looking for interior design with purpose?'}
          </p>
          <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
            {lang === 'es' ? 'Cuéntanos tu proyecto' : 'Tell us about your project'} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}

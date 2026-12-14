'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { Home, Hammer, Paintbrush, FileText, ArrowUpRight } from 'lucide-react';

const serviceCards = [
  {
    icon: Home,
    titleEs: 'Arquitectura / Obra nueva', titleEn: 'Architecture / New construction',
    descEs: 'Viviendas unifamiliares, adosadas y promociones residenciales en Mallorca. Desde el proyecto básico hasta la dirección de obra completa. Arquitectura contemporánea que dialoga con el paisaje y los materiales de la isla.',
    descEn: 'Detached houses, townhouses and residential developments in Mallorca. From basic project to full construction management. Contemporary architecture that dialogues with the landscape and the island\'s materials.',
    href: '/servicios/obra-nueva',
    image: '/santa_margalida/sm_ext_02.jpg',
  },
  {
    icon: Hammer,
    titleEs: 'Reformas integrales', titleEn: 'Full renovations',
    descEs: 'Transformación completa de espacios existentes con criterio arquitectónico. Nuevas distribuciones, materiales seleccionados y supervisión de cada detalle. Reforma parcial o integral, con o sin proyecto llave en mano.',
    descEn: 'Complete transformation of existing spaces with architectural criteria. New layouts, curated materials and supervision of every detail. Partial or full renovation, with or without turnkey delivery.',
    href: '/servicios/reformas',
    image: '/reforma_palma/rp_resultado_03.jpg',
  },
  {
    icon: Paintbrush,
    titleEs: 'Interiorismo', titleEn: 'Interior design',
    descEs: 'Selección de acabados, mobiliario, iluminación y cada detalle que da carácter a un espacio. Un servicio integrado en el proyecto o independiente, siempre con la misma exigencia de calidad.',
    descEn: 'Selection of finishes, furniture, lighting and every detail that gives character to a space. An integrated service within the project or standalone, always with the same quality standards.',
    href: '/servicios/interiorismo',
    image: '/metodologia/mat_01_mecanismos_fontini.jpg',
  },
  {
    icon: FileText,
    titleEs: 'Servicios técnicos', titleEn: 'Technical services',
    descEs: 'Legalizaciones, certificados energéticos, cédulas de habitabilidad, levantamientos de planos y tramitación de licencias. Servicios puntuales con el mismo rigor técnico.',
    descEn: 'Legalisations, energy certificates, habitability certificates, floor plan surveys and permit processing. Specific services with the same technical rigour.',
    href: '/servicios/servicios-tecnicos',
    image: '/metodologia/mat_07_render_cocina.jpg',
  },
];

export function ServicesClient() {
  const { t, lang } = useLang();
  return (
    <PageWrapper>
      <PageHero
        image="/reforma_palma/rp_resultado_01.jpg"
        alt={lang === 'es' ? 'Servicios de arquitectura' : 'Architecture services'}
        eyebrow={t('nav.servicios')}
        title={lang === 'es' ? 'Acompañamiento arquitectónico completo' : 'Complete architectural accompaniment'}
        subtitle={t('services.subtitle')}
      />

      {/* Proceso rápido */}
      <section className="py-16 md:py-20 section-padding bg-[var(--color-charcoal)]">
        <div className="max-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { step: '01', labelEs: 'Conversación inicial', labelEn: 'Initial conversation', descEs: 'Escuchamos tu idea, visitamos el lugar y entendemos tus necesidades.', descEn: 'We listen to your idea, visit the site and understand your needs.' },
              { step: '02', labelEs: 'Propuesta + proyecto', labelEn: 'Proposal + project', descEs: 'Presentamos una propuesta a medida con honorarios transparentes.', descEn: 'We present a tailored proposal with transparent fees.' },
              { step: '03', labelEs: 'Ejecución + entrega', labelEn: 'Execution + handover', descEs: 'Dirigimos la obra con presencia semanal hasta la entrega de llaves.', descEn: 'We manage the build with weekly presence until handover.' },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <span className="font-display italic text-3xl text-gold-gradient">{s.step}</span>
                <h3 className="mt-3 font-display text-lg text-white tracking-tight">{lang === 'es' ? s.labelEs : s.labelEn}</h3>
                <p className="mt-2 text-sm text-white/50 leading-relaxed">{lang === 'es' ? s.descEs : s.descEn}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="py-24 md:py-40 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{lang === 'es' ? 'Nuestros servicios' : 'Our services'}</p>
            </div>
          </FadeIn>
          <div className="space-y-20 mt-12">
            {serviceCards.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <FadeIn key={svc.href}>
                  <Link href={svc.href} className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className={`relative aspect-[16/10] overflow-hidden rounded-lux shadow-lux bg-[var(--color-sand)] ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                      <Image
                        src={svc.image}
                        alt={lang === 'es' ? svc.titleEs : svc.titleEn}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                    <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-5 h-5 text-[var(--color-gold)]" />
                        <span className="font-display italic text-2xl text-gold-gradient">0{i + 1}</span>
                      </div>
                      <h2 className="font-display text-2xl md:text-4xl tracking-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors leading-[1.1]">
                        {lang === 'es' ? svc.titleEs : svc.titleEn}
                      </h2>
                      <p className="mt-5 text-[var(--color-charcoal)]/60 leading-[1.8]">
                        {lang === 'es' ? svc.descEs : svc.descEn}
                      </p>
                      <span className="mt-6 link-underline inline-flex items-center gap-1 text-xs tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] pb-1">
                        {lang === 'es' ? 'Ver servicio' : 'View service'} <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding bg-[var(--color-sand)]/30 text-center">
        <FadeIn>
          <p className="font-display text-2xl md:text-4xl tracking-tight text-[var(--color-charcoal)] max-w-2xl mx-auto">
            {lang === 'es' ? '¿Tienes un proyecto en mente?' : 'Have a project in mind?'}
          </p>
          <Link
            href="/contacto"
            className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)] mt-8"
          >
            {t('home.cta.button1')} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}

'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Link from 'next/link';
import { ArrowUpRight, FileText, Shield, Ruler, ClipboardList, CheckCircle } from 'lucide-react';

const servicesData = [
  {
    icon: ClipboardList,
    es: 'Legalizaciones',
    en: 'Legalisations',
    descEs: 'Tramitación de legalizaciones de edificaciones, ampliaciones y cambios de uso ante el ayuntamiento y el Consell de Mallorca. Incluye levantamiento de planos, memoria técnica y gestión completa del expediente.',
    descEn: 'Processing of legalisations for buildings, extensions and change of use with the town hall and Consell de Mallorca. Includes floor plan surveys, technical report and full case management.',
  },
  {
    icon: Shield,
    es: 'Certificados energéticos',
    en: 'Energy certificates',
    descEs: 'Certificado de eficiencia energética obligatorio para venta o alquiler de cualquier inmueble. Visita al inmueble, toma de datos, emisión del certificado y registro oficial en la comunidad autónoma.',
    descEn: 'Mandatory energy efficiency certificate for the sale or rental of any property. Property visit, data collection, certificate issue and official registration with the autonomous community.',
  },
  {
    icon: FileText,
    es: 'Cédulas de habitabilidad',
    en: 'Habitability certificates',
    descEs: 'Gestión de cédulas de habitabilidad para viviendas nuevas y existentes. Necesaria para dar de alta suministros (agua, electricidad, gas) y para contratos de alquiler.',
    descEn: 'Management of habitability certificates for new and existing dwellings. Required for utility connections (water, electricity, gas) and rental contracts.',
  },
  {
    icon: Ruler,
    es: 'Levantamientos de planos',
    en: 'Floor plan surveys',
    descEs: 'Medición y elaboración de planos del estado actual de cualquier inmueble. Formato digital CAD. Útil para reformas, valoraciones, divisiones horizontales o simplemente para tener documentación actualizada de tu propiedad.',
    descEn: 'Measurement and preparation of current-state plans for any property. Digital CAD format. Useful for renovations, valuations, horizontal divisions or simply having updated documentation of your property.',
  },
];

export function TechnicalClient() {
  const { lang } = useLang();

  return (
    <PageWrapper>
      <PageHero
        image="/reforma_palma/rp_metodo_toma_datos_02.jpg"
        alt={lang === 'es' ? 'Servicios técnicos' : 'Technical services'}
        eyebrow={lang === 'es' ? 'Servicios' : 'Services'}
        title={lang === 'es' ? 'Servicios técnicos' : 'Technical services'}
        subtitle={lang === 'es' ? 'Certificados, legalizaciones y documentación técnica para particulares y empresas.' : 'Certificates, legalisations and technical documentation for individuals and businesses.'}
      />

      {/* Intro */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px gold-rule" />
              <span className="text-[var(--color-gold)] text-xs tracking-[0.3em] uppercase">
                {lang === 'es' ? 'Servicios puntuales' : 'Specific services'}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-tight">
                  {lang === 'es' ? 'Documentación y trámites' : 'Documentation and procedures'}
                </h2>
                <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-relaxed">
                  {lang === 'es'
                    ? 'Además de los servicios de proyecto y obra, ofrecemos servicios técnicos puntuales para particulares y empresas. Todos los trámites son gestionados íntegramente por el estudio.'
                    : 'In addition to project and construction services, we offer specific technical services for individuals and businesses. All procedures are fully managed by the studio.'}
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { es: 'Respuesta en 24–48 h laborables', en: 'Response within 24–48 business hours' },
                  { es: 'Presupuesto cerrado sin sorpresas', en: 'Fixed quote with no surprises' },
                  { es: 'Gestión completa de trámites', en: 'Full procedure management' },
                  { es: 'Cobertura en toda Mallorca', en: 'Coverage across all of Mallorca' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" />
                    <span className="text-[var(--color-charcoal)]/70">{lang === 'es' ? item.es : item.en}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 md:py-28 section-padding bg-[var(--color-sand)]/20">
        <div className="max-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {servicesData?.map?.((svc: any, i: number) => {
              const Icon = svc?.icon;
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="p-8 rounded-lux bg-white/60 border border-[var(--color-stone)]/15 shadow-lux h-full">
                    {Icon && <Icon className="w-6 h-6 text-[var(--color-gold)] mb-4" />}
                    <h3 className="font-display text-xl tracking-tight text-[var(--color-charcoal)] mb-3">
                      {lang === 'es' ? (svc?.es ?? '') : (svc?.en ?? '')}
                    </h3>
                    <p className="text-sm text-[var(--color-charcoal)]/60 leading-relaxed">
                      {lang === 'es' ? (svc?.descEs ?? '') : (svc?.descEn ?? '')}
                    </p>
                  </div>
                </FadeIn>
              );
            }) ?? []}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 section-padding bg-[var(--color-ivory)] text-center">
        <FadeIn>
          <p className="font-display text-2xl md:text-3xl text-[var(--color-charcoal)] mb-8">
            {lang === 'es' ? '¿Necesitas un certificado o una legalización?' : 'Need a certificate or a legalisation?'}
          </p>
          <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
            {lang === 'es' ? 'Solicitar presupuesto' : 'Request a quote'} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}

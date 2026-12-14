'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const faqs = [
  {
    q: { es: '¿Cómo empiezo un proyecto con el estudio?', en: 'How do I start a project with the studio?' },
    a: { es: 'Todo empieza con una conversación. Puedes escribirnos por el formulario de contacto, por WhatsApp o por email. Concertamos una primera reunión sin compromiso donde escuchamos tu idea, visitamos el lugar si es posible y te explicamos cómo sería el proceso. A partir de ahí, si hay encaje, preparamos una propuesta de honorarios personalizada.', en: 'Everything starts with a conversation. You can write to us through the contact form, WhatsApp or email. We arrange a first no-commitment meeting where we listen to your idea, visit the site if possible and explain the process. From there, if there\'s a fit, we prepare a personalised fee proposal.' },
  },
  {
    q: { es: '¿Cuánto tarda una reforma integral?', en: 'How long does a full renovation take?' },
    a: { es: 'Depende del alcance de la reforma. Una reforma integral de una vivienda de tamaño medio en Mallorca suele tardar entre 4 y 8 meses de obra, más los meses previos de proyecto y tramitación de licencia si es necesaria. En la primera reunión podemos darte una estimación más concreta según tu caso.', en: 'It depends on the scope of the renovation. A full renovation of a medium-sized dwelling in Mallorca usually takes between 4 and 8 months of construction, plus the previous months of design and permit processing if needed. At the first meeting we can give you a more specific estimate for your case.' },
  },
  {
    q: { es: '¿Cuánto cuesta el servicio de arquitectura?', en: 'How much does the architecture service cost?' },
    a: { es: 'Los honorarios se personalizan para cada proyecto. Dependen del tipo de encargo (obra nueva, reforma, interiorismo, servicios técnicos), la complejidad del proyecto y los servicios incluidos. Siempre presentamos una propuesta detallada y transparente antes de empezar.', en: 'Fees are personalised for each project. They depend on the type of commission (new build, renovation, interior design, technical services), the project complexity and the services included. We always present a detailed and transparent proposal before starting.' },
  },
  {
    q: { es: '¿Necesito licencia de obras para reformar mi vivienda?', en: 'Do I need a building permit to renovate my home?' },
    a: { es: 'En la mayoría de los casos, sí. Las reformas que afectan a la distribución, la estructura o las instalaciones requieren licencia de obra mayor. Reformas menores (cambio de acabados sin mover tabiquería) pueden necesitar solo una comunicación previa. Nosotros nos encargamos de toda la tramitación.', en: 'In most cases, yes. Renovations affecting layout, structure or installations require a major building permit. Minor renovations (changing finishes without moving partitions) may only need a prior notification. We handle all the paperwork.' },
  },
  {
    q: { es: '¿Trabajas en toda Mallorca?', en: 'Do you work across all of Mallorca?' },
    a: { es: 'Sí. Tenemos proyectos en Palma y en toda la isla: Campos, Montuïri, Santa Margalida, Calvià, Llucmajor, Manacor, Can Picafort, Son Ferrer... El estudio está en Palma, pero nos desplazamos donde sea necesario para las visitas de obra y reuniones.', en: 'Yes. We have projects in Palma and across the island: Campos, Montuïri, Santa Margalida, Calvià, Llucmajor, Manacor, Can Picafort, Son Ferrer... The studio is in Palma, but we travel wherever needed for site visits and meetings.' },
  },
  {
    q: { es: '¿Qué diferencia hay entre reforma parcial e integral?', en: 'What\'s the difference between partial and full renovation?' },
    a: { es: 'Una reforma parcial afecta a una parte de la vivienda (un baño, la cocina, una habitación). Una reforma integral transforma toda la vivienda: distribución, instalaciones, acabados y, a menudo, carpinterías y mecanismos. El alcance lo definimos juntos según tus necesidades y presupuesto.', en: 'A partial renovation affects part of the home (a bathroom, kitchen, a room). A full renovation transforms the entire dwelling: layout, installations, finishes and often joinery and fittings. The scope is defined together based on your needs and budget.' },
  },
  {
    q: { es: '¿Cómo se cobra la dirección de obra?', en: 'How is construction management billed?' },
    a: { es: 'La dirección de obra se incluye normalmente como parte del servicio integral de arquitectura. Incluye visitas semanales, coordinación con la constructora, control de calidad y resolución de incidencias. Todo queda detallado en la propuesta de honorarios que presentamos antes de empezar.', en: 'Construction management is normally included as part of the full architecture service. It includes weekly visits, coordination with the builder, quality control and issue resolution. Everything is detailed in the fee proposal we present before starting.' },
  },
  {
    q: { es: '¿Puedo elegir los materiales y acabados yo mismo?', en: 'Can I choose the materials and finishes myself?' },
    a: { es: 'Por supuesto. Te acompañamos a centros de materiales y proveedores para que puedas ver y tocar cada opción. Nuestra función es asesorarte y proponerte alternativas, pero la decisión final siempre es tuya. Trabajamos con una amplia red de proveedores en Mallorca.', en: 'Of course. We accompany you to material centres and suppliers so you can see and touch every option. Our role is to advise you and propose alternatives, but the final decision is always yours. We work with a wide network of suppliers in Mallorca.' },
  },
];

export function FAQClient() {
  const { t, lang } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <PageWrapper>
      <PageHero
        image="/campos/campos_ext_06.jpg"
        alt={t('faq.title')}
        eyebrow={lang === 'es' ? 'Dudas frecuentes' : 'Common questions'}
        title={t('faq.title')}
        subtitle={t('faq.subtitle')}
      />

      <section className="py-20 md:py-28 section-padding bg-[var(--color-ivory)]">
        <div className="max-content max-w-3xl">
          <FadeIn>
            <p className="text-lg text-[var(--color-charcoal)]/70 leading-relaxed mb-12">
              {lang === 'es'
                ? 'Antes de iniciar cualquier proyecto, es normal tener preguntas. Aquí respondemos las más habituales sobre procesos, plazos, honorarios y normativa en Mallorca.'
                : 'Before starting any project, it\'s normal to have questions. Here we answer the most common ones about processes, timelines, fees and regulations in Mallorca.'}
            </p>
          </FadeIn>
          <div className="divide-y divide-[var(--color-stone)]/20">
            {faqs?.map?.((faq: any, i: number) => (
              <FadeIn key={i} delay={i * 0.03}>
                <div>
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <span className="font-display text-lg text-[var(--color-charcoal)] group-hover:text-[var(--color-terracotta)] transition-colors pr-4">
                      {faq?.q?.[lang] ?? ''}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-[var(--color-warm-gray)] flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-[var(--color-charcoal)]/60 leading-relaxed">{faq?.a?.[lang] ?? ''}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            )) ?? []}
          </div>

          <FadeIn>
            <div className="mt-16 p-10 rounded-lux bg-[var(--color-sand)]/30 border border-[var(--color-stone)]/15 text-center">
              <h3 className="font-display text-2xl text-[var(--color-charcoal)] mb-3">
                {lang === 'es' ? '¿Tienes otra pregunta?' : 'Have another question?'}
              </h3>
              <p className="text-[var(--color-charcoal)]/60 mb-8">
                {lang === 'es'
                  ? 'Escríbenos sin compromiso. Respondemos personalmente en 24–48 h laborables.'
                  : 'Write to us, no commitment. We reply personally within 24–48 business hours.'}
              </p>
              <Link href="/contacto" className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]">
                {t('home.cta.button1')} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}

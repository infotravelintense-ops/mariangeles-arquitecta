'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CountUp } from '@/components/count-up';

export function StudioClient() {
  const { t, lang } = useLang();
  return (
    <PageWrapper>
      <PageHero
        image="/campos/campos_ext_03.jpg"
        alt={lang === 'es' ? 'Estudio de arquitectura en Mallorca' : 'Architecture studio in Mallorca'}
        eyebrow={t('nav.estudio')}
        title={lang === 'es' ? 'Un estudio que acompaña' : 'A studio that accompanies'}
        subtitle={t('studio.subtitle')}
      />

      {/* Cifras */}
      <section className="py-16 md:py-20 section-padding bg-[var(--color-charcoal)]">
        <div className="max-content grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: 10, suffix: '+', label: lang === 'es' ? 'Años de experiencia' : 'Years of experience' },
            { n: 19, suffix: '+', label: lang === 'es' ? 'Proyectos realizados' : 'Projects completed' },
            { n: 100, suffix: '%', label: lang === 'es' ? 'Dirección personal' : 'Personal direction' },
            { n: 10, suffix: '+', label: lang === 'es' ? 'Municipios en Mallorca' : 'Municipalities in Mallorca' },
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <p className="font-display text-4xl md:text-5xl text-gold-gradient">
                <CountUp to={stat.n} duration={2000} />{stat.suffix}
              </p>
              <p className="mt-2 text-sm text-white/50 tracking-wide uppercase">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-24 md:py-36 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <FadeIn>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-px gold-rule" />
                  <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{t('studio.philosophy.title')}</p>
                </div>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight text-[var(--color-charcoal)] leading-[1.1]">
                  {t('studio.philosophy.title')}
                </h2>
                <p className="mt-8 text-lg text-[var(--color-charcoal)]/70 leading-[1.8]">
                  {t('studio.philosophy.p1')}
                </p>
                <p className="mt-6 text-lg text-[var(--color-charcoal)]/70 leading-[1.8]">
                  {t('studio.philosophy.p2')}
                </p>
              </FadeIn>
              <FadeIn delay={0.2} className="mt-10">
                <Link
                  href="/estudio/mariangeles"
                  className="link-underline inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors pb-1"
                >
                  {t('nav.mariangeles')} <ArrowUpRight className="w-3 h-3" />
                </Link>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lux shadow-lux">
                <Image
                  src="/brand/retrato_mariangeles.jpg"
                  alt="Mª de los Ángeles Pérez Cabrera en obra"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mallorca */}
      <section className="py-24 md:py-36 section-padding bg-[var(--color-charcoal)] text-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <FadeIn>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lux shadow-lux">
                <Image
                  src="/campos/campos_ext_05.jpg"
                  alt={lang === 'es' ? 'Arquitectura en el paisaje de Mallorca' : 'Architecture in the Mallorcan landscape'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px gold-rule" />
                <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold-light)]">{lang === 'es' ? 'Territorio' : 'Territory'}</p>
              </div>
              <h2 className="font-display text-3xl md:text-5xl tracking-tight text-white leading-[1.08]">
                {t('studio.mallorca.title')}
              </h2>
              <p className="mt-8 text-lg text-white/60 leading-[1.85]">
                {t('studio.mallorca.text')}
              </p>
              <p className="mt-6 text-lg text-white/60 leading-[1.85]">
                {lang === 'es'
                  ? 'Hemos trabajado en Palma, Campos, Montuïri, Calvià, Santa Margalida, Santa Ponça, Génova, Llucmajor, Manacor, Can Picafort, Son Ferrer y Son Rapinya. Cada municipio nos ha enseñado algo distinto sobre construir en esta isla.'
                  : 'We have worked in Palma, Campos, Montuïri, Calvià, Santa Margalida, Santa Ponça, Génova, Llucmajor, Manacor, Can Picafort, Son Ferrer and Son Rapinya. Each municipality has taught us something different about building on this island.'
                }
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24 md:py-36 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{lang === 'es' ? 'Valores' : 'Values'}</p>
            </div>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight text-[var(--color-charcoal)] leading-[1.1] max-w-3xl">
              {lang === 'es' ? 'Lo que define nuestra forma de trabajar' : 'What defines our way of working'}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {[
              {
                titleEs: 'Dirección personal', titleEn: 'Personal direction',
                textEs: 'Mariángeles dirige cada proyecto de principio a fin. Sin intermediarios, sin delegaciones. El cliente trabaja directamente con la arquitecta que diseña y supervisa su obra.',
                textEn: 'Mariángeles leads every project from start to finish. No intermediaries, no delegation. The client works directly with the architect who designs and supervises their build.'
              },
              {
                titleEs: 'Presencia en obra', titleEn: 'On-site presence',
                textEs: 'Visitas semanales a cada obra en curso. Supervisamos demoliciones, instalaciones, acabados y cada fase constructiva con rigor técnico y atención al detalle.',
                textEn: 'Weekly visits to every active project. We supervise demolitions, installations, finishes and every construction phase with technical rigour and attention to detail.'
              },
              {
                titleEs: 'Transparencia total', titleEn: 'Full transparency',
                textEs: 'Honorarios claros desde el primer día. Sin costes ocultos, sin sorpresas. Comunicación constante con el cliente y con la constructora en cada fase del proceso.',
                textEn: 'Clear fees from day one. No hidden costs, no surprises. Constant communication with the client and the builder at every stage of the process.'
              },
            ].map((val, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="rounded-lux border border-[var(--color-stone)]/20 p-8 hover:border-[var(--color-gold)]/40 hover:shadow-lux transition-all duration-500">
                  <span className="font-display italic text-3xl text-gold-gradient">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl tracking-tight text-[var(--color-charcoal)]">
                    {lang === 'es' ? val.titleEs : val.titleEn}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-charcoal)]/60 leading-relaxed">
                    {lang === 'es' ? val.textEs : val.textEn}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="py-20 section-padding bg-[var(--color-sand)]/30">
        <div className="max-content grid grid-cols-1 md:grid-cols-2 gap-6">
          <FadeIn>
            <Link href="/metodologia" className="group block rounded-lux p-10 bg-[var(--color-ivory)] hover:shadow-lux transition-all duration-500">
              <p className="font-display italic text-2xl text-gold-gradient mb-2">01</p>
              <h3 className="font-display text-2xl tracking-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                {t('nav.metodologia')}
              </h3>
              <p className="text-sm text-[var(--color-charcoal)]/50 mt-2">{t('method.subtitle')}</p>
            </Link>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Link href="/estudio/mariangeles" className="group block rounded-lux p-10 bg-[var(--color-ivory)] hover:shadow-lux transition-all duration-500">
              <p className="font-display italic text-2xl text-gold-gradient mb-2">02</p>
              <h3 className="font-display text-2xl tracking-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                {t('nav.mariangeles')}
              </h3>
              <p className="text-sm text-[var(--color-charcoal)]/50 mt-2">{t('about.role')}</p>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}

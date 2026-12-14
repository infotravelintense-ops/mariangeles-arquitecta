'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { useLang } from '@/lib/lang-context';
import { type Project } from '@/data/projects';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, ArrowDown, MapPin, Compass, Home, Paintbrush, Ruler, Eye, Hammer, Package } from 'lucide-react';
import { Magnetic } from '@/components/magnetic';
import { CountUp } from '@/components/count-up';
import { htmlToPlainText } from '@/lib/utils';

function FadeIn({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const MARQUEE_PLACES = [
  'Palma', 'Campos', 'Montuïri', 'Santa Ponça', 'Génova', 'Llucmajor',
  'Manacor', 'Calvià', 'Can Picafort', 'Santa Margalida', 'Son Ferrer', 'Son Rapinya',
];

function LocationMarquee() {
  const items = [...MARQUEE_PLACES, ...MARQUEE_PLACES];
  return (
    <div className="bg-[var(--color-charcoal)] py-5 md:py-6 overflow-hidden border-y border-white/5">
      <div className="overflow-hidden marquee-mask">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {items.map((place, i) => (
            <span key={i} className="flex items-center">
              <span className="font-display italic text-lg md:text-2xl tracking-tight text-white/85 px-6 md:px-9">{place}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '32%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const lineReveal = {
    hidden: { y: '110%' },
    show: (i: number) => ({
      y: '0%',
      transition: { duration: 1.1, delay: 0.35 + i * 0.14, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/campos/campos_ext_01_c.jpg"
          alt="Vivienda unifamiliar en Campos, Mallorca — Pérez Cabrera Arquitectos"
          fill
          className="object-cover animate-hero-breathe"
          priority
          sizes="100vw"
        />
        {/* Drifting golden light for depth */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="animate-hero-glow absolute -inset-1/4"
            style={{ background: 'radial-gradient(40% 40% at 50% 45%, rgba(201,168,118,0.28), transparent 70%)' }}
          />
        </div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/70" />
        {/* Slow light sweep */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="animate-hero-sheen absolute top-0 -left-1/3 h-full w-1/3"
            style={{ background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.10) 45%, rgba(201,168,118,0.14) 55%, transparent)' }}
          />
        </div>
      </motion.div>

      {/* Watermark mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 w-[38vw] max-w-[520px] aspect-square hidden md:block"
      >
        <Image src="/brand/logo_mark_white.png" alt="" fill className="object-contain" sizes="520px" />
      </motion.div>

      <motion.div style={{ opacity, y: contentY }} className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 section-padding">
        <div className="max-content w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex items-center gap-3 mb-6"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.6)' }}
          >
            <span className="w-10 h-px bg-[var(--color-gold)]" />
            <span className="text-[var(--color-gold-light)] text-xs md:text-sm tracking-[0.3em] uppercase" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}>{lang === 'es' ? 'Estudio de Arquitectura · Palma de Mallorca' : 'Architecture Studio · Palma de Mallorca'}</span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[0.98] max-w-5xl">
            <span className="block overflow-hidden">
              <motion.span className="block" variants={lineReveal} custom={0} initial="hidden" animate="show">PÉREZ CABRERA</motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block italic font-light text-gold-gradient" variants={lineReveal} custom={1} initial="hidden" animate="show" style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.6))' }}>Arquitectos</motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-6 text-white/80 text-sm md:text-base tracking-widest uppercase max-w-xl"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.55)' }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.4}>
              <Link
                href="/proyectos"
                data-cursor
                className="btn-lux rounded-btn inline-flex items-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-xs md:text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]"
              >
                {t('home.projects.viewall')} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.4}>
              <Link
                href="/contacto"
                data-cursor
                className="btn-lux rounded-btn inline-flex items-center gap-2 border border-white/50 text-white px-9 py-4 text-xs md:text-sm tracking-widest uppercase hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)]"
              >
                {t('home.cta.button1')} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute bottom-8 right-6 md:right-16 z-10 flex items-center gap-3 text-white text-xs tracking-widest uppercase"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" />
        <span>{t('hero.scroll')}</span>
      </motion.div>
    </section>
  );
}

function IntroSection() {
  const { t } = useLang();
  return (
    <section className="py-24 md:py-40 section-padding bg-[var(--color-ivory)]">
      <div className="max-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-widest uppercase text-[var(--color-gold)] font-mono">39.57°N 2.65°E · Palma de Mallorca</p>
            </div>
            <h2 className="font-display text-3xl md:text-5xl lg:text-[3.5rem] tracking-tight text-[var(--color-charcoal)] leading-[1.08]">
              {t('home.intro.title')}
            </h2>
            <p className="mt-8 text-lg text-[var(--color-charcoal)]/70 leading-relaxed max-w-lg">
              {t('home.intro.text')}
            </p>
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="font-display text-4xl md:text-5xl text-gold-gradient">
                  <CountUp to={10} prefix="+" />
                </p>
                <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)] mt-1">Años en Mallorca</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[3/4] overflow-hidden group rounded-lux shadow-lux">
              <Image
                src="/reforma_palma/rp_resultado_01.jpg"
                alt="Reforma integral en Palma — resultado final"
                fill
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  const { lang } = useLang();
  const isEven = index % 2 === 0;
  return (
    <FadeIn delay={index * 0.05}>
      <Link href={`/proyectos/${project?.slug ?? ''}`} className="group block" data-cursor>
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center ${isEven ? '' : 'lg:direction-rtl'}`}>
          <div className={`lg:col-span-7 ${isEven ? '' : 'lg:col-start-6'}`}>
            <div className="relative aspect-[3/2] overflow-hidden bg-[var(--color-sand)] rounded-lux shadow-lux">
              <Image
                src={project?.coverImage ?? ''}
                alt={project?.title?.[lang] ?? ''}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/10 transition-colors duration-500" />
            </div>
          </div>
          <div className={`lg:col-span-5 ${isEven ? 'lg:pl-6' : 'lg:col-start-1 lg:row-start-1 lg:pr-6'}`}>
            <span className="font-display italic text-5xl md:text-6xl text-gold-gradient opacity-80 inline-block leading-[1.25] pb-1 pr-1">{project?.number ?? ''}</span>
            <h3 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] tracking-tight text-[var(--color-charcoal)] mt-5 leading-[1.05] group-hover:text-[var(--color-terracotta)] transition-colors duration-300">
              {project?.title?.[lang] ?? ''}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-4">
              <span className="text-sm text-[var(--color-warm-gray)] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                {project?.location?.[lang] ?? ''}
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--color-stone)]" />
              <span className="text-xs tracking-widest uppercase text-[var(--color-charcoal)]/50">{project?.category?.[lang] ?? ''}</span>
              {project?.year && <span className="text-xs font-mono text-[var(--color-warm-gray)]">{project.year}</span>}
            </div>
            {project?.description?.[lang] && (
              <p className="mt-5 text-base text-[var(--color-charcoal)]/60 leading-relaxed max-w-md line-clamp-3">
                {htmlToPlainText(project.description[lang])}
              </p>
            )}
            <div className="mt-6 flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--color-terracotta)] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              Ver proyecto <ArrowUpRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}

function ProjectsSection({ featured = [] }: { featured?: Project[] }) {
  const { t } = useLang();
  return (
    <section className="py-24 md:py-40 section-padding bg-[var(--color-sand)]/30">
      <div className="max-content">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px gold-rule" />
                <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{t('home.projects.eyebrow')}</p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[var(--color-charcoal)] leading-[1.03]">
                {t('home.projects.title')}
              </h2>
              <p className="mt-6 text-lg text-[var(--color-charcoal)]/60 leading-relaxed">{t('home.projects.subtitle')}</p>
            </div>
            <Link href="/proyectos" data-cursor className="link-underline hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors pb-1 shrink-0">
              {t('home.projects.viewall')} <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </FadeIn>
        <div className="space-y-20 md:space-y-32">
          {featured?.map?.((project: Project, i: number) => (
            <ProjectItem key={project?.slug ?? i} project={project} index={i} />
          )) ?? []}
        </div>
        <FadeIn className="mt-16 text-center">
          <Link
            href="/proyectos"
            className="link-underline inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors pb-1"
          >
            {t('home.projects.viewall')} <ArrowUpRight className="w-3 h-3" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const { t } = useLang();
  return (
    <section className="py-24 md:py-40 section-padding bg-[var(--color-charcoal)] text-[var(--color-ivory)]">
      <div className="max-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold-light)]">{t('home.philosophy.title')}</p>
            </div>
            <p className="font-display text-[1.9rem] md:text-4xl lg:text-[2.9rem] tracking-tight leading-[1.12] text-white">
              {t('home.philosophy.lead')}
            </p>
            <p className="mt-8 text-base md:text-lg text-white/60 leading-[1.85] max-w-xl">
              {t('home.philosophy.text')}
            </p>
            <p className="mt-10 font-display italic text-lg text-gold-gradient">
              {t('home.philosophy.signature')}
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lux shadow-lux">
              <Image
                src="/brand/retrato_mariangeles.jpg"
                alt="Mª de los Ángeles Pérez Cabrera, arquitecta"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Home, titleKey: 'home.services.architecture', descKey: 'home.services.architecture.desc', href: '/servicios/obra-nueva' },
  { icon: Hammer, titleKey: 'home.services.reforms', descKey: 'home.services.reforms.desc', href: '/servicios/reformas' },
  { icon: Paintbrush, titleKey: 'home.services.interiorismo', descKey: 'home.services.interiorismo.desc', href: '/servicios/interiorismo' },
];

function ServicesSection() {
  const { t } = useLang();
  return (
    <section className="py-24 md:py-40 section-padding bg-[var(--color-ivory)]">
      <div className="max-content">
        <FadeIn>
          <div className="max-w-2xl mb-16 md:mb-20">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{t('home.services.eyebrow')}</p>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[var(--color-charcoal)] leading-[1.03]">
              {t('home.services.title')}
            </h2>
            <p className="mt-6 text-lg text-[var(--color-charcoal)]/60 leading-relaxed">{t('home.services.subtitle')}</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services?.map?.((svc: any, i: number) => {
            const Icon = svc?.icon;
            return (
              <FadeIn key={svc?.titleKey ?? i} delay={i * 0.1}>
                <Link href={svc?.href ?? '/servicios'} data-cursor className="rounded-lux group block p-8 bg-[var(--color-sand)]/40 hover:bg-white hover:shadow-lux transition-all duration-500 h-full border border-transparent hover:border-[var(--color-gold)]/40">
                  {Icon && <Icon className="w-6 h-6 text-[var(--color-gold)] mb-6 transition-transform duration-500 group-hover:scale-110" />}
                  <h3 className="font-display text-xl tracking-tight text-[var(--color-charcoal)] group-hover:text-[var(--color-gold)] transition-colors">
                    {t(svc?.titleKey ?? '')}
                  </h3>
                  <p className="mt-4 text-sm text-[var(--color-charcoal)]/60 leading-relaxed">
                    {t(svc?.descKey ?? '')}
                  </p>
                  <div className="mt-6 flex items-center gap-1 text-xs tracking-widest uppercase text-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </Link>
              </FadeIn>
            );
          }) ?? []}
        </div>
      </div>
    </section>
  );
}

const methodSteps = [
  { num: '01', key: 'method.phase1', icon: Eye },
  { num: '02', key: 'method.phase2', icon: Compass },
  { num: '03', key: 'method.phase3', icon: Paintbrush },
  { num: '04', key: 'method.phase4', icon: Ruler },
  { num: '05', key: 'method.phase5', icon: Hammer },
  { num: '06', key: 'method.phase6', icon: Package },
];

function MethodologySection() {
  const { t } = useLang();
  return (
    <section className="py-24 md:py-40 section-padding bg-[var(--color-sand)]/30">
      <div className="max-content">
        <FadeIn>
          <div className="max-w-2xl mb-16 md:mb-20">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px gold-rule" />
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold)]">{t('home.methodology.eyebrow')}</p>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight text-[var(--color-charcoal)] leading-[1.03]">
              {t('home.methodology.title')}
            </h2>
            <p className="mt-6 text-lg text-[var(--color-charcoal)]/60 leading-relaxed">{t('home.methodology.subtitle')}</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methodSteps?.map?.((step: any, i: number) => {
            const Icon = step?.icon;
            return (
              <FadeIn key={step?.num ?? i} delay={i * 0.08}>
                <div className="rounded-lux p-7 bg-white/50 border border-[var(--color-stone)]/20 group hover:bg-white hover:border-[var(--color-gold)]/40 hover:shadow-lux transition-all duration-500 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display italic text-2xl text-gold-gradient">{step?.num}</span>
                    {Icon && <Icon className="w-4 h-4 text-[var(--color-warm-gray)] transition-transform duration-500 group-hover:scale-110" />}
                  </div>
                  <h3 className="font-display text-xl tracking-tight text-[var(--color-charcoal)]">
                    {t(`${step?.key ?? ''}.title`)}
                  </h3>
                  <p className="text-xs tracking-widest uppercase text-[var(--color-warm-gray)] mt-1">
                    {t(`${step?.key ?? ''}.subtitle`)}
                  </p>
                  <p className="mt-4 text-sm text-[var(--color-charcoal)]/60 leading-relaxed">
                    {t(`${step?.key ?? ''}.text`)}
                  </p>
                </div>
              </FadeIn>
            );
          }) ?? []}
        </div>
        <FadeIn className="mt-12 text-center">
          <Link
            href="/metodologia"
            className="link-underline inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors pb-1"
          >
            {t('nav.metodologia')} <ArrowUpRight className="w-3 h-3" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return (
    <section ref={ref} className="relative py-32 md:py-48 section-padding overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-125">
        <Image
          src="/montuiri/montuiri_01.jpg"
          alt="Proyecto de vivienda en Montuïri, Mallorca"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>
      <div className="relative z-10 max-content text-center">
        <FadeIn>
          <span className="inline-block mx-auto w-12 h-px gold-rule mb-8" />
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.02]">
            {t('home.cta.title')}
          </h2>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Magnetic strength={0.4}>
              <Link
                href="/contacto"
                data-cursor
                className="btn-lux rounded-btn inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] text-white px-9 py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)]"
              >
                {t('home.cta.button1')} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href="https://wa.me/34661126073"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                className="btn-lux rounded-btn inline-flex items-center justify-center gap-2 border border-white/50 text-white px-9 py-4 text-sm tracking-widest uppercase hover:border-[var(--color-gold-light)] hover:text-[var(--color-gold-light)]"
              >
                {t('home.cta.button2')} <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function HomeClient({ featured = [] }: { featured?: Project[] }) {
  return (
    <PageWrapper>
      <HeroSection />
      <LocationMarquee />
      <IntroSection />
      <ProjectsSection featured={featured} />
      <PhilosophySection />
      <ServicesSection />
      <MethodologySection />
      <CTASection />
    </PageWrapper>
  );
}

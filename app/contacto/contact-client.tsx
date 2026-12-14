'use client';

import { PageWrapper } from '@/components/page-wrapper';
import { PageHero } from '@/components/page-hero';
import { FadeIn } from '@/components/fade-in';
import { useLang } from '@/lib/lang-context';
import { useSettings } from '@/lib/settings-context';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, MapPin, Phone, Mail, ArrowUpRight, Clock } from 'lucide-react';
import Link from 'next/link';

export function ContactClient() {
  const { t, lang } = useLang();
  const s = useSettings();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', projectType: '', location: '', budgetRange: '', message: '', gdprConsent: false,
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const projectTypes = [
    { value: 'obra-nueva', label: t('contact.projectTypes.new') },
    { value: 'reforma-integral', label: t('contact.projectTypes.reform') },
    { value: 'reforma-parcial', label: t('contact.projectTypes.partial') },
    { value: 'interiorismo', label: t('contact.projectTypes.interior') },
    { value: 'servicios-tecnicos', label: t('contact.projectTypes.technical') },
    { value: 'otro', label: t('contact.projectTypes.other') },
  ];

  const budgetRanges = Array.from({ length: 6 }, (_, i) => ({
    value: String(i),
    label: t(`contact.budgetRanges.${i}`),
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    if (!form?.gdprConsent) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res?.json?.();
      if (data?.success) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', projectType: '', location: '', budgetRange: '', message: '', gdprConsent: false });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = 'w-full bg-white border border-[var(--color-stone)]/20 rounded-lux focus:border-[var(--color-gold)] focus:ring-1 focus:ring-[var(--color-gold)]/20 outline-none px-5 py-4 text-[var(--color-charcoal)] placeholder:text-[var(--color-warm-gray)]/50 transition-all text-sm';
  const selectClass = 'w-full bg-white border border-[var(--color-stone)]/20 rounded-lux focus:border-[var(--color-gold)] focus:ring-1 focus:ring-[var(--color-gold)]/20 outline-none px-5 py-4 text-sm text-[var(--color-charcoal)] appearance-none cursor-pointer';

  return (
    <PageWrapper>
      <PageHero
        image="/campos/campos_ext_06.jpg"
        alt={lang === 'es' ? 'Contacto — Pérez Cabrera Arquitectos' : 'Contact — Pérez Cabrera Arquitectos'}
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      {/* Form + Info */}
      <section className="py-24 md:py-36 section-padding bg-[var(--color-ivory)]">
        <div className="max-content">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <FadeIn>
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-20 rounded-lux border border-[var(--color-stone)]/20 bg-white"
                    >
                      <CheckCircle className="w-14 h-14 text-[var(--color-gold)] mx-auto mb-6" />
                      <h3 className="font-display text-3xl text-[var(--color-charcoal)]">{t('contact.success.title')}</h3>
                      <p className="mt-3 text-[var(--color-charcoal)]/60">{t('contact.success.text')}</p>
                    </motion.div>
                  ) : (
                    <motion.div key="form-wrapper">
                      <div className="mb-8">
                        <h2 className="font-display text-2xl md:text-3xl tracking-tight text-[var(--color-charcoal)]">
                          {t('contact.form.heading')}
                        </h2>
                        <p className="mt-2 text-sm text-[var(--color-warm-gray)]">{t('contact.form.note')}</p>
                      </div>
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <input type="text" required placeholder={t('contact.name')} value={form?.name ?? ''} onChange={(e: any) => setForm({ ...form, name: e?.target?.value ?? '' })} className={inputClass} />
                          <input type="email" required placeholder={t('contact.email')} value={form?.email ?? ''} onChange={(e: any) => setForm({ ...form, email: e?.target?.value ?? '' })} className={inputClass} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <input type="tel" placeholder={t('contact.phone')} value={form?.phone ?? ''} onChange={(e: any) => setForm({ ...form, phone: e?.target?.value ?? '' })} className={inputClass} />
                          <input type="text" placeholder={t('contact.location')} value={form?.location ?? ''} onChange={(e: any) => setForm({ ...form, location: e?.target?.value ?? '' })} className={inputClass} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <select value={form?.projectType ?? ''} onChange={(e: any) => setForm({ ...form, projectType: e?.target?.value ?? '' })} className={selectClass}>
                            <option value="">{t('contact.projectType')}</option>
                            {projectTypes.map((pt) => <option key={pt.value} value={pt.value}>{pt.label}</option>)}
                          </select>
                          <select value={form?.budgetRange ?? ''} onChange={(e: any) => setForm({ ...form, budgetRange: e?.target?.value ?? '' })} className={selectClass}>
                            <option value="">{t('contact.budget')}</option>
                            {budgetRanges.map((br) => <option key={br.value} value={br.value}>{br.label}</option>)}
                          </select>
                        </div>
                        <textarea
                          required
                          placeholder={t('contact.message')}
                          rows={5}
                          value={form?.message ?? ''}
                          onChange={(e: any) => setForm({ ...form, message: e?.target?.value ?? '' })}
                          className={`${inputClass} resize-none`}
                        />
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form?.gdprConsent ?? false}
                            onChange={(e: any) => setForm({ ...form, gdprConsent: e?.target?.checked ?? false })}
                            className="mt-1 accent-[var(--color-gold)]"
                            required
                          />
                          <span className="text-xs text-[var(--color-charcoal)]/50 leading-relaxed">
                            {t('contact.gdpr')} <Link href="/politica-de-privacidad" className="underline">Política de privacidad</Link>
                          </span>
                        </label>
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="btn-lux rounded-btn w-full bg-[var(--color-gold)] text-white py-4 text-sm tracking-widest uppercase hover:bg-[var(--color-gold-light)] disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          <Send className="w-4 h-4" />
                          {status === 'sending' ? t('contact.sending') : t('contact.send')}
                        </button>
                        {status === 'error' && (
                          <p className="text-sm text-red-600 text-center">{lang === 'es' ? 'Error al enviar. Inténtalo de nuevo.' : 'Error sending. Please try again.'}</p>
                        )}
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FadeIn>
            </div>

            {/* Sidebar info */}
            <div className="lg:col-span-2">
              <FadeIn delay={0.15}>
                <div className="rounded-lux border border-[var(--color-stone)]/20 bg-white p-8 space-y-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] mb-1">{t('contact.visit')}</p>
                      <p className="text-sm text-[var(--color-charcoal)]/70 leading-relaxed" suppressHydrationWarning>{s.contact_address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] mb-1">{lang === 'es' ? 'Teléfono' : 'Phone'}</p>
                      <p className="text-sm text-[var(--color-charcoal)]/70">
                        {s.contact_phone1 && (<><span suppressHydrationWarning>{s.contact_phone1}</span><br /></>)}
                        <span suppressHydrationWarning>{s.contact_phone2}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] mb-1">Email</p>
                      <p className="text-sm text-[var(--color-charcoal)]/70">
                        <span suppressHydrationWarning>{s.contact_email}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[var(--color-gold)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] mb-1">{lang === 'es' ? 'Horario' : 'Hours'}</p>
                      <p className="text-sm text-[var(--color-charcoal)]/70">
                        {lang === 'es' ? 'Lunes a Viernes: 9:00 – 19:00' : 'Monday to Friday: 9:00 – 19:00'}<br />
                        {lang === 'es' ? 'Sábados: con cita previa' : 'Saturdays: by appointment'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-stone)]/15">
                    <a
                      href={`https://wa.me/${s.contact_whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lux rounded-btn w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-7 py-3.5 text-sm tracking-widest uppercase hover:bg-[#128C7E]"
                    >
                      <svg viewBox="0 0 32 32" fill="currentColor" className="w-5 h-5"><path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.054 9.374L1.054 31.25l6.126-1.966a15.923 15.923 0 008.824 2.65C24.826 31.934 32 24.758 32 16.004S24.826 0 16.004 0zm9.342 22.622c-.39 1.1-2.278 2.102-3.137 2.176-.788.068-1.754.098-2.832-.178a25.814 25.814 0 01-2.564-.948c-4.512-1.944-7.456-6.51-7.68-6.812-.224-.302-1.824-2.424-1.824-4.624s1.154-3.282 1.564-3.73c.41-.448.896-.56 1.194-.56.302 0 .608.004.874.016.28.012.656-.106.026 1.51-.078.2-.48 1.186-.526 1.272-.046.086-.076.186-.014.302.062.116.092.188.184.29.092.102.194.228.276.306.092.086.188.18.322.35.134.17.282.378.384.508.098.126.056.24-.006.336-.064.096-.302.71-.41.968-.11.258-.228.22-.424.132-.194-.088-1.828-.674-2.186-.82-.358-.148-.617-.22-.876.22-.26.44-.998 1.232-1.224 1.486-.226.254-.452.288-.838.096-.39-.192-1.638-.604-3.12-1.924-1.154-1.028-1.934-2.298-2.16-2.686-.226-.39-.024-.6.17-.794.174-.174.39-.452.584-.678.194-.226.258-.39.39-.648.13-.258.064-.486-.032-.678-.096-.194-.876-2.112-1.2-2.892-.316-.76-.636-.656-.876-.668-.226-.012-.486-.014-.744-.014s-.678.096-1.034.486c-.356.39-1.356 1.326-1.356 3.232s1.388 3.748 1.582 4.006c.194.258 2.732 4.168 6.618 5.846.926.398 1.648.636 2.212.816.93.296 1.776.254 2.446.154.746-.112 2.278-.932 2.6-1.832z"/></svg>
                      {t('contact.whatsapp')}
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-[var(--color-charcoal)]">
        <div className="relative w-full h-[400px] md:h-[500px]">
          <iframe
            src={s.contact_map_embed || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3073.5!2d2.6451!3d39.5742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1297923f8e58a8a1%3A0x6d78d08cf92de0e5!2sC.%20de%20Joan%20Cresp%C3%AD%2C%203%2C%2007014%20Palma%2C%20Islas%20Baleares!5e0!3m2!1ses!2ses!4v1694000000000!5m2!1ses!2ses'}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={lang === 'es' ? 'Ubicación del estudio' : 'Studio location'}
          />
        </div>
      </section>
    </PageWrapper>
  );
}

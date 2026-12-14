import { FAQClient } from './faq-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Respuestas a las dudas más habituales sobre arquitectura, reformas, plazos y honorarios en Mallorca.',
  openGraph: {
    title: 'Preguntas frecuentes — Pérez Cabrera Arquitectos',
    description: 'Respuestas sobre procesos, plazos, honorarios y todo lo que necesitas saber para empezar tu proyecto.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FAQ' }],
  },
};

export default function FAQPage() {
  return <FAQClient />;
}

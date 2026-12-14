import { ContactClient } from './contact-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contacta con Pérez Cabrera Arquitectos. Estudio de arquitectura en Palma de Mallorca. Respondemos en 24–48 h.',
  openGraph: {
    title: 'Contacto — Pérez Cabrera Arquitectos',
    description: 'Cuéntanos tu proyecto. Sin compromiso, con total confidencialidad. Respondemos personalmente en 24–48 horas laborables.',
    images: [{ url: '/campos/campos_ext_06.jpg', width: 1200, height: 630, alt: 'Contacto' }],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

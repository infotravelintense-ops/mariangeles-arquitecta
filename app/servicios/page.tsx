import { ServicesClient } from './services-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Servicios de arquitectura en Mallorca: obra nueva, reformas integrales, interiorismo y servicios técnicos.',
  openGraph: {
    title: 'Servicios — Pérez Cabrera Arquitectos',
    description: 'Obra nueva, reformas integrales, interiorismo y servicios técnicos. Acompañamiento completo desde la idea al espacio habitado.',
    images: [{ url: '/reforma_palma/rp_resultado_01.jpg', width: 1200, height: 630, alt: 'Servicios de arquitectura' }],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}

import { MethodologyClient } from './methodology-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cómo trabajamos',
  description: 'Nuestro proceso de trabajo: seis fases desde la primera conversación hasta la entrega de llaves.',
  openGraph: {
    title: 'Cómo trabajamos — Pérez Cabrera Arquitectos',
    description: 'Un proceso claro en seis fases, con presencia semanal en obra y comunicación constante.',
    images: [{ url: '/reforma_palma/rp_metodo_toma_datos_01.jpg', width: 1200, height: 630, alt: 'Metodología' }],
  },
};

export default function MethodologyPage() {
  return <MethodologyClient />;
}

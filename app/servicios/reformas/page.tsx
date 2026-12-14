import { ReformsClient } from './reforms-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reformas integrales',
  description: 'Reformas integrales en Mallorca. Transformación completa de viviendas y espacios con criterio arquitectónico.',
  openGraph: {
    title: 'Reformas integrales — Pérez Cabrera Arquitectos',
    description: 'Transformación completa de espacios existentes. Reforma parcial, integral o llave en mano.',
    images: [{ url: '/reforma_palma/rp_resultado_01.jpg', width: 1200, height: 630, alt: 'Reformas integrales' }],
  },
};

export default function ReformsPage() {
  return <ReformsClient />;
}

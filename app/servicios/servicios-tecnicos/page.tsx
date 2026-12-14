import { TechnicalClient } from './technical-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios técnicos',
  description: 'Servicios técnicos de arquitectura: legalizaciones, certificados energéticos, cédulas de habitabilidad y licencias.',
  openGraph: {
    title: 'Servicios técnicos — Pérez Cabrera Arquitectos',
    description: 'Legalizaciones, certificados energéticos, cédulas de habitabilidad, levantamientos de planos y tramitación de licencias.',
    images: [{ url: '/metodologia/mat_07_render_cocina.jpg', width: 1200, height: 630, alt: 'Servicios técnicos' }],
  },
};

export default function TechnicalPage() {
  return <TechnicalClient />;
}

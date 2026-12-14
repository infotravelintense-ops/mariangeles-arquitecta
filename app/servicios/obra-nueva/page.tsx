import { ServiceDetailClient } from './service-detail-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Obra nueva',
  description: 'Arquitectura de obra nueva en Mallorca. Viviendas unifamiliares, adosadas y promociones residenciales contemporáneas.',
  openGraph: {
    title: 'Obra nueva — Pérez Cabrera Arquitectos',
    description: 'Viviendas unifamiliares, adosadas y promociones en Mallorca. Arquitectura contemporánea que dialoga con el paisaje.',
    images: [{ url: '/santa_margalida/sm_ext_02.jpg', width: 1200, height: 630, alt: 'Obra nueva en Mallorca' }],
  },
};

export default function ObraNuevaPage() {
  return <ServiceDetailClient />;
}

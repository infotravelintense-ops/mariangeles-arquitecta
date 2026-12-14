import { MariangelesClient } from './mariangeles-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Mariángeles',
  description: 'Mª de los Ángeles Pérez Cabrera, arquitecta colegiada N.º 687.820. Más de una década proyectando en Mallorca.',
  openGraph: {
    title: 'Mª de los Ángeles Pérez Cabrera — Arquitecta directora',
    description: 'Arquitecta colegiada N.º 687.820. Dirección personal de cada proyecto, con presencia semanal en obra.',
    images: [{ url: '/brand/retrato_mariangeles.jpg', width: 1200, height: 630, alt: 'Mariángeles Pérez Cabrera' }],
  },
};

export default function MariangelesPage() {
  return <MariangelesClient />;
}

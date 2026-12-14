import { InteriorClient } from './interior-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interiorismo',
  description: 'Interiorismo en Mallorca. Selección de acabados, mobiliario e iluminación para cada espacio.',
  openGraph: {
    title: 'Interiorismo — Pérez Cabrera Arquitectos',
    description: 'Selección de acabados, mobiliario, iluminación y cada detalle que da carácter a un espacio.',
    images: [{ url: '/metodologia/mat_01_mecanismos_fontini.jpg', width: 1200, height: 630, alt: 'Interiorismo' }],
  },
};

export default function InteriorPage() {
  return <InteriorClient />;
}

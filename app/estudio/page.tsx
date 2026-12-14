import { StudioClient } from './studio-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Estudio',
  description: 'Pérez Cabrera Arquitectos: estudio de arquitectura en Palma de Mallorca. Más de una década proyectando viviendas contemporáneas en Mallorca.',
  openGraph: {
    title: 'Estudio — Pérez Cabrera Arquitectos',
    description: 'Un estudio que acompaña. Desde la primera conversación hasta el último detalle. Más de 10 años y 19 proyectos en Mallorca.',
    images: [{ url: '/campos/campos_ext_03.jpg', width: 1200, height: 630, alt: 'Estudio Pérez Cabrera Arquitectos' }],
  },
};

export default function StudioPage() {
  return <StudioClient />;
}

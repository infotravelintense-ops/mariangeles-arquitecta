import { LegalClient } from './legal-client';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Aviso legal' };
export default function AvisoLegalPage() { return <LegalClient />; }

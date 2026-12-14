import { PrivacyClient } from './privacy-client';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Política de privacidad' };
export default function PrivacyPage() { return <PrivacyClient />; }

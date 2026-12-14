import { CookiesClient } from './cookies-client';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Política de cookies' };
export default function CookiesPage() { return <CookiesClient />; }

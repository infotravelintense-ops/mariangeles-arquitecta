import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host = headersList?.get?.('x-forwarded-host') ?? process.env.NEXTAUTH_URL?.replace?.(/^https?:\/\//, '') ?? 'localhost:3000';
  const protocol = host?.includes?.('localhost') ? 'http' : 'https';
  const siteUrl = `${protocol}://${host}`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

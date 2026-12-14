import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getAllProjectSlugs } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host = headersList?.get?.('x-forwarded-host') ?? process.env.NEXTAUTH_URL?.replace?.(/^https?:\/\//, '') ?? 'localhost:3000';
  const protocol = host?.includes?.('localhost') ? 'http' : 'https';
  const siteUrl = `${protocol}://${host}`;

  const staticPages = [
    '', '/proyectos', '/estudio', '/estudio/mariangeles', '/metodologia',
    '/servicios', '/servicios/obra-nueva', '/servicios/reformas', '/servicios/interiorismo', '/servicios/servicios-tecnicos',
    '/contacto', '/faq',
  ];

  const [projectSlugs] = await Promise.all([getAllProjectSlugs()]);
  const projectPages = projectSlugs?.map?.((s: string) => `/proyectos/${s}`) ?? [];

  const allPages = [...staticPages, ...projectPages];

  return allPages?.map?.((path: string) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
    priority: path === '' ? 1 : path?.startsWith?.('/proyectos/') ? 0.8 : 0.6,
  })) ?? [];
}

import { prisma } from '@/lib/db';
import ProjectsAdminClient from './projects-admin-client';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
    include: { images: { orderBy: { order: 'asc' } } },
  });
  const data = projects.map((p) => ({
    id: p.id,
    titleEs: p.titleEs,
    locationEs: p.locationEs,
    year: p.year,
    published: p.published,
    featured: p.featured,
    cover: (p.images.find((i) => i.isMain) || p.images[0])?.url || '',
    imageCount: p.images.length,
  }));
  return <ProjectsAdminClient initial={data} />;
}

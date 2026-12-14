import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import ProjectEditorClient from './project-editor-client';

export const dynamic = 'force-dynamic';

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { images: { orderBy: { order: 'asc' } } },
  });
  if (!project) notFound();

  const data = {
    id: project.id,
    slug: project.slug,
    number: project.number,
    titleEs: project.titleEs,
    titleEn: project.titleEn,
    subtitleEs: project.subtitleEs,
    subtitleEn: project.subtitleEn,
    locationEs: project.locationEs,
    locationEn: project.locationEn,
    year: project.year,
    statusEs: project.statusEs,
    statusEn: project.statusEn,
    categoryEs: project.categoryEs,
    categoryEn: project.categoryEn,
    categorySlug: project.categorySlug,
    descriptionEs: project.descriptionEs,
    descriptionEn: project.descriptionEn,
    featured: project.featured,
    published: project.published,
    images: project.images.map((i) => ({
      id: i.id,
      url: i.url,
      cloud_storage_path: i.cloud_storage_path,
      altEs: i.altEs,
      altEn: i.altEn,
      isMain: i.isMain,
      order: i.order,
    })),
  };

  return <ProjectEditorClient initial={data} />;
}

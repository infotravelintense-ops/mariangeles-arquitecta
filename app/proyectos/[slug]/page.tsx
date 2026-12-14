import { notFound } from 'next/navigation';
import { ProjectDetailClient } from './project-detail-client';
import { getProjectBySlug, getNextProject } from '@/lib/content';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const plain = (project?.description?.es ?? '').replace(/<[^>]*>/g, '').slice(0, 160);
  return {
    title: project ? `${project?.title?.es ?? ''} · ${project?.subtitle?.es ?? project?.location?.es ?? ''}` : 'Proyecto',
    description: plain || `Proyecto de arquitectura en ${project?.location?.es ?? 'Mallorca'}`,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const nextProject = await getNextProject(slug);
  return <ProjectDetailClient project={project} nextProject={nextProject} />;
}

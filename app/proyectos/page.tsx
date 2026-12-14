import { ProjectsClient } from './projects-client';
import type { Metadata } from 'next';
import { getProjects } from '@/lib/content';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Selección de proyectos de arquitectura en Mallorca: obra nueva, reformas integrales e interiorismo.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsClient projects={projects} />;
}

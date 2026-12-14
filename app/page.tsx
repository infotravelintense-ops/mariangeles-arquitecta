import { HomeClient } from './home-client';
import { getFeaturedProjects } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const featured = await getFeaturedProjects();
  return <HomeClient featured={featured} />;
}

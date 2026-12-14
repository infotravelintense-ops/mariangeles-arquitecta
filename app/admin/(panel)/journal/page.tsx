import { prisma } from '@/lib/db';
import ArticlesAdminClient from './articles-admin-client';

export const dynamic = 'force-dynamic';

export default async function AdminJournalPage() {
  const articles = await prisma.article.findMany({ orderBy: { order: 'asc' } });
  const data = articles.map((a) => ({
    id: a.id,
    titleEs: a.titleEs,
    categoryEs: a.categoryEs,
    date: a.date,
    published: a.published,
    cover: a.coverImageUrl || '',
  }));
  return <ArticlesAdminClient initial={data} />;
}

import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import ArticleEditorClient from './article-editor-client';

export const dynamic = 'force-dynamic';

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await prisma.article.findUnique({ where: { id } });
  if (!a) notFound();
  const data = {
    id: a.id,
    slug: a.slug,
    titleEs: a.titleEs, titleEn: a.titleEn,
    excerptEs: a.excerptEs, excerptEn: a.excerptEn,
    categoryEs: a.categoryEs, categoryEn: a.categoryEn,
    date: a.date,
    coverImagePath: a.coverImagePath,
    coverImageUrl: a.coverImageUrl,
    contentEs: a.contentEs, contentEn: a.contentEn,
    published: a.published,
  };
  return <ArticleEditorClient initial={data} />;
}

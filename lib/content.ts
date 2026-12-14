import { prisma } from '@/lib/db';
import type { Project } from '@/data/projects';
import type { JournalArticle } from '@/data/journal';

type DbImage = {
  url: string;
  altEs: string;
  altEn: string;
  isMain: boolean;
  order: number;
};

type DbProject = {
  slug: string;
  number: string;
  titleEs: string; titleEn: string;
  subtitleEs: string; subtitleEn: string;
  locationEs: string; locationEn: string;
  year: string;
  statusEs: string; statusEn: string;
  categoryEs: string; categoryEn: string;
  categorySlug: string;
  descriptionEs: string; descriptionEn: string;
  featured: boolean;
  images: DbImage[];
};

function mapProject(p: DbProject): Project {
  const imgs = [...(p.images ?? [])].sort((a, b) => a.order - b.order);
  const main = imgs.find((i) => i.isMain) ?? imgs[0];
  return {
    slug: p.slug,
    number: p.number,
    title: { es: p.titleEs, en: p.titleEn },
    subtitle: { es: p.subtitleEs, en: p.subtitleEn },
    location: { es: p.locationEs, en: p.locationEn },
    year: p.year,
    status: { es: p.statusEs, en: p.statusEn },
    category: { es: p.categoryEs, en: p.categoryEn },
    categorySlug: p.categorySlug,
    coverImage: main?.url ?? '',
    description: { es: p.descriptionEs, en: p.descriptionEn },
    images: imgs.map((i) => ({ src: i.url, alt: i.altEs || i.altEn || '' })),
    featured: p.featured,
  };
}

export async function getProjects(): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: { published: true },
    orderBy: { order: 'asc' },
    include: { images: true },
  });
  return rows.map((r) => mapProject(r as unknown as DbProject));
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((p) => p.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const row = await prisma.project.findUnique({ where: { slug }, include: { images: true } });
  if (!row || !(row as any).published) return undefined;
  return mapProject(row as unknown as DbProject);
}

export async function getNextProject(currentSlug: string): Promise<Project | undefined> {
  const all = await getProjects();
  const idx = all.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return all[0];
  return all[(idx + 1) % all.length];
}

export async function getAllProjectSlugs(): Promise<string[]> {
  const rows = await prisma.project.findMany({ select: { slug: true } });
  return rows.map((r) => r.slug);
}

type DbArticle = {
  slug: string;
  titleEs: string; titleEn: string;
  excerptEs: string; excerptEn: string;
  categoryEs: string; categoryEn: string;
  date: string;
  coverImageUrl: string;
  contentEs: string; contentEn: string;
};

function mapArticle(a: DbArticle): JournalArticle {
  return {
    slug: a.slug,
    title: { es: a.titleEs, en: a.titleEn },
    excerpt: { es: a.excerptEs, en: a.excerptEn },
    category: { es: a.categoryEs, en: a.categoryEn },
    date: a.date,
    coverImage: a.coverImageUrl,
    content: { es: a.contentEs, en: a.contentEn },
  };
}

export async function getArticles(): Promise<JournalArticle[]> {
  const rows = await prisma.article.findMany({
    where: { published: true },
    orderBy: { order: 'asc' },
  });
  return rows.map((r) => mapArticle(r as unknown as DbArticle));
}

export async function getArticleBySlug(slug: string): Promise<JournalArticle | undefined> {
  const row = await prisma.article.findUnique({ where: { slug } });
  if (!row || !(row as any).published) return undefined;
  return mapArticle(row as unknown as DbArticle);
}

export async function getRelatedArticles(currentSlug: string, limit = 3): Promise<JournalArticle[]> {
  const all = await getArticles();
  return all.filter((a) => a.slug !== currentSlug).slice(0, limit);
}

export async function getAllArticleSlugs(): Promise<string[]> {
  const rows = await prisma.article.findMany({ select: { slug: true } });
  return rows.map((r) => r.slug);
}

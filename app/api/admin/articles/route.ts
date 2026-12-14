import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';
import { slugify } from '@/lib/slug';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const articles = await prisma.article.findMany({ orderBy: { order: 'asc' } });
  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const titleEs = body.titleEs || 'Nuevo artículo';
    let base = slugify(body.slug || titleEs);
    let slug = base;
    let n = 1;
    while (await prisma.article.findUnique({ where: { slug } })) {
      slug = `${base}-${n++}`;
    }
    const count = await prisma.article.count();
    const article = await prisma.article.create({
      data: {
        slug,
        titleEs,
        titleEn: body.titleEn || '',
        excerptEs: body.excerptEs || '',
        excerptEn: body.excerptEn || '',
        categoryEs: body.categoryEs || '',
        categoryEn: body.categoryEn || '',
        date: body.date || new Date().toISOString().slice(0, 10),
        coverImagePath: body.coverImagePath || '',
        coverImageUrl: body.coverImageUrl || '',
        contentEs: body.contentEs || '',
        contentEn: body.contentEn || '',
        published: body.published !== false,
        order: count,
      },
    });
    return NextResponse.json({ article });
  } catch (e) {
    console.error('create article error', e);
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
  }
}

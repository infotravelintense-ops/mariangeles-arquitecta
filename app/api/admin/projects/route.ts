import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';
import { slugify } from '@/lib/slug';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
    include: { images: { orderBy: { order: 'asc' } } },
  });
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const titleEs = body.titleEs || 'Nuevo proyecto';
    let base = slugify(body.slug || titleEs);
    let slug = base;
    let n = 1;
    while (await prisma.project.findUnique({ where: { slug } })) {
      slug = `${base}-${n++}`;
    }
    const count = await prisma.project.count();
    const project = await prisma.project.create({
      data: {
        slug,
        number: body.number || String(count + 1).padStart(2, '0'),
        titleEs,
        titleEn: body.titleEn || '',
        subtitleEs: body.subtitleEs || '',
        subtitleEn: body.subtitleEn || '',
        locationEs: body.locationEs || '',
        locationEn: body.locationEn || '',
        year: body.year || '',
        statusEs: body.statusEs || '',
        statusEn: body.statusEn || '',
        categoryEs: body.categoryEs || '',
        categoryEn: body.categoryEn || '',
        categorySlug: body.categorySlug || 'obra-nueva',
        descriptionEs: body.descriptionEs || '',
        descriptionEn: body.descriptionEn || '',
        featured: !!body.featured,
        published: body.published !== false,
        order: count,
      },
    });
    return NextResponse.json({ project });
  } catch (e) {
    console.error('create project error', e);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

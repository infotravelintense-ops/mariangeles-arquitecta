import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';
import { deleteFile } from '@/lib/s3';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { images: { orderBy: { order: 'asc' } } },
  });
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const existing = await prisma.project.findUnique({ where: { id }, include: { images: true } });
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    await prisma.project.update({
      where: { id },
      data: {
        titleEs: body.titleEs ?? existing.titleEs,
        titleEn: body.titleEn ?? existing.titleEn,
        subtitleEs: body.subtitleEs ?? existing.subtitleEs,
        subtitleEn: body.subtitleEn ?? existing.subtitleEn,
        locationEs: body.locationEs ?? existing.locationEs,
        locationEn: body.locationEn ?? existing.locationEn,
        year: body.year ?? existing.year,
        statusEs: body.statusEs ?? existing.statusEs,
        statusEn: body.statusEn ?? existing.statusEn,
        categoryEs: body.categoryEs ?? existing.categoryEs,
        categoryEn: body.categoryEn ?? existing.categoryEn,
        categorySlug: body.categorySlug ?? existing.categorySlug,
        number: body.number ?? existing.number,
        descriptionEs: body.descriptionEs ?? existing.descriptionEs,
        descriptionEn: body.descriptionEn ?? existing.descriptionEn,
        featured: typeof body.featured === 'boolean' ? body.featured : existing.featured,
        published: typeof body.published === 'boolean' ? body.published : existing.published,
      },
    });

    // Sync images if provided
    if (Array.isArray(body.images)) {
      const incoming = body.images as Array<{
        id?: string; url: string; cloud_storage_path?: string; altEs?: string; altEn?: string; isMain?: boolean; order?: number;
      }>;
      const incomingIds = new Set(incoming.filter((i) => i.id).map((i) => i.id));
      // delete removed
      for (const img of existing.images) {
        if (!incomingIds.has(img.id)) {
          if (img.cloud_storage_path) { try { await deleteFile(img.cloud_storage_path); } catch {} }
          await prisma.projectImage.delete({ where: { id: img.id } });
        }
      }
      // ensure exactly one main
      let hasMain = incoming.some((i) => i.isMain);
      for (let idx = 0; idx < incoming.length; idx++) {
        const im = incoming[idx];
        const isMain = im.isMain ?? false;
        const finalMain = hasMain ? isMain : idx === 0;
        const data = {
          url: im.url,
          cloud_storage_path: im.cloud_storage_path ?? '',
          altEs: im.altEs ?? '',
          altEn: im.altEn ?? '',
          isMain: finalMain,
          order: im.order ?? idx,
          isPublic: true,
        };
        if (im.id) {
          await prisma.projectImage.update({ where: { id: im.id }, data });
        } else {
          await prisma.projectImage.create({ data: { ...data, projectId: id } });
        }
      }
    }

    const project = await prisma.project.findUnique({ where: { id }, include: { images: { orderBy: { order: 'asc' } } } });
    return NextResponse.json({ project });
  } catch (e) {
    console.error('update project error', e);
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const existing = await prisma.project.findUnique({ where: { id }, include: { images: true } });
    if (existing) {
      for (const img of existing.images) {
        if (img.cloud_storage_path) { try { await deleteFile(img.cloud_storage_path); } catch {} }
      }
    }
    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('delete project error', e);
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}

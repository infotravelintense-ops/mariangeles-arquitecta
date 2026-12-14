import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';
import { deleteFile } from '@/lib/s3';

export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const body = await req.json();
    const existing = await prisma.article.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    const article = await prisma.article.update({
      where: { id },
      data: {
        titleEs: body.titleEs ?? existing.titleEs,
        titleEn: body.titleEn ?? existing.titleEn,
        excerptEs: body.excerptEs ?? existing.excerptEs,
        excerptEn: body.excerptEn ?? existing.excerptEn,
        categoryEs: body.categoryEs ?? existing.categoryEs,
        categoryEn: body.categoryEn ?? existing.categoryEn,
        date: body.date ?? existing.date,
        coverImagePath: body.coverImagePath ?? existing.coverImagePath,
        coverImageUrl: body.coverImageUrl ?? existing.coverImageUrl,
        contentEs: body.contentEs ?? existing.contentEs,
        contentEn: body.contentEn ?? existing.contentEn,
        published: typeof body.published === 'boolean' ? body.published : existing.published,
      },
    });
    return NextResponse.json({ article });
  } catch (e) {
    console.error('update article error', e);
    return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    const existing = await prisma.article.findUnique({ where: { id } });
    if (existing?.coverImagePath) { try { await deleteFile(existing.coverImagePath); } catch {} }
    await prisma.article.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('delete article error', e);
    return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
  }
}

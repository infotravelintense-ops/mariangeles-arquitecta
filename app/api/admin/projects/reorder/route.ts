import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { ids } = await req.json();
    if (!Array.isArray(ids)) return NextResponse.json({ error: 'ids required' }, { status: 400 });
    await Promise.all(ids.map((id: string, idx: number) => prisma.project.update({ where: { id }, data: { order: idx } })));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('reorder error', e);
    return NextResponse.json({ error: 'Failed to reorder' }, { status: 500 });
  }
}

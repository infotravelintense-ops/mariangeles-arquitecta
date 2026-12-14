import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/require-admin';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const settings = await prisma.siteSetting.findMany({ orderBy: [{ group: 'asc' }, { key: 'asc' }] });
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const updates = body.settings as Array<{ key: string; value: string }>;
    if (!Array.isArray(updates)) return NextResponse.json({ error: 'settings array required' }, { status: 400 });
    await Promise.all(
      updates.map((u) =>
        prisma.siteSetting.update({ where: { key: u.key }, data: { value: u.value ?? '' } }),
      ),
    );
    const settings = await prisma.siteSetting.findMany({ orderBy: [{ group: 'asc' }, { key: 'asc' }] });
    return NextResponse.json({ settings });
  } catch (e) {
    console.error('update settings error', e);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}

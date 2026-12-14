import { prisma } from '@/lib/db';
import SettingsClient from './settings-client';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSetting.findMany({ orderBy: [{ group: 'asc' }, { key: 'asc' }] });
  const data = settings.map((s) => ({ key: s.key, label: s.label, group: s.group, value: s.value }));
  return <SettingsClient initial={data} />;
}

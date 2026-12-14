import { prisma } from '@/lib/db';

export type SettingsMap = Record<string, string>;

export async function getSettings(): Promise<SettingsMap> {
  const rows = await prisma.siteSetting.findMany();
  const map: SettingsMap = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

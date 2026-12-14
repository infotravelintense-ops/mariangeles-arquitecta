'use client';

import { createContext, useContext } from 'react';

export type SettingsMap = Record<string, string>;

// Fallback values (used if a setting is missing in the DB).
const DEFAULTS: SettingsMap = {
  contact_email: 'ma@perezcabreraarquitectos.com',
  contact_phone1: '+34 661 126 073',
  contact_phone2: '+34 971 967 928',
  contact_whatsapp: '34661126073',
  contact_address: 'C/ Joan Crespí, 3, bajo 1, 07014 Palma de Mallorca',
  contact_instagram: 'https://www.instagram.com/perezcabreraarq/',
  contact_map_embed: '',
};

const SettingsContext = createContext<SettingsMap>(DEFAULTS);

export function SettingsProvider({ value, children }: { value: SettingsMap; children: React.ReactNode }) {
  const merged = { ...DEFAULTS, ...(value || {}) };
  return <SettingsContext.Provider value={merged}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}

// Helper: derive the instagram handle (@xxx) from a full URL.
export function instagramHandle(url: string): string {
  if (!url) return '';
  const clean = url.replace(/\/$/, '').split('/').pop() || '';
  return clean ? `@${clean}` : '';
}

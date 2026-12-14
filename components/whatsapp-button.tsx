'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSettings } from '@/lib/settings-context';

export function WhatsAppButton() {
  const pathname = usePathname();
  const s = useSettings();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (pathname?.startsWith?.('/admin')) return null;
  if (!visible) return null;

  return (
    <a
      href={`https://wa.me/${s.contact_whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#128C7E] hover:scale-110 transition-all duration-300"
      style={{ animation: 'pc-fade-up 0.5s ease-out' }}
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="w-7 h-7">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.054 9.374L1.054 31.25l6.126-1.966a15.923 15.923 0 008.824 2.65C24.826 31.934 32 24.758 32 16.004S24.826 0 16.004 0zm9.342 22.622c-.39 1.1-2.278 2.102-3.137 2.176-.788.068-1.754.098-2.832-.178a25.814 25.814 0 01-2.564-.948c-4.512-1.944-7.456-6.51-7.68-6.812-.224-.302-1.824-2.424-1.824-4.624s1.154-3.282 1.564-3.73c.41-.448.896-.56 1.194-.56.302 0 .608.004.874.016.28.012.656-.106.026 1.51-.078.2-.48 1.186-.526 1.272-.046.086-.076.186-.014.302.062.116.092.188.184.29.092.102.194.228.276.306.092.086.188.18.322.35.134.17.282.378.384.508.098.126.056.24-.006.336-.064.096-.302.71-.41.968-.11.258-.228.22-.424.132-.194-.088-1.828-.674-2.186-.82-.358-.148-.617-.22-.876.22-.26.44-.998 1.232-1.224 1.486-.226.254-.452.288-.838.096-.39-.192-1.638-.604-3.12-1.924-1.154-1.028-1.934-2.298-2.16-2.686-.226-.39-.024-.6.17-.794.174-.174.39-.452.584-.678.194-.226.258-.39.39-.648.13-.258.064-.486-.032-.678-.096-.194-.876-2.112-1.2-2.892-.316-.76-.636-.656-.876-.668-.226-.012-.486-.014-.744-.014s-.678.096-1.034.486c-.356.39-1.356 1.326-1.356 3.232s1.388 3.748 1.582 4.006c.194.258 2.732 4.168 6.618 5.846.926.398 1.648.636 2.212.816.93.296 1.776.254 2.446.154.746-.112 2.278-.932 2.6-1.832z"/>
      </svg>
    </a>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useState } from 'react';

const links = [
  { href: '/admin', label: 'Inicio', exact: true },
  { href: '/admin/proyectos', label: 'Proyectos' },
  { href: '/admin/journal', label: 'Journal' },
  { href: '/admin/ajustes', label: 'Ajustes' },
];

export default function AdminNav({ userName }: { userName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (l: { href: string; exact?: boolean }) =>
    l.exact ? pathname === l.href : pathname.startsWith(l.href);

  return (
    <header className="bg-[#16150F] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-semibold tracking-wide">
              PÉREZ CABRERA <span className="text-[#C9A876]">· Panel</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-2 rounded-md text-sm transition-colors ${
                    isActive(l) ? 'bg-white/10 text-[#C9A876]' : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link href="/" target="_blank" className="text-xs text-neutral-400 hover:text-white">Ver web ↗</Link>
            <span className="text-xs text-neutral-400">{userName}</span>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="text-sm px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20"
            >
              Salir
            </button>
          </div>
          <button className="md:hidden text-white" onClick={() => setOpen((o) => !o)} aria-label="Menú">
            ≡
          </button>
        </div>
        {open && (
          <nav className="md:hidden pb-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2 rounded-md text-sm ${isActive(l) ? 'bg-white/10 text-[#C9A876]' : 'text-neutral-300'}`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/" target="_blank" className="px-3 py-2 text-sm text-neutral-400">Ver web ↗</Link>
            <button
              onClick={() => signOut({ callbackUrl: '/admin/login' })}
              className="mt-1 text-left px-3 py-2 rounded-md bg-white/10 text-sm"
            >
              Salir
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

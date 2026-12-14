'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Row = {
  id: string;
  titleEs: string;
  locationEs: string;
  year: string;
  published: boolean;
  featured: boolean;
  cover: string;
  imageCount: number;
};

export default function ProjectsAdminClient({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>(initial);
  const [busy, setBusy] = useState(false);

  const createNew = async () => {
    setBusy(true);
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titleEs: 'Nuevo proyecto' }),
    });
    setBusy(false);
    if (res.ok) {
      const { project } = await res.json();
      router.push(`/admin/proyectos/${project.id}`);
    }
  };

  const del = async (id: string, title: string) => {
    if (!confirm(`¿Eliminar el proyecto “${title}”? Esta acción no se puede deshacer.`)) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
    if (res.ok) setRows((r) => r.filter((x) => x.id !== id));
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const j = idx + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[idx], next[j]] = [next[j], next[idx]];
    setRows(next);
    await fetch('/api/admin/projects/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: next.map((x) => x.id) }),
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Proyectos</h1>
          <p className="text-[#8A8279] text-sm mt-1">{rows.length} proyectos en el portfolio</p>
        </div>
        <button
          onClick={createNew}
          disabled={busy}
          className="bg-[#B08D57] text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          + Nuevo proyecto
        </button>
      </div>

      <div className="space-y-3">
        {rows.map((p, idx) => (
          <div key={p.id} className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <button onClick={() => move(idx, -1)} className="text-neutral-400 hover:text-neutral-700 text-xs leading-none">▲</button>
              <button onClick={() => move(idx, 1)} className="text-neutral-400 hover:text-neutral-700 text-xs leading-none">▼</button>
            </div>
            <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
              {p.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover} alt={p.titleEs} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">Sin foto</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{p.titleEs || 'Sin título'}</div>
              <div className="text-sm text-neutral-500 truncate">
                {[p.locationEs, p.year].filter(Boolean).join(' · ')} · {p.imageCount} fotos
              </div>
              <div className="flex gap-2 mt-1">
                {!p.published && <span className="text-xs bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full">Borrador</span>}
                {p.featured && <span className="text-xs bg-[#C9A876]/20 text-[#8a6a2f] px-2 py-0.5 rounded-full">Destacado</span>}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/admin/proyectos/${p.id}`} className="text-sm px-3 py-1.5 rounded-md bg-[#16150F] text-white hover:bg-[#26251F]">Editar</Link>
              <button onClick={() => del(p.id, p.titleEs)} className="text-sm px-3 py-1.5 rounded-md bg-red-50 text-red-600 hover:bg-red-100">Eliminar</button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-neutral-500">Aún no hay proyectos. Crea el primero.</p>}
      </div>
    </div>
  );
}

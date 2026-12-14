'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Row = { id: string; titleEs: string; categoryEs: string; date: string; published: boolean; cover: string };

export default function ArticlesAdminClient({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>(initial);
  const [busy, setBusy] = useState(false);

  const createNew = async () => {
    setBusy(true);
    const res = await fetch('/api/admin/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titleEs: 'Nuevo artículo' }),
    });
    setBusy(false);
    if (res.ok) {
      const { article } = await res.json();
      router.push(`/admin/journal/${article.id}`);
    }
  };

  const del = async (id: string, title: string) => {
    if (!confirm(`¿Eliminar el artículo “${title}”?`)) return;
    const res = await fetch(`/api/admin/articles/${id}`, { method: 'DELETE' });
    if (res.ok) setRows((r) => r.filter((x) => x.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Journal</h1>
          <p className="text-[#8A8279] text-sm mt-1">{rows.length} artículos</p>
        </div>
        <button onClick={createNew} disabled={busy} className="bg-[#B08D57] text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-50">
          + Nuevo artículo
        </button>
      </div>
      <div className="space-y-3">
        {rows.map((a) => (
          <div key={a.id} className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-4">
            <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
              {a.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.cover} alt={a.titleEs} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">Sin foto</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{a.titleEs || 'Sin título'}</div>
              <div className="text-sm text-neutral-500 truncate">{[a.categoryEs, a.date].filter(Boolean).join(' · ')}</div>
              {!a.published && <span className="text-xs bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full">Borrador</span>}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/admin/journal/${a.id}`} className="text-sm px-3 py-1.5 rounded-md bg-[#16150F] text-white hover:bg-[#26251F]">Editar</Link>
              <button onClick={() => del(a.id, a.titleEs)} className="text-sm px-3 py-1.5 rounded-md bg-red-50 text-red-600 hover:bg-red-100">Eliminar</button>
            </div>
          </div>
        ))}
        {rows.length === 0 && <p className="text-neutral-500">Aún no hay artículos.</p>}
      </div>
    </div>
  );
}

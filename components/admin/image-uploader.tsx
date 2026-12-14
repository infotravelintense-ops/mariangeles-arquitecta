'use client';

import { useState, useRef, useCallback } from 'react';

export type UploadedImage = {
  id?: string;
  url: string;
  cloud_storage_path: string;
  altEs: string;
  altEn: string;
  isMain: boolean;
  order: number;
};

const MAX_BYTES = 1000 * 1024 * 1024; // 1000 MB

type Props = {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
};

export default function ImageUploader({ images, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<{ name: string; pct: number }[]>([]);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadOne = useCallback(
    (file: File): Promise<UploadedImage | null> =>
      new Promise(async (resolve) => {
        try {
          const res = await fetch('/api/admin/upload/presigned', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fileName: file.name, contentType: file.type || 'application/octet-stream' }),
          });
          if (!res.ok) throw new Error('presigned failed');
          const { uploadUrl, cloud_storage_path, publicUrl } = await res.json();

          await new Promise<void>((res2, rej2) => {
            const xhr = new XMLHttpRequest();
            xhr.open('PUT', uploadUrl);
            xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
            xhr.upload.onprogress = (ev) => {
              if (ev.lengthComputable) {
                const pct = Math.round((ev.loaded / ev.total) * 100);
                setProgress((prev) => prev.map((p) => (p.name === file.name ? { ...p, pct } : p)));
              }
            };
            xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? res2() : rej2(new Error('upload failed ' + xhr.status)));
            xhr.onerror = () => rej2(new Error('network error'));
            xhr.send(file);
          });

          resolve({
            url: publicUrl,
            cloud_storage_path,
            altEs: '',
            altEn: '',
            isMain: false,
            order: 0,
          });
        } catch (e) {
          console.error('upload error', e);
          resolve(null);
        }
      }),
    [],
  );

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setError('');
      const list = Array.from(files);
      for (const f of list) {
        if (f.size > MAX_BYTES) {
          setError(`El archivo "${f.name}" supera el límite de 1000 MB.`);
          return;
        }
      }
      setUploading(true);
      setProgress(list.map((f) => ({ name: f.name, pct: 0 })));
      const results: UploadedImage[] = [];
      for (const f of list) {
        const r = await uploadOne(f);
        if (r) results.push(r);
      }
      const base = images.length;
      const merged = [...images];
      results.forEach((r, i) => merged.push({ ...r, order: base + i }));
      // Ensure at least one main
      if (!merged.some((m) => m.isMain) && merged.length > 0) merged[0].isMain = true;
      onChange(merged);
      setUploading(false);
      setProgress([]);
      if (inputRef.current) inputRef.current.value = '';
    },
    [images, onChange, uploadOne],
  );

  const setMain = (idx: number) => {
    onChange(images.map((im, i) => ({ ...im, isMain: i === idx })));
  };
  const remove = (idx: number) => {
    const next = images.filter((_, i) => i !== idx).map((im, i) => ({ ...im, order: i }));
    if (!next.some((m) => m.isMain) && next.length > 0) next[0].isMain = true;
    onChange(next);
  };
  const move = (idx: number, dir: -1 | 1) => {
    const next = [...images];
    const j = idx + dir;
    if (j < 0 || j >= next.length) return;
    [next[idx], next[j]] = [next[j], next[idx]];
    onChange(next.map((im, i) => ({ ...im, order: i })));
  };
  const setAlt = (idx: number, field: 'altEs' | 'altEn', val: string) => {
    onChange(images.map((im, i) => (i === idx ? { ...im, [field]: val } : im)));
  };

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center bg-neutral-50 hover:border-[#B08D57] transition-colors"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <p className="text-sm text-neutral-600 mb-2">Arrastra imágenes aquí o</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="px-4 py-2 rounded-md bg-[#16150F] text-white text-sm hover:bg-[#26251F] disabled:opacity-50"
        >
          {uploading ? 'Subiendo…' : 'Seleccionar imágenes'}
        </button>
        <p className="text-xs text-neutral-400 mt-2">Puedes seleccionar varias. Máximo 1000 MB por archivo.</p>
      </div>

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

      {progress.length > 0 && (
        <div className="mt-3 space-y-2">
          {progress.map((p) => (
            <div key={p.name}>
              <div className="flex justify-between text-xs text-neutral-500 mb-1">
                <span className="truncate max-w-[70%]">{p.name}</span>
                <span>{p.pct}%</span>
              </div>
              <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                <div className="h-full bg-[#B08D57] transition-all" style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {images.map((im, idx) => (
            <div key={im.id || im.cloud_storage_path || idx} className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
              <div className="relative aspect-[4/3] bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.url} alt={im.altEs || 'imagen'} className="absolute inset-0 w-full h-full object-cover" />
                {im.isMain && (
                  <span className="absolute top-2 left-2 bg-[#B08D57] text-white text-xs px-2 py-1 rounded-full">Principal</span>
                )}
              </div>
              <div className="p-3 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setMain(idx)}
                    disabled={im.isMain}
                    className={`text-xs px-2 py-1 rounded-md ${im.isMain ? 'bg-neutral-100 text-neutral-400' : 'bg-[#B08D57] text-white hover:opacity-90'}`}
                  >
                    {im.isMain ? 'Es principal' : 'Marcar principal'}
                  </button>
                  <button type="button" onClick={() => move(idx, -1)} className="text-xs px-2 py-1 rounded-md bg-neutral-100 hover:bg-neutral-200">←</button>
                  <button type="button" onClick={() => move(idx, 1)} className="text-xs px-2 py-1 rounded-md bg-neutral-100 hover:bg-neutral-200">→</button>
                  <button type="button" onClick={() => remove(idx)} className="text-xs px-2 py-1 rounded-md bg-red-50 text-red-600 hover:bg-red-100">Eliminar</button>
                </div>
                <input
                  type="text"
                  value={im.altEs}
                  onChange={(e) => setAlt(idx, 'altEs', e.target.value)}
                  placeholder="Descripción de la foto (accesibilidad)"
                  className="w-full text-xs border border-neutral-200 rounded px-2 py-1.5"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

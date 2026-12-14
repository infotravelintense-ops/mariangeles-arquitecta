'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import RichTextEditor from '@/components/admin/rich-text-editor';
import ImageUploader, { UploadedImage } from '@/components/admin/image-uploader';

type ArticleData = {
  id: string;
  slug: string;
  titleEs: string; titleEn: string;
  excerptEs: string; excerptEn: string;
  categoryEs: string; categoryEn: string;
  date: string;
  coverImagePath: string;
  coverImageUrl: string;
  contentEs: string; contentEn: string;
  published: boolean;
};

const inputCls = 'w-full border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B08D57]';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1">{label}</label>
      {children}
    </div>
  );
}

export default function ArticleEditorClient({ initial }: { initial: ArticleData }) {
  const router = useRouter();
  const [a, setA] = useState<ArticleData>(initial);
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const set = (k: keyof ArticleData, v: any) => setA((prev) => ({ ...prev, [k]: v }));

  const coverImages: UploadedImage[] = a.coverImageUrl
    ? [{ url: a.coverImageUrl, cloud_storage_path: a.coverImagePath, altEs: '', altEn: '', isMain: true, order: 0 }]
    : [];

  const onCover = (imgs: UploadedImage[]) => {
    const cover = imgs[imgs.length - 1] || null;
    setA((prev) => ({
      ...prev,
      coverImageUrl: cover?.url || '',
      coverImagePath: cover?.cloud_storage_path || '',
    }));
  };

  const save = async () => {
    setSaving(true);
    setMsg('');
    const res = await fetch(`/api/admin/articles/${a.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(a),
    });
    setSaving(false);
    if (res.ok) {
      setMsg('Guardado correctamente.');
      router.refresh();
      setTimeout(() => setMsg(''), 3000);
    } else {
      setMsg('Error al guardar.');
    }
  };

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href="/admin/journal" className="text-sm text-[#A0674B] hover:underline">← Volver al Journal</Link>
          <h1 className="text-2xl font-semibold mt-1">Editar artículo</h1>
        </div>
        <div className="flex items-center gap-2 bg-neutral-100 rounded-lg p-1">
          <button onClick={() => setLang('es')} className={`px-3 py-1.5 text-sm rounded-md ${lang === 'es' ? 'bg-white shadow-sm font-medium' : 'text-neutral-500'}`}>Español</button>
          <button onClick={() => setLang('en')} className={`px-3 py-1.5 text-sm rounded-md ${lang === 'en' ? 'bg-white shadow-sm font-medium' : 'text-neutral-500'}`}>English</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-lg">Contenido {lang === 'es' ? '(Español)' : '(English)'}</h2>
            {lang === 'es' ? (
              <>
                <Field label="Título"><input className={inputCls} value={a.titleEs} onChange={(e) => set('titleEs', e.target.value)} /></Field>
                <Field label="Extracto (resumen breve)"><textarea className={inputCls} rows={2} value={a.excerptEs} onChange={(e) => set('excerptEs', e.target.value)} /></Field>
                <Field label="Texto del artículo"><RichTextEditor value={a.contentEs} onChange={(v) => set('contentEs', v)} /></Field>
              </>
            ) : (
              <>
                <Field label="Title"><input className={inputCls} value={a.titleEn} onChange={(e) => set('titleEn', e.target.value)} /></Field>
                <Field label="Excerpt (short summary)"><textarea className={inputCls} rows={2} value={a.excerptEn} onChange={(e) => set('excerptEn', e.target.value)} /></Field>
                <Field label="Article text"><RichTextEditor value={a.contentEn} onChange={(v) => set('contentEn', v)} /></Field>
              </>
            )}
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-lg mb-1">Imagen de portada</h2>
            <p className="text-sm text-neutral-500 mb-4">Sube la imagen principal del artículo.</p>
            <ImageUploader images={coverImages} onChange={onCover} />
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-lg">Datos</h2>
            <Field label={lang === 'es' ? 'Categoría' : 'Category'}>
              <input className={inputCls} value={lang === 'es' ? a.categoryEs : a.categoryEn} onChange={(e) => set(lang === 'es' ? 'categoryEs' : 'categoryEn', e.target.value)} />
            </Field>
            <Field label="Fecha"><input className={inputCls} value={a.date} onChange={(e) => set('date', e.target.value)} placeholder="2024-05-12" /></Field>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={a.published} onChange={(e) => set('published', e.target.checked)} className="w-4 h-4 accent-[#B08D57]" />
              <span className="text-sm">Publicado (visible en la web)</span>
            </label>
            <p className="text-xs text-neutral-400">Enlace: /journal/{a.slug}</p>
          </section>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 py-3 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span className={`text-sm ${msg.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>{msg}</span>
          <div className="flex items-center gap-3">
            <Link href="/admin/journal" className="text-sm px-4 py-2.5 rounded-lg border border-neutral-300 hover:bg-neutral-50">Cancelar</Link>
            <button onClick={save} disabled={saving} className="bg-[#16150F] text-white rounded-lg px-6 py-2.5 text-sm font-medium hover:bg-[#26251F] disabled:opacity-50">
              {saving ? 'Guardando…' : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

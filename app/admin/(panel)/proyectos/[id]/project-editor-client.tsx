'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import RichTextEditor from '@/components/admin/rich-text-editor';
import ImageUploader, { UploadedImage } from '@/components/admin/image-uploader';

type ProjectData = {
  id: string;
  slug: string;
  number: string;
  titleEs: string; titleEn: string;
  subtitleEs: string; subtitleEn: string;
  locationEs: string; locationEn: string;
  year: string;
  statusEs: string; statusEn: string;
  categoryEs: string; categoryEn: string;
  categorySlug: string;
  descriptionEs: string; descriptionEn: string;
  featured: boolean;
  published: boolean;
  images: UploadedImage[];
};

const CATEGORIES = [
  { slug: 'obra-nueva', es: 'Obra nueva', en: 'New construction' },
  { slug: 'reformas', es: 'Reforma', en: 'Renovation' },
  { slug: 'interiorismo', es: 'Interiorismo', en: 'Interior design' },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1">{label}</label>
      {children}
    </div>
  );
}

const inputCls = 'w-full border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B08D57]';

export default function ProjectEditorClient({ initial }: { initial: ProjectData }) {
  const router = useRouter();
  const [p, setP] = useState<ProjectData>(initial);
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const set = (k: keyof ProjectData, v: any) => setP((prev) => ({ ...prev, [k]: v }));

  const onCategory = (slug: string) => {
    const c = CATEGORIES.find((x) => x.slug === slug);
    setP((prev) => ({ ...prev, categorySlug: slug, categoryEs: c?.es || '', categoryEn: c?.en || '' }));
  };

  const save = async () => {
    setSaving(true);
    setMsg('');
    const res = await fetch(`/api/admin/projects/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    });
    setSaving(false);
    if (res.ok) {
      const { project } = await res.json();
      setP((prev) => ({ ...prev, images: project.images }));
      setMsg('Guardado correctamente.');
      router.refresh();
      setTimeout(() => setMsg(''), 3000);
    } else {
      setMsg('Error al guardar. Inténtalo de nuevo.');
    }
  };

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href="/admin/proyectos" className="text-sm text-[#A0674B] hover:underline">← Volver a proyectos</Link>
          <h1 className="text-2xl font-semibold mt-1">Editar proyecto</h1>
        </div>
        <div className="flex items-center gap-2 bg-neutral-100 rounded-lg p-1">
          <button onClick={() => setLang('es')} className={`px-3 py-1.5 text-sm rounded-md ${lang === 'es' ? 'bg-white shadow-sm font-medium' : 'text-neutral-500'}`}>Español</button>
          <button onClick={() => setLang('en')} className={`px-3 py-1.5 text-sm rounded-md ${lang === 'en' ? 'bg-white shadow-sm font-medium' : 'text-neutral-500'}`}>English</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-lg">Información {lang === 'es' ? '(Español)' : '(English)'}</h2>
            {lang === 'es' ? (
              <>
                <Field label="Título"><input className={inputCls} value={p.titleEs} onChange={(e) => set('titleEs', e.target.value)} /></Field>
                <Field label="Subtítulo"><input className={inputCls} value={p.subtitleEs} onChange={(e) => set('subtitleEs', e.target.value)} /></Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Ubicación"><input className={inputCls} value={p.locationEs} onChange={(e) => set('locationEs', e.target.value)} /></Field>
                  <Field label="Estado"><input className={inputCls} value={p.statusEs} onChange={(e) => set('statusEs', e.target.value)} placeholder="Finalizado, En obra…" /></Field>
                </div>
                <Field label="Descripción"><RichTextEditor value={p.descriptionEs} onChange={(v) => set('descriptionEs', v)} /></Field>
              </>
            ) : (
              <>
                <Field label="Title"><input className={inputCls} value={p.titleEn} onChange={(e) => set('titleEn', e.target.value)} /></Field>
                <Field label="Subtitle"><input className={inputCls} value={p.subtitleEn} onChange={(e) => set('subtitleEn', e.target.value)} /></Field>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Location"><input className={inputCls} value={p.locationEn} onChange={(e) => set('locationEn', e.target.value)} /></Field>
                  <Field label="Status"><input className={inputCls} value={p.statusEn} onChange={(e) => set('statusEn', e.target.value)} placeholder="Completed, Under construction…" /></Field>
                </div>
                <Field label="Description"><RichTextEditor value={p.descriptionEn} onChange={(v) => set('descriptionEn', v)} /></Field>
              </>
            )}
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-lg mb-1">Fotografías</h2>
            <p className="text-sm text-neutral-500 mb-4">Sube varias fotos y marca una como <strong>principal</strong> (será la portada). Arrastra con las flechas para ordenarlas.</p>
            <ImageUploader images={p.images} onChange={(imgs) => set('images', imgs)} />
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="font-semibold text-lg">Datos generales</h2>
            <Field label="Año"><input className={inputCls} value={p.year} onChange={(e) => set('year', e.target.value)} placeholder="2024" /></Field>
            <Field label="Número"><input className={inputCls} value={p.number} onChange={(e) => set('number', e.target.value)} placeholder="01" /></Field>
            <Field label="Categoría">
              <select className={inputCls} value={p.categorySlug} onChange={(e) => onCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.es}</option>)}
              </select>
            </Field>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={p.featured} onChange={(e) => set('featured', e.target.checked)} className="w-4 h-4 accent-[#B08D57]" />
              <span className="text-sm">Destacado en la página de inicio</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={p.published} onChange={(e) => set('published', e.target.checked)} className="w-4 h-4 accent-[#B08D57]" />
              <span className="text-sm">Publicado (visible en la web)</span>
            </label>
            <p className="text-xs text-neutral-400">Enlace: /proyectos/{p.slug}</p>
          </section>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 py-3 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span className={`text-sm ${msg.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>{msg}</span>
          <div className="flex items-center gap-3">
            <Link href="/admin/proyectos" className="text-sm px-4 py-2.5 rounded-lg border border-neutral-300 hover:bg-neutral-50">Cancelar</Link>
            <button onClick={save} disabled={saving} className="bg-[#16150F] text-white rounded-lg px-6 py-2.5 text-sm font-medium hover:bg-[#26251F] disabled:opacity-50">
              {saving ? 'Guardando…' : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

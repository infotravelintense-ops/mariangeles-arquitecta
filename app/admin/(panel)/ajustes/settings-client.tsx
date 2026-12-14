'use client';

import { useState } from 'react';

type Setting = { key: string; label: string; group: string; value: string };

const GROUP_LABELS: Record<string, string> = {
  contacto: 'Datos de contacto',
  redes: 'Redes sociales',
};

const inputCls = 'w-full border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B08D57]';

export default function SettingsClient({ initial }: { initial: Setting[] }) {
  const [settings, setSettings] = useState<Setting[]>(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  // Password state
  const [cur, setCur] = useState('');
  const [nw, setNw] = useState('');
  const [nw2, setNw2] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwSaving, setPwSaving] = useState(false);

  const groups = Array.from(new Set(settings.map((s) => s.group)));

  const setVal = (key: string, value: string) =>
    setSettings((prev) => prev.map((s) => (s.key === key ? { ...s, value } : s)));

  const save = async () => {
    setSaving(true);
    setMsg('');
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings: settings.map((s) => ({ key: s.key, value: s.value })) }),
    });
    setSaving(false);
    setMsg(res.ok ? 'Ajustes guardados correctamente.' : 'Error al guardar.');
    if (res.ok) setTimeout(() => setMsg(''), 3000);
  };

  const changePassword = async () => {
    setPwMsg('');
    if (nw !== nw2) { setPwMsg('Las contraseñas nuevas no coinciden.'); return; }
    if (nw.length < 8) { setPwMsg('La nueva contraseña debe tener al menos 8 caracteres.'); return; }
    setPwSaving(true);
    const res = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: cur, newPassword: nw }),
    });
    setPwSaving(false);
    const j = await res.json().catch(() => ({}));
    if (res.ok) {
      setPwMsg('Contraseña actualizada correctamente.');
      setCur(''); setNw(''); setNw2('');
    } else {
      setPwMsg(j.error || 'No se pudo cambiar la contraseña.');
    }
  };

  return (
    <div className="pb-24 max-w-3xl">
      <h1 className="text-3xl font-semibold mb-1">Ajustes de la web</h1>
      <p className="text-[#8A8279] text-sm mb-8">Estos datos se muestran en el pie de página, la página de contacto y el botón de WhatsApp.</p>

      {groups.map((g) => (
        <section key={g} className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="font-semibold text-lg mb-4">{GROUP_LABELS[g] || g}</h2>
          <div className="space-y-4">
            {settings.filter((s) => s.group === g).map((s) => (
              <div key={s.key}>
                <label className="block text-sm font-medium text-neutral-700 mb-1">{s.label}</label>
                {s.key === 'contact_map_embed' || s.key === 'contact_address' ? (
                  <textarea className={inputCls} rows={2} value={s.value} onChange={(e) => setVal(s.key, e.target.value)} />
                ) : (
                  <input className={inputCls} value={s.value} onChange={(e) => setVal(s.key, e.target.value)} />
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section id="password" className="bg-white rounded-2xl p-6 shadow-sm mb-6 scroll-mt-24">
        <h2 className="font-semibold text-lg mb-4">Cambiar contraseña</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Contraseña actual</label>
            <input type="password" className={inputCls} value={cur} onChange={(e) => setCur(e.target.value)} autoComplete="current-password" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Nueva contraseña</label>
              <input type="password" className={inputCls} value={nw} onChange={(e) => setNw(e.target.value)} autoComplete="new-password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Repetir nueva contraseña</label>
              <input type="password" className={inputCls} value={nw2} onChange={(e) => setNw2(e.target.value)} autoComplete="new-password" />
            </div>
          </div>
          {pwMsg && <p className={`text-sm ${pwMsg.includes('correctamente') ? 'text-green-600' : 'text-red-600'}`}>{pwMsg}</p>}
          <button onClick={changePassword} disabled={pwSaving} className="bg-[#16150F] text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:bg-[#26251F] disabled:opacity-50">
            {pwSaving ? 'Guardando…' : 'Actualizar contraseña'}
          </button>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 py-3 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <span className={`text-sm ${msg.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>{msg}</span>
          <button onClick={save} disabled={saving} className="bg-[#B08D57] text-white rounded-lg px-6 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-50">
            {saving ? 'Guardando…' : 'Guardar ajustes'}
          </button>
        </div>
      </div>
    </div>
  );
}

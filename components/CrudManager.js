'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/browser';
import ImageField from '@/components/ImageField';

const packsToText = (p) => (Array.isArray(p) ? p : []).map((x) => `${x.name} | ${x.price} | ${(x.features || []).join('; ')}`).join('\n');
const textToPacks = (t) =>
  (t || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [name, price, feats] = l.split('|').map((s) => (s || '').trim());
    return { name, price: Number(String(price).replace(/[^\d.]/g, '')) || 0, features: (feats || '').split(';').map((s) => s.trim()).filter(Boolean) };
  });
const slugify = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export default function CrudManager({ cfg }) {
  const [rows, setRows] = useState(null);
  const [edit, setEdit] = useState(null); // null | {id?, ...values}
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    const { data, error } = await supabase().from(cfg.table).select('*').order(cfg.order, { ascending: true });
    setRows(error ? [] : data);
    if (error) setErr(error.message);
  }
  useEffect(() => { setRows(null); setEdit(null); load(); }, [cfg.table]);

  function openNew() {
    const v = {};
    cfg.fields.forEach((f) => { v[f.k] = f.t === 'bool' ? !!f.def : f.t === 'packages' ? '' : f.def ?? ''; });
    setErr(''); setEdit(v);
  }
  function openEdit(r) {
    const v = { id: r.id };
    cfg.fields.forEach((f) => { v[f.k] = f.t === 'packages' ? packsToText(r[f.k]) : r[f.k] ?? (f.t === 'bool' ? false : ''); });
    setErr(''); setEdit(v);
  }
  async function save(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    const p = {};
    cfg.fields.forEach((f) => {
      const v = edit[f.k];
      p[f.k] = f.t === 'number' ? (v === '' || v == null ? null : Number(v)) : f.t === 'bool' ? !!v : f.t === 'packages' ? textToPacks(v) : String(v ?? '').trim();
    });
    if (cfg.table === 'services' || cfg.table === 'tools') {
      p.slug = slugify(p.slug) || slugify(p.title) || (cfg.table === 'tools' ? 'tool-' : 'service-') + Math.random().toString(36).slice(2, 7);
      if (p.sort_order == null) p.sort_order = 100;
    } else if ('sort_order' in p && p.sort_order == null) p.sort_order = 100;
    if (cfg.table === 'tools') { p.legacy_file = p.legacy_file || null; p.external_url = p.external_url || null; }
    const q = edit.id ? supabase().from(cfg.table).update(p).eq('id', edit.id) : supabase().from(cfg.table).insert(p);
    const { error } = await q;
    setBusy(false);
    if (error) return setErr(error.message.includes('duplicate') ? 'এই লিংক নাম আগে থেকেই আছে, অন্য নাম দিন।' : error.message);
    setEdit(null); load();
  }
  async function del(r) {
    if (!confirm('সত্যিই মুছে ফেলবেন?')) return;
    const { error } = await supabase().from(cfg.table).delete().eq('id', r.id);
    if (error) alert(error.message); else load();
  }
  async function toggle(r) {
    await supabase().from(cfg.table).update({ is_active: !r.is_active }).eq('id', r.id);
    load();
  }
  const label = (k) => cfg.fields.find((f) => f.k === k)?.l.split('(')[0] || k;
  const show = (r, k) => (typeof r[k] === 'boolean' ? (r[k] ? '✓' : '—') : r[k] ?? '');

  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>{cfg.icon} {cfg.title}</h1><button className="btn btn-sm" onClick={openNew}>+ নতুন যোগ করুন</button></div>
      {err && !edit && <p className="error">{err}</p>}
      {rows === null ? <p className="muted">লোড হচ্ছে…</p> : (
        <div className="tbl-wrap">
          <table>
            <thead><tr>{cfg.cols.map((k) => <th key={k}>{label(k)}</th>)}<th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  {cfg.cols.map((k) => <td key={k}>{k === 'is_active' ? <span className={'pill ' + (r.is_active ? 'ok' : 'off')}>{r.is_active ? 'চালু' : 'বন্ধ'}</span> : show(r, k)}</td>)}
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn btn-ghost" onClick={() => openEdit(r)}>এডিট</button>
                    {'is_active' in r && <button className="btn btn-ghost" onClick={() => toggle(r)}>{r.is_active ? 'বন্ধ' : 'চালু'}</button>}
                    <button className="btn btn-danger" onClick={() => del(r)}>মুছুন</button>
                  </td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={cfg.cols.length + 1} className="muted">কিছু নেই। উপরে "নতুন যোগ করুন" চাপুন।</td></tr>}
            </tbody>
          </table>
        </div>
      )}
      {edit && (
        <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && setEdit(null)}>
          <form className="modal-box" onSubmit={save}>
            <h2 style={{ marginBottom: 16 }}>{edit.id ? 'এডিট করুন' : 'নতুন যোগ করুন'}</h2>
            {cfg.fields.map((f) => (
              <div key={f.k}>
                {f.t === 'image' ? (
                  <ImageField label={f.l} value={edit[f.k]} onChange={(v) => setEdit({ ...edit, [f.k]: v })} />
                ) : f.t === 'bool' ? (
                  <label><input type="checkbox" checked={!!edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.checked })} /> {f.l}</label>
                ) : (
                  <label>{f.l}
                    {f.t === 'textarea' || f.t === 'packages' ? (
                      <textarea className="input" rows={f.t === 'packages' ? 6 : 3} required={f.req} value={edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.value })} />
                    ) : (
                      <input className="input" type={f.t === 'number' ? 'number' : 'text'} step="any" required={f.req} value={edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.value })} />
                    )}
                  </label>
                )}
                {f.hint && <p className="hint">{f.hint}</p>}
              </div>
            ))}
            {err && <p className="error">{err}</p>}
            <div className="row"><button className="btn" disabled={busy}>{busy ? 'সেভ হচ্ছে…' : 'সেভ করুন'}</button><button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>বাতিল</button></div>
          </form>
        </div>
      )}
    </>
  );
}

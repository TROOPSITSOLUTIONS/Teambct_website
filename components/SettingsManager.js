'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/browser';

export default function SettingsManager() {
  const [rows, setRows] = useState(null);
  const [msg, setMsg] = useState('');
  useEffect(() => {
    supabase().from('site_settings').select('*').order('key').then(({ data }) => setRows(data || []));
  }, []);
  const set = (k, v) => setRows(rows.map((r) => (r.key === k ? { ...r, value: v } : r)));
  async function save(e) {
    e.preventDefault();
    setMsg('সেভ হচ্ছে…');
    const { error } = await supabase().from('site_settings').upsert(rows.map(({ key, value, label }) => ({ key, value, label })));
    setMsg(error ? error.message : '✅ সেভ হয়েছে');
  }
  if (!rows) return <p className="muted">লোড হচ্ছে…</p>;
  return (
    <form onSubmit={save}>
      <div className="bar"><h1 style={{ margin: 0 }}>⚙️ সাইট সেটিংস</h1><button className="btn btn-sm">সেভ করুন</button></div>
      <div className="card">
        {rows.map((r) => (
          <label key={r.key}>{r.label || r.key}
            {r.key === 'about_short' ? <textarea className="input" rows={3} value={r.value} onChange={(e) => set(r.key, e.target.value)} /> : <input className="input" value={r.value} onChange={(e) => set(r.key, e.target.value)} />}
          </label>
        ))}
        {msg && <p className="muted">{msg}</p>}
      </div>
    </form>
  );
}

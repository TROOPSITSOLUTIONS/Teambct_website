'use client';
import { useState } from 'react';
import { supabase } from '@/lib/browser';

export default function ImageField({ label, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function pick(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setErr('');
    if (!file.type.startsWith('image/')) return setErr('শুধু ছবি দিন।');
    if (file.size > 5 * 1024 * 1024) return setErr('ছবি ৫MB এর নিচে হতে হবে।');
    setBusy(true);
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.' + ext;
    const sb = supabase();
    const { error } = await sb.storage.from('site-images').upload(path, file, { contentType: file.type, cacheControl: '31536000' });
    setBusy(false);
    if (error) return setErr(error.message);
    const { data } = sb.storage.from('site-images').getPublicUrl(path);
    onChange(data.publicUrl);
  }

  return (
    <div className="imgf">
      <span>{label}</span>
      {value && <img className="imgprev" src={value} alt="" />}
      <div className="row">
        <label className="btn btn-ghost btn-sm" style={{ margin: 0, cursor: 'pointer' }}>
          {busy ? 'আপলোড হচ্ছে…' : '📷 ছবি আপলোড'}
          <input type="file" accept="image/*" onChange={pick} disabled={busy} hidden />
        </label>
        <input className="input" placeholder="অথবা ছবির লিংক বসান" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        {value && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange('')}>সরান</button>}
      </div>
      {err && <p className="error" style={{ marginTop: 8 }}>{err}</p>}
    </div>
  );
}

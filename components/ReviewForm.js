'use client';
import { useState } from 'react';
import { supabase } from '@/lib/browser';

export default function ReviewForm() {
  const [f, setF] = useState({ name: '', role: '', text: '', rating: 5 });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setErr(''); setBusy(true);
    const { error } = await supabase().from('testimonials').insert({
      name: f.name.trim(), role: f.role.trim(), text: f.text.trim(), rating: Number(f.rating), is_active: false, sort_order: 100,
    });
    setBusy(false);
    if (error) return setErr('পাঠানো যায়নি। নাম ও মতামত (কমপক্ষে ৫ অক্ষর) ঠিক আছে কিনা দেখুন।');
    setDone(true);
  }
  if (done) return <div className="card center success"><div className="big">🙏</div><h3>ধন্যবাদ!</h3><p className="muted">আপনার মতামত যাচাইয়ের পর সাইটে দেখানো হবে।</p></div>;
  return (
    <form className="card form" onSubmit={submit}>
      <h3 style={{ marginBottom: 14 }}>আপনার মতামত দিন</h3>
      <div className="grid g2">
        <label>নাম *<input className="input" required minLength={2} maxLength={80} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label>পদ / প্রতিষ্ঠান<input className="input" maxLength={80} value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} /></label>
      </div>
      <label>রেটিং
        <select className="input" value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
        </select>
      </label>
      <label>মতামত *<textarea className="input" rows={4} required minLength={5} maxLength={800} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} /></label>
      {err && <p className="error">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'পাঠানো হচ্ছে…' : 'মতামত পাঠান'}</button>
    </form>
  );
}

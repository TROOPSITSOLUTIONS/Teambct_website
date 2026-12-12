'use client';
import { useState } from 'react';
import { supabase } from '@/lib/browser';

export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr('');
    setBusy(true);
    const { error } = await supabase().from('messages').insert({
      name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(),
      subject: f.subject.trim(), message: f.message.trim(),
    });
    setBusy(false);
    if (error) return setErr('মেসেজ পাঠানো যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।');
    setOk(true);
  }

  if (ok) return <div className="card center success"><div className="big">✅</div><h3>ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে।</h3><p className="muted">আমরা শীঘ্রই উত্তর দেব।</p></div>;

  return (
    <form className="card form" onSubmit={submit}>
      <div className="grid g2">
        <label>নাম *<input className="input" required minLength={2} maxLength={100} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label>ফোন<input className="input" inputMode="tel" maxLength={20} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
      </div>
      <div className="grid g2">
        <label>ইমেইল<input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label>বিষয়<input className="input" maxLength={150} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} /></label>
      </div>
      <label>মেসেজ *<textarea className="input" required rows={5} minLength={3} maxLength={3000} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
      {err && <p className="error">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'পাঠানো হচ্ছে…' : 'মেসেজ পাঠান'}</button>
    </form>
  );
}

'use client';
import { useState } from 'react';
import { supabase } from '@/lib/browser';

function code() {
  return 'BCT-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).toUpperCase().slice(2, 4);
}

export default function OrderForm({ services, slug, pkg, whatsapp, telegram }) {
  const first = services.find((s) => s.slug === slug) || services[0];
  const [sid, setSid] = useState(first ? first.id : '');
  const [pk, setPk] = useState(pkg || '');
  const [f, setF] = useState({ name: '', phone: '', email: '', note: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);
  const svc = services.find((s) => s.id === sid);
  const packs = (svc && svc.packages) || [];

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!svc) return setErr('একটি সার্ভিস বেছে নিন।');
    setBusy(true);
    const order_code = code();
    const { error } = await supabase().from('orders').insert({
      order_code,
      service_id: svc.id,
      service_title: svc.title,
      package_name: pk,
      name: f.name.trim(),
      phone: f.phone.trim(),
      email: f.email.trim(),
      note: f.note.trim(),
    });
    setBusy(false);
    if (error) return setErr('অর্ডার পাঠানো যায়নি। নাম ও ফোন নম্বর ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।');
    setDone({ order_code, title: svc.title, pk });
  }

  if (done)
    return (
      <div className="card center success">
        <div className="big">✅</div>
        <h2>অর্ডার গ্রহণ করা হয়েছে</h2>
        <p className="muted">আপনার অর্ডার কোড: <b className="code">{done.order_code}</b></p>
        <p className="muted">আমরা খুব শীঘ্রই আপনার ফোনে যোগাযোগ করব। দ্রুত কথা বলতে চাইলে নিচের লিংকে মেসেজ দিন (অর্ডার কোড সহ)।</p>
        <div className="row center-row">
          {whatsapp && <a className="btn" href={'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent('আমার অর্ডার কোড ' + done.order_code)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          {telegram && <a className="btn btn-ghost" href={telegram} target="_blank" rel="noopener noreferrer">Telegram</a>}
        </div>
      </div>
    );

  return (
    <form className="card form" onSubmit={submit}>
      <label>সার্ভিস
        <select className="input" value={sid} onChange={(e) => { setSid(e.target.value); setPk(''); }}>
          {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
      </label>
      {packs.length > 0 && (
        <label>প্যাকেজ
          <select className="input" value={pk} onChange={(e) => setPk(e.target.value)}>
            <option value="">— প্যাকেজ বেছে নিন (ঐচ্ছিক) —</option>
            {packs.map((p) => <option key={p.name} value={p.name}>{p.name} — ৳{Number(p.price).toLocaleString('en-IN')}</option>)}
          </select>
        </label>
      )}
      <div className="grid g2">
        <label>আপনার নাম *
          <input className="input" required minLength={2} maxLength={100} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </label>
        <label>ফোন / WhatsApp নম্বর *
          <input className="input" required minLength={6} maxLength={20} inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        </label>
      </div>
      <label>ইমেইল (ঐচ্ছিক)
        <input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </label>
      <label>আপনার চাহিদা / নোট
        <textarea className="input" rows={4} maxLength={1500} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>
      {err && <p className="error">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'পাঠানো হচ্ছে…' : 'অর্ডার জমা দিন'}</button>
    </form>
  );
}

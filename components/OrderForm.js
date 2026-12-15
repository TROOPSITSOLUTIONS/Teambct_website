'use client';
import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/browser';
import { taka } from '@/lib/data';

const TYPES = [['service', 'সার্ভিস'], ['course', 'কোর্স'], ['product', 'শপ প্রোডাক্ট']];

function code() {
  return 'BCT-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).toUpperCase().slice(2, 4);
}

export default function OrderForm({ catalog, type, slug, pkg, s }) {
  const avail = TYPES.filter(([k]) => (catalog[k] || []).length);
  const startType = avail.some(([k]) => k === type) ? type : avail[0] ? avail[0][0] : 'service';
  const [t, setT] = useState(startType);
  const startItem = (catalog[startType] || []).find((x) => x.slug === slug) || (catalog[startType] || [])[0];
  const [iid, setIid] = useState(startItem ? startItem.id : '');
  const [pk, setPk] = useState(pkg || '');
  const [f, setF] = useState({ name: '', phone: '', email: '', note: '' });
  const [pay, setPay] = useState({ method: 'bkash', sender: '', trx: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);

  const items = catalog[t] || [];
  const item = items.find((x) => x.id === iid) || items[0];
  const packs = t === 'service' && item && Array.isArray(item.packages) ? item.packages : [];
  const pack = packs.find((p) => p.name === pk);
  const amount = !item ? 0 : t === 'service' ? Number(pack ? pack.price : item.price_from || 0) : Number(item.price || 0);
  const payNumber = pay.method === 'bkash' ? s.bkash : s.nagad;
  const payReady = !!(s.bkash || s.nagad);
  const trxRequired = t !== 'service' && payReady;

  function changeType(k) {
    setT(k); setPk('');
    const first = (catalog[k] || [])[0];
    setIid(first ? first.id : '');
  }

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!item) return setErr('কিছু একটা বেছে নিন।');
    if (trxRequired && pay.trx.trim().length < 4) return setErr('পেমেন্টের TrxID দিন।');
    setBusy(true);
    const order_code = code();
    const { error } = await supabase().from('orders').insert({
      order_code,
      item_type: t,
      item_id: item.id,
      service_id: t === 'service' ? item.id : null,
      service_title: item.title,
      package_name: pk,
      amount,
      payment_method: payReady && pay.trx ? pay.method : '',
      sender_number: pay.sender.trim(),
      trx_id: pay.trx.trim(),
      name: f.name.trim(),
      phone: f.phone.trim(),
      email: f.email.trim(),
      note: f.note.trim(),
    });
    setBusy(false);
    if (error) return setErr('অর্ডার পাঠানো যায়নি। নাম, ফোন নম্বর ও TrxID ঠিক আছে কিনা দেখে আবার চেষ্টা করুন।');
    setDone({ order_code, title: item.title });
  }

  if (done)
    return (
      <div className="card center success">
        <div className="big">✅</div>
        <h2>অর্ডার গ্রহণ করা হয়েছে</h2>
        <p className="muted">আপনার অর্ডার কোড: <b className="code">{done.order_code}</b></p>
        <p className="muted">কোডটি সংরক্ষণ করুন। এটি দিয়ে যেকোনো সময় অর্ডার ট্র্যাক করতে পারবেন।</p>
        <div className="row center-row mt">
          <Link className="btn" href="/track">অর্ডার ট্র্যাক করুন</Link>
          {s.whatsapp && <a className="btn btn-ghost" href={'https://wa.me/' + s.whatsapp + '?text=' + encodeURIComponent('আমার অর্ডার কোড ' + done.order_code)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        </div>
      </div>
    );

  return (
    <form className="card form" onSubmit={submit}>
      {avail.length > 1 && (
        <div className="chips" style={{ justifyContent: 'flex-start', marginBottom: 18 }}>
          {avail.map(([k, v]) => <button type="button" key={k} className={'chip' + (t === k ? ' on' : '')} onClick={() => changeType(k)}>{v}</button>)}
        </div>
      )}
      <label>{t === 'service' ? 'সার্ভিস' : t === 'course' ? 'কোর্স' : 'প্রোডাক্ট'}
        <select className="input" value={item ? item.id : ''} onChange={(e) => { setIid(e.target.value); setPk(''); }}>
          {items.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
        </select>
      </label>
      {packs.length > 0 && (
        <label>প্যাকেজ
          <select className="input" value={pk} onChange={(e) => setPk(e.target.value)}>
            <option value="">— প্যাকেজ বেছে নিন (ঐচ্ছিক) —</option>
            {packs.map((p) => <option key={p.name} value={p.name}>{p.name} — {taka(p.price)}</option>)}
          </select>
        </label>
      )}
      {amount > 0 && <div className="sum"><span>মোট মূল্য</span><b>{taka(amount)}</b></div>}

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

      {payReady && (
        <div className="pay">
          <h4>পেমেন্ট {t === 'service' ? '(ঐচ্ছিক, আগে আলোচনা করতে পারেন)' : ''}</h4>
          <div className="chips" style={{ justifyContent: 'flex-start', marginBottom: 10 }}>
            {s.bkash && <button type="button" className={'chip' + (pay.method === 'bkash' ? ' on' : '')} onClick={() => setPay({ ...pay, method: 'bkash' })}>bKash</button>}
            {s.nagad && <button type="button" className={'chip' + (pay.method === 'nagad' ? ' on' : '')} onClick={() => setPay({ ...pay, method: 'nagad' })}>Nagad</button>}
          </div>
          {payNumber ? <p>{pay.method === 'bkash' ? 'bKash' : 'Nagad'} নম্বরে <b className="code">{payNumber}</b> Send Money করুন{amount > 0 ? ' ' + taka(amount) : ''}।</p> : <p className="muted">এই মাধ্যমের নম্বর এখনো দেওয়া নেই, অন্যটি বেছে নিন।</p>}
          {s.payment_note && <p className="muted small">{s.payment_note}</p>}
          <div className="grid g2 mt" style={{ marginTop: 14 }}>
            <label>যে নম্বর থেকে পাঠিয়েছেন<input className="input" maxLength={20} inputMode="tel" value={pay.sender} onChange={(e) => setPay({ ...pay, sender: e.target.value })} /></label>
            <label>TrxID {trxRequired ? '*' : ''}<input className="input" maxLength={40} value={pay.trx} onChange={(e) => setPay({ ...pay, trx: e.target.value })} /></label>
          </div>
        </div>
      )}

      <label>আপনার চাহিদা / নোট
        <textarea className="input" rows={3} maxLength={1500} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </label>
      {err && <p className="error">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'পাঠানো হচ্ছে…' : 'অর্ডার জমা দিন'}</button>
    </form>
  );
}

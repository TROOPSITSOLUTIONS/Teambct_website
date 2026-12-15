'use client';
import { useState } from 'react';
import { supabase } from '@/lib/browser';
import { STATUSES } from '@/lib/adminConfig';

const FLOW = ['new', 'payment_verified', 'in_progress', 'completed'];
const label = Object.fromEntries(STATUSES);

export default function TrackForm() {
  const [f, setF] = useState({ code: '', contact: '' });
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault();
    setBusy(true); setRes(null);
    const { data, error } = await supabase().rpc('track_order', { p_code: f.code, p_contact: f.contact });
    setBusy(false);
    setRes(error ? { none: true } : data && data.length ? data[0] : { none: true });
  }
  const idx = res && !res.none ? FLOW.indexOf(res.status) : -1;
  return (
    <>
      <form className="card form" onSubmit={go}>
        <label>অর্ডার কোড *<input className="input" required placeholder="BCT-XXXXXXX" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value })} /></label>
        <label>অর্ডারে দেওয়া ফোন নম্বর বা ইমেইল *<input className="input" required minLength={6} value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} /></label>
        <button className="btn" disabled={busy}>{busy ? 'খোঁজা হচ্ছে…' : 'অর্ডার ট্র্যাক করুন'}</button>
      </form>
      {res && res.none && <p className="error center mt">এই তথ্যে কোনো অর্ডার পাওয়া যায়নি। কোড ও ফোন/ইমেইল আবার দেখুন।</p>}
      {res && !res.none && (
        <div className="card mt">
          <h3>{res.service_title}{res.package_name ? ' — ' + res.package_name : ''}</h3>
          <p className="muted small">কোড: {res.order_code} • {new Date(res.created_at).toLocaleString('bn-BD')}</p>
          {res.status === 'cancelled' ? <p className="error" style={{ marginTop: 12 }}>এই অর্ডার বাতিল হয়েছে।</p> : (
            <ol className="tl">
              {FLOW.map((k, i) => <li key={k} className={i <= idx ? 'on' : ''}>{label[k]}</li>)}
            </ol>
          )}
          {res.status === 'contacted' && <p className="muted small">আমরা আপনার সাথে যোগাযোগ করেছি।</p>}
        </div>
      )}
    </>
  );
}

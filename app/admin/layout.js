'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/browser';
import { SECTIONS } from '@/lib/adminConfig';

export default function AdminLayout({ children }) {
  const path = usePathname();
  const [state, setState] = useState('loading'); // loading | out | denied | in
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');

  async function check() {
    const { data } = await supabase().auth.getSession();
    if (!data.session) return setState('out');
    const { data: ok } = await supabase().rpc('is_admin');
    setState(ok === true ? 'in' : 'denied');
  }
  useEffect(() => {
    check();
    const { data } = supabase().auth.onAuthStateChange(() => check());
    return () => data.subscription.unsubscribe();
  }, []);

  async function login(e) {
    e.preventDefault();
    setErr('');
    const { error } = await supabase().auth.signInWithPassword(f);
    if (error) setErr('ইমেইল বা পাসওয়ার্ড ভুল।');
  }
  const logout = async () => { await supabase().auth.signOut(); setState('out'); };

  if (state === 'loading') return <p className="center section muted">লোড হচ্ছে…</p>;
  if (state === 'out')
    return (
      <form className="card form login" onSubmit={login}>
        <h2 style={{ marginBottom: 16 }}>অ্যাডমিন লগইন</h2>
        <label>ইমেইল<input className="input" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label>পাসওয়ার্ড<input className="input" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {err && <p className="error">{err}</p>}
        <button className="btn">লগইন</button>
      </form>
    );
  if (state === 'denied')
    return (
      <div className="card center login">
        <h3>অনুমতি নেই</h3>
        <p className="muted" style={{ margin: '10px 0 16px' }}>এই অ্যাকাউন্ট অ্যাডমিন হিসেবে যুক্ত নয়।</p>
        <button className="btn" onClick={logout}>লগআউট</button>
      </div>
    );
  const items = [['/admin', '📊', 'ড্যাশবোর্ড'], ['/admin/orders', '🧾', 'অর্ডার'], ['/admin/messages', '✉️', 'মেসেজ'],
    ...Object.entries(SECTIONS).map(([k, v]) => ['/admin/' + k, v.icon, v.title]), ['/admin/settings', '⚙️', 'সাইট সেটিংস']];
  return (
    <div className="adm">
      <aside className="adm-side">
        {items.map(([h, i, t]) => <Link key={h} href={h} className={path === h ? 'on' : ''}>{i} {t}</Link>)}
        <button onClick={logout}>🚪 লগআউট</button>
      </aside>
      <div className="adm-main">{children}</div>
    </div>
  );
}

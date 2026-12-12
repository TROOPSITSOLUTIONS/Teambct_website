'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/browser';

export default function MessagesManager() {
  const [rows, setRows] = useState(null);
  async function load() {
    const { data } = await supabase().from('messages').select('*').order('created_at', { ascending: false });
    setRows(data || []);
  }
  useEffect(() => { load(); }, []);
  async function read(r) { await supabase().from('messages').update({ is_read: !r.is_read }).eq('id', r.id); load(); }
  async function del(r) { if (confirm('মেসেজটি মুছবেন?')) { await supabase().from('messages').delete().eq('id', r.id); load(); } }
  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>✉️ মেসেজ</h1></div>
      {rows === null ? <p className="muted">লোড হচ্ছে…</p> : rows.map((r) => (
        <div className="card" key={r.id} style={{ marginBottom: 14, opacity: r.is_read ? 0.65 : 1 }}>
          <div className="bar" style={{ marginBottom: 6 }}>
            <b>{r.name} {!r.is_read && <span className="pill ok">নতুন</span>}</b>
            <span className="muted small">{new Date(r.created_at).toLocaleString('bn-BD')}</span>
          </div>
          <p className="muted small">{[r.phone, r.email, r.subject].filter(Boolean).join(' • ')}</p>
          <p style={{ margin: '10px 0 14px', whiteSpace: 'pre-wrap' }}>{r.message}</p>
          <div className="row"><button className="btn btn-ghost btn-sm" onClick={() => read(r)}>{r.is_read ? 'অপঠিত করুন' : 'পঠিত করুন'}</button><button className="btn btn-danger btn-sm" onClick={() => del(r)}>মুছুন</button></div>
        </div>
      ))}
      {rows && !rows.length && <p className="muted">কোনো মেসেজ নেই।</p>}
    </>
  );
}

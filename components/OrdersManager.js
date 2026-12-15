'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/browser';
import { STATUSES } from '@/lib/adminConfig';

export default function OrdersManager() {
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState('all');
  async function load() {
    const { data } = await supabase().from('orders').select('*').order('created_at', { ascending: false });
    setRows(data || []);
  }
  useEffect(() => { load(); }, []);
  async function setStatus(r, status) { await supabase().from('orders').update({ status }).eq('id', r.id); load(); }
  async function del(r) { if (confirm('অর্ডারটি মুছবেন?')) { await supabase().from('orders').delete().eq('id', r.id); load(); } }
  const list = (rows || []).filter((r) => filter === 'all' || r.status === filter);
  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>🧾 অর্ডার</h1>
        <select className="input" style={{ width: 200, marginTop: 0 }} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">সব অর্ডার</option>{STATUSES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select></div>
      {rows === null ? <p className="muted">লোড হচ্ছে…</p> : (
        <div className="tbl-wrap"><table>
          <thead><tr><th>কোড</th><th>আইটেম</th><th>গ্রাহক</th><th>পেমেন্ট</th><th>নোট</th><th>তারিখ</th><th>স্ট্যাটাস</th><th /></tr></thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id}>
                <td><b>{r.order_code}</b></td>
                <td><span className="tag">{r.item_type}</span><br />{r.service_title}{r.package_name && <><br /><span className="pill">{r.package_name}</span></>}</td>
                <td>{r.name}<br /><a href={'tel:' + r.phone} className="muted">{r.phone}</a>{r.email && <><br /><span className="muted">{r.email}</span></>}</td>
                <td>{r.amount > 0 && <b>৳{Number(r.amount).toLocaleString('en-IN')}</b>}{r.trx_id && <><br /><span className="pill">{r.payment_method} • {r.trx_id}</span></>}{r.sender_number && <><br /><span className="muted small">{r.sender_number}</span></>}</td>
                <td style={{ maxWidth: 260 }}>{r.note}</td>
                <td className="muted">{new Date(r.created_at).toLocaleString('bn-BD')}</td>
                <td><select className="input" style={{ marginTop: 0, minWidth: 130 }} value={r.status} onChange={(e) => setStatus(r, e.target.value)}>{STATUSES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></td>
                <td><button className="btn btn-danger" onClick={() => del(r)}>মুছুন</button></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={8} className="muted">কোনো অর্ডার নেই।</td></tr>}
          </tbody></table></div>
      )}
    </>
  );
}

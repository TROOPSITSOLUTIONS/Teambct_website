'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/browser';

export default function Dashboard() {
  const [c, setC] = useState({});
  useEffect(() => {
    (async () => {
      const q = async (t, f) => {
        let r = supabase().from(t).select('id', { count: 'exact', head: true });
        if (f) r = f(r);
        const { count } = await r;
        return count ?? 0;
      };
      setC({
        newOrders: await q('orders', (r) => r.eq('status', 'new')),
        orders: await q('orders'),
        unread: await q('messages', (r) => r.eq('is_read', false)),
        services: await q('services'),
        tools: await q('tools'),
      });
    })();
  }, []);
  const box = (l, v, h) => <Link href={h} className="card"><span className="muted">{l}</span><b>{v ?? '…'}</b></Link>;
  return (
    <>
      <h1>ড্যাশবোর্ড</h1>
      <div className="stat">
        {box('নতুন অর্ডার', c.newOrders, '/admin/orders')}
        {box('মোট অর্ডার', c.orders, '/admin/orders')}
        {box('অপঠিত মেসেজ', c.unread, '/admin/messages')}
        {box('সার্ভিস', c.services, '/admin/services')}
        {box('টুলস', c.tools, '/admin/tools')}
      </div>
      <div className="card"><h3>দ্রুত কাজ</h3><p className="muted" style={{ margin: '8px 0 14px' }}>বাম মেনু থেকে সার্ভিস, দাম, ব্যানার, টুলস বা সাইটের তথ্য বদলাতে পারবেন। পরিবর্তন সাথে সাথে সাইটে দেখা যায়।</p>
        <div className="row"><Link className="btn btn-sm" href="/admin/services">সার্ভিস ম্যানেজ</Link><Link className="btn btn-sm btn-ghost" href="/admin/banners">ব্যানার ম্যানেজ</Link></div></div>
    </>
  );
}

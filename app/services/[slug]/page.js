import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getService, getServices, taka } from '@/lib/data';

export async function generateMetadata({ params }) {
  const s = await getService(params.slug);
  return s ? { title: s.title, description: s.short_desc } : {};
}

export default async function ServicePage({ params }) {
  const s = await getService(params.slug);
  if (!s) notFound();
  const others = (await getServices()).filter((x) => x.slug !== s.slug).slice(0, 3);
  const packs = Array.isArray(s.packages) ? s.packages : [];
  return (
    <>
      <section className="section container">
        <Link href="/services" className="muted">← সব সার্ভিস</Link>
        <div className="head left"><div className="ico big">{s.icon}</div><h1>{s.title}</h1><p className="muted">{s.description || s.short_desc}</p></div>
        {packs.length > 0 && (
          <>
            <h2>প্যাকেজ ও দাম</h2>
            <div className="grid g3 mt">
              {packs.map((p, i) => (
                <div className={'card pack' + (i === 1 ? ' hot' : '')} key={p.name}>
                  {i === 1 && <span className="badge">জনপ্রিয়</span>}
                  <h3>{p.name}</h3>
                  <div className="amount">{taka(p.price)}</div>
                  <ul>{(p.features || []).map((f) => <li key={f}>{f}</li>)}</ul>
                  <Link className="btn" href={`/order?service=${s.slug}&package=${encodeURIComponent(p.name)}`}>অর্ডার করুন</Link>
                </div>
              ))}
            </div>
            <p className="muted small">* চূড়ান্ত দাম কাজের ধরন অনুযায়ী পরিবর্তিত হতে পারে। অর্ডারের পর আমরা নিশ্চিত করব।</p>
          </>
        )}
        {packs.length === 0 && <div className="center mt"><Link className="btn" href={`/order?service=${s.slug}`}>অর্ডার করুন</Link></div>}
      </section>
      {others.length > 0 && (
        <section className="section alt"><div className="container"><h2>আরও সার্ভিস</h2><div className="grid g3 mt">
          {others.map((o) => <Link key={o.id} href={'/services/' + o.slug} className="card svc"><div className="ico">{o.icon}</div><h3>{o.title}</h3><p className="muted">{o.short_desc}</p></Link>)}
        </div></div></section>
      )}
    </>
  );
}

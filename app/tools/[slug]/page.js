import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTool, getTools } from '@/lib/data';
import ToolCard from '@/components/ToolCard';

export async function generateMetadata({ params }) {
  const t = await getTool(params.slug);
  return t ? { title: t.title, description: `ফ্রি অনলাইন ${t.title} — লগইন ছাড়াই ব্যবহার করুন।` } : {};
}

export default async function ToolPage({ params }) {
  const t = await getTool(params.slug);
  if (!t) notFound();
  const related = (await getTools()).filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 4);
  const src = t.legacy_file ? '/legacy/' + t.legacy_file : null;
  return (
    <>
      <section className="section container">
        <Link href="/tools" className="muted">← সব টুলস</Link>
        <div className="head left"><span className="kicker">{t.category}</span><h1>{t.icon} {t.title}</h1></div>
        {src && <iframe className="toolframe" src={src} title={t.title} loading="lazy" />}
        {!src && t.external_url && <a className="btn" href={t.external_url} target="_blank" rel="noopener noreferrer">টুলটি খুলুন</a>}
        {src && <p className="muted small mt"><a href={src} target="_blank" rel="noopener noreferrer">নতুন ট্যাবে পূর্ণ স্ক্রিনে খুলুন ↗</a></p>}
      </section>
      {related.length > 0 && (
        <section className="section alt"><div className="container"><h2>আরও {t.category}</h2><div className="grid g4 mt">{related.map((r) => <ToolCard key={r.id} t={r} />)}</div></div></section>
      )}
    </>
  );
}

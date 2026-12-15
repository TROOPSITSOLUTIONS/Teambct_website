import CatalogCard from '@/components/CatalogCard';
import { getProducts } from '@/lib/data';

export const metadata = { title: 'ডিজিটাল শপ', description: 'BCT IT SOLUTIONS ডিজিটাল শপ — প্রোডাক্ট ও প্যাকেজ।' };

export default async function Shop() {
  const list = await getProducts();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">শপ</span><h1>ডিজিটাল শপ</h1><p className="muted">প্রয়োজনীয় ডিজিটাল প্রোডাক্ট ও প্যাকেজ এক জায়গায়।</p></div>
      {list.length ? <div className="grid g3">{list.map((p) => <CatalogCard key={p.id} item={p} base="shop" />)}</div> : <p className="center muted">শীঘ্রই প্রোডাক্ট আসছে।</p>}
    </section>
  );
}

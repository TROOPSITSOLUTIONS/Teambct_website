import ReviewForm from '@/components/ReviewForm';
import { getTestimonials } from '@/lib/data';

export const metadata = { title: 'ক্লায়েন্ট রিভিউ', description: 'আমাদের ক্লায়েন্টরা কী বলছেন, আর আপনিও মতামত দিন।' };

export default async function Reviews() {
  const list = await getTestimonials();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">রিভিউ</span><h1>ক্লায়েন্টদের মতামত</h1></div>
      {list.length > 0 && (
        <div className="grid g3" style={{ marginBottom: 46 }}>
          {list.map((r) => (
            <div className="card" key={r.id}><div className="stars">{'★'.repeat(r.rating)}</div><p>“{r.text}”</p><b>{r.name}</b> <span className="muted">{r.role}</span></div>
          ))}
        </div>
      )}
      <div className="narrow" style={{ margin: '0 auto' }}><ReviewForm /></div>
    </section>
  );
}

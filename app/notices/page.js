import { getNotices } from '@/lib/data';

export const metadata = { title: 'নোটিশ বোর্ড', description: 'BCT IT SOLUTIONS-এর সর্বশেষ নোটিশ ও আপডেট।' };

export default async function Notices() {
  const list = await getNotices();
  return (
    <section className="section container narrow">
      <div className="head"><span className="kicker">আপডেট</span><h1>নোটিশ বোর্ড</h1><p className="muted">আমাদের সর্বশেষ খবর ও ঘোষণা।</p></div>
      {list.length ? list.map((n) => (
        <article className="card notice" key={n.id}>
          <div className="meta">{n.is_pinned && <span className="pill ok">📌 পিন করা</span>}<span className="muted small">{new Date(n.created_at).toLocaleDateString('bn-BD')}</span></div>
          <h3>{n.title}</h3>
          {n.image_url && <img className="imgprev" style={{ maxHeight: 280 }} src={n.image_url} alt="" loading="lazy" />}
          <p className="muted" style={{ whiteSpace: 'pre-line' }}>{n.body}</p>
        </article>
      )) : <p className="center muted">এখনো কোনো নোটিশ নেই।</p>}
    </section>
  );
}

import Link from 'next/link';
import { taka } from '@/lib/data';

export default function ServiceCard({ s }) {
  return (
    <Link href={'/services/' + s.slug} className="card svc">
      <div className="ico">{s.icon || '🛠️'}</div>
      <h3>{s.title}</h3>
      <p className="muted">{s.short_desc}</p>
      <div className="svc-foot">
        {s.price_from != null && <span className="price">শুরু {taka(s.price_from)}</span>}
        <span className="more">বিস্তারিত →</span>
      </div>
    </Link>
  );
}

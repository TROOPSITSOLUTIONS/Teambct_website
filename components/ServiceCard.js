import Link from 'next/link';
import { taka } from '@/lib/data';

export function Thumb({ s, className = 'thumb' }) {
  if (s.image_url) {
    return (
      <div className={className}>
        <img src={s.image_url} alt={s.title} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={className + ' ph'}>
      <span>{(s.slug || s.title || 'BCT').replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'BCT'}</span>
    </div>
  );
}

export default function ServiceCard({ s }) {
  return (
    <Link href={'/services/' + s.slug} className="card svc">
      <Thumb s={s} />
      <div className="svc-body">
        <h3>{s.title}</h3>
        <p className="muted">{s.short_desc}</p>
        <div className="svc-foot">
          {s.price_from != null ? <span className="price">শুরু {taka(s.price_from)}</span> : <span />}
          <span className="more">বিস্তারিত →</span>
        </div>
      </div>
    </Link>
  );
}

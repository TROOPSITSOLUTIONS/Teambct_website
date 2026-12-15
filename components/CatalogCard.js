import Link from 'next/link';
import { taka } from '@/lib/data';
import { Thumb } from './ServiceCard';

export function Price({ item }) {
  return (
    <span className="price">
      {taka(item.price)} {item.old_price > item.price && <s className="old">{taka(item.old_price)}</s>}
    </span>
  );
}

export default function CatalogCard({ item, base }) {
  return (
    <Link href={`/${base}/${item.slug}`} className="card svc">
      <div style={{ position: 'relative' }}>
        <Thumb s={item} />
        {item.badge && <span className="tbadge">{item.badge}</span>}
      </div>
      <div className="svc-body">
        {(item.category || item.duration) && <span className="tag" style={{ marginBottom: 6 }}>{item.category || item.duration}</span>}
        <h3>{item.title}</h3>
        <p className="muted">{item.short_desc}</p>
        <div className="svc-foot">
          <Price item={item} />
          <span className="more">{base === 'courses' ? 'বিস্তারিত →' : 'দেখুন →'}</span>
        </div>
      </div>
    </Link>
  );
}

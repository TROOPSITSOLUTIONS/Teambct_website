import Link from 'next/link';
import { Thumb } from './ServiceCard';
import { Price } from './CatalogCard';

export default function CatalogDetail({ item, kind, backHref, backText, whatsapp }) {
  const wa = whatsapp ? 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(item.title + ' সম্পর্কে জানতে চাই') : null;
  return (
    <section className="section container">
      <Link href={backHref} className="crumb">← {backText}</Link>
      <div className="svc-hero">
        <div>
          <span className="kicker">{kind === 'course' ? 'কোর্স' : 'শপ'}</span>
          <h1>{item.title}</h1>
          <p className="muted" style={{ whiteSpace: 'pre-line' }}>{item.description || item.short_desc}</p>
          <div className="meta">
            <Price item={item} />
            {item.duration && <span className="pill">⏱ {item.duration}</span>}
            {item.category && <span className="pill">{item.category}</span>}
          </div>
          <div className="row mt">
            <Link className="btn" href={`/order?type=${kind}&item=${item.slug}`}>{kind === 'course' ? 'এনরোল করুন' : 'অর্ডার করুন'}</Link>
            {wa && <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp-এ জিজ্ঞাসা</a>}
          </div>
        </div>
        <Thumb s={item} className="pic" />
      </div>
    </section>
  );
}

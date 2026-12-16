import Link from 'next/link';

export default function Footer({ s }) {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="container ftr-grid">
        <div>
          <div className="brand-logo-wrap"><img src="/logo.png" alt="" className="brand-logo-img" width="30" height="30" /><span className="brand-title">TeamBCT<small>{s.site_name || 'BCT IT SOLUTIONS'}</small></span></div>
          <p className="muted">{s.about_short}</p>
          <div className="social">
            {s.telegram && <a href={s.telegram} target="_blank" rel="noopener noreferrer"><i className="fab fa-telegram" /> Telegram</a>}
            {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook" /> Facebook</a>}
            {s.whatsapp && <a href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" /> WhatsApp</a>}
          </div>
        </div>
        <div>
          <h4>লিংক</h4>
          <Link href="/services">সার্ভিস</Link>
          <Link href="/courses">একাডেমি</Link>
          <Link href="/shop">ডিজিটাল শপ</Link>
          <Link href="/tools">ফ্রি টুলস</Link>
          <Link href="/notices">নোটিশ বোর্ড</Link>
          <Link href="/reviews">রিভিউ</Link>
          <Link href="/track">অর্ডার ট্র্যাকিং</Link>
          <Link href="/about">আমাদের সম্পর্কে</Link>
          <Link href="/contact">যোগাযোগ</Link>
          <Link href="/order">অর্ডার করুন</Link>
        </div>
        <div>
          <h4>যোগাযোগ</h4>
          {s.phone && <span><i className="fas fa-phone" /> {s.phone}</span>}
          {s.email && <span><i className="fas fa-envelope" /> {s.email}</span>}
          {s.address && <span><i className="fas fa-location-dot" /> {s.address}</span>}
          {!s.phone && !s.email && !s.address && <span className="muted">অর্ডার বা প্রশ্নের জন্য যোগাযোগ পেজে মেসেজ পাঠান।</span>}
        </div>
        <div>
          <h4>আইনি</h4>
          <Link href="/privacy">প্রাইভেসি পলিসি</Link>
          <Link href="/terms">শর্তাবলি</Link>
        </div>
      </div>
      <div className="container ftr-bottom">
        <span>© {year} {s.site_name || 'BCT IT SOLUTIONS'} — Bangladesh Cyber Tribe</span>
        <span>Developed by BCT IT SOLUTIONS</span>
      </div>
    </footer>
  );
}

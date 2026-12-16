import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import HomeHero from '@/components/HomeHero';
import ContactForm from '@/components/ContactForm';
import ServiceCard from '@/components/ServiceCard';
import ToolCard from '@/components/ToolCard';
import CatalogCard from '@/components/CatalogCard';
import { getBanners, getServices, getTools, getFaqs, getTestimonials, getSettings, getCourses, getProducts, getNotices } from '@/lib/data';

const WHY = [
  ['fa-bolt', 'দ্রুত ও আধুনিক', 'সর্বশেষ প্রযুক্তিতে দ্রুত লোড হওয়া ওয়েবসাইট ও অ্যাপ।'],
  ['fa-shield-halved', 'নিরাপত্তা আগে', 'সাইবার সিকিউরিটির দক্ষতা আছে বলেই আমাদের কাজ নিরাপদ।'],
  ['fa-mobile-screen', 'মোবাইল ফ্রেন্ডলি', 'সব ডিজাইন ফোন, ট্যাবলেট ও কম্পিউটারে সুন্দরভাবে চলে।'],
  ['fa-headset', 'পাশে থাকা সাপোর্ট', 'ডেলিভারির পরেও প্রয়োজনে আমরা পাশে আছি।'],
];
const STEPS = [
  ['১', 'সার্ভিস বেছে নিন', 'আপনার প্রয়োজন অনুযায়ী সার্ভিস ও প্যাকেজ বাছাই করুন।'],
  ['২', 'অর্ডার জমা দিন', 'সহজ ফর্ম পূরণ করে অর্ডার পাঠান।'],
  ['৩', 'আলোচনা ও পেমেন্ট', 'আমরা যোগাযোগ করে বিস্তারিত ও পেমেন্ট নিশ্চিত করব।'],
  ['৪', 'ডেলিভারি', 'নির্ধারিত সময়ে কাজ বুঝিয়ে দেব।'],
];

export default async function Home() {
  const [banners, services, tools, faqs, reviews, s, courses, products, notices] = await Promise.all([
    getBanners(), getServices(), getTools(), getFaqs(), getTestimonials(), getSettings(), getCourses(), getProducts(), getNotices(),
  ]);
  const popular = tools.filter((t) => t.is_popular).slice(0, 8);
  return (
    <>
      <HomeHero
        phrases={services.map((x) => x.title)}
        stats={[[services.length, 'সার্ভিস'], [tools.length + '+', 'ফ্রি টুল'], [courses.length, 'কোর্স']]}
        s={s}
      />

      <div className="trust"><div className="container trust-in">
        <span><i className="fas fa-code" /> ওয়েব ও অ্যাপ ডেভেলপমেন্ট</span>
        <span><i className="fas fa-shield-halved" /> সাইবার সিকিউরিটি</span>
        <span><i className="fas fa-graduation-cap" /> স্কিল কোর্স</span>
        <span><i className="fas fa-toolbox" /> ফ্রি অনলাইন টুলস</span>
        <span><i className="fas fa-location-dot" /> অর্ডার ট্র্যাকিং</span>
      </div></div>

      {banners.length > 0 && <HeroSlider slides={banners} />}

      <section className="section container" id="services">
        <div className="head"><span className="kicker">আমাদের সেবা</span><h2>আমরা <span className="grad">যা করি</span></h2><p className="muted">আপনার ব্যবসার ডিজিটাল প্রয়োজনের সবকিছু এক জায়গায়।</p></div>
        <div className="grid g3">{services.map((x) => <ServiceCard key={x.id} s={x} />)}</div>
        <div className="center mt"><Link href="/services" className="btn btn-ghost">সব সার্ভিস দেখুন</Link></div>
      </section>

      {courses.length > 0 && (
        <section className="section alt">
          <div className="container">
            <div className="head"><span className="kicker">একাডেমি</span><h2>স্কিল ডেভেলপমেন্ট <span className="grad">কোর্স</span></h2><p className="muted">হাতেকলমে শিখুন, নিজের দক্ষতা বাড়ান।</p></div>
            <div className="grid g3">{courses.slice(0, 3).map((c) => <CatalogCard key={c.id} item={c} base="courses" />)}</div>
            <div className="center mt"><Link href="/courses" className="btn btn-ghost">সব কোর্স দেখুন</Link></div>
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section className="section container">
          <div className="head"><span className="kicker">ডিজিটাল শপ</span><h2>আমাদের <span className="grad">শপ</span></h2><p className="muted">প্রয়োজনীয় ডিজিটাল প্রোডাক্ট ও প্যাকেজ।</p></div>
          <div className="grid g3">{products.slice(0, 3).map((p) => <CatalogCard key={p.id} item={p} base="shop" />)}</div>
          <div className="center mt"><Link href="/shop" className="btn btn-ghost">পুরো শপ দেখুন</Link></div>
        </section>
      )}

      <section className="section alt">
        <div className="container">
          <div className="head"><span className="kicker">কেন আমরা</span><h2>BCT IT SOLUTIONS কেন বেছে নেবেন?</h2></div>
          <div className="grid g4">
            {WHY.map(([i, t, d]) => (
              <div className="card" key={t}><div className="pt"><i className={"fas " + i} /></div><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {popular.length > 0 && (
        <section className="section container">
          <div className="head"><span className="kicker">ফ্রি টুলস</span><h2>জনপ্রিয় অনলাইন টুলস</h2><p className="muted">লগইন ছাড়াই ব্যবহার করুন — কনভার্টার, ডেভেলপার টুলস, ক্যালকুলেটর ও আরও অনেক কিছু।</p></div>
          <div className="grid g4">{popular.map((t) => <ToolCard key={t.id} t={t} />)}</div>
          <div className="center mt"><Link href="/tools" className="btn btn-ghost">সব {tools.length}টি টুল দেখুন</Link></div>
        </section>
      )}

      {notices.length > 0 && (
        <section className="section container narrow">
          <div className="head"><span className="kicker">আপডেট</span><h2>নোটিশ বোর্ড</h2></div>
          {notices.slice(0, 3).map((n) => (
            <Link href="/notices" className="card notice" key={n.id}>
              <div className="meta">{n.is_pinned && <span className="pill ok"><i className="fas fa-thumbtack" /> পিন করা</span>}<span className="muted small">{new Date(n.created_at).toLocaleDateString('bn-BD')}</span></div>
              <h3>{n.title}</h3>
              <p className="muted">{(n.body || '').slice(0, 130)}{(n.body || '').length > 130 ? '…' : ''}</p>
            </Link>
          ))}
          <div className="center mt"><Link href="/notices" className="btn btn-ghost">সব নোটিশ</Link></div>
        </section>
      )}

      <section className="section alt">
        <div className="container">
          <div className="head"><span className="kicker">কাজের ধাপ</span><h2>অর্ডার করা খুব সহজ</h2></div>
          <div className="grid g4">
            {STEPS.map(([n, t, d]) => (
              <div className="card step" key={n}><span className="num">{n}</span><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="head"><span className="kicker">ক্লায়েন্টদের মতামত</span><h2>তারা কী বলছেন</h2></div>
        {reviews.length > 0 && (
          <div className="grid g3">
            {reviews.slice(0, 6).map((r) => (
              <div className="card" key={r.id}>
                <div className="stars">{'★'.repeat(r.rating)}</div>
                <p>“{r.text}”</p>
                <b>{r.name}</b> <span className="muted">{r.role}</span>
              </div>
            ))}
          </div>
        )}
        <div className="center mt"><Link href="/reviews" className="btn btn-ghost">আপনার মতামত দিন</Link></div>
      </section>

      {faqs.length > 0 && (
        <section className="section container narrow" id="faq">
          <div className="head"><span className="kicker">FAQ</span><h2>সাধারণ প্রশ্ন</h2></div>
          {faqs.map((f) => (
            <details className="card faq" key={f.id}><summary>{f.question}</summary><p className="muted">{f.answer}</p></details>
          ))}
        </section>
      )}

      <section className="section container" id="contact">
        <div className="head"><span className="kicker">যোগাযোগ</span><h2>আমাদের সাথে <span className="grad">কথা বলুন</span></h2></div>
        <div className="grid g2 top">
          <ContactForm />
          <div className="card">
            <h3>সরাসরি যোগাযোগ</h3>
            {s.telegram && <a className="ctact" href={s.telegram} target="_blank" rel="noopener noreferrer"><i className="fab fa-telegram" />Telegram চ্যানেল</a>}
            {s.facebook && <a className="ctact" href={s.facebook} target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" />Facebook পেজ</a>}
            {s.whatsapp && <a className="ctact" href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" />WhatsApp</a>}
            {s.phone && <span className="ctact"><i className="fas fa-phone" />{s.phone}</span>}
            {s.email && <span className="ctact"><i className="fas fa-envelope" />{s.email}</span>}
            {s.address && <span className="ctact"><i className="fas fa-location-dot" />{s.address}</span>}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="cta">
          <h2>আপনার প্রজেক্ট শুরু করতে প্রস্তুত?</h2>
          <p>আজই অর্ডার করুন বা আমাদের সাথে কথা বলুন।</p>
          <div className="row center-row">
            <Link href="/order" className="btn btn-light">অর্ডার করুন</Link>
            <Link href="/track" className="btn btn-ghost">অর্ডার ট্র্যাক করুন</Link>
            {s.telegram && <a href={s.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Telegram চ্যানেল</a>}
          </div>
        </div>
      </section>
    </>
  );
}

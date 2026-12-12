import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import ServiceCard from '@/components/ServiceCard';
import ToolCard from '@/components/ToolCard';
import { getBanners, getServices, getTools, getFaqs, getTestimonials, getSettings } from '@/lib/data';

const WHY = [
  ['01', 'দ্রুত ও আধুনিক', 'সর্বশেষ প্রযুক্তিতে দ্রুত লোড হওয়া ওয়েবসাইট ও অ্যাপ।'],
  ['02', 'নিরাপত্তা আগে', 'সাইবার সিকিউরিটির দক্ষতা আছে বলেই আমাদের কাজ নিরাপদ।'],
  ['03', 'মোবাইল ফ্রেন্ডলি', 'সব ডিজাইন ফোন, ট্যাবলেট ও কম্পিউটারে সুন্দরভাবে চলে।'],
  ['04', 'পাশে থাকা সাপোর্ট', 'ডেলিভারির পরেও প্রয়োজনে আমরা পাশে আছি।'],
];
const STEPS = [
  ['১', 'সার্ভিস বেছে নিন', 'আপনার প্রয়োজন অনুযায়ী সার্ভিস ও প্যাকেজ বাছাই করুন।'],
  ['২', 'অর্ডার জমা দিন', 'সহজ ফর্ম পূরণ করে অর্ডার পাঠান।'],
  ['৩', 'আলোচনা ও পেমেন্ট', 'আমরা যোগাযোগ করে বিস্তারিত ও পেমেন্ট নিশ্চিত করব।'],
  ['৪', 'ডেলিভারি', 'নির্ধারিত সময়ে কাজ বুঝিয়ে দেব।'],
];

export default async function Home() {
  const [banners, services, tools, faqs, reviews, s] = await Promise.all([
    getBanners(), getServices(), getTools(), getFaqs(), getTestimonials(), getSettings(),
  ]);
  const popular = tools.filter((t) => t.is_popular).slice(0, 8);
  return (
    <>
      <HeroSlider slides={banners} />

      <div className="container">
        <div className="stats">
          <div><b>{services.length}</b><span>প্রফেশনাল সার্ভিস</span></div>
          <div><b>{tools.length}+</b><span>ফ্রি অনলাইন টুলস</span></div>
          <div><b>100%</b><span>মোবাইল ফ্রেন্ডলি</span></div>
          <div><b>24/7</b><span>অনলাইন অর্ডার</span></div>
        </div>
      </div>

      <section className="section container">
        <div className="head"><span className="kicker">আমাদের সেবা</span><h2>আমরা যা <span className="grad">যা করি</span></h2><p className="muted">আপনার ব্যবসার ডিজিটাল প্রয়োজনের সবকিছু এক জায়গায়।</p></div>
        <div className="grid g3">{services.map((x) => <ServiceCard key={x.id} s={x} />)}</div>
        <div className="center mt"><Link href="/services" className="btn btn-ghost">সব সার্ভিস দেখুন</Link></div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="head"><span className="kicker">কেন আমরা</span><h2>BCT IT SOLUTIONS কেন বেছে নেবেন?</h2></div>
          <div className="grid g4">
            {WHY.map(([i, t, d]) => (
              <div className="card" key={t}><div className="pt">{i}</div><h3>{t}</h3><p className="muted">{d}</p></div>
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

      {reviews.length > 0 && (
        <section className="section container">
          <div className="head"><span className="kicker">ক্লায়েন্টদের মতামত</span><h2>তারা কী বলছেন</h2></div>
          <div className="grid g3">
            {reviews.map((r) => (
              <div className="card" key={r.id}>
                <div className="stars">{'★'.repeat(r.rating)}</div>
                <p>“{r.text}”</p>
                <b>{r.name}</b> <span className="muted">{r.role}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section container narrow" id="faq">
          <div className="head"><span className="kicker">FAQ</span><h2>সাধারণ প্রশ্ন</h2></div>
          {faqs.map((f) => (
            <details className="card faq" key={f.id}><summary>{f.question}</summary><p className="muted">{f.answer}</p></details>
          ))}
        </section>
      )}

      <section className="container">
        <div className="cta">
          <h2>আপনার প্রজেক্ট শুরু করতে প্রস্তুত?</h2>
          <p>আজই অর্ডার করুন বা আমাদের সাথে কথা বলুন।</p>
          <div className="row center-row">
            <Link href="/order" className="btn btn-light">অর্ডার করুন</Link>
            {s.telegram && <a href={s.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Telegram চ্যানেল</a>}
          </div>
        </div>
      </section>
    </>
  );
}

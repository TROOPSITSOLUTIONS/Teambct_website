'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function HeroSlider({ slides }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);
  if (!n) return null;
  const go = (d) => setI((x) => (x + d + n) % n);
  return (
    <section className="hero">
      <div className="hero-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => (
          <div
            className={'slide v' + (k % 3) + (s.image_url ? ' has-img' : '')}
            key={s.id}
            style={s.image_url ? { backgroundImage: `linear-gradient(90deg,rgba(7,7,10,.94),rgba(7,7,10,.45)),url(${s.image_url})` } : undefined}
          >
            <div className="container slide-in">
              <span className="kicker">BCT IT SOLUTIONS</span>
              <h1>{s.title}</h1>
              <p>{s.subtitle}</p>
              <div className="row">
                {s.button_text && <Link href={s.button_link || '/'} className="btn">{s.button_text}</Link>}
                <Link href="/contact" className="btn btn-ghost">যোগাযোগ করুন</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      {n > 1 && (
        <>
          <button className="arrow l" aria-label="আগের" onClick={() => go(-1)}>‹</button>
          <button className="arrow r" aria-label="পরের" onClick={() => go(1)}>›</button>
          <div className="dots">
            {slides.map((s, k) => (
              <button key={s.id} className={k === i ? 'on' : ''} aria-label={'স্লাইড ' + (k + 1)} onClick={() => setI(k)} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

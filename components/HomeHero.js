'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

function Typing({ phrases }) {
  const [t, setT] = useState('');
  useEffect(() => {
    if (!phrases.length) return;
    let i = 0, j = 0, del = false, timer;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setT(phrases[0]); return; }
    const tick = () => {
      const p = phrases[i % phrases.length];
      j += del ? -1 : 1;
      setT(p.slice(0, j));
      let d = del ? 35 : 75;
      if (!del && j === p.length) { del = true; d = 1400; }
      else if (del && j === 0) { del = false; i++; d = 350; }
      timer = setTimeout(tick, d);
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases.join('|')]);
  return <><span>{t}</span><span className="caret" aria-hidden="true" /></>;
}

function Net() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = c.getContext('2d'); let raf, pts = [];
    const rgb = () => (getComputedStyle(document.documentElement).getPropertyValue('--acc-rgb') || '239,68,68').trim();
    function size() {
      c.width = c.offsetWidth; c.height = c.offsetHeight;
      const n = Math.min(60, Math.floor(c.width / 28));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    }
    function draw() {
      const col = rgb();
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > c.width) p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;
      });
      for (let a = 0; a < pts.length; a++) {
        ctx.fillStyle = `rgba(${col},.7)`; ctx.beginPath(); ctx.arc(pts[a].x, pts[a].y, 1.6, 0, 7); ctx.fill();
        for (let b = a + 1; b < pts.length; b++) {
          const dx = pts[a].x - pts[b].x, dy = pts[a].y - pts[b].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) { ctx.strokeStyle = `rgba(${col},${.22 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="acs-net" aria-hidden="true" />;
}

export default function HomeHero({ phrases, stats, s }) {
  return (
    <section className="hero-section" id="home">
      <Net />
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-tag"><i className="fas fa-shield-halved" /><span>Bangladesh Cyber Tribe</span></div>
            <h1 className="hero-title">Technology. <span className="hl">Skills.</span><br /><span className="hl">Security.</span> Solutions.</h1>
            <div className="hero-typing"><i className="fas fa-terminal" /><span className="lbl">আমরা করি:</span><Typing phrases={phrases} /></div>
            <p className="hero-desc">TeamBCT | BCT IT SOLUTIONS আপনার ব্যবসার বিশ্বস্ত ডিজিটাল পার্টনার। ওয়েবসাইট, অ্যাপ, ডিজাইন, মার্কেটিং আর সাইবার সিকিউরিটির সবকিছু এক জায়গায়, সাথে স্কিল কোর্স ও ডিজিটাল শপ।</p>
            <div className="hero-actions">
              <a href="#services" className="btn btn-lg"><i className="fas fa-screwdriver-wrench" /> সার্ভিস দেখুন</a>
              <Link href="/notices" className="btn btn-ghost btn-lg"><i className="fas fa-bullhorn" /> সর্বশেষ আপডেট</Link>
            </div>
            <div className="hero-stats">
              {stats.map(([n, l]) => <div className="stat-card" key={l}><div className="stat-num">{n}</div><div className="stat-label">{l}</div></div>)}
            </div>
          </div>
          <div>
            <div className="hero-badge-card">
              <div className="hb-top">
                <small>IT Agency</small>
                <b>BCT IT SOLUTIONS</b>
                <span><i className="fas fa-circle-check" /> TeamBCT কমিউনিটি থেকে</span>
              </div>
              <div className="hb-mid">
                <small>মূল ফোকাস</small>
                <b><i className="fas fa-shield-virus" /> Web • App • Design • Security</b>
              </div>
              <div className="row" style={{ flexDirection: 'column' }}>
                {s.telegram && <a href={s.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ width: '100%' }}><i className="fab fa-telegram" /> আমাদের Telegram</a>}
                {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ width: '100%' }}><i className="fab fa-facebook" /> Facebook পেজ</a>}
                <Link href="/order" className="btn" style={{ width: '100%' }}><i className="fas fa-cart-shopping" /> অর্ডার করুন</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

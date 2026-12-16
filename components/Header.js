'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const NAV = [
  ['/', 'হোম', ''],
  ['/services', 'সার্ভিস', ''],
  ['/courses', 'একাডেমি', 'fa-graduation-cap'],
  ['/shop', 'শপ', 'fa-store'],
  ['/tools', 'টুলস', 'fa-toolbox'],
  ['/notices', 'নোটিশ', ''],
  ['/reviews', 'রিভিউ', ''],
  ['/track', 'অর্ডার ট্র্যাকিং', 'fa-location-dot'],
  ['/contact', 'যোগাযোগ', ''],
];
const THEMES = [['crimson', '#ef4444', 'ক্রিমসন (ডিফল্ট)'], ['blue', '#4a72ff', 'ডিপ ব্লু'], ['emerald', '#10b981', 'এমারেল্ড'], ['purple', '#a855f7', 'পার্পল'], ['amber', '#f59e0b', 'অ্যাম্বার']];

export default function Header({ name }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const [theme, setTheme] = useState('crimson');
  useEffect(() => {
    try { setTheme(localStorage.getItem('bct-theme') || 'crimson'); } catch (e) {}
  }, []);
  useEffect(() => { setOpen(false); setDd(false); }, [path]);
  function pick(t) {
    setTheme(t); setDd(false);
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('bct-theme', t); } catch (e) {}
  }
  const active = (h) => (h === '/' ? path === '/' : path.startsWith(h));
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-logo-wrap">
            <img src="/logo.png" alt="" className="brand-logo-img" width="30" height="30" />
            <span className="brand-title">TeamBCT<small>{name}</small></span>
          </Link>
          <nav className="desktop-nav">
            {NAV.map(([h, t, ic]) => (
              <Link key={h} href={h} className={'nav-link' + (active(h) ? ' active' : '')}>{ic && <i className={'fas ' + ic} />}{t}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="theme-menu">
              <button type="button" className="action-btn" title="কালার থিম" aria-haspopup="true" aria-expanded={dd} onClick={() => setDd(!dd)}><i className="fas fa-palette" /></button>
              {dd && (
                <div className="theme-dd">
                  <b>কালার থিম</b>
                  <div className="swatches">
                    {THEMES.map(([k, c, l]) => <button key={k} type="button" title={l} aria-label={l} className={'swatch' + (theme === k ? ' on' : '')} style={{ background: c }} onClick={() => pick(k)} />)}
                  </div>
                </div>
              )}
            </div>
            <Link href="/order" className="btn btn-sm desktop-nav" style={{ display: undefined }}>অর্ডার করুন</Link>
            <button type="button" className="mobile-menu-btn" aria-label="মেনু" onClick={() => setOpen(true)}><i className="fas fa-bars" /></button>
          </div>
        </div>
      </header>
      {open && (
        <>
          <div className="drawer-backdrop" onClick={() => setOpen(false)} />
          <aside className="mobile-drawer">
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="brand-title">TeamBCT<small>{name}</small></span>
              <button type="button" className="action-btn" aria-label="বন্ধ" onClick={() => setOpen(false)}><i className="fas fa-xmark" /></button>
            </div>
            {NAV.map(([h, t, ic]) => <Link key={h} href={h} className={active(h) ? 'active' : ''}><i className={'fas ' + (ic || 'fa-angle-right')} />{t}</Link>)}
            <Link href="/order" className="btn">অর্ডার করুন</Link>
          </aside>
        </>
      )}
    </>
  );
}

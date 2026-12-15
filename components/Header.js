'use client';
import Link from 'next/link';
import { useState } from 'react';

const NAV = [
  ['/', 'হোম'],
  ['/services', 'সার্ভিস'],
  ['/courses', 'একাডেমি'],
  ['/shop', 'শপ'],
  ['/tools', 'টুলস'],
  ['/notices', 'নোটিশ'],
  ['/reviews', 'রিভিউ'],
  ['/contact', 'যোগাযোগ'],
];

export default function Header({ name }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="hdr">
      <div className="container hdr-in">
        <Link href="/" className="brand" onClick={close}>
          <img src="/logo.png" alt="" width="38" height="38" />
          <span className="bn">TeamBCT<small>{name}</small></span>
        </Link>
        <nav className={'nav' + (open ? ' open' : '')}>
          {NAV.map(([h, t]) => (
            <Link key={h} href={h} onClick={close}>{t}</Link>
          ))}
          <Link href="/track" onClick={close}>ট্র্যাক</Link>
          <Link href="/order" className="btn btn-sm" onClick={close}>অর্ডার করুন</Link>
        </nav>
        <button className="burger" aria-label="মেনু" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}

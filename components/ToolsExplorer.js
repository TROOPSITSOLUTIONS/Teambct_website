'use client';
import { useMemo, useState } from 'react';
import ToolCard from './ToolCard';

export default function ToolsExplorer({ tools }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('সব');
  const cats = useMemo(() => ['সব', ...Array.from(new Set(tools.map((t) => t.category)))], [tools]);
  const list = tools.filter(
    (t) => (cat === 'সব' || t.category === cat) && (t.title + ' ' + t.category).toLowerCase().includes(q.toLowerCase())
  );
  return (
    <>
      <input className="input search" placeholder="টুল খুঁজুন… (যেমন JSON, QR, Age)" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips">
        {cats.map((c) => (
          <button key={c} className={'chip' + (c === cat ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid g3">
        {list.map((t) => <ToolCard key={t.id} t={t} />)}
      </div>
      {!list.length && <p className="muted center">কোনো টুল পাওয়া যায়নি।</p>}
    </>
  );
}

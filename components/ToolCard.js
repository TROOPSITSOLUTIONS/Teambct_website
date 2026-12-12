import Link from 'next/link';

export default function ToolCard({ t }) {
  return (
    <Link href={'/tools/' + t.slug} className="card tool">
      <span className="tool-ico">{t.icon || '🧰'}</span>
      <div>
        <h4>{t.title}</h4>
        <span className="tag">{t.category}</span>
      </div>
    </Link>
  );
}

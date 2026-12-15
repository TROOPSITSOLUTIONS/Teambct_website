import { notFound } from 'next/navigation';
import CatalogDetail from '@/components/CatalogDetail';
import { getCourse, getSettings } from '@/lib/data';

export async function generateMetadata({ params }) {
  const x = await getCourse(params.slug);
  return x ? { title: x.title, description: x.short_desc } : {};
}

export default async function Page({ params }) {
  const [x, s] = await Promise.all([getCourse(params.slug), getSettings()]);
  if (!x) notFound();
  return <CatalogDetail item={x} kind="course" backHref="/courses" backText="সব কোর্স" whatsapp={s.whatsapp} />;
}

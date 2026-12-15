import { notFound } from 'next/navigation';
import CatalogDetail from '@/components/CatalogDetail';
import { getProduct, getSettings } from '@/lib/data';

export async function generateMetadata({ params }) {
  const x = await getProduct(params.slug);
  return x ? { title: x.title, description: x.short_desc } : {};
}

export default async function Page({ params }) {
  const [x, s] = await Promise.all([getProduct(params.slug), getSettings()]);
  if (!x) notFound();
  return <CatalogDetail item={x} kind="product" backHref="/shop" backText="শপ" whatsapp={s.whatsapp} />;
}

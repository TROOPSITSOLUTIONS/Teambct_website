import { getServices, getTools, getCourses, getProducts } from '@/lib/data';
import { SITE_URL } from '@/lib/config';

export default async function sitemap() {
  const [services, tools, courses, products] = await Promise.all([getServices(), getTools(), getCourses(), getProducts()]);
  const now = new Date();
  const base = ['', '/services', '/courses', '/shop', '/tools', '/notices', '/reviews', '/track', '/about', '/contact', '/order', '/privacy', '/terms'].map((p) => ({ url: SITE_URL + p, lastModified: now }));
  return [
    ...base,
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now })),
    ...courses.map((c) => ({ url: `${SITE_URL}/courses/${c.slug}`, lastModified: now })),
    ...products.map((p) => ({ url: `${SITE_URL}/shop/${p.slug}`, lastModified: now })),
    ...tools.map((t) => ({ url: `${SITE_URL}/tools/${t.slug}`, lastModified: now })),
  ];
}

import { getServices, getTools } from '@/lib/data';
import { SITE_URL } from '@/lib/config';

export default async function sitemap() {
  const [services, tools] = await Promise.all([getServices(), getTools()]);
  const now = new Date();
  const base = ['', '/services', '/tools', '/about', '/contact', '/order', '/privacy', '/terms'].map((p) => ({ url: SITE_URL + p, lastModified: now }));
  return [
    ...base,
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now })),
    ...tools.map((t) => ({ url: `${SITE_URL}/tools/${t.slug}`, lastModified: now })),
  ];
}

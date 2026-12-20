import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    '',
    '/topics/before-you-move',
    '/topics/housing',
    '/topics/first-30-days',
    '/topics/work-and-money',
    '/topics/healthcare',
    '/privacy',
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/privacy' ? 0.3 : 0.8,
  }));
}
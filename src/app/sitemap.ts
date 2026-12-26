import type { MetadataRoute } from 'next';
import { LIVING_SWEDEN_ARTICLES } from '@/data/living-sweden';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nowyouknow.se';

const STATIC_TOPIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/topics/before-you-move', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/housing', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/work-and-money', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/healthcare', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/first-30-days', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/personnummer', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/banking-bankid-swish', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/family', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/education', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/living-sweden/swedish-foodie', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/living-sweden/oh-thats-swedish', changeFrequency: 'weekly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_TOPIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date('2026-12-24'),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const articleEntries: MetadataRoute.Sitemap = LIVING_SWEDEN_ARTICLES.map((article) => ({
    url: `${SITE_URL}/living-sweden/${article.channel}/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticEntries, ...articleEntries];
}
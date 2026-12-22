import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nowyouknow.se';

const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/topics/before-you-move', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/first-30-days', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/topics/housing', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/work-and-money', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/healthcare', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/topics/banking-bankid-swish', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/topics/personnummer', changeFrequency: 'monthly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
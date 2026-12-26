import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nowyouknow.se';

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedAt = '2026-12-26';

  const routes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/topics/before-you-move', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/first-30-days', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/housing', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/work-and-money', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/healthcare', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/family', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/education', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/laws-and-rights', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/topics/personnummer', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/topics/banking-bankid-swish', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/living-sweden/oh-thats-swedish', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/living-sweden/swedish-foodie', priority: 0.7, changeFrequency: 'weekly' as const },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: updatedAt,
    changeFrequency,
    priority,
  }));
}
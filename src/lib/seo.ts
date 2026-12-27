import type { Metadata } from 'next';

export const SITE_URL = 'https://nowyouknow.se';
export const SITE_NAME = 'Nowyouknow';

export interface TopicSeoInput {
  title: string;
  description: string;
  path: `/${string}`;
  publishedTime?: string;
  modifiedTime?: string;
}

export function createTopicMetadata({
  title,
  description,
  path,
  publishedTime,
  modifiedTime,
}: TopicSeoInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_SE',
      type: 'article',
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
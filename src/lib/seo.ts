import type { Metadata } from 'next';

export const SITE_URL = 'https://nowyouknow.se';

export interface TopicSeoInput {
    title: string;
    description: string;
    path: `/${string}`;
  }

export function createTopicMetadata({
  title,
  description,
  path,
}: TopicSeoInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      type: 'article',
    },
  };
}
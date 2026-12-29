import type { LucideIcon } from 'lucide-react';
import { Sparkles, UtensilsCrossed } from 'lucide-react';
import {
  getArticlesByChannel,
  type LivingSwedenChannelSlug,
} from '@/data/living-sweden';

export interface LivingSwedenTopicItem {
  label: string;
  href: string;
  description?: string;
}

export interface LivingSwedenChannel {
  slug: LivingSwedenChannelSlug;
  label: string;
  href: string;
  icon: LucideIcon;
  topics: readonly LivingSwedenTopicItem[];
}

const CHANNEL_META: ReadonlyArray<{
  slug: LivingSwedenChannelSlug;
  label: string;
  icon: LucideIcon;
}> = [
  {
    slug: 'oh-thats-swedish',
    label: "Oh, That's Swedish!",
    icon: Sparkles,
  },
  {
    slug: 'swedish-foodie',
    label: 'The Swedish Foodie',
    icon: UtensilsCrossed,
  },
];

export const LIVING_SWEDEN_CHANNELS: readonly LivingSwedenChannel[] = CHANNEL_META.map(
  (meta) => {
    const baseHref = `/living-sweden/${meta.slug}`;
    const rawArticles = getArticlesByChannel(meta.slug);
    const articles = Array.isArray(rawArticles) ? rawArticles : [];

    return {
      ...meta,
      href: baseHref,
      topics: articles.map((article) => ({
        label: article.title,
        href: `${baseHref}/${article.slug}`,
      })),
    };
  },
);
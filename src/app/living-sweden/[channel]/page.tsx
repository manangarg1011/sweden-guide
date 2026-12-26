import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Sparkles, UtensilsCrossed } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import LivingSwedenThumbnailCard from '@/components/LivingSwedenThumbnailCard';
import {
  getArticlesByChannel,
  type LivingSwedenArticle,
  type LivingSwedenChannelSlug,
} from '@/data/living-sweden';

interface ChannelPageProps {
  params: Promise<{ channel: string }>;
}

const CHANNEL_INFO: Record<LivingSwedenChannelSlug, { title: string; description: string }> = {
  'oh-thats-swedish': {
    title: "Oh, That's Swedish!",
    description: 'Cultural habits, everyday quirks, and local life notes across Sweden.',
  },
  'swedish-foodie': {
    title: 'The Swedish Foodie',
    description:
      'Practical supermarket and meal guides for newcomers—from Tallriksmodellen and Nyckelhålet labels to dairy, grains, and cooking fats.',
  },
};

function isChannel(value: string): value is LivingSwedenChannelSlug {
  return value === 'oh-thats-swedish' || value === 'swedish-foodie';
}

export function generateStaticParams() {
  return [{ channel: 'oh-thats-swedish' }, { channel: 'swedish-foodie' }];
}

export async function generateMetadata({ params }: ChannelPageProps): Promise<Metadata> {
  const { channel } = await params;
  const path = `/living-sweden/${channel}`;
  if (!isChannel(channel)) {
    return {
      title: 'LivingSweden Channel Not Found',
      alternates: { canonical: path },
    };
  }
  const info = CHANNEL_INFO[channel];
  return {
    title: `${info.title} — LivingSweden`,
    description: info.description,
    alternates: { canonical: path },
    openGraph: {
      title: info.title,
      description: info.description,
      url: path,
      type: 'website',
    },
  };
}

export default async function LivingSwedenChannelPage({ params }: ChannelPageProps) {
  const { channel } = await params;
  if (!isChannel(channel)) notFound();

  const info = CHANNEL_INFO[channel];
  const rawArticles = getArticlesByChannel(channel);
  const articles: LivingSwedenArticle[] = Array.isArray(rawArticles) ? rawArticles : [];

  const badgeIcon =
    channel === 'oh-thats-swedish' ? (
      <Sparkles size={15} />
    ) : channel === 'swedish-foodie' ? (
      <UtensilsCrossed size={15} />
    ) : (
      <BookOpen size={15} />
    );

  const breadcrumbs: TopicBreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: info.title },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <div
        id="living-sweden-section"
        className="scroll-mt-[136px] sm:scroll-mt-[152px]"
      >
        <TopicHero
          breadcrumbLabel={info.title}
          breadcrumbs={breadcrumbs}
          badgeIcon={badgeIcon}
          badgeText={`LivingSweden · ${info.title}`}
          title={info.title}
          description={info.description}
        />

        <main className="max-w-6xl mx-auto px-5 py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
            >
              <ArrowLeft size={16} /> Back to home
            </Link>
            <span className="text-xs font-medium text-slate-500">
              {articles.length} {articles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {articles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
              No articles published in {info.title} yet.
            </div>
          ) : (
            <section aria-label={`${info.title} articles`} className="space-y-5">
              {articles.map((article: LivingSwedenArticle) => (
                <LivingSwedenThumbnailCard key={article.slug} article={article} />
              ))}
            </section>
          )}
        </main>
      </div>

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
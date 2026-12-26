import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock, Sparkles, UtensilsCrossed } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero, { type TopicBreadcrumbItem } from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import {
  LIVING_SWEDEN_ARTICLES,
  getArticleBySlug,
  getArticlesByChannel,
  type LivingSwedenChannelSlug,
} from '@/data/living-sweden';

interface ChannelArticlePageProps {
  params: Promise<{ channel: string; slug: string }>;
}

const CHANNEL_META: Record<LivingSwedenChannelSlug, { label: string }> = {
  'oh-thats-swedish': { label: "Oh, That's Swedish!" },
  'swedish-foodie': { label: 'The Swedish Foodie' },
};

function isLivingSwedenChannel(value: string): value is LivingSwedenChannelSlug {
  return value === 'oh-thats-swedish' || value === 'swedish-foodie';
}

function getChannelBadgeIcon(channel: LivingSwedenChannelSlug) {
  switch (channel) {
    case 'oh-thats-swedish':
      return <Sparkles size={15} />;
    case 'swedish-foodie':
      return <UtensilsCrossed size={15} />;
    default:
      return <BookOpen size={15} />;
  }
}

export function generateStaticParams() {
  return LIVING_SWEDEN_ARTICLES.map((article) => ({
    channel: article.channel,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ChannelArticlePageProps): Promise<Metadata> {
  const { channel, slug } = await params;
  const canonicalPath = `/living-sweden/${channel}/${slug}`;

  if (!isLivingSwedenChannel(channel)) {
    return {
      title: 'Article Not Found — LivingSweden',
      description: 'Requested LivingSweden guide could not be found.',
      alternates: { canonical: canonicalPath },
    };
  }

  const channelLabel = CHANNEL_META[channel].label;
  const article = getArticleBySlug(channel, slug);

  if (!article) {
    return {
      title: `Article Not Found — ${channelLabel}`,
      description: `Requested ${channelLabel} guide could not be found.`,
      alternates: { canonical: canonicalPath },
      openGraph: {
        title: `Article Not Found — ${channelLabel}`,
        description: `Requested ${channelLabel} guide could not be found.`,
        url: canonicalPath,
        type: 'article',
      },
    };
  }

  return {
    title: `${article.title} — ${channelLabel}`,
    description: article.excerpt,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${article.title} — ${channelLabel}`,
      description: article.excerpt,
      url: canonicalPath,
      type: 'article',
      images: [{ url: article.imageSrc, alt: article.imageAlt }],
    },
  };
}

export default async function LivingSwedenChannelArticlePage({ params }: ChannelArticlePageProps) {
  const { channel, slug } = await params;
  if (!isLivingSwedenChannel(channel)) {
    notFound();
  }

  const article = getArticleBySlug(channel, slug);
  if (!article) {
    notFound();
  }

  const channelLabel = CHANNEL_META[channel].label;
  const related = getArticlesByChannel(channel).filter((a) => a.slug !== article.slug);
  const cleanCaption =
    article.imageCaption && !article.imageCaption.startsWith('Placeholder:')
      ? article.imageCaption
      : undefined;

  const breadcrumbs: TopicBreadcrumbItem[] = [
    { label: 'Home', href: '/' },
    { label: channelLabel, href: `/living-sweden/${channel}` },
    { label: article.title },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel={article.title}
        breadcrumbs={breadcrumbs}
        badgeIcon={getChannelBadgeIcon(channel)}
        badgeText={channelLabel}
        title={article.title}
        description={article.excerpt}
      />

      <main className="max-w-4xl mx-auto px-5 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link
            href={`/living-sweden/${channel}`}
            className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline"
          >
            <ArrowLeft size={16} /> Back to {channelLabel}
          </Link>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <time dateTime={article.publishedAt}>{article.formattedDate}</time>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} /> {article.readTime}
            </span>
          </div>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <img
            src={article.imageSrc}
            alt={article.imageAlt}
            className="w-full max-h-[420px] object-cover"
          />
          {cleanCaption && (
            <figcaption className="px-5 py-3 text-xs text-slate-500 border-t border-slate-100">
              {cleanCaption}
            </figcaption>
          )}
        </figure>

        <article className="bg-white rounded-2xl border border-slate-200 p-6 md:p-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={`${i}-${p.slice(0, 24)}`} className="text-sm md:text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                  {section.bullets.map((b, i) => (
                    <li key={`${i}-${b.slice(0, 24)}`}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs md:text-sm">
                    <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        {section.table.headers.map((h, i) => (
                          <th key={`${i}-${h}`} className="px-4 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={`${rowIndex}-${row[0] ?? ''}`}>
                          {row.map((cell, cellIndex) => (
                            <td key={`${rowIndex}-${cellIndex}`} className="px-4 py-2.5">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </article>

        {related.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">More in {channelLabel}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/living-sweden/${channel}/${item.slug}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#1558a6] transition"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">{item.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
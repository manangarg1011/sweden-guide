import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock, ExternalLink, Sparkles, UtensilsCrossed } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import {
  EDITORIAL_ARTICLES,
  getArticleBySlug,
  getArticlesByChannel,
  type EditorialChannelSlug,
} from '@/data/editorial';

interface ChannelArticlePageProps {
  params: Promise<{ channel: string; slug: string }>;
}

const CHANNEL_META: Record<EditorialChannelSlug, { label: string }> = {
  'swedish-foodie': { label: 'The Swedish Foodie' },
  'oh-thats-swedish': { label: "Oh, That's Swedish!" },
};

function isEditorialChannel(value: string): value is EditorialChannelSlug {
  return value === 'swedish-foodie' || value === 'oh-thats-swedish';
}

function getChannelBadgeIcon(channel: EditorialChannelSlug) {
  switch (channel) {
    case 'swedish-foodie':
      return <UtensilsCrossed size={15} />;
    case 'oh-thats-swedish':
      return <Sparkles size={15} />;
    default:
      return <BookOpen size={15} />;
  }
}

export function generateStaticParams() {
  return EDITORIAL_ARTICLES.map((article) => ({
    channel: article.channel,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ChannelArticlePageProps): Promise<Metadata> {
  const { channel, slug } = await params;
  const canonicalPath = `/editorial/${channel}/${slug}`;

  if (!isEditorialChannel(channel)) {
    return {
      title: 'Article Not Found — Editorials',
      description: 'Requested editorial guide could not be found.',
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

export default async function EditorialChannelArticlePage({ params }: ChannelArticlePageProps) {
  const { channel, slug } = await params;
  if (!isEditorialChannel(channel)) {
    notFound();
  }

  const article = getArticleBySlug(channel, slug);
  if (!article) {
    notFound();
  }

  const channelLabel = CHANNEL_META[channel].label;
  const related = getArticlesByChannel(channel).filter((a) => a.slug !== article.slug);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel={article.category}
        badgeIcon={getChannelBadgeIcon(channel)}
        badgeText={channelLabel}
        title={article.title}
        description={article.excerpt}
      />

      <main className="max-w-4xl mx-auto px-5 py-12 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link
            href={`/editorial/${channel}`}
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
          <figcaption className="px-5 py-3 text-xs text-slate-500 border-t border-slate-100">
            {article.imageCaption}
          </figcaption>
        </figure>

        {article.sponsor.disclosure !== 'editorial' && article.sponsor.ctaHref && (
          <aside className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-amber-950">
              <strong className="uppercase tracking-wider">
                {article.sponsor.disclosure === 'affiliate'
                  ? 'Affiliate disclosure'
                  : 'Partner context'}
                :
              </strong>{' '}
              {article.sponsor.partnerName ?? 'Contextual partner'}
            </div>
            <a
              href={article.sponsor.ctaHref}
              target="_blank"
              rel={article.sponsor.rel ?? 'sponsored noopener noreferrer'}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b376c] hover:underline"
            >
              {article.sponsor.ctaLabel ?? 'Visit partner'} <ExternalLink size={13} />
            </a>
          </aside>
        )}

        <article className="bg-white rounded-2xl border border-slate-200 p-6 md:p-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm md:text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs md:text-sm">
                    <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {section.table.rows.map((row) => (
                        <tr key={row.join('-')}>
                          {row.map((cell) => (
                            <td key={cell} className="px-4 py-2.5">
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
                  href={`/editorial/${channel}/${item.slug}`}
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
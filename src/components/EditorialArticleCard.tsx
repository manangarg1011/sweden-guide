import Link from 'next/link';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import type { EditorialArticle } from '@/data/editorial';

interface EditorialArticleCardProps {
  article: EditorialArticle;
  layout?: 'row' | 'grid';
}

export function EditorialArticleCard({
  article,
  layout = 'row',
}: EditorialArticleCardProps) {
  const isSponsored = article.sponsor.disclosure !== 'editorial';
  const href = `/editorial/${article.channel}/${article.slug}`;

  return (
    <article
      className={`group bg-white rounded-2xl border overflow-hidden transition hover:shadow-lg ${
        isSponsored
          ? 'border-amber-300/90 ring-1 ring-amber-200/60'
          : 'border-slate-200 hover:border-blue-300'
      } ${layout === 'row' ? 'grid md:grid-cols-12 gap-0' : 'flex flex-col'}`}
    >
      <Link
        href={href}
        className={`relative block overflow-hidden bg-slate-100 ${
          layout === 'row' ? 'md:col-span-5 min-h-56' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={article.imageSrc}
          alt={article.imageAlt}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-md bg-[#0b376c]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          {article.category}
        </span>
        {isSponsored && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-[#f7ce55] px-2 py-1 text-[11px] font-bold text-slate-950">
            <Sparkles size={12} />
            {article.sponsor.disclosure === 'affiliate' ? 'Affiliate' : 'Partner'}
          </span>
        )}
      </Link>

      <div
        className={`p-6 flex flex-col justify-between ${
          layout === 'row' ? 'md:col-span-7 md:p-7' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2.5">
            <time dateTime={article.publishedAt}>{article.formattedDate}</time>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} /> {article.readTime}
            </span>
            {isSponsored && article.sponsor.partnerName && (
              <span className="text-amber-800 font-medium">
                Context: {article.sponsor.partnerName}
              </span>
            )}
          </div>

          <Link href={href}>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-[#1558a6] transition leading-snug">
              {article.title}
            </h3>
          </Link>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0b376c] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1558a6] transition"
          >
            Read article <ArrowRight size={14} />
          </Link>

          {isSponsored && article.sponsor.ctaHref && article.sponsor.ctaLabel && (
            <a
              href={article.sponsor.ctaHref}
              target="_blank"
              rel={article.sponsor.rel ?? 'sponsored noopener noreferrer'}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              {article.sponsor.ctaLabel} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
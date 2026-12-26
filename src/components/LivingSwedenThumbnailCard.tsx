import Link from 'next/link';
import { ArrowRight, Clock, ImageIcon, Sparkles } from 'lucide-react';
import type { LivingSwedenArticle } from '@/data/living-sweden';

interface LivingSwedenThumbnailCardProps {
  article: LivingSwedenArticle;
}

export default function LivingSwedenThumbnailCard({ article }: LivingSwedenThumbnailCardProps) {
  const articleHref = `/living-sweden/${article.channel}/${article.slug}`;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#1558a6] hover:shadow-lg transition grid md:grid-cols-12">
      <Link
        href={articleHref}
        className="md:col-span-5 relative bg-[#edf4fb] min-h-52 flex flex-col items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-slate-200"
      >
        <img
          src={article.imageSrc}
          alt={article.imageAlt}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-md bg-[#0b376c] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          {article.category}
        </span>
      </Link>

      <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
            <time dateTime={article.publishedAt}>{article.formattedDate}</time>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} /> {article.readTime}
            </span>
          </div>

          <Link href={articleHref}>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-[#1558a6] transition leading-snug">
              {article.title}
            </h2>
          </Link>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <Link
            href={articleHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0b376c] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1558a6] transition"
          >
            Know more <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
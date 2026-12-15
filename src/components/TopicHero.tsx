import Link from 'next/link';
import type { ReactNode } from 'react';

interface TopicHeroProps {
  breadcrumbLabel: string;
  badgeIcon: ReactNode;
  badgeText: string;
  title: string;
  description: string;
}

export default function TopicHero({
  breadcrumbLabel,
  badgeIcon,
  badgeText,
  title,
  description,
}: TopicHeroProps) {
  return (
    <section className="bg-gradient-to-br from-[#0b376c] via-[#1558a6] to-[#2e81b7] text-white">
      <div className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-blue-200 mb-6">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link href="/#topics" className="hover:text-white">
            Topics
          </Link>
          <span>/</span>
          <span className="text-white font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5">
            {badgeIcon} {badgeText}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-lg text-blue-100 mt-5 leading-relaxed">{description}</p>
        </div>
      </div>
    </section>
  );
}
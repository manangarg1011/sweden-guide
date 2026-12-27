import Link from 'next/link';
import type { ReactNode } from 'react';

export interface TopicBreadcrumbItem {
  label: string;
  href?: string;
}

interface TopicHeroProps {
  breadcrumbLabel: string;
  breadcrumbs?: readonly TopicBreadcrumbItem[];
  badgeIcon: ReactNode;
  badgeText: string;
  title: string;
  description: string;
}

const DEFAULT_BREADCRUMBS: readonly TopicBreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Topics', href: '/#topics' },
];

export default function TopicHero({
  breadcrumbLabel,
  breadcrumbs,
  badgeIcon,
  badgeText,
  title,
  description,
}: TopicHeroProps) {
  const baseTrail = breadcrumbs ?? DEFAULT_BREADCRUMBS;
  const lastItem = baseTrail[baseTrail.length - 1];
  const trail: readonly TopicBreadcrumbItem[] =
    lastItem?.label === breadcrumbLabel ? baseTrail : [...baseTrail, { label: breadcrumbLabel }];

  return (
    <section className="bg-gradient-to-br from-[#0b376c] via-[#1558a6] to-[#2e81b7] text-white">
      <div className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-blue-200 mb-6"
        >
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;

            return (
              <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-blue-300/70">
                    /
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={isLast ? 'text-white font-semibold' : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5">
            <span className="shrink-0 inline-flex items-center">{badgeIcon}</span>
            <span>{badgeText}</span>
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
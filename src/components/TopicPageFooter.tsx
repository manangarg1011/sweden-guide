import Link from 'next/link';

type FooterVariant = 'subpage' | 'landing';

export function TopicPageFooter({ variant = 'subpage' }: { variant?: FooterVariant }) {
  const isLanding = variant === 'landing';

  return (
    <footer
      className={
        isLanding
          ? 'bg-[#102b4c] text-white border-t border-white/10'
          : 'border-t border-slate-200 bg-white mt-16 text-slate-900'
      }
    >
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className={isLanding ? 'text-xs text-blue-200' : 'text-xs text-slate-500'}>
          Nowyouknow — Practical guides for moving &amp; living in Sweden.
        </p>
        <nav
          aria-label="Footer legal links"
          className={
            isLanding
              ? 'flex flex-wrap items-center gap-6 text-sm text-blue-100'
              : 'flex flex-wrap items-center gap-6 text-sm text-slate-600'
          }
        >
          <Link
            href="/privacy"
            className={isLanding ? 'hover:text-[#f7ce55] transition' : 'hover:text-blue-700 transition'}
          >
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
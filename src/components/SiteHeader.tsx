'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, LogIn, Menu, X, UtensilsCrossed, Sparkles } from 'lucide-react';

interface SiteHeaderProps {
  /** 'home' uses anchor links (#topics, etc.); 'subpage' routes back to /#... */
  variant?: 'home' | 'subpage';
  /** Enable when Search and Log in buttons are ready to wire up */
  showActions?: boolean;
  /** Hide the secondary living-sweden bar if a specific route opts out */
  showLivingSwedenBar?: boolean;
  onOpenSearch?: () => void;
  onLoginClick?: () => void;
}

const LIVING_SWEDEN_BASE_HREF = '/';

const LIVING_SWEDEN_CHANNELS = [
  {
    slug: 'oh-thats-swedish',
    label: "Oh, That's Swedish!",
    href: '/living-sweden/oh-thats-swedish',
    icon: Sparkles,
  },
  {
    slug: 'swedish-foodie',
    label: 'The Swedish Foodie',
    href: '/living-sweden/swedish-foodie',
    icon: UtensilsCrossed,
  },
] as const;

function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <img
        src="/nowyouknow-logo.png"
        alt="Nowyouknow — Sweden Simplified"
        style={{ height: '36px', width: 'auto' }}
        className="object-contain shrink-0 transition-transform duration-200 ease-out group-hover:scale-105"
      />
    </span>
  );
}

export default function SiteHeader({
  variant = 'subpage',
  showActions = false,
  showLivingSwedenBar = true,
  onOpenSearch,
  onLoginClick,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isLivingSwedenActive =
    pathname === '/living-sweden' || pathname.startsWith('/living-sweden/');

  const prefix = variant === 'home' ? '' : '/';
  const navItems: [string, string][] = [
    ['All Topics', `${prefix}#topics`],
    ['First Steps', `${prefix}#first-steps`],
    ['Deep-dive guides', `${prefix}#guides`],
    ['About', `${prefix}#about`],
  ];

  const handleLogoClick = () => {
    setMenuOpen(false);
    window.location.href = '/';
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      {/* Primary Navigation Row */}
      <div className="max-w-6xl mx-auto px-5 h-20 sm:h-24 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Go to Your Sweden Guide landing page"
          className="group flex items-center shrink-0 cursor-pointer focus:outline-none"
        >
          <BrandLogo />
        </button>

        <div className="hidden md:flex items-center gap-8">
          <nav aria-label="Main navigation" className="flex gap-8 text-sm font-medium text-slate-600">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-blue-700 transition">
                {label}
              </a>
            ))}
          </nav>

          {showActions && (
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search guides"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                <Search size={16} />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1558a6] px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-800 transition"
              >
                <LogIn size={16} />
                <span>Log in</span>
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-slate-700 hover:text-blue-700"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Secondary living-sweden Strip */}
      {showLivingSwedenBar && (
        <div className="bg-[#f8fafc] border-t border-slate-100">
          <nav
            aria-label="LivingSweden"
            className="max-w-6xl mx-auto px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
          >
            <Link
              href={LIVING_SWEDEN_BASE_HREF}
              aria-current={pathname === '/' ? 'page' : undefined}
              className={`text-[11px] font-bold uppercase tracking-wider mr-1 shrink-0 transition ${
                isLivingSwedenActive ? 'text-[#0b376c]' : 'text-slate-500 hover:text-[#0b376c]'
              }`}
            >
              Living Sweden
            </Link>

            {LIVING_SWEDEN_CHANNELS.map((channel) => {
              const isActive =
                pathname === channel.href || pathname.startsWith(`${channel.href}/`);
              const Icon = channel.icon;

              return (
                <Link
                  key={channel.slug}
                  href={channel.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[#0b376c] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#1558a6] hover:text-[#0b376c]'
                  }`}
                >
                  <Icon
                    size={14}
                    className={isActive ? 'text-[#f7ce55]' : 'text-[#1558a6]'}
                  />
                  <span>{channel.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-6 pb-5 flex flex-col gap-4 text-sm font-medium border-t border-slate-100 pt-4 bg-white"
        >
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}

          {showLivingSwedenBar && (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href={LIVING_SWEDEN_BASE_HREF}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === '/' ? 'page' : undefined}
                className={`text-[11px] font-bold uppercase tracking-wider transition ${
                  isLivingSwedenActive ? 'text-[#0b376c]' : 'text-slate-500 hover:text-[#0b376c]'
                }`}
              >
                Living Sweden
              </Link>
              {LIVING_SWEDEN_CHANNELS.map((channel) => {
                const isActive =
                  pathname === channel.href || pathname.startsWith(`${channel.href}/`);
                const Icon = channel.icon;
                return (
                  <Link
                    key={channel.slug}
                    href={channel.href}
                    onClick={() => setMenuOpen(false)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold ${
                      isActive
                        ? 'bg-[#0b376c] text-white'
                        : 'bg-[#f8fafc] text-slate-800 border border-slate-200'
                    }`}
                  >
                    <Icon size={15} className={isActive ? 'text-[#f7ce55]' : 'text-[#1558a6]'} />
                    <span>{channel.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {showActions && (
            <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenSearch?.();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                <Search size={16} />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLoginClick?.();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1558a6] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition"
              >
                <LogIn size={16} />
                <span>Log in</span>
              </button>
            </div>
          )}

          <Link
            href="/topics/before-you-move"
            onClick={() => setMenuOpen(false)}
            className="text-blue-700 font-semibold"
          >
            Before you move (Available now) →
          </Link>
        </nav>
      )}
    </header>
  );
}
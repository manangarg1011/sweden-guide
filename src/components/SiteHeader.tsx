'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, LogIn, Menu, X, ChevronDown } from 'lucide-react';
import {
  LIVING_SWEDEN_CHANNELS,
  type LivingSwedenChannel,
} from '@/lib/livingSwedenNav';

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

function ChannelDropdown({
  channel,
  isActive,
}: {
  channel: LivingSwedenChannel;
  isActive: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const Icon = channel.icon;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative shrink-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`inline-flex items-center rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
          isActive
            ? 'bg-[#0b376c] text-white border-[#0b376c] shadow-sm'
            : 'bg-white text-slate-700 border-slate-200 hover:border-[#1558a6] hover:text-[#0b376c]'
        }`}
      >
        <Link
          href={channel.href}
          aria-current={isActive ? 'page' : undefined}
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1"
        >
          <Icon
            size={14}
            className={isActive ? 'text-[#f7ce55]' : 'text-[#1558a6]'}
          />
          <span>{channel.label}</span>
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-label={`Toggle ${channel.label} topics`}
          onClick={() => setOpen((prev) => !prev)}
          className={`pr-2 pl-1 py-1 border-l transition cursor-pointer ${
            isActive
              ? 'border-white/20 hover:bg-white/10'
              : 'border-slate-200 hover:bg-slate-50'
          } rounded-r-lg`}
        >
          <ChevronDown
            size={14}
            className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          aria-label={`${channel.label} topics`}
          className="absolute left-0 top-full mt-1.5 w-72 rounded-lg border border-slate-200 bg-white py-1.5 shadow-xl z-40"
        >
          <Link
            href={channel.href}
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block px-3.5 py-2 text-xs font-bold tracking-wider text-[#0b376c] border-b border-slate-100 hover:bg-slate-50"
          >
            All in {channel.label} ({channel.topics.length}) →
          </Link>

          {channel.topics.length === 0 ? (
            <div className="px-3.5 py-2.5 text-xs text-slate-500">
              No articles published yet.
            </div>
          ) : (
            channel.topics.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block px-3.5 py-2 text-sm text-slate-700 hover:bg-[#edf4fb] hover:text-[#0b376c] transition"
              >
                <div className="font-medium leading-snug">{topic.label}</div>
                {topic.description && (
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {topic.description}
                  </div>
                )}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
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
  const [expandedMobileSlug, setExpandedMobileSlug] = useState<string | null>(null);
  const pathname = usePathname();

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
              <a key={label} href={href} className="hover:text-blue-700 transition">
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                <Search size={16} />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1558a6] px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-800 transition"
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

      {/* Secondary Channel Strip */}
      {showLivingSwedenBar && (
        <div className="bg-[#f8fafc] border-t border-slate-100">
          <nav
            aria-label="Channel topics"
            className="max-w-6xl mx-auto px-5 py-2 flex items-center gap-2.5 overflow-visible"
          >
            {LIVING_SWEDEN_CHANNELS.map((channel) => {
              const isActive =
                pathname === channel.href || pathname.startsWith(`${channel.href}/`);
              return (
                <ChannelDropdown
                  key={channel.slug}
                  channel={channel}
                  isActive={isActive}
                />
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
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}

          {showLivingSwedenBar && (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              {LIVING_SWEDEN_CHANNELS.map((channel) => {
                const isActive =
                  pathname === channel.href || pathname.startsWith(`${channel.href}/`);
                const isExpanded = expandedMobileSlug === channel.slug;
                const Icon = channel.icon;

                return (
                  <div key={channel.slug} className="rounded-lg border border-slate-200 overflow-hidden">
                    <div className="flex items-center justify-between bg-[#f8fafc]">
                      <Link
                        href={channel.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex-1 inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold ${
                          isActive ? 'bg-[#0b376c] text-white' : 'text-slate-800'
                        }`}
                      >
                        <Icon
                          size={15}
                          className={isActive ? 'text-[#f7ce55]' : 'text-[#1558a6]'}
                        />
                        <span>{channel.label}</span>
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${channel.label} topics`}
                        onClick={() =>
                          setExpandedMobileSlug(isExpanded ? null : channel.slug)
                        }
                        className="px-3 py-2 text-slate-600 hover:bg-slate-100"
                      >
                        <ChevronDown
                          size={15}
                          className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="bg-white border-t border-slate-100 py-1">
                        {channel.topics.map((topic) => (
                          <Link
                            key={topic.href}
                            href={topic.href}
                            onClick={() => setMenuOpen(false)}
                            className="block px-4 py-1.5 text-xs text-slate-700 hover:bg-[#edf4fb]"
                          >
                            {topic.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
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
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
              >
                <Search size={15} />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLoginClick?.();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1558a6] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition"
              >
                <LogIn size={15} />
                <span>Log in</span>
              </button>
            </div>
          )}

          <Link
            href="/topics/before-you-move?from=first-steps"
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
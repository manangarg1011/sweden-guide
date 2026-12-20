'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, LogIn, Menu, X } from 'lucide-react';

interface SiteHeaderProps {
  /** 'home' uses anchor links (#topics, etc.); 'subpage' routes back to /#... */
  variant?: 'home' | 'subpage';
  /** Enable when Search and Log in buttons are ready to wire up */
  showActions?: boolean;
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

export default function SiteHeader({
  variant = 'subpage',
  showActions = false,
  onOpenSearch,
  onLoginClick,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const prefix = variant === 'home' ? '' : '/';
  const navItems: [string, string][] = [
    ['All Topics', `${prefix}#topics`],
    ['First Steps', `${prefix}#first-steps`],
    ['Tools & Guides', `${prefix}#guides`],
    ['About', `${prefix}#about`],
  ];

  const handleLogoClick = () => {
    setMenuOpen(false);
    window.location.href = '/';
  };

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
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
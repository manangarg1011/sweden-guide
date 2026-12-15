'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';

interface SiteHeaderProps {
  /** 'home' uses anchor links (#topics, etc.); 'subpage' routes back to /#... */
  variant?: 'home' | 'subpage';
}

function BrandLogo() {
    return (
      <span className="inline-flex items-center gap-3 sm:gap-4 py-1">
        <img
          src="/nowyouknow-logo.png"
          alt="Nowyouknow Logo"
          className="h-16 sm:h-24 md:h-28 w-auto object-contain shrink-0 transition-transform duration-200 hover:scale-[1.02]"
        />
        <span
          className="hidden sm:inline-block h-8 sm:h-10 md:h-12 w-px bg-slate-200 shrink-0"
          aria-hidden="true"
        />
        <span className="hidden sm:block leading-none text-left">
          <span className="block text-sm sm:text-base md:text-lg font-semibold tracking-tight text-slate-700">
            Your Sweden Guide
          </span>
        </span>
      </span>
    );
  }

export default function SiteHeader({ variant = 'subpage' }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const prefix = variant === 'home' ? '' : '/';
  const navItems = [
    ['Topics', `${prefix}#topics`],
    ['Getting started', `${prefix}#journey`],
    ['Guides', `${prefix}#guides`],
    ['About', `${prefix}#about`],
  ];

  const handleLogoClick = () => {
    setMenuOpen(false);
    window.location.href = '/';
  };

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-5 h-24 sm:h-28 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Go to Your Sweden Guide landing page"
          className="flex items-center shrink-0 cursor-pointer focus:outline-none"
        >
          <BrandLogo />
        </button>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-blue-700 transition">
              {label}
            </a>
          ))}
        </nav>

        <Link
          href="/topics/before-you-move"
          className="hidden md:inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition shrink-0"
        >
          Before you move <ArrowRight size={16} />
        </Link>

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
        <nav className="md:hidden px-6 pb-5 flex flex-col gap-4 text-sm font-medium border-t border-slate-100 pt-4 bg-white">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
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
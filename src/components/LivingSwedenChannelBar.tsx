'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, UtensilsCrossed } from 'lucide-react';

export interface LivingSwedenChannelItem {
  slug: 'swedish-foodie' | 'oh-thats-swedish';
  label: string;
  href: string;
  icon: typeof UtensilsCrossed;
}

export const LIVING_SWEDEN_CHANNELS: readonly LivingSwedenChannelItem[] = [
  {
    slug: 'swedish-foodie',
    label: 'The Swedish Foodie',
    href: '/living-sweden/swedish-foodie',
    icon: UtensilsCrossed,
  },
  {
    slug: 'oh-thats-swedish',
    label: "Oh, That's Swedish!",
    href: '/living-sweden/oh-thats-swedish',
    icon: Sparkles,
  },
];

export default function LivingSwedenChannelBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="LivingSweden channels"
      className="bg-white border-b border-slate-200 sticky top-0 z-30"
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 py-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-2 shrink-0">
            Channels
          </span>

          {LIVING_SWEDEN_CHANNELS.map((channel) => {
            const isActive =
              pathname === channel.href || pathname.startsWith(`${channel.href}/`);
            const Icon = channel.icon;

            return (
              <Link
                key={channel.slug}
                href={channel.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-[#0b376c] text-white shadow-sm'
                    : 'text-slate-700 hover:bg-[#edf4fb] hover:text-[#0b376c]'
                }`}
              >
                <Icon
                  size={15}
                  className={isActive ? 'text-[#f7ce55]' : 'text-[#1558a6]'}
                />
                <span>{channel.label}</span>
              </Link>
            );
          })}
        </div>

        <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Living Sweden &amp; partner guides
        </span>
      </div>
    </nav>
  );
}
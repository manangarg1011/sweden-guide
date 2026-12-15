'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Search,
  Home,
  BriefcaseBusiness,
  HeartPulse,
  GraduationCap,
  Landmark,
  Menu,
  X,
  CheckCircle2,
  Compass,
  BookOpen,
  ShieldCheck,
  Clock,
} from 'lucide-react';

const topics = [
  {
    title: 'Before you move',
    desc: 'Permits, documents and planning your arrival.',
    icon: Compass,
    color: 'bg-blue-50 text-blue-700',
    href: '/topics/before-you-move',
    status: 'available' as const,
  },
  {
    title: 'Housing',
    desc: 'Finding a home, renting and understanding contracts.',
    icon: Home,
    color: 'bg-amber-50 text-amber-700',
    href: '#guides',
    status: 'in-progress' as const,
  },
  {
    title: 'Work & money',
    desc: 'Employment, banking, taxes and benefits.',
    icon: BriefcaseBusiness,
    color: 'bg-green-50 text-green-700',
    href: '#guides',
    status: 'in-progress' as const,
  },
  {
    title: 'Healthcare',
    desc: 'How healthcare and public services work.',
    icon: HeartPulse,
    color: 'bg-rose-50 text-rose-700',
    href: '#guides',
    status: 'coming-soon' as const,
  },
  {
    title: 'Family & education',
    desc: 'Preschool, schools and family life.',
    icon: GraduationCap,
    color: 'bg-purple-50 text-purple-700',
    href: '#guides',
    status: 'coming-soon' as const,
  },
  {
    title: 'Laws & rights',
    desc: 'Practical introductions to Swedish rules.',
    icon: Landmark,
    color: 'bg-slate-100 text-slate-700',
    href: '#guides',
    status: 'coming-soon' as const,
  },
];

const guides = [
  {
    category: 'Getting started',
    title: 'Your first 30 days in Sweden',
    desc: 'A practical overview of what to organize after arrival.',
    time: '6 min read',
    status: 'In progress',
  },
  {
    category: 'Identity',
    title: 'Understanding personnummer',
    desc: 'What a Swedish personal identity number is and where to find official guidance.',
    time: '5 min read',
    status: 'Coming soon',
  },
  {
    category: 'Everyday life',
    title: 'Banking, BankID and Swish',
    desc: 'Get familiar with the services you will hear about most.',
    time: '4 min read',
    status: 'Coming soon',
  },
];

function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-3 sm:gap-4 py-1">
      <img
        src="/nowyouknow-logo.png"
        alt="Nowyouknow Logo"
        className="h-12 sm:h-16 md:h-20 w-auto object-contain shrink-0 transition-transform duration-200 hover:scale-[1.02]"
      />
      <span
        className="hidden sm:inline-block h-7 sm:h-9 md:h-10 w-px bg-slate-200 shrink-0"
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

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const filtered = guides.filter((g) =>
    `${g.title} ${g.desc} ${g.category}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Work-in-Progress Announcement Bar */}
      <div className="bg-[#0b376c] text-blue-100 text-xs py-2.5 px-5 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#f7ce55] animate-pulse" />
            <span>
              <strong className="text-white">Early preview:</strong> We are actively building out our static topic guides.{' '}
              <Link href="/topics/before-you-move" className="underline text-[#f7ce55] hover:text-yellow-200 font-medium">
                Start with &ldquo;Before you move&rdquo; →
              </Link>
            </span>
          </span>
          <span className="text-blue-200/80 hidden sm:inline">More topics &amp; accounts coming soon</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 h-22 sm:h-24 flex items-center justify-between gap-4">
          <Link href="#top" className="flex items-center shrink-0 focus:outline-none">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
            <a href="#topics" className="hover:text-blue-700 transition">Topics</a>
            <a href="#journey" className="hover:text-blue-700 transition">Getting started</a>
            <a href="#guides" className="hover:text-blue-700 transition">Guides</a>
            <a href="#about" className="hover:text-blue-700 transition">About</a>
          </nav>

          <Link
            href="/topics/before-you-move"
            className="hidden md:inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-blue-800 transition shadow-sm shrink-0"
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
        
        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="md:hidden px-6 pb-6 flex flex-col gap-4 text-sm font-semibold border-t border-slate-100 pt-4 bg-white shadow-lg animate-fade-in">
            {[
              ['Topics', '#topics'],
              ['Getting started', '#journey'],
              ['Guides', '#guides'],
              ['About', '#about'],
            ].map(([t, h]) => (
              <a key={h} href={h} onClick={() => setMenuOpen(false)} className="py-2 hover:text-blue-700">
                {t}
              </a>
            ))}
            <Link
              href="/topics/before-you-move"
              onClick={() => setMenuOpen(false)}
              className="text-blue-700 font-bold py-2 border-t border-slate-100 mt-2 flex items-center gap-1"
            >
              Before you move (Available now) <ArrowRight size={16} />
            </Link>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0b376c] via-[#1558a6] to-[#2e81b7] text-white">
          <div className="absolute -right-24 -top-28 w-96 h-96 rounded-full border-[60px] border-white/5" />
          <div className="absolute right-20 bottom-[-190px] w-[500px] h-[500px] rounded-full border-[80px] border-white/5" />
          <div className="relative max-w-6xl mx-auto px-5 py-24 md:py-28 grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-3">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-7">
                🇸🇪 Your new chapter starts here
              </span>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.12] tracking-tight">
                Moving to Sweden?
                <br />
                <span className="text-[#f7ce55]">Feel at home faster.</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-xl mt-7 leading-relaxed">
                Clear, practical guides to help you navigate housing, work, healthcare, family life and everyday essentials in Sweden.
              </p>
              <div className="flex flex-wrap gap-3 mt-9">
                <Link
                  href="/topics/before-you-move"
                  className="bg-[#f7ce55] hover:bg-yellow-300 text-slate-950 rounded-full px-7 py-3.5 font-bold flex items-center gap-2 transition"
                >
                  Start: Before you move <ArrowRight size={18} />
                </Link>
                <a
                  href="#topics"
                  className="border border-white/50 hover:bg-white/10 rounded-full px-7 py-3.5 font-semibold transition"
                >
                  Browse all topics
                </a>
              </div>
            </div>

            <div className="md:col-span-2 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="rounded-xl bg-white/20 p-3">
                  <CheckCircle2 />
                </span>
                <div>
                  <div className="font-bold text-lg">Your arrival checklist</div>
                  <div className="text-blue-100 text-sm">A simple place to begin</div>
                </div>
              </div>
              {[
                'Prepare essential documents',
                'Explore housing options',
                'Learn about registration',
                'Understand everyday services',
              ].map((x, i) => (
                <div key={x} className="flex items-center gap-3 py-3 border-t border-white/15">
                  <span
                    className={`w-6 h-6 rounded-full grid place-items-center text-xs ${
                      i === 0 ? 'bg-[#f7ce55] text-slate-900 font-bold' : 'border border-white/50'
                    }`}
                  >
                    {i === 0 ? '✓' : i + 1}
                  </span>
                  <span className="text-sm">{x}</span>
                </div>
              ))}
              <p className="text-xs text-blue-100 mt-4">
                Illustrative checklist. Requirements vary by situation.
              </p>
            </div>
          </div>
        </section>

        {/* Topics Grid */}
        <section id="topics" className="max-w-6xl mx-auto px-5 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
                Explore Sweden
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Everything you need, organized simply.
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl">
                We are publishing topic guides step by step. Start with <strong>Before you move</strong> today while the remaining sections are being prepared.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start md:self-auto text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-full px-3.5 py-2">
              <Clock size={14} className="text-amber-600" /> 1 of 6 topics live · 5 in progress
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topics.map((t) => {
              const isAvailable = t.status === 'available';
              const isInProgress = t.status === 'in-progress';

              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span className={`w-12 h-12 rounded-xl grid place-items-center ${t.color}`}>
                      <t.icon size={24} />
                    </span>

                    {isAvailable ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Available now
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 text-xs font-semibold">
                        In progress
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 text-xs font-medium">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-xl mt-6">{t.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2 min-h-12">{t.desc}</p>

                  {isAvailable ? (
                    <span className="mt-5 inline-flex items-center gap-2 text-blue-700 text-sm font-semibold">
                      Open topic guide <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
                    </span>
                  ) : (
                    <span className="mt-5 inline-flex items-center gap-2 text-slate-400 text-sm font-medium">
                      Page in progress
                    </span>
                  )}
                </>
              );

              return isAvailable ? (
                <Link
                  href={t.href}
                  key={t.title}
                  className="bg-white border-2 border-blue-200 rounded-2xl p-7 hover:border-blue-400 hover:shadow-lg transition group"
                >
                  {cardContent}
                </Link>
              ) : (
                <div
                  key={t.title}
                  className="bg-white/80 border border-slate-200 rounded-2xl p-7 opacity-90"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </section>

        {/* Journey */}
        <section id="journey" className="bg-[#edf4fb] py-20">
          <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
                A simpler start
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">Not sure where to begin?</h2>
              <p className="text-slate-600 mt-5 leading-relaxed">
                Moving countries can feel overwhelming. Start with the big milestones and explore each topic at your own pace.
              </p>
              <Link
                href="/topics/before-you-move"
                className="inline-flex items-center gap-2 mt-7 font-bold text-blue-700 hover:underline"
              >
                Start with Stage 01: Before arrival <ArrowRight size={18} />
              </Link>
            </div>
            <div className="bg-white rounded-3xl shadow-sm border border-blue-100 p-8 space-y-6">
              {[
                ['01', 'Before arrival', 'Understand your documents and options.'],
                ['02', 'Your first weeks', 'Learn about registration and essentials.'],
                ['03', 'Getting settled', 'Explore work, family and daily life.'],
              ].map(([n, t, d]) => (
                <div key={n} className="flex gap-5">
                  <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-blue-100 text-blue-800 grid place-items-center font-bold">
                    {n}
                  </span>
                  <div>
                    <h3 className="font-bold">{t}</h3>
                    <p className="text-slate-600 text-sm mt-1">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guides */}
        <section id="guides" className="max-w-6xl mx-auto px-5 py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
            <div>
              <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
                Helpful reading
              </p>
              <h2 className="text-3xl md:text-4xl font-bold">Upcoming deep-dive guides</h2>
              <p className="text-slate-600 mt-3">
                Starter articles currently being written for the next update.
              </p>
            </div>
            <div className="relative">
              <Search size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search upcoming guides"
                aria-label="Search upcoming guides"
                className="w-full md:w-72 pl-11 pr-4 py-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {filtered.map((g) => (
              <article key={g.title} className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-blue-700 text-sm font-semibold">
                      <BookOpen size={16} />
                      {g.category}
                    </span>
                    <span className="rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 text-xs font-medium">
                      {g.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mt-5">{g.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-3">{g.desc}</p>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-100 text-xs text-slate-500 flex justify-between">
                  <span>{g.time}</span>
                  <span>Publishing soon</span>
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <p className="text-slate-600 col-span-3">No upcoming guides match that search.</p>
            )}
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-white border-t border-slate-100 py-16">
          <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row gap-8 justify-between">
            <div>
              <h2 className="text-2xl font-bold">Built for a confident start.</h2>
              <p className="text-slate-600 mt-3 max-w-2xl">
                Our goal is to make information about moving to and living in Sweden easier to find and understand. Each guide links to official Swedish sources and shows when it was reviewed.
              </p>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-600 md:max-w-64">
              <ShieldCheck className="text-blue-700 flex-shrink-0" />
              <p>Information is general guidance, not legal or immigration advice.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#102b4c] text-white">
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm">
          <span className="font-semibold">🇸🇪 Your Sweden Guide</span>
          <span className="text-blue-200">
            Work in progress · Static guides rolling out now · Accounts &amp; Q&amp;A coming in future releases
          </span>
        </div>
      </footer>
    </div>
  );
}
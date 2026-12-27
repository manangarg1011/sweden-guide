import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Home,
  BriefcaseBusiness,
  HeartPulse,
  GraduationCap,
  Landmark,
  CheckCircle2,
  Compass,
  BookOpen,
  ShieldCheck,
  CalendarCheck,
  Users,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import { TopicPageFooter } from '@/components/TopicPageFooter';

export const metadata: Metadata = {
  title: 'Nowyouknow — Moving & Living in Sweden (2027 Guide)',
  description:
    'Practical 2027 guides and tools for permits, housing, first 30 days, healthcare, family, education, and work & money in Sweden.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nowyouknow — Moving & Living in Sweden (2027 Guide)',
    description:
      'Practical 2027 guides and tools for permits, housing, first 30 days, healthcare, family, education, and work & money in Sweden.',
    url: '/',
  },
};

const topics = [
  {
    title: 'Before you move',
    desc: 'Permits, documents and planning your arrival.',
    icon: Compass,
    color: 'bg-blue-50 text-blue-700',
    href: '/topics/before-you-move?from=topics',
  },
  {
    title: 'Housing',
    desc: 'Finding a home, renting and understanding contracts.',
    icon: Home,
    color: 'bg-amber-50 text-amber-700',
    href: '/topics/housing',
  },
  {
    title: 'Work & money',
    desc: 'Employment, banking, taxes and benefits.',
    icon: BriefcaseBusiness,
    color: 'bg-green-50 text-green-700',
    href: '/topics/work-and-money',
  },
  {
    title: 'Healthcare',
    desc: '1177, clinics, prescriptions and dental care.',
    icon: HeartPulse,
    color: 'bg-rose-50 text-rose-700',
    href: '/topics/healthcare',
  },
  {
    title: 'Family',
    desc: 'Parental leave, child allowances and family life.',
    icon: Users,
    color: 'bg-purple-50 text-purple-700',
    href: '/topics/family',
  },
  {
    title: 'Education',
    desc: 'Preschool (förskola), schools, SFI, CSN and universities.',
    icon: GraduationCap,
    color: 'bg-indigo-50 text-indigo-700',
    href: '/topics/education',
  },
  {
    title: 'Laws & rights',
    desc: 'Practical introductions to Swedish rules.',
    icon: Landmark,
    color: 'bg-slate-100 text-slate-700',
    href: '/topics/laws-and-rights',
  },
];

const starterStages = [
  {
    stage: '01',
    title: 'Before arrival',
    desc: 'Understand permits, documents, and how to plan your move.',
    href: '/topics/before-you-move?from=first-steps',
    icon: Compass,
    color: 'bg-blue-50 text-blue-700',
  },
  {
    stage: '02',
    title: 'First 30 days',
    desc: 'Register locally, sort essentials, and settle into Sweden.',
    href: '/topics/first-30-days',
    icon: CalendarCheck,
    color: 'bg-emerald-50 text-emerald-700',
  },
];

const guides = [
  {
    category: 'Identity',
    title: 'Understanding personnummer',
    desc: 'What a Swedish personal identity number is and where to find official guidance.',
    time: '5 min read',
    href: '/topics/personnummer',
  },
  {
    category: 'Everyday life',
    title: 'Banking, BankID and Swish',
    desc: 'Get familiar with the services you will hear about most.',
    time: '4 min read',
    href: '/topics/banking-bankid-swish',
  },
  {
    category: 'Money & taxes',
    title: 'Taxes, ISK & A-kassa basics',
    desc: 'A plain-English overview of 2027 tax thresholds, ISK rules, and unemployment cover.',
    time: '6 min read',
    href: '/topics/taxes-isk-akassa',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Header */}
      <SiteHeader variant="home" />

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
                  href="/topics/before-you-move?from=hero"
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
        <section id="topics" className="max-w-6xl mx-auto px-5 py-20 scroll-mt-24 sm:scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
                Explore Sweden
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Everything you need, organized simply.
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl">
                Browse core topic guides across arrival, housing, work, healthcare, family, education, and rights.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topics.map((t) => (
              <Link
                href={t.href}
                key={t.title}
                className="bg-white border-2 border-blue-200 rounded-2xl p-7 hover:border-blue-400 hover:shadow-lg transition group"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`w-12 h-12 rounded-xl grid place-items-center ${t.color}`}>
                    <t.icon size={24} />
                  </span>
                </div>

                <h3 className="font-bold text-xl mt-6">{t.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-2 min-h-12">{t.desc}</p>

                <span className="mt-5 inline-flex items-center gap-2 text-blue-700 text-sm font-semibold">
                  Open topic guide <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* First Steps */}
        <section id="first-steps" className="bg-[#edf4fb] py-20 scroll-mt-24 sm:scroll-mt-28">
          <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-3 gap-6 items-stretch">
            <div className="flex flex-col justify-center">
              <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
                A simpler start
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                Not sure where to begin?
              </h2>
              <p className="text-slate-600 mt-4 leading-relaxed">
                Moving countries can feel overwhelming. <br />
                Start with the big milestones and explore each topic at your own pace.
              </p>
            </div>

            {starterStages.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-white border-2 border-blue-200 rounded-2xl p-7 hover:border-blue-400 hover:shadow-lg transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className={`w-12 h-12 rounded-xl grid place-items-center ${s.color}`}>
                      <s.icon size={24} />
                    </span>
                    <span className="text-xs font-bold text-blue-800 bg-blue-100 rounded-full px-3 py-1">
                      Stage {s.stage}
                    </span>
                  </div>

                  <h3 className="font-bold text-xl mt-6">{s.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2">{s.desc}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-blue-700 text-sm font-semibold">
                  Start guide <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Guides */}
        <section id="guides" className="max-w-6xl mx-auto px-5 py-20 scroll-mt-24 sm:scroll-mt-28">
          <div className="mb-9">
            <p className="text-blue-700 font-semibold text-sm uppercase tracking-widest mb-3">
              Helpful reading
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Deep-dive guides</h2>
            <p className="text-slate-600 mt-3">
              Focused articles to help you tackle the most important steps in Sweden.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {guides.map((g) => (
              <Link
                key={g.title}
                href={g.href}
                className="bg-white rounded-2xl border-2 border-blue-200 p-7 flex flex-col justify-between hover:border-blue-400 hover:shadow-lg transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-blue-700 text-sm font-semibold">
                      <BookOpen size={16} />
                      {g.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mt-5">{g.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mt-3">{g.desc}</p>
                </div>
                <div className="mt-7 pt-5 border-t border-slate-100 text-xs text-slate-500 flex justify-between">
                  <span>{g.time}</span>
                  <span>Open guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-white border-t border-slate-100 py-16 scroll-mt-24 sm:scroll-mt-28">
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

      <TopicPageFooter variant="landing" />
    </div>
  );
}
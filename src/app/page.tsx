import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Home,
  BriefcaseBusiness,
  HeartPulse,
  GraduationCap,
  Landmark,
  Compass,
  BookOpen,
  ShieldCheck,
  CalendarCheck,
  Users,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import HomeHero from '@/components/HomeHero';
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
        <HomeHero />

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
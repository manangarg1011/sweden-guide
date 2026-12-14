'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

type ApplicantType = 'non-eu' | 'eu';

const pathwayDetails: Record<
  ApplicantType,
  {
    badge: string;
    title: string;
    summary: string;
    keySteps: string[];
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  'non-eu': {
    badge: 'Non-EU / EEA Citizens',
    title: 'Residence & work permits must be approved before travel',
    summary:
      'If you are moving from outside the EU/EEA for work, studies, or family reunification, you generally need a granted permit and residence permit card (UT-kort) before entering Sweden.',
    keySteps: [
      'Ensure your passport is valid for your entire intended permit period (permits cannot exceed passport expiry).',
      'Employer initiates work permit application or you submit online via Migrationsverket.',
      'Book biometrics/passport check at a Swedish embassy or consulate if required for your nationality.',
      'Wait for written approval and UT-kort delivery before booking non-refundable flights.',
    ],
    authorityLabel: 'Migrationsverket — Work & Residence Permits',
    authorityUrl: 'https://www.migrationsverket.se/English.html',
  },
  eu: {
    badge: 'EU / EEA & Swiss Citizens',
    title: 'Right of residence with post-arrival population registration',
    summary:
      'As an EU/EEA citizen, you do not need a residence permit to enter or start working in Sweden, provided you meet right-of-residence criteria through work, studies, or sufficient funds.',
    keySteps: [
      'Carry a valid national ID card or passport (valid for the full planned stay).',
      'Gather proof of right of residence: signed employment contract, university admission, or bank statements + comprehensive health insurance.',
      'Bring original civil status documents (marriage/birth certificates) for family members.',
      'Book an in-person identity check at Skatteverket (Statens servicecenter) right after arrival.',
    ],
    authorityLabel: 'Skatteverket — Moving to Sweden (EU/EEA)',
    authorityUrl: 'https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.4.12815e4f14a62bc048f4edc.html',
  },
};

const timelinePhases = [
  {
    phase: '3–6 Months Before',
    title: 'Permits, Passport & Translations',
    items: [
      'Check passport expiration date and renew early if less than 2 years remain.',
      'Collect and legalize/apostille marriage certificates and children’s birth certificates.',
      'Confirm permit requirements and processing times on Migrationsverket.',
    ],
  },
  {
    phase: '1–2 Months Before',
    title: 'Housing, Finances & Insurance',
    items: [
      'Line up temporary accommodation for your first 1–3 months (and verify you can register your address there).',
      'Notify your home-country bank about international usage and keep an active card with low FX fees.',
      'Arrange travel/medical insurance covering the gap until Swedish registration completes.',
    ],
  },
  {
    phase: 'Final 2 Weeks',
    title: 'Arrival Readiness & Digital Setup',
    items: [
      'Download key apps: SL / Västtrafik (transit), 1177 (healthcare), Kivra (digital mail), and Google Translate.',
      'Print physical copies of your permit decision, employment contract, and housing agreement.',
      'Prepare a folder with originals for your Skatteverket and bank appointments.',
    ],
  },
];

const preDepartureChecklist = [
  { id: 'passport', label: 'Valid passport (with ample validity remaining)', note: 'Required for permits, border control, and Skatteverket ID verification.' },
  { id: 'permit', label: 'Permit decision letter / UT-kort or EU right-of-residence proof', note: 'Keep both digital PDFs and printed copies in carry-on luggage.' },
  { id: 'civil', label: 'Apostilled marriage & birth certificates (if moving with family)', note: 'Needed when registering family relationships with Skatteverket.' },
  { id: 'housing', label: 'Confirmed initial address where you can receive post', note: 'Crucial for receiving your personnummer letter and physical bank card.' },
  { id: 'funds', label: 'Accessible funds for first 6–8 weeks before Swedish bank setup', note: 'Opening a Swedish bank account and getting BankID often takes several weeks.' },
];

export default function BeforeYouMovePage() {
  const [applicantType, setApplicantType] = useState<ApplicantType>('non-eu');
  const [checkedIds, setCheckedIds] = useState<string[]>(['passport']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activePathway = pathwayDetails[applicantType];
  const progressPercent = Math.round((checkedIds.length / preDepartureChecklist.length) * 100);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-tight">
            <span className="w-10 h-10 rounded-xl bg-[#1558a6] text-white grid place-items-center">
              <MapPin size={23} />
            </span>
            Your Sweden Guide
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/#topics"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
            >
              <ArrowLeft size={16} /> All topics
            </Link>
            <button
              type="button"
              disabled
              title="Login feature coming soon"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500 cursor-not-allowed"
            >
              Sign in (Coming soon)
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0b376c] via-[#1558a6] to-[#2e81b7] text-white">
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-blue-200 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/#topics" className="hover:text-white">Topics</Link>
            <span>/</span>
            <span className="text-white font-semibold">Before you move</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-5">
              <Compass size={15} /> Stage 01 · Preparation
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Before you move to Sweden
            </h1>
            <p className="text-lg text-blue-100 mt-5 leading-relaxed">
              Get your permits, civil documents, temporary housing, and financial buffer sorted before you board your flight—so your first weeks in Sweden go smoothly.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-16">
        {/* Interactive Pathway Selector */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Tailor your checklist
              </p>
              <h2 className="text-2xl font-bold">1. Check your entry & permit pathway</h2>
            </div>
            <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
              <button
                type="button"
                onClick={() => setApplicantType('non-eu')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  applicantType === 'non-eu'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Non-EU / EEA Citizen
              </button>
              <button
                type="button"
                onClick={() => setApplicantType('eu')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  applicantType === 'eu'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EU / EEA Citizen
              </button>
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {activePathway.badge}
              </span>
              <h3 className="text-xl font-bold">{activePathway.title}</h3>
              <p className="text-slate-600 leading-relaxed">{activePathway.summary}</p>
              <ul className="space-y-3 pt-2">
                {activePathway.keySteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs grid place-items-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <Landmark size={18} /> Official Swedish Source
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Immigration rules and salary thresholds change periodically. Always confirm current requirements directly with the responsible Swedish agency.
              </p>
              <a
                href={activePathway.authorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
              >
                {activePathway.authorityLabel} <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* Preparation Timeline */}
        <section>
          <div className="mb-8">
            <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-2">
              Step-by-step pacing
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">2. Recommended preparation timeline</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {timelinePhases.map((block) => (
              <div
                key={block.phase}
                className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                    {block.phase}
                  </span>
                  <h3 className="text-lg font-bold mt-4">{block.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Pre-Departure Document Checklist */}
        <section className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 p-7 md:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold">3. Pre-departure document bag</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Click items as you pack them in your carry-on folder.
                </p>
              </div>
              <span className="text-sm font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full">
                {progressPercent}% ready
              </span>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-[#1558a6] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="divide-y divide-slate-100">
              {preDepartureChecklist.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left py-4 flex items-start gap-3.5 hover:bg-slate-50/80 px-2 rounded-xl transition"
                  >
                    {checked ? (
                      <CheckCircle2 size={20} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle size={20} className="text-slate-300 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className={`font-semibold text-sm ${checked ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {item.label}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{item.note}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Practical Tips & Future Account Teaser */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#102b4c] text-white rounded-3xl p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f7ce55]">
                <Sparkles size={15} /> Good to know
              </div>
              <h3 className="text-xl font-bold">Why your initial address matters</h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Sweden relies heavily on physical registered mail for your <em>personnummer</em> confirmation and initial bank credentials before you get Mobile BankID. Make sure your name is on the mailbox or listed as a <em>c/o</em> recipient.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-7 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <FileText size={18} className="text-blue-700" /> Next up in your journey
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Once you have your arrival folder ready, explore how housing contracts and population registration work in your first 30 days.
              </p>
              <Link
                href="/#guides"
                className="inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition"
              >
                Explore arrival guides <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#102b4c] text-white mt-12">
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm">
          <span className="font-semibold">🇸🇪 Your Sweden Guide</span>
          <span className="text-blue-200 inline-flex items-center gap-1.5">
            <ShieldCheck size={15} /> General guidance only — always verify with official Swedish agencies
          </span>
        </div>
      </footer>
    </div>
  );
}
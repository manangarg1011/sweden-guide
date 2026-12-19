'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FileText,
  Landmark,
  Sparkles,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import TopicPageFooter from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';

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
    authorityUrl:
      'https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.4.12815e4f14a62bc048f4edc.html',
  },
};

const timelinePhases: TimelinePhase[] = [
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

const preDepartureChecklist: ChecklistItem[] = [
  {
    id: 'passport',
    label: 'Valid passport (with ample validity remaining)',
    note: 'Required for permits, border control, and Skatteverket ID verification.',
  },
  {
    id: 'permit',
    label: 'Permit decision letter / UT-kort or EU right-of-residence proof',
    note: 'Keep both digital PDFs and printed copies in carry-on luggage.',
  },
  {
    id: 'civil',
    label: 'Apostilled marriage & birth certificates (if moving with family)',
    note: 'Needed when registering family relationships with Skatteverket.',
  },
  {
    id: 'housing',
    label: 'Confirmed initial address where you can receive post',
    note: 'Crucial for receiving your personnummer letter and physical bank card.',
  },
  {
    id: 'funds',
    label: 'Accessible funds for first 6–8 weeks before Swedish bank setup',
    note: 'Opening a Swedish bank account and getting BankID often takes several weeks.',
  },
];

export default function BeforeYouMovePage() {
  const [applicantType, setApplicantType] = useState<ApplicantType>('non-eu');
  const activePathway = pathwayDetails[applicantType];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Before you move"
        badgeIcon={<Compass size={15} />}
        badgeText="Stage 01 · Preparation"
        title="Before you move to Sweden"
        description="Get your permits, civil documents, temporary housing, and financial buffer sorted before you board your flight—so your first weeks in Sweden go smoothly."
      />

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
        {/* 1. Open by default */}
        <CollapsibleSection
          eyebrow="Tailor your checklist"
          title="1. Check your entry & permit pathway"
          summary="Switch between Non-EU/EEA and EU/EEA requirements."
          defaultOpen
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">Select your citizenship pathway:</p>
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
        </CollapsibleSection>

        {/* 2. Collapsed by default */}
        <CollapsibleSection
          title="2. Recommended preparation timeline"
          summary="3–6 months out, 1–2 months out, and final 2 weeks."
        >
          <StageTimeline phases={timelinePhases} />
        </CollapsibleSection>

        {/* 3. Collapsed by default */}
        <CollapsibleSection
          title="3. Pre-departure document bag & notes"
          summary="Interactive checklist plus mailbox and next-step guidance."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="Pre-departure document bag"
                subtitle="Click items as you pack them in your carry-on folder."
                items={preDepartureChecklist}
                defaultCheckedIds={['passport']}
              />
            </div>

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
                  href="/topics/housing"
                  className="inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition"
                >
                  Explore housing guide <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter />
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  FileCheck2,
  Home,
  KeyRound,
  Landmark,
  Sparkles,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import TopicPageFooter from '@/components/TopicPageFooter';

type Track = 'first-hand' | 'second-hand' | 'bostadsratt';

const tracks: Record<
  Track,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    watchOut: string;
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  'first-hand': {
    badge: 'First-hand lease (Förstahandskontrakt)',
    title: 'Direct contract with a landlord or housing queue',
    summary:
      'Offers strong tenant protections and predictable rent, but often requires years of queue points (kötid) in larger Swedish cities.',
    points: [
      'Register in municipal and private housing queues as early as possible—even before moving.',
      'Check income and contract requirements set by the landlord or housing company.',
      'Review move-in condition notes, rent adjustments, and notice periods before signing.',
    ],
    watchOut:
      'Queue times vary sharply by municipality and area; combine municipal queues with private landlords.',
    authorityLabel: 'Boverket — Renting a home',
    authorityUrl: 'https://www.boverket.se/en/',
  },
  'second-hand': {
    badge: 'Second-hand sublease (Andrahandsuthyrning)',
    title: 'Renting from a current tenant or property owner',
    summary:
      'Often the fastest way to get a home when arriving in Sweden, provided the sublease has proper approval and clear written terms.',
    points: [
      'Confirm the landlord or housing association (bostadsrättsförening / BRF) approved the subletting.',
      'Put terms in writing: start and end dates, rent breakdown, furnishings, utilities, and deposit rules.',
      'Never transfer a deposit before verifying the listing and seeing the apartment or a trusted walkthrough.',
    ],
    watchOut:
      'Notice periods and renewal rules depend on contract type and whether the home is a rental or tenant-owned flat.',
    authorityLabel: 'Hyresgästföreningen — Second-hand renting',
    authorityUrl: 'https://www.hyresgastforeningen.se/',
  },
  bostadsratt: {
    badge: 'Tenant-owned flat (Bostadsrätt)',
    title: 'Buying the right to live in a housing association flat',
    summary:
      'Common for apartment purchases in Sweden: you buy the right to occupy the unit and pay a monthly fee (avgift) to the association (BRF).',
    points: [
      'Review the association’s annual report (årsredovisning) to check debt levels, maintenance plans, and fee stability.',
      'Confirm the BRF approves you as a member after a bid is accepted.',
      'Budget separately for monthly avgift, home insurance (hemförsäkring with bostadsrättstillägg), and mortgage costs.',
    ],
    watchOut:
      'Bidding practices and BRF rules differ from freehold homes; ask a real estate agent (mäklare) to walk you through the association documents.',
    authorityLabel: 'Boverket — Housing & building rules',
    authorityUrl: 'https://www.boverket.se/en/',
  },
};

const timelinePhases: TimelinePhase[] = [
  {
    phase: 'Before Arrival',
    title: 'Queues, Budget & Strategy',
    items: [
      'Join relevant municipal and private housing queues early to build queue days.',
      'Estimate monthly rent, monthly BRF fee (if buying), utilities, and home insurance.',
      'Decide whether short-term or second-hand housing makes sense for your first months.',
    ],
  },
  {
    phase: 'First 2–4 Weeks',
    title: 'Viewings, Approval & Contract',
    items: [
      'Verify landlord or BRF permission before signing any second-hand agreement.',
      'Confirm exact move-in/move-out dates, notice period, and deposit terms in writing.',
      'Avoid paying upfront fees or deposits without verified listing and contract details.',
    ],
  },
  {
    phase: 'First 1–3 Months',
    title: 'Insurance, Inspection & Address',
    items: [
      'Arrange home insurance (hemförsäkring) before move-in day.',
      'Take timestamped move-in photos and record existing wear and tear.',
      'Register your residential address once settled and ensure your name is on the mailbox or c/o.',
    ],
  },
];

const housingChecklist: ChecklistItem[] = [
  {
    id: 'queue',
    label: 'Register in relevant local housing queues',
    note: 'Queue points accumulate over time, so starting early helps even if you rent second-hand first.',
  },
  {
    id: 'approval',
    label: 'Verify landlord or BRF approval for any second-hand contract',
    note: 'Unapproved subletting can risk contract termination.',
  },
  {
    id: 'contract',
    label: 'Confirm written lease terms, deposit rules, and notice period',
    note: 'Keep a signed copy of the contract and payment receipts.',
  },
  {
    id: 'insurance',
    label: 'Arrange home insurance (hemförsäkring) before move-in day',
    note: 'Essential protection for your belongings and liability from day one.',
  },
  {
    id: 'photos',
    label: 'Take timestamped move-in photos and note existing wear',
    note: 'Helps prevent disputes over security deposits when moving out.',
  },
];

export default function HousingPage() {
  const [selectedTrack, setSelectedTrack] = useState<Track>('second-hand');
  const active = tracks[selectedTrack];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Housing"
        badgeIcon={<Home size={15} />}
        badgeText="Topic Guide · Housing"
        title="Finding a home in Sweden"
        description="Understand first-hand rentals, second-hand subleases, and tenant-owned apartments so you can plan your housing in Sweden with fewer surprises."
      />

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-16">
        {/* Interactive Housing Pathway Selector */}
        <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                Housing models
              </p>
              <h2 className="text-2xl font-bold">1. Compare your main housing options</h2>
            </div>
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 self-start">
              <button
                type="button"
                onClick={() => setSelectedTrack('first-hand')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                  selectedTrack === 'first-hand'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                First-hand
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack('second-hand')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                  selectedTrack === 'second-hand'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Second-hand
              </button>
              <button
                type="button"
                onClick={() => setSelectedTrack('bostadsratt')}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                  selectedTrack === 'bostadsratt'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bostadsrätt
              </button>
            </div>
          </div>

          <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 grid place-items-center shrink-0">
                  {selectedTrack === 'bostadsratt' ? <Building2 size={20} /> : <KeyRound size={20} />}
                </span>
                <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                  {active.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold">{active.title}</h3>
              <p className="text-slate-600 leading-relaxed">{active.summary}</p>
              <ul className="space-y-3 pt-2">
                {active.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <Landmark size={18} /> Official Guidance &amp; Watch-Out
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{active.watchOut}</p>
              <a
                href={active.authorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
              >
                {active.authorityLabel} <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* Housing Timeline */}
        <StageTimeline
          heading="2. Typical housing timeline"
          phases={timelinePhases}
        />

        {/* Interactive Housing Checklist + Side Cards */}
        <section className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <ProgressChecklist
              heading="3. Housing move-in checklist"
              subtitle="Track key steps before signing a lease or moving in."
              items={housingChecklist}
              defaultCheckedIds={['queue']}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#102b4c] text-white rounded-3xl p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f7ce55]">
                <Sparkles size={15} /> Good to know
              </div>
              <h3 className="text-xl font-bold">Check contract &amp; mailbox details early</h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                Housing rules, notice periods, and association approvals vary by contract type and municipality. Confirm written terms upfront and make sure your name is visible on the postbox or listed as <em>c/o</em> so important letters arrive.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-7 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Home size={18} className="text-blue-700" /> Preparing your move?
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review permits, civil documents, and pre-departure steps in the Before you move guide.
              </p>
              <Link
                href="/topics/before-you-move"
                className="inline-flex items-center gap-2 bg-[#1558a6] text-white rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-blue-800 transition"
              >
                Review Before you move <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <TopicPageFooter />
    </div>
  );
}
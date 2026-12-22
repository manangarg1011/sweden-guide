'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ExternalLink,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type ChainStage = 'address-id' | 'banking-bankid' | 'daily-life';

const stageOptions: readonly TabOption<ChainStage>[] = [
  { value: 'address-id', label: '1. Address & ID' },
  { value: 'banking-bankid', label: '2. Bank, BankID & Swish' },
  { value: 'daily-life', label: '3. Kivra, 1177 & SFI' },
];

const stageDetails: Record<
  ChainStage,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  'address-id': {
    badge: 'Days 1–14 · Skatteverket & Polisen',
    title: 'Label your door, register folkbokföring, and get your ID card',
    summary:
      'Almost every Swedish service depends on your residential address being in the Population Register and having a physical ID card.',
    points: [
      'Put your name on your door and mailbox immediately (including the 4-digit lägenhetsnummer) so Skatteverket letters do not bounce.',
      'Submit Flytta till Sverige online and attend your in-person identity check at Statens servicecenter.',
      'For registered non-citizens aged 9+, book a Polisen ID card appointment via 114 14 (SEK 500 at the station; includes SverigeID).',
    ],
    authorityLabel: 'Skatteverket — Moving to Sweden',
    authorityUrl: 'https://www7.skatteverket.se/portal/flytta-till-sverige/',
  },
  'banking-bankid': {
    badge: 'Weeks 2–4 · Accounts & Digital ID',
    title: 'Open a bank account, activate BankID, and connect Swish',
    summary:
      'Once your personnummer and physical ID card are ready, banks can onboard you for everyday payments and digital signing.',
    points: [
      'Bring passport, permit/ID proof, Skatteverket registration, and employment or study documentation.',
      'Store your bankdosa (card reader) safely at home—you need it to recover BankID if your phone is lost.',
      'Keep SEK 1,000 in mixed cash per adult as backup per Riksbank payment-preparedness guidance.',
    ],
    authorityLabel: 'BankID — Get BankID',
    authorityUrl: 'https://www.bankid.com/en/individuals/get-bankid',
  },
  'daily-life': {
    badge: 'Day 30+ · Mail, Care & Language',
    title: 'Activate Kivra, list at a vårdcentral, and join SFI',
    summary:
      'Lock in your digital inbox, healthcare safety net, and Swedish language classes once BankID is active.',
    points: [
      'Enable Kivra so government letters, tax returns, and payslips arrive in one place.',
      'Choose a local vårdcentral via 1177.se and save 112 (emergency) and 1177 (24/7 advice).',
      'Contact your municipality (kommun) to enroll in SFI and set up Autogiro/e-Faktura for bills.',
    ],
    authorityLabel: '1177 — Healthcare in Sweden',
    authorityUrl: 'https://www.1177.se/en/',
  },
};

const arrivalPhases: TimelinePhase[] = [
  {
    phase: 'Week 1',
    title: 'Address, Mail & Registration',
    items: [
      'Label your mailbox/door and confirm your exact lägenhetsnummer.',
      'File Flytta till Sverige and book Statens servicecenter verification.',
      'Activate hemförsäkring (home insurance) and take move-in photos.',
    ],
  },
  {
    phase: 'Weeks 2–3',
    title: 'ID Card & Banking Chain',
    items: [
      'Book Polisen ID card appointment (114 14) if eligible as a registered non-citizen.',
      'Apply for a Swedish bank account, Mobile BankID, and Swish.',
      'Keep a physical card + cash buffer (Riksbank recommends SEK 1,000/adult).',
    ],
  },
  {
    phase: 'Week 4',
    title: 'Digital Inbox & Local Routines',
    items: [
      'Activate Kivra and connect Autogiro / e-Faktura.',
      'Register at a vårdcentral on 1177.se and check dental options.',
      'Sign up for SFI and check A-kassa / union membership if working.',
    ],
  },
];

const first30Checklist: ChecklistItem[] = [
  {
    id: 'mailbox-name',
    label: 'Name on mailbox/door + lägenhetsnummer verified',
    note: 'Prevents returned Skatteverket letters and delayed personnummer decisions.',
  },
  {
    id: 'skatteverket-check',
    label: 'Completed Flytta till Sverige & Statens servicecenter ID check',
    note: 'Bring original passports, UT-kort (if applicable), and civil documents.',
  },
  {
    id: 'polisen-id',
    label: 'Booked Polisen ID card (if 9+ non-citizen) & opened bank account',
    note: 'Carry your physical ID card—BankID Digital ID Card requires a Swedish passport or national ID.',
  },
  {
    id: 'bankid-swish-kivra',
    label: 'Activated Mobile BankID, Swish, and Kivra',
    note: 'Store your bankdosa in a safe drawer at home.',
  },
  {
    id: 'care-sfi',
    label: 'Listed at a vårdcentral (1177) & contacted kommun for SFI',
    note: 'Save 112, 1177, and your bank’s 24/7 spärrnummer.',
  },
];

export function First30DaysClient() {
  const [stage, setStage] = useState<ChainStage>('address-id');
  const active = stageDetails[stage];

  return (
    <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to home
      </Link>

      <CollapsibleSection
        eyebrow="The setup chain"
        title="1. Follow the Swedish arrival sequence"
        summary="Switch between address/ID, banking/BankID, and daily services."
        defaultOpen
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-sm text-slate-600">Select a stage:</p>
          <TabSwitcher
            ariaLabel="First 30 days stages"
            variant="pill"
            options={stageOptions}
            value={stage}
            onChange={setStage}
            className="self-start"
          />
        </div>

        <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 grid place-items-center shrink-0">
                {stage === 'banking-bankid' ? <Smartphone size={20} /> : <Building2 size={20} />}
              </span>
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {active.badge}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{active.title}</h3>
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
              <Landmark size={18} /> Official Guidance
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Processing times and booking channels vary by municipality and bank. Always verify current requirements before your appointment.
            </p>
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
      </CollapsibleSection>

      <CollapsibleSection
        eyebrow="30-day cadence"
        title="2. Week-by-week arrival timeline"
        summary="Week 1, Weeks 2–3, and Week 4 priorities."
      >
        <StageTimeline phases={arrivalPhases} />
      </CollapsibleSection>

      <CollapsibleSection
        eyebrow="Action plan"
        title="3. First 30 days checklist & next guide"
        summary="Track your completion and jump into deep-dive topic guides."
      >
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <ProgressChecklist
              heading="First 30 days checklist"
              subtitle="Tick off steps as each milestone finishes."
              items={first30Checklist}
            />
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <ShieldCheck size={18} /> Scam &amp; Mail Watch-Out
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                Never approve BankID prompts triggered by an unexpected call or text, and keep your physical ID card handy until you hold a Swedish passport or national ID card.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm">Deep-dive next steps</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Continue into registration details, banking &amp; Swish, or healthcare caps.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/topics/personnummer"
                  className="inline-flex items-center gap-1.5 bg-[#1558a6] text-white rounded-full px-4 py-2 text-xs font-semibold hover:bg-blue-800 transition"
                >
                  Personnummer <ArrowRight size={14} />
                </Link>
                <Link
                  href="/topics/banking-bankid-swish"
                  className="inline-flex items-center gap-1.5 border border-slate-300 text-slate-800 rounded-full px-4 py-2 text-xs font-semibold hover:bg-slate-50 transition"
                >
                  Banking &amp; Swish
                </Link>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </main>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type TrioKey = 'bank' | 'bankid' | 'swish';
type UseCaseKey = 'bankid-use' | 'swish-use';

const trioOptions: readonly TabOption<TrioKey>[] = [
  { value: 'bank', label: 'Bank Account', icon: Landmark },
  { value: 'bankid', label: 'BankID & SverigeID', icon: ShieldCheck },
  { value: 'swish', label: 'Swish Payments', icon: Smartphone },
];

const useCaseOptions: readonly TabOption<UseCaseKey>[] = [
  { value: 'bankid-use', label: 'Where You Use BankID', icon: ShieldCheck },
  { value: 'swish-use', label: 'Where You Use Swish', icon: Smartphone },
];

const trioDetails: Record<
  TrioKey,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    calloutTitle?: string;
    calloutText?: string;
    calloutTone?: 'amber' | 'blue';
  }
> = {
  bank: {
    badge: 'Foundation · Required First',
    title: 'Swedish Bank Account',
    summary:
      'Your bank account is the foundation of Sweden’s digital financial system. It receives your salary, handles monthly bills (e-faktura or autogiro), and gives you a debit card.',
    points: [
      'A Swedish bank is required to issue your Mobile BankID and connect your mobile number to Swish.',
      'Major banks (Swedbank, SEB, Handelsbanken, Nordea, Länsförsäkringar) perform mandatory anti-money-laundering checks (kundkännedom) before opening an account.',
      'Bring your passport, personnummer letter, Swedish physical ID card, and employment contract or admission letter to your onboarding appointment.',
    ],
  },
  bankid: {
    badge: 'Electronic ID · Digital Signature',
    title: 'BankID (Your Digital Passport & Signature)',
    summary:
      'BankID is Sweden’s primary e-ID app. Instead of usernames, passwords, or wet-ink signatures, you approve logins and contracts in the app using Face ID, fingerprint, or a 6-digit PIN.',
    points: [
      'Digital ID Card catch: The Digital ID card inside the BankID app can only be activated with a valid Swedish passport or Swedish national ID card. Foreign passports, Swedish driving licences, and Skatteverket ID cards do not work—keep carrying your physical ID for pharmacies, post offices, and Systembolaget.',
      'SverigeID (launched 1 December 2026): Polisen introduced a state-issued e-ID embedded in the new Police ID card (SEK 500 for registered non-citizens, booked by calling 114 14). It holds assurance Level 4 (Sweden’s highest) and works for Police Mina sidor, with more agencies joining in 2027.',
      'SverigeID supplements—and does not replace—BankID. You still need BankID for online banking, Swish, and private companies.',
    ],
    calloutTitle: '2026 Update: SverigeID vs. BankID',
    calloutText:
      'SverigeID is Sweden’s first step toward the EU digital wallet launching in 2029. If you apply for a Swedish non-citizen ID card from Polisen, note that Skatteverket’s final day for ID card applications is 29 January 2027.',
    calloutTone: 'blue',
  },
  swish: {
    badge: 'Instant Transfers · 24/7',
    title: 'Swish (Instant Mobile Payments)',
    summary:
      'Swish links your Swedish mobile phone number directly to your bank account. Funds move between accounts within seconds—24/7, including weekends and public holidays.',
    points: [
      'Created as a collaboration between Sweden’s largest banks and used by roughly 8.7 million people and 300,000 businesses.',
      'You set your own daily/weekly spending limit inside your bank app (often starting around SEK 5,000–15,000) and can temporarily raise it for bigger purchases.',
      'Connects directly inside your banking app and verifies with Mobile BankID.',
    ],
  },
};

const useCaseDetails: Record<
  UseCaseKey,
  {
    badge: string;
    title: string;
    points: string[];
  }
> = {
  'bankid-use': {
    badge: 'Logins & Signing',
    title: 'Everyday Uses for BankID',
    points: [
      'Government & healthcare: Skatteverket (taxes), Försäkringskassan (benefits/parental leave), 1177 (appointments & medical records), and Polisen.',
      'Housing & contracts: Digitally signing apartment leases, phone plans, gym memberships, and electricity contracts.',
      'Banking & shopping: Logging into your bank app, approving online card purchases, and paying e-faktura invoices.',
    ],
  },
  'swish-use': {
    badge: 'Payments & Transfers',
    title: 'Everyday Uses for Swish',
    points: [
      'Splitting the bill: Sending your share of dinner, fika, or a group gift using just a phone number.',
      'Small businesses & markets: Flea markets (loppis), food trucks, farm stands, hairdressers, and cafés.',
      'Secondhand & checkout: Buying items on Blocket, Tradera, or Facebook Marketplace, plus transit tickets, parking apps, and Swedish e-commerce.',
    ],
  },
};

const setupSteps = [
  {
    step: '01',
    title: 'Get your personnummer from Skatteverket',
    desc: 'Your Swedish personal identity number is the prerequisite for banking, BankID, and Swish.',
  },
  {
    step: '02',
    title: 'Get a Swedish physical ID card from Polisen',
    desc: 'Book an appointment by calling 114 14 (from 1 December 2026, Polisen issues the non-citizen ID card with SverigeID for SEK 500). A personnummer letter alone is not valid photo ID.',
  },
  {
    step: '03',
    title: 'Open a Swedish bank account',
    desc: 'Complete onboarding and anti-money-laundering checks (kundkännedom) with your passport, personnummer confirmation, physical ID card, and employment contract or admission letter.',
  },
  {
    step: '04',
    title: 'Activate Mobile BankID',
    desc: 'Once your account is active, download the BankID app and complete activation inside your bank’s app.',
  },
  {
    step: '05',
    title: 'Connect Swish',
    desc: 'Link your Swedish mobile number to your bank account inside your banking app, download Swish, and verify with BankID.',
  },
];

const bankingChecklist: ChecklistItem[] = [
  {
    id: 'personnummer',
    label: 'Receive your personnummer from Skatteverket',
    note: 'Required before opening a full Swedish bank account or activating BankID.',
  },
  {
    id: 'physical-id',
    label: 'Get a Swedish physical ID card from Polisen',
    note: 'Issued at 33 selected police stations (SEK 500, includes SverigeID; book via 114 14).',
  },
  {
    id: 'bank-account',
    label: 'Open a Swedish bank account',
    note: 'Bring passport, personnummer letter, Swedish ID card, and employment contract or admission letter.',
  },
  {
    id: 'bankid',
    label: 'Activate Mobile BankID',
    note: 'Download the app and activate it inside your bank’s mobile app.',
  },
  {
    id: 'swish',
    label: 'Connect Swish & set a sensible spending limit',
    note: 'Link your Swedish mobile number and verify with BankID.',
  },
  {
    id: 'sparrnummer',
    label: 'Save your bank’s 24/7 emergency blocking number (spärrnummer)',
    note: 'So you can freeze cards, BankID, and Swish immediately if your phone is stolen.',
  },
];

const goldenRules = [
  'NEVER use BankID because someone called or texted you. Swedish police, banks, Skatteverket, and Swish will never ask you to open BankID or "secure your account" during an unsolicited call or SMS.',
  'Watch out for the "Wrong Number" Swish scam. If someone asks you to Swish an accidental transfer back to a different number, stop—contact your bank and let them reverse it properly.',
  'Never share your BankID security code or lend your BankID. It is legally equivalent to your handwritten signature.',
  'Always check the recipient’s name and amount before approving inside Swish or BankID.',
  'Keep your bank’s 24/7 emergency blocking number (spärrnummer) saved in your contacts.',
];

const sources = [
  {
    label: 'Polisen — Launch of Sweden’s State e-ID (SverigeID, Dec 2026)',
    url: 'https://polisen.se/aktuellt/nyheter/nationell/2026/december/idag-lanserar-polismyndigheten-den-statliga-e-legitimationen-sverigeid/',
  },
  {
    label: 'Polisen — SverigeID Guide (How to Apply, Activate & Use)',
    url: 'https://polisen.se/tjanster-tillstand/pass-och-nationellt-id-kort/statlig-e-legitimation-sverigeid-support/',
  },
  {
    label: 'BankID — Activate Your Digital ID Card (Eligibility Rules)',
    url: 'https://support.bankid.com/en/use-mobile-bankid/digital-id-card',
  },
  {
    label: 'Swish — Joint Blocking Function Against Fraud (Jan 2026)',
    url: 'https://www.swish.nu/newsroom/news/swish-strengthens-protection-against-fraud-introduces-a-joint-blocking',
  },
  {
    label: 'Sveriges Riksbank — Public Payment Preparedness (2026)',
    url: 'https://www.riksbank.se/en-gb/press-and-published/notices-and-press-releases/press-releases/2026/new-recommendations-for-public-payment-preparedness/',
  },
];

export default function BankingBankIdSwishClient() {
  const [activeTrio, setActiveTrio] = useState<TrioKey>('bank');
  const [activeUseCase, setActiveUseCase] = useState<UseCaseKey>('bankid-use');

  const currentTrio = trioDetails[activeTrio];
  const currentUseCase = useCaseDetails[activeUseCase];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Banking, BankID & Swish"
        badgeIcon={<ShieldCheck size={15} />}
        badgeText="Deep-Dive Guide · 2026 Edition"
        title="Banking, BankID & Swish in Sweden"
        description="How Swedish bank accounts, Mobile BankID, SverigeID, and Swish work together—setup order, 2026 safety features, Riksbank cash advice, and scams to avoid."
      />

      <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        {/* Section 1: The Everyday Trio */}
        <CollapsibleSection
          eyebrow="The essentials"
          title="1. What Are They? (The Everyday Trio)"
          summary="Compare your Swedish bank account, BankID / SverigeID, and Swish."
          defaultOpen
        >
          <TabSwitcher
            ariaLabel="Swedish banking essentials"
            variant="pill"
            options={trioOptions}
            value={activeTrio}
            onChange={setActiveTrio}
            className="mb-6"
          />

          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              {currentTrio.badge}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{currentTrio.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{currentTrio.summary}</p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {currentTrio.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            {currentTrio.calloutText && (
              <div
                className={`rounded-xl p-4 text-sm border ${
                  currentTrio.calloutTone === 'amber'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-[#edf4fb] border-blue-100 text-slate-700'
                }`}
              >
                <strong className={currentTrio.calloutTone === 'amber' ? 'text-amber-900' : 'text-blue-900'}>
                  {currentTrio.calloutTitle}:
                </strong>{' '}
                {currentTrio.calloutText}
              </div>
            )}
          </div>
        </CollapsibleSection>

        {/* Section 2: Setup Order */}
        <CollapsibleSection
          eyebrow="Step-by-step"
          title="2. How to Get Set Up (In Order)"
          summary="Each tool depends on the one before it—follow this exact 5-step sequence."
        >
          <ol className="space-y-3">
            {setupSteps.map((s) => (
              <li
                key={s.step}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4"
              >
                <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-blue-100 text-blue-800 grid place-items-center font-bold text-xs">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </CollapsibleSection>

        {/* Section 3: Everyday Use & Cash Preparedness */}
        <CollapsibleSection
          eyebrow="Everyday life"
          title="3. Where You Use Them & Cash Preparedness (2026)"
          summary="Daily BankID and Swish scenarios plus Sveriges Riksbank’s updated cash advice."
        >
          <TabSwitcher
            ariaLabel="Everyday usage"
            variant="pill"
            options={useCaseOptions}
            value={activeUseCase}
            onChange={setActiveUseCase}
            className="mb-6"
          />

          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-3">
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {currentUseCase.badge}
              </span>
              <h3 className="text-xl font-bold text-slate-900">{currentUseCase.title}</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {currentUseCase.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-3">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <Banknote size={18} /> Riksbank 2026 Advice
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Keep <strong>SEK 1,000 in cash per adult</strong> in mixed denominations (roughly a week of essentials), hold at least <strong>two cards from different networks</strong> (e.g., Visa &amp; Mastercard) plus Swish, and keep physical cards and PINs handy for offline chip payments.
              </p>
            </div>
          </div>
        </CollapsibleSection>

        {/* Section 4: Safety Features */}
        <CollapsibleSection
          eyebrow="Built-in protection"
          title="4. Safety Features (Including 2026 Updates)"
          summary="Joint Swish blocking, animated QR codes, biometric approval, and Finansinspektionen oversight."
        >
          <div className="grid md:grid-cols-2 gap-4">
            {[
              [
                'Biometric & PIN verification',
                'Every BankID login or Swish payment requires explicit approval inside the app (Face ID, fingerprint, or personal security code).',
              ],
              [
                'Swish Joint Blocking Function (Jan 2026)',
                'Introduced in mid-January 2026 across all Swish Private banks: users who misuse Swish for fraud can be blocked from sending and receiving across the entire network.',
              ],
              [
                'Supervision & monitoring',
                'Getswish operates under Finansinspektionen supervision and must monitor transactions and report suspected criminal activity or money laundering.',
              ],
              [
                'Adjustable Swish limits & animated QR',
                'Set conservative daily limits in your bank app, and scan moving QR codes on desktop logins to block remote hijacking.',
              ],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-5 space-y-2">
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Lock size={16} className="text-blue-700 shrink-0" />
                  {title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Section 5: Checklist & Watch-Outs */}
        <CollapsibleSection
          eyebrow="Action plan"
          title="5. Setup Checklist, Scams & Official Sources"
          summary="Track your setup progress and memorize the five golden anti-scam rules."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="BankID & Swish setup checklist"
                subtitle="Tick off each step as you complete it in Sweden."
                items={bankingChecklist}
              />
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertTriangle size={18} /> Five Golden Anti-Scam Rules
                </div>
                <ul className="space-y-2 text-xs text-amber-950 leading-relaxed">
                  {goldenRules.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Landmark size={17} className="text-blue-700" /> Official Swedish Sources
                </div>
                <ul className="space-y-2 text-xs">
                  {sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-blue-700 hover:underline"
                      >
                        {src.label} <ExternalLink size={12} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter />
    </div>
  );
}
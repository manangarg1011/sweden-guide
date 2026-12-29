'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe,
  HelpCircle,
  IdCard,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';

type EligibilityGroup = 'nordic' | 'eu-eea' | 'non-eu';
type NumberType = 'personnummer' | 'samordningsnummer';

const numberTypeOptions: readonly TabOption<NumberType>[] = [
  { value: 'personnummer', label: 'Personnummer (12+ months)' },
  { value: 'samordningsnummer', label: 'Samordningsnummer (Short stay)' },
];

const eligibilityOptions: readonly TabOption<EligibilityGroup>[] = [
  { value: 'nordic', label: 'Nordic Citizens', icon: Users },
  { value: 'eu-eea', label: 'EU / EEA Citizens', icon: Globe },
  { value: 'non-eu', label: 'Non-EU / EEA', icon: ShieldCheck },
];

const eligibilityDetails: Record<
  EligibilityGroup,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    warning?: string;
  }
> = {
  nordic: {
    badge: 'No Permit Required',
    title: 'Nordic Citizens',
    summary:
      'You do not need a residence permit to move to Sweden. Report your move to Skatteverket and complete the identity verification step.',
    points: [
      'Intended stay of at least 12 months qualifies for folkbokföring and a personnummer.',
      'Bring valid Nordic passport/ID and proof of your Swedish residential address.',
    ],
  },
  'eu-eea': {
    badge: 'Uppehållsrätt Required',
    title: 'EU / EEA Citizens',
    summary:
      'You can register for a personnummer if you have right of residence (uppehållsrätt) through work, self-employment, studies, or sufficient funds.',
    points: [
      'Employees/self-employed: bring employment contract or business registration proof.',
      'Students or self-funded residents: bring admission/funding proof and qualifying health insurance.',
    ],
    warning:
      'Watch out for the insurance requirement: tourist travel policies are usually rejected for non-working/student registration; qualifying comprehensive cover or an S1 form is expected.',
  },
  'non-eu': {
    badge: 'Residence Permit Required',
    title: 'Non-EU / EEA Citizens',
    summary:
      'You generally need a residence permit (e.g., work, study, or family ties) from Migrationsverket valid for at least one year before registering.',
    points: [
      'Bring your passport and residence permit card (UT-kort) to the in-person identity check.',
      'Include civil status documents (marriage/birth certificates) if registering family members.',
    ],
  },
};

const applySteps = [
  {
    step: '01',
    title: 'Submit Flytta till Sverige online',
    desc: 'Use Skatteverket’s digital Moving to Sweden e-service (up to 14 days before arrival). Each adult and child needs a separate submission; if you lack Swedish e-ID, Freja can help with digital login.',
  },
  {
    step: '02',
    title: 'Prepare documents & exact apartment address',
    desc: 'Gather passport/ID, UT-kort (if non-EU), proof of purpose, civil status docs, and your 4-digit lägenhetsnummer. Skatteverket cannot register "c/o" addresses for mail.',
  },
  {
    step: '03',
    title: 'Book an in-person identity check (Statens servicecenter)',
    desc: 'Every applicant—including children—must attend in person with originals. Under the biometric identity-check rules active since December 2026, Skatteverket may verify identity using fingerprints and a facial image and must delete them once verified.',
  },
  {
    step: '04',
    title: 'Label your door/mailbox & wait for post',
    desc: 'Put your name on the door and mailbox right away so decisions are not returned. Processing times vary by workload and whether extra documents are requested.',
  },
];

const personnummerChecklist: ChecklistItem[] = [
  {
    id: 'name-on-door',
    label: 'Put your name on the apartment door and mailbox (plus 4-digit lägenhetsnummer)',
    note: 'Prevents Skatteverket mail from bouncing and pausing your registration.',
  },
  {
    id: 'flytta-online',
    label: 'Submit Flytta till Sverige for each family member',
    note: 'Can be filed up to 14 days before moving.',
  },
  {
    id: 'servicecenter-id',
    label: 'Complete the in-person identity check at Statens servicecenter',
    note: 'Bring original passports, permits, and civil documents.',
  },
  {
    id: 'polisen-id-card',
    label: 'Book a Polisen ID card appointment (114 14) for registered non-citizens',
    note: 'SEK 500 fee at participating police stations; includes SverigeID (Level 4). Skatteverket ID card applications close at the end of January 2027 (final application date 29 January 2027 at remaining offices).',
  },
  {
    id: 'unlock-ecosystem',
    label: 'Set up Bank account, BankID, Swish, Kivra, 1177 vårdcentral & SFI',
    note: 'Keep your physical ID card handy—BankID Digital ID Card requires a Swedish passport or national ID card.',
  },
];

const faqs = [
  {
    q: 'Can I work in Sweden while waiting for my personnummer?',
    a: 'Yes, if you already have the legal right to work (such as EU/EEA citizenship or an approved work permit). Employers can onboard you initially and update your payroll record once Skatteverket issues the number.',
  },
  {
    q: 'Do children need their own personnummer to start school?',
    a: 'No. Each child needs their own registration and identity check, but municipalities allow children to start preschool or school while waiting—contact your kommun directly.',
  },
  {
    q: 'What happens if I leave Sweden temporarily?',
    a: 'Your personnummer never expires or transfers to someone else. Report a move abroad of a year or more to Skatteverket, and if you return later you keep the same number.',
  },
];

const sources = [
  {
    label: 'Skatteverket — Moving to Sweden (Flytta till Sverige)',
    url: 'https://www7.skatteverket.se/portal/flytta-till-sverige/',
  },
  {
    label: 'Skatteverket — ID Cards & 2027 Phase-Out Schedule',
    url: 'https://www.skatteverket.se/privat/folkbokforing/skatteverketsidkort.4.7dd11e17188c71ebf173c4c.html',
  },
  {
    label: 'Polisen — ID Card for Registered Non-Citizens (SverigeID)',
    url: 'https://polisen.se/tjanster-tillstand/pass-och-nationellt-id-kort/id-kort-for-folkbokforda-utan-svenskt-medborgarskap/',
  },
  {
    label: 'Sveriges Riksbank — Public Payment Preparedness',
    url: 'https://www.riksbank.se/en-gb/press-and-published/notices-and-press-releases/press-releases/2026/new-recommendations-for-public-payment-preparedness/',
  },
];

export function PersonnummerClient() {
  const [numberType, setNumberType] = useState<NumberType>('personnummer');
  const [eligibility, setEligibility] = useState<EligibilityGroup>('eu-eea');

  const activeEligibility = eligibilityDetails[eligibility];

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to home
      </Link>

      <CollapsibleSection
        eyebrow="The basics"
        title="1. What Personnummer Is & Coordination Numbers"
        summary="Format (YYYYMMDD-XXXX), lifetime permanence, and when samordningsnummer applies."
        defaultOpen
      >
        <TabSwitcher
          ariaLabel="Identifier comparison"
          variant="pill"
          options={numberTypeOptions}
          value={numberType}
          onChange={setNumberType}
          className="mb-6"
        />

        {numberType === 'personnummer' ? (
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              A <strong>personnummer</strong> is issued by Skatteverket when you enter the Swedish Population Register (<em>folkbokföring</em>). It stays with you for life, even if you move away for years and return.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span><strong>Format:</strong> <code>YYYYMMDD-XXXX</code> (or <code>YYMMDD-XXXX</code>). First 8 digits are birth date; the second-to-last digit indicates legal gender (odd = male, even = female).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span><strong>Not a secret password:</strong> Stores, clinics, and utilities ask for it routinely, so pair strong BankID hygiene with it.</span>
              </li>
            </ul>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              For stays under 12 months—work, study, or property—you may receive a <strong>samordningsnummer</strong> (coordination number), recognizable by adding 60 to the birth day.
            </p>
            <p>
              If your stay later becomes long-term and you register in <em>folkbokföring</em>, a personnummer replaces it.
            </p>
          </div>
        )}
      </CollapsibleSection>

      <CollapsibleSection
        eyebrow="Eligibility"
        title="2. Who Qualifies & Health Insurance Rules"
        summary="Compare Nordic, EU/EEA, and non-EU requirements for registering a 12+ month move."
      >
        <TabSwitcher
          ariaLabel="Eligibility pathways"
          variant="pill"
          options={eligibilityOptions}
          value={eligibility}
          onChange={setEligibility}
          className="mb-6"
        />

        <div className="space-y-4">
          <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
            {activeEligibility.badge}
          </span>
          <h3 className="text-xl font-bold text-slate-900">{activeEligibility.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{activeEligibility.summary}</p>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {activeEligibility.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          {activeEligibility.warning && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
              <strong>Watch-out:</strong> {activeEligibility.warning}
            </div>
          )}
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        eyebrow="Application"
        title="3. How to Apply Step-by-Step (2027 Guide)"
        summary="Online notification, document prep, biometric ID checks, and postal decision."
      >
        <ol className="space-y-3">
          {applySteps.map((s) => (
            <li key={s.step} className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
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

      <CollapsibleSection
        eyebrow="After approval"
        title="4. What It Unlocks, Polisen ID / SverigeID & Safety"
        summary="Polisen non-citizen ID card & SverigeID rollout, Skatteverket phase-out, cash advice, and scams."
      >
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <IdCard size={18} className="text-blue-700" /> Polisen ID Card &amp; SverigeID (2027)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Registered non-citizens apply for their physical ID card through <strong>Polisen</strong> (call <strong>114 14</strong>; <strong>SEK 500</strong> at participating stations). It includes <strong>SverigeID</strong> (assurance Level 4), which supplements BankID and is not a travel document. Skatteverket’s legacy ID card applications close in January 2027 (final application date 29 January 2027 at remaining offices; pickup rules tighten from 1 April 2027).
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>BankID Digital ID Card catch:</strong> Only Swedish passports or national ID cards activate it in-app—keep carrying your physical ID card.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert size={18} className="text-amber-700" /> Daily Ecosystem &amp; Anti-Scam Rules
            </h3>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>• Unlocks <strong>Bank account, BankID, Swish, Kivra, 1177 vårdcentral</strong>, and free <strong>SFI</strong>.</li>
              <li>• <strong>Riksbank backup:</strong> Keep <strong>SEK 1,000</strong> in mixed cash per adult, multiple cards, and physical PINs handy.</li>
              <li>• <strong>Report moves within 1 week</strong> to Skatteverket; save your bank’s 24/7 <em>spärrnummer</em>; never approve BankID for unsolicited calls or texts.</li>
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 space-y-6">
            <ProgressChecklist
              storageKey="personnummer-id-setup"
              heading="Personnummer & ID checklist"
              subtitle="Progress is saved automatically in your browser."
              items={personnummerChecklist}
            />
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <HelpCircle size={16} className="text-blue-700" /> Common Questions
              </h3>
              <dl className="space-y-3 text-xs">
                {faqs.map((item) => (
                  <div key={item.q}>
                    <dt className="font-bold text-slate-900">{item.q}</dt>
                    <dd className="text-slate-600 mt-0.5 leading-relaxed">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-950 text-sm">
                <AlertTriangle size={17} /> Protected Identity Note
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                If you have protected personal data (<em>skyddade personuppgifter</em>), contact your protection officer before applying for an ID card.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5">
              <h3 className="font-bold text-slate-900 text-sm">Sources &amp; Further Reading</h3>
              <ul className="space-y-2 text-xs">
                {sources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 hover:underline"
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
  );
}
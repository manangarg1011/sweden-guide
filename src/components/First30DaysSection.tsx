'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Landmark,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import StageTimeline, { type TimelinePhase } from '@/components/StageTimeline';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';
import CollapsibleSection from '@/components/CollapsibleSection';

type ChainStepId = 'housing' | 'personnummer' | 'id-card' | 'bank-bankid' | 'everyday';

interface First30DaysSectionProps {
  showFullGuideLink?: boolean;
  compact?: boolean;
}

const chainSteps: Record<
  ChainStepId,
  {
    label: string;
    badge: string;
    title: string;
    summary: string;
    keyPoints: string[];
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  housing: {
    label: 'Housing & Address',
    badge: 'Chain Link 01 · Foundation',
    title: 'Housing & mail: the foundation everything sits on',
    summary:
      'On paper, housing looks like a separate chore. In real life, it is often what unlocks everything else. Most newcomers start with a second-hand sublet (andrahand) or temporary housing while learning how local housing queues (bostadskö) work for long-term first-hand contracts (förstahand).',
    keyPoints: [
      'Can I register at this address? Before signing a lease, ask whether you are allowed to register in the Population Register at that address.',
      'Is my name on the mailbox? Swedes rely heavily on physical post during your first weeks. Official letters from Skatteverket and Migrationsverket can bounce without your name or a proper c/o address.',
      'Expect paper first, digital later: Once you have BankID, set up Kivra (or another digital mailbox) so government mail arrives safely on your phone even if you move.',
    ],
    authorityLabel: 'Skatteverket — Population Registration (Folkbokföring)',
    authorityUrl:
      'https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.4.12815e4f14a62bc048f4edc.html',
  },
  personnummer: {
    label: 'Personnummer',
    badge: 'Chain Link 02 · Identity Number',
    title: 'Understand which number you need',
    summary:
      'Almost everything in Sweden comes down to one simple chain of steps, where each step unlocks the next. Your stay duration determines whether you need a personal identity number or a coordination number.',
    keyPoints: [
      'Personnummer (personal identity number): If you will live in Sweden for a year or more, you should be listed in the Swedish Population Register (folkbokföring) and receive a personnummer that stays with you for life.',
      'Samordningsnummer (coordination number): If you are staying or working in Sweden for less than a year, you are not registered in the Population Register and can apply for a coordination number instead.',
      'Book an in-person ID check early and keep your physical mailbox monitored for your confirmation letter.',
    ],
    authorityLabel: 'Skatteverket — Moving to Sweden',
    authorityUrl:
      'https://www.skatteverket.se/servicelankar/otherlanguages/inenglish.4.12815e4f14a62bc048f4edc.html',
  },
  'id-card': {
    label: 'Swedish ID Card',
    badge: 'Chain Link 03 · Physical ID',
    title: 'Booking & collecting your Swedish ID card',
    summary:
      'Once your registration is moving forward, you can book your Swedish ID card (identitetskort) appointment via Polisen (114 14 for non-emergency police and booking inquiries).',
    keyPoints: [
      'Use 114 14 for non-emergency police inquiries and ID card booking guidance.',
      'Bring valid identification and supporting registration documents to your appointment.',
      'Your physical ID card bridges official verification ahead of full banking setup.',
    ],
    authorityLabel: 'Polisen — ID Card Information',
    authorityUrl: 'https://polisen.se/en/',
  },
  'bank-bankid': {
    label: 'Bank Account & BankID',
    badge: 'Chain Link 04 · Digital Key',
    title: 'Unlocking banking, Swish & Kivra',
    summary:
      'With your registration and ID in place, you can open a Swedish bank account, activate Mobile BankID, and switch from paper mail to digital delivery.',
    keyPoints: [
      'Set up Kivra (or another digital mailbox) once BankID is active so government mail follows you even if you move.',
      'Keep backup payment methods accessible until local cards and Swish are active.',
    ],
    authorityLabel: 'BankID — Official Information',
    authorityUrl: 'https://www.bankid.com/en/',
  },
  everyday: {
    label: 'Tax, Healthcare & Everyday Life',
    badge: 'Chain Link 05 · Settling In',
    title: 'Tax, healthcare & everyday routines',
    summary:
      'After the core chain is in motion, coordinate tax records, local healthcare access (1177), and daily transit/mailbox routines.',
    keyPoints: [
      'Keep 112 (emergencies), 1177 (24/7 medical advice), and 114 14 (non-emergency police) saved in your phone.',
      'Confirm employer tax registration and digital mail routing.',
    ],
    authorityLabel: '1177 — Healthcare Guide',
    authorityUrl: 'https://www.1177.se/en/',
  },
};

const emergencyNumbers = [
  {
    code: '112',
    label: 'Emergencies',
    detail: 'Fire, serious injury, or a crime in progress.',
  },
  {
    code: '1177',
    label: 'Medical advice',
    detail: 'Day and night, for advice when you are ill and it is not an emergency.',
  },
  {
    code: '114 14',
    label: 'Non-emergency police',
    detail: 'To reach the police when it is not an emergency. You also use this number to book your Swedish ID card.',
  },
];

const timelinePhases: TimelinePhase[] = [
  {
    phase: 'Days 1 to 7',
    title: 'Get on the map',
    items: [
      'Housing & mail: verify whether you can register at your address (andrahand vs. bostadskö / förstahand) and ensure your name is on the mailbox or c/o line.',
      'Understand which number you need: personnummer (1+ year, folkbokföring) vs. samordningsnummer (under 1 year).',
      'Save 112, 1177, and 114 14, and expect physical post before digital mail.',
    ],
  },
  {
    phase: 'Days 8 to 20',
    title: 'ID verification & registration follow-up',
    items: [
      'Complete Skatteverket and ID card steps using your registered address.',
      'Track incoming letters from Skatteverket and Migrationsverket so nothing bounces.',
    ],
  },
  {
    phase: 'Days 21 to 30',
    title: 'Banking, BankID & digital mailbox',
    items: [
      'Progress your bank account and Mobile BankID setup.',
      'Activate Kivra (or another digital mailbox) so government mail arrives on your phone even if you move.',
    ],
  },
];

const first30DaysChecklist: ChecklistItem[] = [
  {
    id: 'emergency-numbers',
    label: 'Save 112, 1177, and 114 14 in your contacts',
    note: 'Emergencies (112), 24/7 medical advice (1177), and non-emergency police / ID card booking (114 14).',
  },
  {
    id: 'register-check',
    label: 'Confirm address registration eligibility & mailbox name / c/o',
    note: 'Prevents official letters from Skatteverket and Migrationsverket from bouncing.',
  },
  {
    id: 'number-path',
    label: 'Confirm personnummer vs. samordningsnummer path',
    note: 'Folkbokföring applies for 1+ year stays; coordination number for shorter stays.',
  },
  {
    id: 'id-card-booking',
    label: 'Book Swedish ID card appointment (114 14 / Polisen)',
    note: 'Prepares your physical ID for banking and everyday verification.',
  },
  {
    id: 'kivra-setup',
    label: 'Activate BankID & Kivra digital mailbox',
    note: 'Transitions from paper first to digital mail that stays with you if you move.',
  },
];

const chainOrder: ChainStepId[] = [
  'housing',
  'personnummer',
  'id-card',
  'bank-bankid',
  'everyday',
];

const chainTabOptions: readonly TabOption<ChainStepId>[] = chainOrder.map(
  (stepId, index) => ({
    value: stepId,
    label: `${index + 1}. ${chainSteps[stepId].label}`,
  })
);

export default function First30DaysSection({
  showFullGuideLink = true,
  compact = false,
}: First30DaysSectionProps) {
  const [activeChainStep, setActiveChainStep] = useState<ChainStepId>('housing');
  const currentStep = chainSteps[activeChainStep];

  return (
    <section
      id="first-30-days"
      aria-labelledby="first-30-days-heading"
      className={compact ? 'space-y-6' : 'space-y-8'}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest">
            Stage 02 · Arrival
          </p>
          <h2 id="first-30-days-heading" className="text-3xl font-bold text-slate-900">
            First 30 Days in Sweden
          </h2>
          <p className="text-slate-600 leading-relaxed">
            A practical, step-by-step guide for newcomers moving anywhere in Sweden. You have landed, the bags are in the hallway, and almost everything comes down to one simple chain of steps.
          </p>
        </div>
        {showFullGuideLink && (
          <Link
            href="/topics/first-30-days"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline self-start md:self-auto"
          >
            Open full guide <ArrowRight size={16} />
          </Link>
        )}
      </div>

      <div className="space-y-6">
        {/* 1. Chain Banner + Emergency Numbers + Interactive Selector */}
        <CollapsibleSection
          eyebrow="The chain of steps"
          title="Emergency numbers & interactive setup sequence"
          summary="112, 1177, 114 14 plus step-by-step guidance from housing to BankID."
          defaultOpen
        >
          <div className="space-y-8">
            <div className="border-l-4 border-[#f7ce55] bg-[#fffbeb] rounded-r-2xl p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                The Swedish Chain of Steps
              </p>
              <p className="text-sm md:text-base font-medium text-slate-800">
                Housing &amp; Address → Personnummer → Swedish ID Card → Bank Account &amp; BankID → Tax, Healthcare &amp; Everyday Life
              </p>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                  Before you start
                </p>
                <h3 className="text-2xl font-bold">Three numbers to save</h3>
              </div>
              <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                <PhoneCall size={16} className="text-blue-700" />
                Keep these handy from day one
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {emergencyNumbers.map((item) => (
                <div
                  key={item.code}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-1.5"
                >
                  <div className="text-lg font-bold text-[#102b4c]">
                    {item.code} — {item.label}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-6">
              <TabSwitcher
                ariaLabel="Swedish setup chain steps"
                variant="pill"
                options={chainTabOptions}
                value={activeChainStep}
                onChange={setActiveChainStep}
              />

              <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-4">
                  <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                    {currentStep.badge}
                  </span>
                  <h4 className="text-xl font-bold">{currentStep.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{currentStep.summary}</p>
                  <ul className="space-y-3 pt-2">
                    {currentStep.keyPoints.map((point, idx) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs grid place-items-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
                  <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                    <Landmark size={18} /> Official Swedish Source
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Registration rules and requirements can change. Confirm current details directly with the responsible Swedish authority.
                  </p>
                  <a
                    href={currentStep.authorityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
                  >
                    {currentStep.authorityLabel} <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* 2. Month-one milestones timeline */}
        <CollapsibleSection
          eyebrow="Month-one pacing"
          title="Days 1 to 30: Get on the map & registration milestones"
          summary="Phased checkpoints across week one, ID verification, and banking."
        >
          <StageTimeline
            heading="Days 1 to 7: Get on the map (and month-one milestones)"
            phases={timelinePhases}
          />
        </CollapsibleSection>

        {/* 3. Action checklist & mailbox rule */}
        <CollapsibleSection
          eyebrow="Action plan"
          title="First 30 days checklist & mailbox rule"
          summary="Track your core registration tasks and avoid bounced government post."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="First 30 days action checklist"
                subtitle="Tick off each link in the chain as you complete it."
                items={first30DaysChecklist}
                defaultCheckedIds={['emergency-numbers']}
              />
            </div>

            <div className="lg:col-span-2 bg-[#102b4c] text-white rounded-3xl p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f7ce55]">
                <Sparkles size={15} /> Mailbox &amp; post rule
              </div>
              <h4 className="text-xl font-bold">Expect paper first, digital later</h4>
              <p className="text-sm text-blue-100 leading-relaxed">
                If your name is not on the door or mailbox—or you are staying with friends without a proper <em>c/o</em> address—official letters from Skatteverket and Migrationsverket can bounce. Once BankID is active, move to Kivra.
              </p>
            </div>
          </div>
        </CollapsibleSection>
      </div>
    </section>
  );
}
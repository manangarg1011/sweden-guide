'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  Clock,
  CreditCard,
  ExternalLink,
  FileCheck2,
  Globe,
  MailCheck,
  PiggyBank,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';
import MockPayslip from '@/components/MockPayslip';
import AkassaCalculator from '@/components/AkassaCalculator';
import IskTaxCalculator from '@/components/IskTaxCalculator';

type BankTrack = 'traditional' | 'challenger';
type ContractType = 'permanent' | 'probation' | 'fixed-term';

const STORAGE_KEYS = {
  bankTrack: 'work-and-money:bank-track',
  contractType: 'work-and-money:contract-type',
  sourceQuery: 'work-and-money:source-query',
} as const;

const BANK_TRACK_SET = new Set<BankTrack>(['traditional', 'challenger']);
const CONTRACT_TYPE_SET = new Set<ContractType>(['permanent', 'probation', 'fixed-term']);

const bankTabOptions: readonly TabOption<BankTrack>[] = [
  { value: 'traditional', label: 'Traditional Full-Service Banks' },
  { value: 'challenger', label: 'Digital & Challenger Banks' },
];

const contractTabOptions: readonly TabOption<ContractType>[] = [
  { value: 'permanent', label: 'Permanent (Tillsvidare)' },
  { value: 'probation', label: 'Probation (Provanställning)' },
  { value: 'fixed-term', label: 'Fixed-Term & Hourly' },
];

const traditionalBanks = [
  {
    name: 'Swedbank',
    note: 'One of the largest retail banks with a wide network of local savings banks (Sparbanker) across the country.',
  },
  {
    name: 'SEB (Skandinaviska Enskilda Banken)',
    note: 'Very popular with expats and corporate employees; known for strong digital tools and English-speaking support.',
  },
  {
    name: 'Handelsbanken',
    note: 'Unique for its decentralized model—each local branch makes its own decisions, giving it a personal touch.',
  },
  {
    name: 'Nordea',
    note: 'A Nordic powerhouse with a strong online presence and extensive everyday banking services.',
  },
  {
    name: 'Länsförsäkringar Bank',
    note: 'Combines everyday banking with insurance and pensions, widely trusted locally.',
  },
  {
    name: 'Skandia',
    note: 'Traditionally known for pensions and insurance, offering competitive everyday banking and mortgage options.',
  },
  {
    name: 'ICA Banken',
    note: 'Run by Sweden’s largest grocery chain, ICA—convenient if you want to pair everyday banking with grocery rewards.',
  },
];

const challengerBanks = [
  {
    name: 'Revolut / N26 / Lunar',
    note: 'Popular among newcomers while they are waiting for their Swedish personal identity number (personnummer). They allow you to hold money, pay by card, and avoid immediate friction, though they do not issue Swedish BankID or connect directly to Swish.',
  },
];

const payslipTerms = [
  {
    term: 'Bruttolön',
    label: 'Gross Salary',
    detail: 'Your total earned salary before taxes are deducted. When you sign a job contract in Sweden, the salary figure listed is almost always your bruttolön.',
  },
  {
    term: 'Nettolön',
    label: 'Net Salary / Take-Home Pay',
    detail: 'The actual amount that lands in your bank account after taxes and any deductions have been taken out.',
  },
  {
    term: 'Preliminärskatt',
    label: 'Preliminary Tax',
    detail: 'The income tax your employer automatically deducts and sends to Skatteverket on your behalf every month, based on the tax table for your municipality.',
  },
  {
    term: 'Semesterdagar',
    label: 'Vacation Days',
    detail: 'Most employees in Sweden are entitled to at least 25 paid vacation days per year. Tracks paid (betalda), unpaid (obetalda), and saved (sparade) days.',
  },
  {
    term: 'Semesterersättning / Semestertillägg',
    label: 'Vacation Pay / Supplement',
    detail: 'When you take paid vacation or if you work an hourly/temporary contract, you receive extra vacation pay on top of your regular salary.',
  },
  {
    term: 'Karensavdrag / Sjuklön',
    label: 'Sick Pay Deductions',
    detail: 'Shows your unpaid qualifying deduction (karensavdrag) on the first day of illness, followed by sick pay (sjuklön) for the remaining days covered by your employer.',
  },
];

const contractDetails: Record<
  ContractType,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    tip: string;
  }
> = {
  permanent: {
    badge: 'Gold Standard · Fast anställning',
    title: 'Permanent Contract (Tillsvidareanställning)',
    summary:
      'Often referred to informally as a fast anställning, it has no end date—the job continues until either you choose to resign or the employer terminates it for legally valid reasons (such as redundancy).',
    points: [
      'Gives you the strongest job security under Swedish law and makes life noticeably easier outside of work, especially when landlords or mortgage lenders review your application.',
      'You cannot simply stop showing up with two weeks’ notice: permanent contracts carry a formal notice period (uppsägningstid), typically 1 to 3 months depending on how long you have worked there and whether your workplace has a collective agreement (kollektivavtal).',
    ],
    tip: 'Always submit your resignation in writing so the start date of your notice period is clearly documented.',
  },
  probation: {
    badge: 'Max 6 Months · Standard Practice',
    title: 'Probationary Employment (Provanställning)',
    summary:
      'Completely standard practice across Swedish companies—even for senior roles. It lasts at most 6 months and automatically converts into a permanent contract (tillsvidareanställning) without signing anything new if neither side ends it.',
    points: [
      'During probation, both sides have much more flexibility: either you or your employer can end the employment at any time without needing to give a formal legal reason.',
      'Under Swedish law, the employer must notify you at least 14 days in advance if they decide not to continue (though collective agreements may adjust this).',
    ],
    tip: 'Even during provanställning, you still earn your salary, vacation days, pension contributions, and sick pay just like a permanent employee.',
  },
  'fixed-term': {
    badge: 'Temporary · Project / Cover / Hourly',
    title: 'Fixed-Term & Hourly Contracts (Visstidsanställning / Timanställning)',
    summary:
      'Used when a job has a set end date or covers temporary demand across projects, seasonal roles, leave cover, or per-hour shifts.',
    points: [
      'Special Fixed-Term (Särskild visstidsanställning): Under current Swedish labor rules, working on this contract type for more than 12 months (continuously or spread across a 5-year period) with the same employer automatically converts into a permanent contract.',
      'Substitute / Cover (Vikariat): Common when someone goes on parental leave (föräldraledighet) or long-term sick leave; you step into their role for a set period until they return.',
      'Hourly / On-Call Work (Timanställning / Behovsanställning): Called in per shift or hour as needed and paid only for hours worked. Confirm whether vacation pay (semesterersättning) is paid on top of every paycheck or saved separately.',
    ],
    tip: 'Always get a written employment contract (anställningsavtal) before your first day and check three things: contract type, collective agreement (kollektivavtal), and notice period (uppsägningstid).',
  },
};

const setupChecklist: ChecklistItem[] = [
  {
    id: 'bank-account',
    label: 'Open a Swedish full-service bank account',
    note: 'Bring passport, residence permit card (if applicable), Swedish ID card / Skatteverket proof, and employment or enrollment proof. A personnummer is faster than a samordningsnummer.',
  },
  {
    id: 'bankid-device',
    label: 'Activate Mobile BankID & store your bankdosa safely at home',
    note: 'Keep the card reader, PIN token, or QR scanner in a safe drawer to recover BankID if you lose or replace your phone.',
  },
  {
    id: 'swish-kivra',
    label: 'Connect Swish to your phone number & activate Kivra',
    note: 'Receive government mail, bills, loyalty receipts, and payslips digitally—and link loyalty apps like ICA, Coop, or IKEA.',
  },
  {
    id: 'akassa-union',
    label: 'Join an A-kassa (and optionally a trade union / facket) on day one',
    note: '12 consecutive months of A-kassa membership unlocks the highest 80% benefit rate (capped at SEK 34,000/month before tax); unions can add inkomstförsäkring.',
  },
  {
    id: 'autogiro-efaktura',
    label: 'Set up Autogiro or e-Faktura for recurring bills & keep hemförsäkring active',
    note: 'Prevents missed due dates, inkasso notices, and betalningsanmärkning records; add bostadsrättstillägg if buying an apartment.',
  },
];

const officialSources = [
  {
    group: 'Digital ID, Banking & Daily Payments',
    links: [
      ['BankID (Official Info & How to Get It)', 'https://www.bankid.com/en/individuals/get-bankid'],
      [
        'Polisen — SverigeID (State e-ID)',
        'https://polisen.se/tjanster-tillstand/pass-och-nationellt-id-kort/statlig-e-legitimation-sverigeid-support/',
      ],
      ['Freja eID (Alternative Digital ID)', 'https://frejaeid.com/en/home'],
      ['Swish (Official Site)', 'https://www.swish.nu/'],
      ['Klarna Sweden', 'https://www.klarna.com/se/en/'],
      ['Kivra (Digital Mailbox)', 'https://kivra.se/en/private'],
      ['Bankomat (ATM & Cash Deposits)', 'https://www.bankomat.se/'],
    ],
  },
  {
    group: 'International Transfers & Investing',
    links: [
      ['Wise (International Money Transfers)', 'https://wise.com/gb/send-money/'],
      ['Remitly (International Money Transfers)', 'https://www.remitly.com/'],
      ['Avanza (ISK & Investing Overview)', 'https://www.avanza.se/'],
      ['Nordnet (Investing & Savings)', 'https://www.nordnet.se/'],
    ],
  },
  {
    group: 'Taxes, Credit Records & Pensions',
    links: [
      [
        'Skatteverket (Declaring Taxes & ISK)',
        'https://www.skatteverket.se/privat/skatter/vardepapper/investeringssparkontoisk.4.5fc8c94513259a4ba1d800037851.html',
      ],
      ['Kronofogden (Betalningsanmärkning)', 'https://kronofogden.se/'],
      ['Pensionsmyndigheten (Swedish Pensions Agency)', 'https://www.pensionsmyndigheten.se/'],
    ],
  },
  {
    group: 'Work, A-kassa, Contracts & Protections',
    links: [
      ['Sveriges a-kassor (Unemployment Benefits & Current Rules)', 'https://www.sverigesakassor.se/'],
      ['Fackförbundet ST (Anställningsformer)', 'https://st.org/'],
      ['Revea (Summary of Sweden’s Employment Protection Act / LAS)', 'https://revea.se/'],
      ['Konsumenternas (Home Insurance Guide)', 'https://www.konsumenternas.se/'],
      ['Polisen (Protect Yourself Against Fraud)', 'https://polisen.se/en/'],
    ],
  },
];

function readStoredValue<T extends string>(
  key: string,
  allowed: ReadonlySet<T>,
  fallback: T
): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw && allowed.has(raw as T)) {
      return raw as T;
    }
  } catch {
    // Ignore storage access errors (private browsing, restricted frames)
  }
  return fallback;
}

export function WorkAndMoneyClient() {
  const [bankTrack, setBankTrack] = useState<BankTrack>('traditional');
  const [contractType, setContractType] = useState<ContractType>('permanent');
  const [sourceQuery, setSourceQuery] = useState('');

  useEffect(() => {
    setBankTrack(readStoredValue(STORAGE_KEYS.bankTrack, BANK_TRACK_SET, 'traditional'));
    setContractType(
      readStoredValue(STORAGE_KEYS.contractType, CONTRACT_TYPE_SET, 'permanent')
    );
    try {
      const savedQuery = window.localStorage.getItem(STORAGE_KEYS.sourceQuery);
      if (savedQuery) setSourceQuery(savedQuery);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bankTrack, bankTrack);
    } catch {
      // Ignore storage access errors
    }
  }, [bankTrack]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contractType, contractType);
    } catch {
      // Ignore storage access errors
    }
  }, [contractType]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.sourceQuery, sourceQuery);
    } catch {
      // Ignore storage access errors
    }
  }, [sourceQuery]);

  const activeContract = contractDetails[contractType];

  const filteredSources = useMemo(() => {
    const q = sourceQuery.trim().toLowerCase();
    if (!q) return officialSources;
    return officialSources
      .map((g) => ({
        group: g.group,
        links: g.links.filter(
          ([label]) => label.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.links.length > 0);
  }, [sourceQuery]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Work & money"
        badgeIcon={<BriefcaseBusiness size={15} />}
        badgeText="Topic Guide · Work & Money"
        title="Work & Money in Sweden"
        description="Moving to a new country or making sense of everyday life often starts with how money works there. Here is your complete awareness guide to Swedish banking, digital identity, payments, taxes, investing, payslips, unions, A-kassa, pensions, contracts, and protections."
      />

      <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <CollapsibleSection
          eyebrow="Banking basics"
          title="1. Banks in Sweden: Where to Open Your Account"
          summary="Compare traditional full-service banks and digital challenger banks."
          defaultOpen
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">
              Sweden has a well-regulated, cashless banking ecosystem. Choose a path to compare:
            </p>
            <TabSwitcher
              ariaLabel="Swedish banking options"
              variant="pill"
              options={bankTabOptions}
              value={bankTrack}
              onChange={setBankTrack}
              className="self-start"
            />
          </div>

          <div className="mt-6 space-y-6">
            {bankTrack === 'traditional' ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {traditionalBanks.map((bank) => (
                  <div
                    key={bank.name}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Building2 size={16} className="text-blue-700" />
                      {bank.name}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{bank.note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-2">
                <div className="font-bold text-slate-900">{challengerBanks[0].name}</div>
                <p className="text-sm text-slate-700 leading-relaxed">{challengerBanks[0].note}</p>
              </div>
            )}

            <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-4 text-sm text-slate-700">
              <strong className="text-blue-900">Our Tip:</strong> To open a full Swedish bank account, bring your passport, residence permit card (if applicable), Swedish ID card (or proof of registration with Skatteverket), and an employment contract or proof of enrollment. Having a <em>personnummer</em> makes the process significantly faster than using a coordination number (<em>samordningsnummer</em>).
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Digital identity"
          title="2. BankID, SverigeID, Freja eID & Your Card Reader (Bankdosa)"
          summary="Your digital passport in Sweden, 2027 state e-ID rollout, and physical recovery tokens."
        >
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                <Smartphone size={20} className="text-blue-700" /> BankID &amp; SverigeID
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Issued by your Swedish bank, BankID is an electronic ID app on your smartphone (or computer) used to prove who you are online:
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {[
                  'Logging into your bank account and paying bills',
                  'Signing apartment leases, job contracts, and phone plans',
                  'Booking doctor’s appointments (1177.se) and accessing healthcare',
                  'Declaring taxes with Skatteverket & picking up parcels at delivery points',
                  'Logging into public services like Försäkringskassan and Arbetsförmedlingen',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-xs text-slate-700 space-y-1">
                <div className="font-bold text-blue-950">2027 Rollout — SverigeID</div>
                <p>
                  Polisen’s <strong>SverigeID</strong> (launched December 2026 as a Level 4 state e-ID tied to a physical ID card, starting on Police <em>Mina sidor</em>) continues expanding across agencies in <strong>2027</strong>. It complements rather than replaces BankID for banking and Swish.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                <strong className="text-slate-900">What about Freja eID?</strong> <strong>Freja eID+</strong> is a government-approved digital ID you can get using a passport and an in-person verification check at participating agents (like ATG stores). It is increasingly accepted across Swedish government agencies and pharmacies.
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-lg">
                <CreditCard size={20} className="text-blue-700" /> Card Reader / Security Token (Bankdosa / Kortläsare)
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Think of this pocket-sized device (often called a security token, digipass, <em>bankdosa</em>, or <em>kortläsare</em>) as your master key. Keep it in a safe drawer at home—some banks use a physical card reader, while others use a standalone PIN token or QR-code scanner:
              </p>
              <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside">
                <li><strong>Activate your first Mobile BankID</strong> on a new smartphone.</li>
                <li><strong>Recover access</strong> if you lose your phone, break it, or get locked out—letting you log into online banking on a computer and issue a new Mobile BankID without booking a branch visit.</li>
                <li><strong>High-security approvals</strong> such as large transfers or changing critical security settings.</li>
              </ol>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Daily money"
          title="3. Swish, Klarna, Kivra, Autogiro & Bankomat"
          summary="Instant transfers, buy-now-pay-later caution, digital mail, card charges, and cashless norms."
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900">Swish (Instant Payments)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Developed by major Swedish banks, Swish connects your bank account to your Swedish mobile number. Split bills, buy second-hand on Blocket or Facebook Marketplace, or pay cafés, markets, food trucks, and webshops 24/7 with BankID approval.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900">Klarna (Checkout Standard)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Founded in Stockholm, Klarna offers Pay Now, Pay in 30 Days, or monthly financing (Slice it). Track invoices in the app—missed due dates can trigger reminder fees, <em>inkasso</em>, and a <em>betalningsanmärkning</em>.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                <MailCheck size={16} className="text-blue-700" /> Kivra (Digital Mailbox)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Free digital mailbox tied to your personnummer &amp; BankID. Receives government mail (Skatteverket, Transport Agency, Försäkringskassan), bills, digital receipts (ICA, Coop, IKEA), payslips (<em>lönespecifikation</em>), and clinic/vaccination records.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900">Autogiro &amp; e-Faktura</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Autogiro</strong> automatically pulls recurring bills on the due date (keep funds ready on payday). <strong>e-Faktura</strong> delivers pre-filled bills inside your bank app for BankID approval. Paper or Kivra OCR bills can also be paid by scanning their QR code or barcode.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900">Bankomat &amp; Cash</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Many venues are <em>Kontantfri</em> (cash-free) or <em>Endast kort / Swish</em>. Use blue Bankomat ATMs to withdraw SEK or machines marked <em>Insättning</em> to deposit banknotes back into your account (branches rarely handle cash over the counter).
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5 space-y-2">
              <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                <Globe size={16} className="text-blue-700" /> Card Charges &amp; DCC
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Foreign spend and ATMs/cash advances can trigger markups or fees; most traditional banks bundle debit, online banking, BankID, and Swish into one package. Abroad, <strong>always choose local currency</strong> instead of Dynamic Currency Conversion (DCC) to SEK.
              </p>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Transfers & wealth"
          title="4. International Transfers & Investing (ISK)"
          summary="Wise, Remitly, Avanza, Nordnet, robo-advisors, and the SEK 300,000 ISK tax-free limit."
          keepMounted
        >
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Globe size={18} className="text-blue-700" /> Sending Money Abroad
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li><strong>Wise (formerly TransferWise):</strong> Transparent mid-market exchange rate and clear fees for bank-to-bank transfers across Europe, Asia, North America, and beyond.</li>
                  <li><strong>Remitly:</strong> Fast transfers to South Asia, Africa, Middle East, and Latin America (bank, mobile wallet, or cash pickup).</li>
                  <li><strong>Others:</strong> Revolut (multi-currency, weekday conversions), Paysend (fast card-to-card transfers), and Western Union (cash pickup at agents).</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp size={18} className="text-blue-700" /> Investing &amp; ISK (2027 Rules)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Popular platforms include <strong>Avanza</strong>, <strong>Nordnet</strong>, automated robo-advisors like <strong>Lysa / Opti</strong>, and your regular bank (Swedbank, SEB, Handelsbanken, Nordea).
                </p>
                <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-xs text-slate-700 space-y-1.5">
                  <div className="font-bold text-blue-900">ISK (Investeringssparkonto) — Skatteverket 2027 Rules</div>
                  <p>
                    No per-trade capital gains tracking—tax is computed automatically on your annual return. The first <strong>SEK 300,000</strong> in combined ISK/KF/PEPP savings per person is tax-free; capital above that has an effective tax of <strong>1.164%</strong> for income year 2027. <em>(U.S. citizens should check specific tax reporting rules before opening an ISK.)</em>
                  </p>
                </div>
              </div>
            </div>

            <div data-persist-key="work-and-money:isk-calculator">
              <IskTaxCalculator />
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Income & taxes"
          title="5. Reading a Payslip, Tax Declarations & Credit Records"
          summary="Interactive lönespecifikation, payslip terms, annual Skatteverket return, refunds, and credit checks."
          keepMounted
        >
          <div className="space-y-6">
            <div data-persist-key="work-and-money:mock-payslip">
              <MockPayslip />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Key Payslip Terms (Lönespecifikation)
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {payslipTerms.map((item) => (
                  <div key={item.term} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                    <div className="font-bold text-sm text-slate-900">{item.term}</div>
                    <div className="text-xs font-semibold text-blue-700 mb-1">{item.label}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-3">
                <strong>Our Tip:</strong> Check that the right tax column is used on your first payslip and keep payslips saved (often via Kivra)—banks and landlords frequently ask for the last 3 months.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
                <h3 className="font-bold text-slate-900">Annual Tax Return (Deklaration)</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Employers and banks report monthly to Skatteverket. Your pre-filled <em>Inkomstdeklaration 1</em> arrives in Kivra in early March (or by post mid-March to mid-April). Approve digitally with BankID or SMS in under 2 minutes, or add deductions (e.g., long commutes or moving for work). Digital approval with no changes by late March typically brings refunds (<em>skatteåterbäring</em>) in April; filing by early May pays out in June (residual tax is <em>kvarskatt</em>).
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 space-y-3">
                <h3 className="font-bold text-amber-950 flex items-center gap-2">
                  <AlertTriangle size={18} /> Credit Checks (UC) &amp; Betalningsanmärkning
                </h3>
                <p className="text-sm text-amber-950/90 leading-relaxed">
                  Sweden uses credit inquiries (<em>kreditupplysning</em>)—most commonly <strong>UC</strong>, Creditsafe, or Bisnode—reviewing declared income, loans/limits, and recent inquiries. A <strong>betalningsanmärkning</strong> (registered by Kronofogden after ignored <em>inkasso</em> notices) stays for <strong>3 years</strong> for individuals and makes renting, phone plans, or mortgages very difficult. Update <em>folkbokföring</em> and use Kivra when moving.
                </p>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Safety net"
          title="6. Unions (Facket), A-kassa & Pensions"
          summary="Current income-based A-kassa rules, interactive estimator, and the three-pillar pension system."
          keepMounted
        >
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900">Unions (Facket) &amp; A-kassa</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <strong>Facket</strong> (e.g., Unionen, Sveriges Ingenjörer, Kommunal) negotiates <em>kollektivavtal</em>, offers legal advice, helps with salary negotiations, and can include <em>inkomstförsäkring</em> to bridge pay above the A-kassa cap.
                </p>
                <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-xs text-slate-700 space-y-2">
                  <div className="font-bold text-blue-900">A-kassa Rules (2027 Baseline)</div>
                  <ul className="space-y-1.5 list-disc list-inside">
                    <li><strong>Main income rule:</strong> At least <strong>SEK 120,000</strong> earned in the past 12 months, including at least <strong>SEK 11,000/month</strong> in 4+ months (100, 200, or 300 benefit days).</li>
                    <li><strong>Alternative rule:</strong> 4 consecutive months at SEK 11,000+ gives 66 benefit days.</li>
                    <li><strong>Benefit rate (capped at SEK 34,000/month):</strong> <strong>80%</strong> after 12+ months of membership (max <strong>SEK 27,200/mo</strong> before tax), <strong>60%</strong> after 6+ months, or <strong>50%</strong> if joining after losing a job.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <PiggyBank size={18} className="text-blue-700" /> Three-Pillar Pension System
                </h3>
                <ol className="space-y-3 text-sm text-slate-700 list-decimal list-inside">
                  <li><strong>State Pension (Allmän pension):</strong> Funded automatically through taxes; track at Pensionsmyndigheten.se with BankID. Includes <em>Premiepension (PPM)</em> (default fund: AP7 Såfa).</li>
                  <li><strong>Occupational Pension (Tjänstepension):</strong> Employer-funded retirement savings on top of salary—common under <em>kollektivavtal</em> and worth asking about in interviews.</li>
                  <li><strong>Private Savings (Privat sparande):</strong> Optional extra index funds or savings via ISK on Avanza, Nordnet, or your regular bank.</li>
                </ol>
              </div>
            </div>

            <div data-persist-key="work-and-money:akassa-calculator">
              <AkassaCalculator />
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="The work essentials"
          title="7. Employment Contract Types, Perks & Sick Leave"
          summary="Permanent, probationary, fixed-term/hourly contracts, Friskvårdsbidrag, and VAB."
        >
          <TabSwitcher
            ariaLabel="Swedish employment contract types"
            variant="pill"
            options={contractTabOptions}
            value={contractType}
            onChange={setContractType}
            className="mb-6"
          />

          <div className="rounded-2xl border border-slate-200 p-6 space-y-4 mb-6">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              {activeContract.badge}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{activeContract.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeContract.summary}</p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {activeContract.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-sm text-slate-700">
              <strong className="text-blue-900">Our Tip:</strong> {activeContract.tip}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
              <div className="font-bold text-slate-900">Friskvårdsbidrag (Wellness Allowance)</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tax-free annual allowance offered by many employers for gyms, massage, yoga, running apps, or sports—use it before year-end or you lose it.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
              <div className="font-bold text-slate-900">VAB &amp; Sick Leave (Sjukanmälan)</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Notify your employer when sick (first day has a <em>karensavdrag</em> deduction; longer illnesses require a doctor’s note). <strong>VAB</strong> (<em>Vård av barn</em>) is paid leave via Försäkringskassan when caring for a sick child.
              </p>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Protections & action plan"
          title="8. Insurance, Notice Periods, Scam Awareness & Checklist"
          summary="Hemförsäkring, uppsägningstid, BankID fraud rules, and setup checklist."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="Work & Money setup checklist"
                subtitle="Tick off each step as you get established in Sweden."
                storageKey="work-and-money-setup-checklist"
                items={setupChecklist}
              />
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <ShieldAlert size={19} /> BankID Scam Awareness (Bedrägeri)
                </div>
                <ul className="space-y-2 text-xs text-amber-950 leading-relaxed">
                  <li>• <strong>Never</strong> open or approve BankID because someone called, texted, or emailed asking you to “verify your identity.”</li>
                  <li>• <strong>Never</strong> read out codes from your <em>bankdosa</em> or share screenshots of a BankID QR code.</li>
                  <li>• If in doubt, hang up, wait a minute, and call the official number on the back of your card or bank website.</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <ShieldCheck size={17} className="text-blue-700" /> Home Insurance (Hemförsäkring)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Practically mandatory for renting and often required before move-in. Covers theft, fire, water damage, liability, legal protection, and basic travel protection (typically first 45 days). If you buy a <em>bostadsrätt</em>, add <strong>bostadsrättstillägg</strong> for fixed fixtures like flooring, cabinets, and bathroom fittings.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Clock size={17} className="text-blue-700" /> Notice Periods (Uppsägningstid)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Typically 1 to 3 months rather than two weeks—depending on contract, tenure, and <em>kollektivavtal</em>. Employers expect this when negotiating start dates; always resign in writing.
                </p>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Helpful links"
          title="9. Official Sources & Tools"
          summary="Filterable directory of official Swedish banking, tax, pension, and labor resources."
        >
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-600">
                Search official agencies, banking tools, and guides:
              </p>
              <label className="relative block sm:w-72">
                <Search
                  size={15}
                  className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <input
                  type="search"
                  value={sourceQuery}
                  onChange={(e) => setSourceQuery(e.target.value)}
                  placeholder="Filter sources..."
                  aria-label="Filter official sources"
                  className="w-full rounded-full border border-slate-200 bg-slate-50 pl-9 pr-3.5 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {filteredSources.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-2.5"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {group.group}
                  </div>
                  <ul className="space-y-2 text-xs">
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-700 hover:underline"
                        >
                          {label} <ExternalLink size={12} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {filteredSources.length === 0 && (
              <p className="text-xs text-slate-500">
                No sources match &ldquo;{sourceQuery}&rdquo;.
              </p>
            )}
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter variant="subpage" />
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Landmark,
  PiggyBank,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type TaxTabKey = 'income' | 'expats' | 'everyday';
type IskTabKey = 'threshold' | 'formula' | 'watchouts';
type AkassaTabKey = 'eligibility' | 'payouts' | 'day-one';

const taxTabOptions: readonly TabOption<TaxTabKey>[] = [
  { value: 'income', label: 'Income Tax (2027)', icon: Receipt },
  { value: 'expats', label: 'Non-Residents & Expats', icon: FileCheck2 },
  { value: 'everyday', label: 'Everyday Taxes & Deductions', icon: Landmark },
];

const iskTabOptions: readonly TabOption<IskTabKey>[] = [
  { value: 'threshold', label: '300k Tax-Free Limit', icon: ShieldCheck },
  { value: 'formula', label: '2026 vs 2027 Calculation', icon: Calculator },
  { value: 'watchouts', label: 'Key Watch-Outs', icon: AlertTriangle },
];

const akassaTabOptions: readonly TabOption<AkassaTabKey>[] = [
  { value: 'eligibility', label: 'Eligibility Rules', icon: CheckCircle2 },
  { value: 'payouts', label: 'Payout Tiers & Duration', icon: PiggyBank },
  { value: 'day-one', label: 'First Day Without Work', icon: Briefcase },
];

const akassaPayoutRows = [
  {
    membership: '12+ months',
    rate: 'Up to 80%',
    maxMonthly: 'SEK 27,200',
  },
  {
    membership: '6–11 months',
    rate: 'Up to 60%',
    maxMonthly: 'SEK 20,400',
  },
  {
    membership: '0–5 months (or non-member via Alfa-kassan)',
    rate: 'Up to 50%',
    maxMonthly: 'SEK 17,000',
  },
] as const;

const readinessChecklist: ChecklistItem[] = [
  {
    id: 'skatteverket-deklaration',
    label: 'Verify tax withholding & annual deklaration readiness',
    note: 'Confirm your employer deducts preliminary tax properly and review your pre-filled return with Skatteverket each spring.',
  },
  {
    id: 'expat-tax-check',
    label: 'Check SINK or expert tax relief eligibility (if relocating)',
    note: 'If recruited from abroad, note the 3-month application window for expert tax relief or verify SINK residency rules.',
  },
  {
    id: 'isk-threshold-plan',
    label: 'Track combined ISK, KF & PEPP balance against SEK 300,000',
    note: 'Avoid moving existing depå holdings blindly into an ISK without checking K4 capital gains consequences.',
  },
  {
    id: 'akassa-join-early',
    label: 'Join an industry A-kassa as soon as you start working',
    note: 'Membership time does not accrue retroactively; 12+ months unlocks up to 80% (capped at SEK 34,000/month income).',
  },
  {
    id: 'union-inkomstforsakring',
    label: 'Evaluate fackförbund & inkomstförsäkring above SEK 34,000/mo',
    note: 'Helps bridge income above the A-kassa qualifying ceiling.',
  },
];

const officialSources = [
  {
    label: 'Swedish Tax Agency (Taxes, SINK & ISK) — skatteverket.se',
    url: 'https://www.skatteverket.se/',
  },
  {
    label: 'Skatteverket — Belopp och procent (Inkomstår 2027)',
    url: 'https://www.skatteverket.se/privat/skatter/beloppochprocent/2027',
  },
  {
    label: 'Find Your A-kassa — sverigesakassor.se',
    url: 'https://www.sverigesakassor.se/',
  },
  {
    label: 'Swedish Public Employment Service — arbetsformedlingen.se',
    url: 'https://arbetsformedlingen.se/',
  },
  {
    label: 'Non-Member Unemployment Fund (Alfa-kassan) — alfakassan.se',
    url: 'https://alfakassan.se/',
  },
];

export function TaxesIskAkassaClient() {
  const [activeTaxTab, setActiveTaxTab] = useState<TaxTabKey>('income');
  const [activeIskTab, setActiveIskTab] = useState<IskTabKey>('threshold');
  const [activeAkassaTab, setActiveAkassaTab] = useState<AkassaTabKey>('eligibility');

  return (
    <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to home
      </Link>

      {/* Section 1: Taxes */}
      <CollapsibleSection
        eyebrow="Income & everyday taxes"
        title="1. How Taxes Work in Sweden"
        summary="Skatteverket withholding, 2027 income brackets, expat/SINK rules, capital gains, deductions, VAT, and property fees."
        defaultOpen
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Sweden’s tax system is managed by the Swedish Tax Agency (<strong>Skatteverket</strong>), which also handles population registration and personal identity numbers (<em>personnummer</em>). If you are employed, your employer automatically deducts income tax from your monthly paycheck. Filing your annual tax return (<em>deklaration</em>) each spring is usually as simple as reviewing the pre-filled numbers online and clicking approve.
        </p>

        <TabSwitcher
          ariaLabel="Swedish tax categories"
          variant="pill"
          options={taxTabOptions}
          value={activeTaxTab}
          onChange={setActiveTaxTab}
          className="mb-6"
        />

        {activeTaxTab === 'income' && (
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              Income Tax · 2027 Baseline
            </span>
            <h3 className="text-xl font-bold text-slate-900">Municipal, State &amp; Work Credits</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Municipal Income Tax (Kommunalskatt):</strong> Everyone pays local municipal tax on employment and business income. Depending on where you live, the rate ranges from roughly 29% to 35% (baseline reference: 2026 national average of 32.38%; confirm your municipality’s 2027 rate with Skatteverket). Members of the Church of Sweden and other registered faith communities also pay a small church tax, and everyone pays a small burial fee (typically 1–2% combined).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>State Income Tax (Statlig inkomstskatt):</strong> For 2027, the 20% state tax threshold (<em>brytpunkt</em>) before basic allowance is <strong>SEK 678,000</strong> for taxpayers under age 67 at year-start (and SEK 778,800 for age 67+), paid only on the portion above that threshold (up from SEK 643,000 in the 2026 baseline).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Basic Allowance &amp; Work Tax Credit:</strong> For full-year residents under age 66, a tax-free basic allowance (previously cited as SEK 17,400 to SEK 45,600; higher allowances apply if over 66) is automatically deducted before tax is calculated. Employed residents also receive Sweden’s Earned Income Tax Credit (<em>Jobbskatteavdrag</em>), lowering the effective tax rate below headline figures.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeTaxTab === 'expats' && (
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              Cross-Border Rules · Verify Annual Thresholds
            </span>
            <h3 className="text-xl font-bold text-slate-900">Special Rules for Non-Residents &amp; Expats</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>SINK Tax (Non-Residents):</strong> If you work in Sweden temporarily with limited tax liability, you can apply for SINK—lowered from 22.5% to a flat <strong>20%</strong> income tax for payouts from 1 January 2027, with no deductions or annual tax return required.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Expert Tax Relief:</strong> Foreign specialists, executives, or key personnel recruited from abroad may qualify to have 25% of their gross salary exempted from tax. Baseline reference: in 2026, anyone meeting basic residency conditions with a monthly salary exceeding SEK 88,801 automatically qualified. You must apply within 3 months of starting work in Sweden.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeTaxTab === 'everyday' && (
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              Capital, Housing &amp; Consumption
            </span>
            <h3 className="text-xl font-bold text-slate-900">Other Everyday Taxes &amp; Common Deductions</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Capital Gains &amp; Interest Tax:</strong> Profits from standard investments, dividends, and bank interest are generally taxed at a flat 30%. Selling a private primary home taxes 22/30 of the profit at 30%—an effective rate of 22%.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Mortgage &amp; Interest Deductions:</strong> If loan interest exceeds capital income, you receive a 30% tax reduction on the deficit up to SEK 100,000 (and 21% above SEK 100,000).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>VAT (Moms):</strong> Standard sales tax is 25%, with reduced rates of 12% (restaurants, hotels) and 6% (books, newspapers, public transport, and food/groceries following the 1 April 2026 reduction).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Property Fee (Kommunal fastighetsavgift):</strong> For detached or semi-detached houses, the municipal fee is 0.75% of the tax assessment value, capped at <strong>SEK 10,824</strong> per year for 2027 (up from SEK 10,425 in 2026).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>No Inheritance, Gift, or Wealth Tax:</strong> Sweden does not charge inheritance tax, gift tax, or wealth tax.
                </span>
              </li>
            </ul>
          </div>
        )}
      </CollapsibleSection>

      {/* Section 2: ISK Basics */}
      <CollapsibleSection
        eyebrow="Investing account"
        title="2. ISK Basics (Investeringssparkonto)"
        summary="Standardized annual taxation, the SEK 300,000 tax-free threshold, 2027 1.164% effective rate, and depå transfer traps."
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          An <strong>ISK</strong> (Investment Savings Account) is Sweden’s most popular account for investing in stocks, mutual funds, and ETFs. Instead of tracking every trade and paying 30% tax on profits, you pay a small, automatic annual flat tax based on the total value of the account.
        </p>

        <TabSwitcher
          ariaLabel="ISK rules breakdown"
          variant="pill"
          options={iskTabOptions}
          value={activeIskTab}
          onChange={setActiveIskTab}
          className="mb-6"
        />

        {activeIskTab === 'threshold' && (
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              Tax-Free Threshold · 2026 &amp; 2027
            </span>
            <h3 className="text-xl font-bold text-slate-900">First SEK 300,000 Is Tax-Free</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Combined Allowance:</strong> Starting in income year 2026 and continuing in 2027, the first SEK 300,000 of combined savings across ISK accounts, endowment insurance (<em>kapitalförsäkring</em>), and PEPP pension products is tax-free (up from SEK 150,000 in 2025).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Applies Per Person:</strong> The SEK 300,000 limit is per individual—not per bank or account. Skatteverket applies the deduction automatically on your tax return.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeIskTab === 'formula' && (
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              Kapitalunderlag &amp; Schablonintäkt
            </span>
            <h3 className="text-xl font-bold text-slate-900">How the Tax Is Calculated Above SEK 300,000</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your bank calculates your capital base (<em>kapitalunderlag</em>) by adding the account value at the start of each quarter (Jan 1, Apr 1, Jul 1, Oct 1) plus all deposits and transfers during the year, then dividing by four. Skatteverket multiplies the excess above SEK 300,000 by the standardized rate (<em>schablonintäkt</em>)—the government borrowing rate on November 30 of the prior year plus 1 percentage point (minimum 1.25%)—and taxes that figure at 30%.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 p-4 bg-white">
                <div className="text-xs font-semibold text-slate-500">2026 Income Year</div>
                <div className="text-sm font-bold text-slate-900 mt-1">
                  3.55% schablonintäkt → 1.065% effective tax
                </div>
              </div>
              <div className="rounded-2xl border border-blue-200 p-4 bg-[#edf4fb]">
                <div className="text-xs font-semibold text-blue-900">2027 Income Year (Current)</div>
                <div className="text-sm font-bold text-blue-950 mt-1">
                  3.88% schablonintäkt → 1.164% effective tax
                </div>
              </div>
            </div>
          </div>
        )}

        {activeIskTab === 'watchouts' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 space-y-2.5 text-sm text-amber-950">
              <div className="font-bold flex items-center gap-2">
                <AlertTriangle size={18} className="text-amber-900" /> Key Things to Watch Out For
              </div>
              <p>
                <strong>You pay even in a down year:</strong> Because taxation tracks account value rather than realized gains, you still owe the flat annual tax if markets fall and cannot deduct account losses directly.
              </p>
              <p>
                <strong>Don’t blindly transfer from a standard account (depå):</strong> Moving existing shares from a regular brokerage account into an ISK counts legally as a sale. You must report it on form K4 and pay 30% capital gains tax on any pre-transfer profit.
              </p>
            </div>
          </div>
        )}
      </CollapsibleSection>

      {/* Section 3: A-kassa Basics */}
      <CollapsibleSection
        eyebrow="Unemployment insurance"
        title="3. A-kassa Basics (Unemployment Insurance)"
        summary="Eligibility rules, SEK 34,000 income cap, payout tiers, step-down schedule, and first-day checklist."
      >
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          <strong>A-kassa</strong> is Sweden’s unemployment insurance fund system. While joining is optional, most working people in Sweden sign up for an A-kassa linked to their industry as soon as they start working so their income is protected if they lose their job.
        </p>

        <TabSwitcher
          ariaLabel="A-kassa rules sections"
          variant="pill"
          options={akassaTabOptions}
          value={activeAkassaTab}
          onChange={setActiveAkassaTab}
          className="mb-6"
        />

        {activeAkassaTab === 'eligibility' && (
          <div className="space-y-3 text-sm text-slate-700">
            <h3 className="text-xl font-bold text-slate-900">Basic Eligibility Requirements (Current Rules)</h3>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  Be at least 20 years old, live in Sweden, be able to start work immediately, and register as an active job seeker with <strong>Arbetsförmedlingen</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Income requirement:</strong> Earn at least <strong>SEK 120,000</strong> gross over the past 12 months, including at least <strong>SEK 11,000/month</strong> in at least 4 months (verified via Skatteverket; off-the-books work never counts).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Alternative rule:</strong> 4 consecutive months at SEK 11,000+ can qualify for a shorter 66-day benefit period calculated from a fixed SEK 10,000 monthly base.
                </span>
              </li>
            </ul>
          </div>
        )}

        {activeAkassaTab === 'payouts' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">How Much You Can Receive &amp; Duration</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Benefits are calculated from average monthly income over the 12-month reference period (<em>ramtid</em>), capped at <strong>SEK 34,000/month</strong>. You can receive 300, 200, or 100 benefit days (or 66 under the alternative rule), stepping down by 10 percentage points after 100 days and another 5 percentage points after 200 days.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="py-3 px-4">Membership Length</th>
                    <th className="py-3 px-4">Benefit Percentage</th>
                    <th className="py-3 px-4">Max Monthly Payout (Before Tax)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {akassaPayoutRows.map((row) => (
                    <tr key={row.membership}>
                      <td className="py-3 px-4 font-medium text-slate-900">{row.membership}</td>
                      <td className="py-3 px-4 text-slate-700">{row.rate}</td>
                      <td className="py-3 px-4 font-semibold text-blue-700">{row.maxMonthly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeAkassaTab === 'day-one' && (
          <div className="space-y-3 text-sm text-slate-700">
            <h3 className="text-xl font-bold text-slate-900">What to Do on Your First Day Without Work</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Register with Arbetsförmedlingen immediately on your first day of unemployment and state your intent to apply for A-kassa.</li>
              <li>Apply through your A-kassa’s website (or via Alfa-kassan if not in an industry fund).</li>
              <li>Request an employer’s certificate (<em>arbetsgivarintyg</em>) from your former employer if needed.</li>
            </ol>
            <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-xs text-slate-700">
              <strong className="text-blue-900">Tip:</strong> Membership tenure counts from the day you join—not retroactively. Above SEK 34,000/month, consider a union (<em>fackförbund</em>) offering optional income insurance (<em>inkomstförsäkring</em>).
            </div>
          </div>
        )}
      </CollapsibleSection>

      {/* Section 4: Checklist & Official Links */}
      <CollapsibleSection
        eyebrow="Action plan & links"
        title="4. Setup Checklist, Official Links & Accuracy Note"
        summary="Track your preparation steps, open agency portals, and review the accuracy disclaimer."
      >
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <ProgressChecklist
              storageKey="taxes-isk-akassa-readiness"
              heading="Taxes, ISK & A-kassa checklist"
              subtitle="Check off each item as you verify your setup."
              items={readinessChecklist}
            />
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Landmark size={17} className="text-blue-700" /> Useful Official Links
              </div>
              <ul className="space-y-2 text-xs">
                {officialSources.map((src) => (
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

            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <AlertTriangle size={18} /> Quick Note on Accuracy
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                This page is a general guide to Swedish taxes, ISK accounts, and A-kassa rules—not formal tax, financial, or legal advice. Because thresholds and rates are adjusted annually, always verify your exact figures with Skatteverket or your A-kassa fund.
              </p>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </main>
  );
}
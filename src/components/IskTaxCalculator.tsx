'use client';

import { useMemo, useState } from 'react';
import { Calculator, ShieldCheck, Info } from 'lucide-react';

const TAX_FREE_THRESHOLD_2026 = 300_000;
const EFFECTIVE_RATE_2026 = 0.01065; // 30% * (2.55% statslåneränta + 1%) = 1.065%
const EFFECTIVE_RATE_2027 = 0.01164; // 30% * (2.88% statslåneränta + 1%) = 1.164%

const formatSEK = (value: number) =>
  new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
    maximumFractionDigits: 0,
  }).format(Math.round(value));

export default function IskTaxCalculator() {
  const [capitalBase, setCapitalBase] = useState<number>(850_000);
  const [annualDeposits, setAnnualDeposits] = useState<number>(60_000);
  const [compare2027, setCompare2027] = useState<boolean>(true);

  const calc = useMemo(() => {
    // Skatteverket counts 1/4 of deposits/transfers into kapitalunderlag alongside quarterly balances
    const effectiveBase = capitalBase + annualDeposits * 0.25;
    const taxFreePortion = Math.min(effectiveBase, TAX_FREE_THRESHOLD_2026);
    const taxablePortion = Math.max(0, effectiveBase - TAX_FREE_THRESHOLD_2026);

    const tax2026 = taxablePortion * EFFECTIVE_RATE_2026;
    const tax2027 = taxablePortion * EFFECTIVE_RATE_2027;
    const taxSavedByThreshold = taxFreePortion * EFFECTIVE_RATE_2026;
    const effectiveOverallRate = effectiveBase > 0 ? (tax2026 / effectiveBase) * 100 : 0;

    return {
      effectiveBase,
      taxFreePortion,
      taxablePortion,
      tax2026,
      tax2027,
      taxSavedByThreshold,
      effectiveOverallRate,
    };
  }, [capitalBase, annualDeposits]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 md:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 grid place-items-center shrink-0">
            <Calculator size={18} />
          </span>
          <div>
            <h4 className="font-bold text-slate-900">ISK 2026 Tax Estimator</h4>
            <p className="text-xs text-slate-600">
              SEK 300,000 tax-free threshold · 1.065% effective rate on excess capital.
            </p>
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={compare2027}
            onChange={(e) => setCompare2027(e.target.checked)}
            className="rounded border-slate-300 text-blue-700 focus:ring-blue-300"
          />
          Show 2027 preview (1.164%)
        </label>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label htmlFor="isk-base" className="font-semibold text-slate-800">
              Average quarterly ISK/KF balance
            </label>
            <span className="font-bold text-blue-700">{formatSEK(capitalBase)}</span>
          </div>
          <input
            id="isk-base"
            type="range"
            min={0}
            max={3_000_000}
            step={25_000}
            value={capitalBase}
            onChange={(e) => setCapitalBase(Number(e.target.value))}
            className="w-full accent-[#1558a6]"
          />
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>0 kr</span>
            <span>300k tax-free</span>
            <span>3M kr</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label htmlFor="isk-deposits" className="font-semibold text-slate-800">
              New deposits during the year
            </label>
            <span className="font-bold text-blue-700">{formatSEK(annualDeposits)}</span>
          </div>
          <input
            id="isk-deposits"
            type="range"
            min={0}
            max={600_000}
            step={10_000}
            value={annualDeposits}
            onChange={(e) => setAnnualDeposits(Number(e.target.value))}
            className="w-full accent-[#1558a6]"
          />
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>0 kr</span>
            <span>1/4 counts in base</span>
            <span>600k kr</span>
          </div>
        </div>
      </div>

      {/* Readouts */}
      <div className={`grid gap-4 ${compare2027 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <div className="text-xs font-semibold text-slate-500">Kapitalunderlag</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {formatSEK(calc.effectiveBase)}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Taxable: {formatSEK(calc.taxablePortion)}
          </div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-blue-200 p-4">
          <div className="text-xs font-semibold text-blue-700">Est. 2026 Tax</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {formatSEK(calc.tax2026)}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {calc.effectiveOverallRate.toFixed(2)}% on total balance
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-emerald-200 p-4">
          <div className="text-xs font-semibold text-emerald-700">Threshold Savings</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {formatSEK(calc.taxSavedByThreshold)}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            Max 3,195 kr at 300k
          </div>
        </div>

        {compare2027 && (
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-600">2027 Preview</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
              {formatSEK(calc.tax2027)}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              +{formatSEK(Math.max(0, calc.tax2027 - calc.tax2026))} vs 2026
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-4 flex items-start gap-2.5 text-xs text-slate-700">
        {calc.taxablePortion === 0 ? (
          <ShieldCheck size={16} className="text-emerald-700 shrink-0 mt-0.5" />
        ) : (
          <Info size={16} className="text-blue-700 shrink-0 mt-0.5" />
        )}
        <p>
          The SEK 300,000 allowance applies <strong>per person across combined ISK, KF, and PEPP</strong> accounts (ISK receives the deduction first). Interest/capital losses in your declaration can also offset *schablonintäkt*.
        </p>
      </div>
    </div>
  );
}
'use client';

import { useMemo } from 'react';
import { Calculator, ShieldCheck, Info, RotateCcw, TrendingUp } from 'lucide-react';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';

interface IskTaxState {
  capitalBase: number;
  annualDeposits: number;
  expectedReturnPct: number;
  horizonYears: 5 | 10 | 20;
}

const STORAGE_KEY = 'work-and-money:isk-calculator';

const DEFAULT_STATE: IskTaxState = {
  capitalBase: 850_000,
  annualDeposits: 60_000,
  expectedReturnPct: 7.5,
  horizonYears: 10,
};

const TAX_FREE_THRESHOLD = 300_000;
const EFFECTIVE_RATE_2027 = 0.01164; // 30% * (2.88% statslåneränta + 1%) = 1.164%

const formatSEK = (value: number) =>
  new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
    maximumFractionDigits: 0,
  }).format(Math.round(value));

const formatCompactKr = (value: number) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
  return `${Math.round(value)}`;
};

function projectFutureValue(
  principal: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): number {
  const r = annualRate / 12;
  const n = years * 12;
  if (n === 0) return principal;
  if (Math.abs(r) < 1e-9) return principal + monthlyContribution * n;
  const growth = Math.pow(1 + r, n);
  return principal * growth + monthlyContribution * ((growth - 1) / r);
}

export default function IskTaxCalculator() {
  const [form, setForm, resetForm] = useLocalStorageState<IskTaxState>(
    STORAGE_KEY,
    DEFAULT_STATE
  );

  const { capitalBase, annualDeposits, expectedReturnPct, horizonYears } = form;

  const calc = useMemo(() => {
    // Skatteverket counts 1/4 of deposits/transfers into kapitalunderlag alongside quarterly balances
    const effectiveBase = capitalBase + annualDeposits * 0.25;
    const taxFreePortion = Math.min(effectiveBase, TAX_FREE_THRESHOLD);
    const taxablePortion = Math.max(0, effectiveBase - TAX_FREE_THRESHOLD);

    const tax2027 = taxablePortion * EFFECTIVE_RATE_2027;
    const taxSavedByThreshold = taxFreePortion * EFFECTIVE_RATE_2027;
    const effectiveOverallRate = effectiveBase > 0 ? (tax2027 / effectiveBase) * 100 : 0;

    // Approximate annual drag on the starting balance for the compounding preview
    const startTaxable = Math.max(0, capitalBase - TAX_FREE_THRESHOLD);
    const initialDragRate =
      capitalBase > 0 ? (startTaxable * EFFECTIVE_RATE_2027) / capitalBase : 0;
    const grossRate = expectedReturnPct / 100;
    const netRate = Math.max(0, grossRate - initialDragRate);
    const monthlyContribution = annualDeposits / 12;

    const points = Array.from({ length: horizonYears + 1 }, (_, year) => ({
      year,
      gross: projectFutureValue(capitalBase, monthlyContribution, grossRate, year),
      afterTax: projectFutureValue(capitalBase, monthlyContribution, netRate, year),
    }));

    const finalGross = points[points.length - 1]?.gross ?? capitalBase;
    const finalAfterTax = points[points.length - 1]?.afterTax ?? capitalBase;
    const cumulativeDrag = Math.max(0, finalGross - finalAfterTax);

    return {
      effectiveBase,
      taxFreePortion,
      taxablePortion,
      tax2027,
      taxSavedByThreshold,
      effectiveOverallRate,
      points,
      finalGross,
      finalAfterTax,
      cumulativeDrag,
    };
  }, [capitalBase, annualDeposits, expectedReturnPct, horizonYears]);

  const chartGeometry = useMemo(() => {
    const width = 600;
    const height = 168;
    const padLeft = 10;
    const padRight = 10;
    const padTop = 14;
    const padBottom = 26;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const maxVal = Math.max(
      ...calc.points.map((p) => Math.max(p.gross, p.afterTax)),
      1
    );
    const minVal = Math.min(
      ...calc.points.map((p) => Math.min(p.gross, p.afterTax)),
      0
    );
    const span = Math.max(maxVal - minVal, 1);

    const toX = (year: number) =>
      padLeft + (year / Math.max(horizonYears, 1)) * plotW;
    const toY = (val: number) =>
      padTop + (1 - (val - minVal) / span) * plotH;

    const grossPath = calc.points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.year).toFixed(1)} ${toY(p.gross).toFixed(1)}`)
      .join(' ');

    const afterTaxPath = calc.points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.year).toFixed(1)} ${toY(p.afterTax).toFixed(1)}`)
      .join(' ');

    const areaPath = `${afterTaxPath} L ${toX(horizonYears).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${toX(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

    return { width, height, padTop, plotH, grossPath, afterTaxPath, areaPath, maxVal };
  }, [calc.points, horizonYears]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 md:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 grid place-items-center shrink-0">
            <Calculator size={18} />
          </span>
          <div>
            <h4 className="font-bold text-slate-900">ISK 2027 Tax Estimator</h4>
            <p className="text-xs text-slate-600">
              SEK 300,000 tax-free threshold · 1.164% effective rate on excess capital.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <RotateCcw size={13} /> Reset
        </button>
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
            onChange={(e) =>
              setForm((prev) => ({ ...prev, capitalBase: Number(e.target.value) }))
            }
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
            onChange={(e) =>
              setForm((prev) => ({ ...prev, annualDeposits: Number(e.target.value) }))
            }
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
      <div className="grid sm:grid-cols-3 gap-4">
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
          <div className="text-xs font-semibold text-blue-700">Est. 2027 Tax</div>
          <div className="text-xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {formatSEK(calc.tax2027)}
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
            Max 3,492 kr at 300k
          </div>
        </div>
      </div>

      {/* Compounding Preview Chart */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-700 shrink-0" />
            <div>
              <h5 className="text-sm font-bold text-slate-900">
                Compounding Preview ({horizonYears}y)
              </h5>
              <p className="text-[11px] text-slate-500">
                After 1.164% drag above 300k vs. 0% drag reference · Est. drag:{' '}
                <strong className="text-slate-700">−{formatSEK(calc.cumulativeDrag)}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="flex items-center gap-2 text-slate-700">
              <span className="font-medium">Return</span>
              <input
                type="range"
                min={2}
                max={12}
                step={0.5}
                value={expectedReturnPct}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    expectedReturnPct: Number(e.target.value),
                  }))
                }
                aria-label="Expected annual return percentage"
                className="w-24 accent-[#1558a6]"
              />
              <span className="font-bold text-blue-700 tabular-nums w-10 text-right">
                {expectedReturnPct.toFixed(1)}%
              </span>
            </label>

            <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5">
              {([5, 10, 20] as const).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, horizonYears: yr }))}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${
                    horizonYears === yr
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {yr}y
                </button>
              ))}
            </div>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
          className="w-full h-40 overflow-visible"
          role="img"
          aria-label={`Projected ISK balance over ${horizonYears} years with 2027 tax drag`}
        >
          <defs>
            <linearGradient id="iskAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1558a6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1558a6" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0, 0.5, 1].map((t) => {
            const y = chartGeometry.padTop + chartGeometry.plotH * (1 - t);
            return (
              <g key={t}>
                <line
                  x1={10}
                  x2={chartGeometry.width - 10}
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="3 3"
                />
                <text
                  x={14}
                  y={y - 4}
                  className="fill-slate-400 text-[10px] tabular-nums"
                >
                  {formatCompactKr(chartGeometry.maxVal * t)} kr
                </text>
              </g>
            );
          })}

          <path d={chartGeometry.areaPath} fill="url(#iskAreaFill)" />
          <path
            d={chartGeometry.grossPath}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="5 4"
          />
          <path
            d={chartGeometry.afterTaxPath}
            fill="none"
            stroke="#1558a6"
            strokeWidth={2.5}
          />

          <text x={10} y={chartGeometry.height - 4} className="fill-slate-500 text-[10px]">
            Year 0
          </text>
          <text
            x={chartGeometry.width / 2}
            y={chartGeometry.height - 4}
            textAnchor="middle"
            className="fill-slate-500 text-[10px]"
          >
            Year {Math.round(horizonYears / 2)}
          </text>
          <text
            x={chartGeometry.width - 10}
            y={chartGeometry.height - 4}
            textAnchor="end"
            className="fill-slate-500 text-[10px]"
          >
            Year {horizonYears} ({formatCompactKr(calc.finalAfterTax)} kr)
          </text>
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#1558a6] inline-block" />
              ISK after 2027 drag: <strong>{formatSEK(calc.finalAfterTax)}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 border-t border-dashed border-slate-400 inline-block" />
              Gross reference: <strong>{formatSEK(calc.finalGross)}</strong>
            </span>
          </div>
          <span>Monthly deposits: {formatSEK(annualDeposits / 12)}/mo</span>
        </div>
      </div>

      <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-4 flex items-start gap-2.5 text-xs text-slate-700">
        {calc.taxablePortion === 0 ? (
          <ShieldCheck size={16} className="text-emerald-700 shrink-0 mt-0.5" />
        ) : (
          <Info size={16} className="text-blue-700 shrink-0 mt-0.5" />
        )}
        <p>
          The SEK 300,000 allowance applies <strong>per person across combined ISK, KF, and PEPP</strong> accounts (ISK receives the deduction first). Interest/capital losses in your declaration can also offset <em>schablonintäkt</em>.
        </p>
      </div>
    </div>
  );
}
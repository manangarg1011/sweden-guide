'use client';

import { useMemo } from 'react';
import { Calculator, AlertCircle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';

type MembershipTier = '12plus' | '6to11' | '0to5';

interface AkassaFormState {
  monthlySalary: number;
  monthsWorked: number;
  membershipTier: MembershipTier;
  consecutiveFour: boolean;
}

const STORAGE_KEY = 'work-and-money:akassa-calculator';

const DEFAULT_STATE: AkassaFormState = {
  monthlySalary: 38000,
  monthsWorked: 12,
  membershipTier: '12plus',
  consecutiveFour: true,
};

const membershipOptions: readonly TabOption<MembershipTier>[] = [
  { value: '12plus', label: '12+ months (80%)' },
  { value: '6to11', label: '6–11 months (60%)' },
  { value: '0to5', label: '0–5 months / New (50%)' },
];

const INCOME_CAP = 34000;
const MAIN_RULE_TOTAL = 120000;
const MIN_MONTH_INCOME = 11000;

const startingRateMap: Record<MembershipTier, number> = {
  '12plus': 0.8,
  '6to11': 0.6,
  '0to5': 0.5,
};

const formatSEK = (amount: number) =>
  new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));

export default function AkassaCalculator() {
  const [form, setForm, resetForm] = useLocalStorageState<AkassaFormState>(
    STORAGE_KEY,
    DEFAULT_STATE
  );

  const { monthlySalary, monthsWorked, membershipTier, consecutiveFour } = form;

  const result = useMemo(() => {
    const total12MonthIncome = monthlySalary * monthsWorked;
    const avgMonthlyIncome = total12MonthIncome / 12;
    const cappedIncome = Math.min(avgMonthlyIncome, INCOME_CAP);

    const meetsMonthlyMin = monthlySalary >= MIN_MONTH_INCOME;
    const meetsMainRule =
      total12MonthIncome >= MAIN_RULE_TOTAL &&
      monthsWorked >= 4 &&
      meetsMonthlyMin;

    const meetsAlternativeRule =
      !meetsMainRule &&
      monthsWorked >= 4 &&
      meetsMonthlyMin &&
      consecutiveFour;

    const qualifies = meetsMainRule || meetsAlternativeRule;

    let benefitDays = 0;
    if (meetsMainRule) {
      if (monthsWorked >= 11) benefitDays = 300;
      else if (monthsWorked >= 8) benefitDays = 200;
      else benefitDays = 100;
    } else if (meetsAlternativeRule) {
      benefitDays = 66;
    }

    const baseRate = startingRateMap[membershipTier];
    const tier1Monthly = qualifies ? cappedIncome * baseRate : 0;
    const tier2Monthly = qualifies && benefitDays > 100 ? cappedIncome * (baseRate - 0.1) : 0;
    const tier3Monthly = qualifies && benefitDays > 200 ? cappedIncome * (baseRate - 0.15) : 0;

    const aboveCap = avgMonthlyIncome > INCOME_CAP;
    const effectiveReplacement =
      qualifies && monthlySalary > 0 ? Math.round((tier1Monthly / monthlySalary) * 100) : 0;

    return {
      total12MonthIncome,
      avgMonthlyIncome,
      cappedIncome,
      meetsMainRule,
      meetsAlternativeRule,
      qualifies,
      benefitDays,
      baseRate,
      tier1Monthly,
      tier2Monthly,
      tier3Monthly,
      aboveCap,
      effectiveReplacement,
    };
  }, [monthlySalary, monthsWorked, membershipTier, consecutiveFour]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 md:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 grid place-items-center shrink-0">
            <Calculator size={18} />
          </span>
          <div>
            <h4 className="font-bold text-slate-900">A-kassa Benefit Estimator (2027 Rules)</h4>
            <p className="text-xs text-slate-600">
              Before-tax monthly estimate based on the SEK 34,000 income ceiling.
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
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="akassa-salary" className="font-semibold text-slate-800">
              Gross monthly salary
            </label>
            <span className="font-bold text-blue-700">{formatSEK(monthlySalary)}</span>
          </div>
          <input
            id="akassa-salary"
            type="range"
            min={5000}
            max={75000}
            step={500}
            value={monthlySalary}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, monthlySalary: Number(e.target.value) }))
            }
            className="w-full accent-[#1558a6]"
          />
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>5,000 kr</span>
            <span>34,000 kr cap</span>
            <span>75,000 kr</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="akassa-months" className="font-semibold text-slate-800">
              Months worked (last 12 months)
            </label>
            <span className="font-bold text-blue-700">{monthsWorked} mo</span>
          </div>
          <input
            id="akassa-months"
            type="range"
            min={1}
            max={12}
            step={1}
            value={monthsWorked}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, monthsWorked: Number(e.target.value) }))
            }
            className="w-full accent-[#1558a6]"
          />
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>1 mo</span>
            <span>4 mo min</span>
            <span>12 mo</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-800">A-kassa membership duration</p>
        <TabSwitcher
          ariaLabel="A-kassa membership duration"
          variant="pill"
          options={membershipOptions}
          value={membershipTier}
          onChange={(nextTier) =>
            setForm((prev) => ({ ...prev, membershipTier: nextTier }))
          }
          className="w-fit"
        />
      </div>

      {!result.meetsMainRule && monthsWorked >= 4 && monthlySalary >= MIN_MONTH_INCOME && (
        <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={consecutiveFour}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, consecutiveFour: e.target.checked }))
            }
            className="rounded border-slate-300 text-blue-700 focus:ring-blue-300"
          />
          These 4+ months were consecutive (for the 66-day alternative rule)
        </label>
      )}

      {/* Results */}
      {!result.qualifies ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
          <AlertCircle size={20} className="text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 space-y-1">
            <div className="font-bold">Does not yet meet the income requirement</div>
            <p className="text-xs leading-relaxed">
              Your 12-month total is <strong>{formatSEK(result.total12MonthIncome)}</strong>. Under the main rule you need at least <strong>SEK 120,000</strong> total and <strong>4 months</strong> earning at least <strong>SEK 11,000/month</strong> (or 4 consecutive months at SEK 11,000+ for the 66-day alternative rule).
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border-2 border-blue-200 p-4">
              <div className="text-xs font-semibold text-blue-700">Days 1–{Math.min(result.benefitDays, 100)}</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {formatSEK(result.tier1Monthly)}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {Math.round(result.baseRate * 100)}% of {formatSEK(result.cappedIncome)}/mo
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <div className="text-xs font-semibold text-slate-600">Days 101–200</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {result.benefitDays > 100 ? formatSEK(result.tier2Monthly) : '—'}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {result.benefitDays > 100
                  ? `${Math.round((result.baseRate - 0.1) * 100)}% (−10 pp step-down)`
                  : 'Period ends earlier'}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <div className="text-xs font-semibold text-slate-600">Days 201–300</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {result.benefitDays > 200 ? formatSEK(result.tier3Monthly) : '—'}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {result.benefitDays > 200
                  ? `${Math.round((result.baseRate - 0.15) * 100)}% (−5 pp step-down)`
                  : 'Period ends earlier'}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <CheckCircle2 size={16} />
              {result.meetsMainRule ? 'Main rule met' : 'Alternative rule met'} ·{' '}
              <strong>{result.benefitDays} benefit days</strong> (~{(result.benefitDays / 22).toFixed(1)} months of weekdays)
            </span>
            <span>
              Replaces <strong>{result.effectiveReplacement}%</strong> of your monthly salary (before tax)
            </span>
          </div>

          {result.aboveCap && (
            <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-4 flex items-start gap-2.5 text-xs text-slate-700">
              <Info size={16} className="text-blue-700 shrink-0 mt-0.5" />
              <p>
                Your average monthly income (<strong>{formatSEK(result.avgMonthlyIncome)}</strong>) is above the <strong>SEK 34,000</strong> A-kassa ceiling. Pairing your A-kassa with a union&apos;s <strong>inkomstförsäkring</strong> (income insurance) can cover the gap above the cap.
              </p>
            </div>
          )}
        </div>
      )}

      <p className="text-[11px] text-slate-500 leading-relaxed">
        Illustrative estimate only (before tax, before the 2-day waiting period / <em>karens</em>). Final eligibility and amounts are decided by your A-kassa and Skatteverket income records.
      </p>
    </div>
  );
}
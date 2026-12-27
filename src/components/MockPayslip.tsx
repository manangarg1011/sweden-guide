'use client';

import { useMemo } from 'react';
import { FileText, Info, Receipt, RotateCcw } from 'lucide-react';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';

type HighlightKey =
  | 'bruttolon'
  | 'semestertillagg'
  | 'preliminarskatt'
  | 'nettolon'
  | 'semesterdagar';

type SupplementRate = '0.43' | '0.8';

interface MockPayslipState {
  grossSalary: number;
  taxTable: number;
  vacationAllowance: number;
  vacationDaysTaken: number;
  supplementRate: SupplementRate;
  activeKey: HighlightKey;
}

const STORAGE_KEY = 'work-and-money:mock-payslip';

const DEFAULT_STATE: MockPayslipState = {
  grossSalary: 45000,
  taxTable: 33,
  vacationAllowance: 30,
  vacationDaysTaken: 2,
  supplementRate: '0.43',
  activeKey: 'bruttolon',
};

const supplementOptions: readonly TabOption<SupplementRate>[] = [
  { value: '0.43', label: '0.43% / day (Unionen style)' },
  { value: '0.8', label: '0.8% / day (Alt. tariff)' },
];

const glossary: Record<
  HighlightKey,
  { title: string; swedish: string; explanation: string }
> = {
  bruttolon: {
    title: 'Gross Monthly Salary',
    swedish: 'Bruttolön / Månadslön',
    explanation:
      'Contracted monthly pay before tax. Swedish job offers and contracts almost always quote this gross figure.',
  },
  semestertillagg: {
    title: 'Vacation Pay Supplement',
    swedish: 'Semestertillägg',
    explanation:
      'Extra supplement paid alongside your salary when taking paid vacation days; exact rates depend on your kollektivavtal.',
  },
  preliminarskatt: {
    title: 'Preliminary Income Tax',
    swedish: 'Preliminärskatt (Skattetabell)',
    explanation:
      'Estimated withholding based on your selected municipal tax table (for example, Gothenburg is typically around table 33 without church tax).',
  },
  nettolon: {
    title: 'Net Take-Home Pay',
    swedish: 'Nettolön / Utbetalt belopp',
    explanation:
      'Estimated amount deposited to your Swedish bank account on payday (commonly the 25th).',
  },
  semesterdagar: {
    title: 'Vacation Days Balance',
    swedish: 'Semesterdagar',
    explanation:
      'Statutory minimum is 25 days/year, while many collective agreements provide 28–30 days. Tracks paid (betalda) and saved (sparade) days.',
  },
};

const formatKr = (n: number) =>
  `${Math.round(n).toLocaleString('sv-SE').replace(/\u00a0/g, ' ')} kr`;

export default function MockPayslip() {
  const [form, setForm, resetForm] = useLocalStorageState<MockPayslipState>(
    STORAGE_KEY,
    DEFAULT_STATE
  );

  const {
    grossSalary,
    taxTable,
    vacationAllowance,
    vacationDaysTaken,
    supplementRate,
    activeKey,
  } = form;

  const clampedDaysTaken = Math.min(vacationDaysTaken, vacationAllowance);

  const sim = useMemo(() => {
    const ratePerDay = Number(supplementRate) / 100;
    const vacationSupplement = grossSalary * ratePerDay * clampedDaysTaken;
    const taxableGross = grossSalary + vacationSupplement;

    const effectiveRate =
      taxTable / 100 - 0.045 + Math.max(0, (taxableGross - 50000) / 50000) * 0.08;
    const clampedRate = Math.min(0.52, Math.max(0.18, effectiveRate));
    const preliminaryTax = -Math.round(taxableGross * clampedRate);
    const netPay = taxableGross + preliminaryTax;
    const remainingPaidDays = Math.max(0, vacationAllowance - clampedDaysTaken);

    return {
      vacationSupplement,
      taxableGross,
      preliminaryTax,
      netPay,
      effectivePct: (clampedRate * 100).toFixed(1),
      remainingPaidDays,
    };
  }, [grossSalary, taxTable, vacationAllowance, clampedDaysTaken, supplementRate]);

  const activeInfo = glossary[activeKey];

  const rowClass = (key: HighlightKey) =>
    `w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition border ${
      activeKey === key
        ? 'bg-blue-50 border-blue-200 text-slate-900'
        : 'border-transparent hover:bg-slate-50 text-slate-700'
    }`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 md:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 grid place-items-center shrink-0">
            <Receipt size={18} />
          </span>
          <div>
            <h4 className="font-bold text-slate-900">
              Interactive Swedish Payslip Simulator (Lönespecifikation)
            </h4>
            <p className="text-xs text-slate-600">
              Adjust salary, tax table, annual entitlement, or vacation days used.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <TabSwitcher
            ariaLabel="Vacation supplement rate"
            variant="pill"
            options={supplementOptions}
            value={supplementRate}
            onChange={(nextRate) =>
              setForm((prev) => ({ ...prev, supplementRate: nextRate }))
            }
          />
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-800">
            <label htmlFor="slip-gross">Bruttolön</label>
            <span className="text-blue-700">{formatKr(grossSalary)}</span>
          </div>
          <input
            id="slip-gross"
            type="range"
            min={25000}
            max={95000}
            step={1000}
            value={grossSalary}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, grossSalary: Number(e.target.value) }))
            }
            className="w-full accent-[#1558a6]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-800">
            <label htmlFor="slip-table">Skattetabell</label>
            <span className="text-blue-700">Tabell {taxTable}</span>
          </div>
          <input
            id="slip-table"
            type="range"
            min={29}
            max={36}
            step={1}
            value={taxTable}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, taxTable: Number(e.target.value) }))
            }
            className="w-full accent-[#1558a6]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-800">
            <label htmlFor="slip-allowance">Annual vacation</label>
            <span className="text-blue-700">{vacationAllowance} d</span>
          </div>
          <input
            id="slip-allowance"
            type="range"
            min={25}
            max={35}
            step={1}
            value={vacationAllowance}
            onChange={(e) => {
              const nextAllowance = Number(e.target.value);
              setForm((prev) => ({
                ...prev,
                vacationAllowance: nextAllowance,
                vacationDaysTaken: Math.min(prev.vacationDaysTaken, nextAllowance),
              }));
            }}
            className="w-full accent-[#1558a6]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-800">
            <label htmlFor="slip-vac">Vacation days used</label>
            <span className="text-blue-700">{clampedDaysTaken} d</span>
          </div>
          <input
            id="slip-vac"
            type="range"
            min={0}
            max={vacationAllowance}
            step={1}
            value={clampedDaysTaken}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                vacationDaysTaken: Number(e.target.value),
              }))
            }
            className="w-full accent-[#1558a6]"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 items-start">
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="bg-[#102b4c] text-white px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold">
              <FileText size={16} className="text-[#f7ce55]" />
              Lönespecifikation
            </div>
            <span className="text-xs text-blue-100">Tabell {taxTable} · Kolumn 1</span>
          </div>

          <div className="p-4 space-y-1">
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, activeKey: 'bruttolon' }))}
              className={rowClass('bruttolon')}
            >
              <span className="font-semibold text-slate-900">Månadslön (Bruttolön)</span>
              <span className="font-semibold tabular-nums">{formatKr(grossSalary)}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, activeKey: 'semestertillagg' }))
              }
              className={rowClass('semestertillagg')}
            >
              <span>
                <span className="font-semibold text-slate-900">Semestertillägg</span>
                <span className="block text-[11px] text-slate-500">
                  {clampedDaysTaken} vacation days
                </span>
              </span>
              <span className="font-semibold tabular-nums text-emerald-700">
                +{formatKr(sim.vacationSupplement)}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, activeKey: 'preliminarskatt' }))
              }
              className={rowClass('preliminarskatt')}
            >
              <span>
                <span className="font-semibold text-slate-900">Preliminärskatt</span>
                <span className="block text-[11px] text-slate-500">
                  Est. {sim.effectivePct}% effective withholding
                </span>
              </span>
              <span className="font-semibold tabular-nums text-rose-700">
                {formatKr(sim.preliminaryTax)}
              </span>
            </button>

            <div className="pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, activeKey: 'nettolon' }))}
                className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-left border bg-emerald-50/70 border-emerald-200"
              >
                <span>
                  <span className="font-bold text-slate-900">Nettolön (Utbetalas)</span>
                  <span className="block text-[11px] text-slate-500">Estimated bank payout</span>
                </span>
                <span className="text-lg font-extrabold text-emerald-700 tabular-nums">
                  {formatKr(sim.netPay)}
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setForm((prev) => ({ ...prev, activeKey: 'semesterdagar' }))
            }
            className="w-full px-5 py-3 border-t border-slate-100 bg-slate-50/80 flex flex-wrap items-center justify-between gap-2 text-xs text-left"
          >
            <span className="font-bold text-slate-800">Semesterdagar kvar:</span>
            <span className="flex gap-4 text-slate-600 tabular-nums">
              <span>
                Betalda: <strong className="text-slate-900">{sim.remainingPaidDays}</strong>
              </span>
              <span>
                Sparade: <strong className="text-slate-900">5</strong>
              </span>
            </span>
          </button>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-[#edf4fb] border border-blue-100 p-5 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-800">
            <Info size={15} /> Line-item explanation
          </div>
          <div>
            <h5 className="text-lg font-bold text-slate-900">{activeInfo.title}</h5>
            <p className="text-xs font-semibold text-blue-700">{activeInfo.swedish}</p>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{activeInfo.explanation}</p>
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        Educational simulation only. Official withholding comes from Skatteverket&apos;s published tax tables and your employer&apos;s payroll system.
      </p>
    </div>
  );
}
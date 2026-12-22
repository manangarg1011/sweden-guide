'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'nyk_checklist_banking_bankid_swish_v1';

interface ChecklistItem {
  id: string;
  label: string;
  note: string;
}

const DEFAULT_ITEMS: ChecklistItem[] = [
  {
    id: 'personnummer',
    label: 'Receive your personnummer from Skatteverket',
    note: 'Required before opening a full Swedish bank account or activating BankID.',
  },
  {
    id: 'physical-id',
    label: 'Get a Swedish physical ID card from Polisen',
    note: 'From Dec 1, 2026, Polisen issues the non-citizen ID card with SverigeID (SEK 500, book via 114 14).',
  },
  {
    id: 'bank-account',
    label: 'Open a Swedish bank account',
    note: 'Bring passport, personnummer letter, physical ID card, and employment contract or admission letter.',
  },
  {
    id: 'bankid',
    label: 'Activate Mobile BankID',
    note: 'Download the BankID app and complete activation inside your bank’s app.',
  },
  {
    id: 'swish',
    label: 'Connect Swish to your Swedish mobile number',
    note: 'Link your number in your bank app, set a conservative daily limit, and verify with BankID.',
  },
  {
    id: 'sparrnummer',
    label: 'Save your bank’s 24/7 emergency blocking number (spärrnummer)',
    note: 'So you can immediately freeze cards, BankID, and Swish if your phone is stolen.',
  },
];

export default function BankIdSwishChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      // Ignore storage errors in restricted browsing modes
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Ignore storage errors
    }
  }, [checked, hydrated]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => setChecked({});

  const completedCount = DEFAULT_ITEMS.filter((item) => checked[item.id]).length;
  const percent = Math.round((completedCount / DEFAULT_ITEMS.length) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Your BankID &amp; Swish Readiness Checklist</h3>
          <p className="text-sm text-slate-600 mt-1">
            Progress is saved automatically in your browser.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-full px-3 py-1">
            {completedCount} of {DEFAULT_ITEMS.length} done ({percent}%)
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition"
            >
              <RotateCcw size={13} /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-[#1558a6] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="divide-y divide-slate-100">
        {DEFAULT_ITEMS.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <li key={item.id} className="py-3.5">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1558a6] focus:ring-[#1558a6]"
                />
                <div className="flex-1">
                  <span
                    className={`font-medium text-sm transition ${
                      isDone ? 'line-through text-slate-400' : 'text-slate-900 group-hover:text-blue-700'
                    }`}
                  >
                    {item.label}
                  </span>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.note}</p>
                </div>
                {isDone && <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-1" />}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
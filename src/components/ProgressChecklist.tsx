'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

export interface ChecklistItem {
  id: string;
  label: string;
  note?: string;
}

export interface ProgressChecklistProps {
  items: ChecklistItem[];
  storageKey?: string;
  defaultCheckedIds?: string[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
}

export default function ProgressChecklist({
  items,
  storageKey,
  defaultCheckedIds = [],
  eyebrow = 'Checklist',
  heading = 'Readiness checklist',
  subtitle,
}: ProgressChecklistProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    if (typeof window === 'undefined') {
      setHydrated(true);
      return;
    }

    try {
      if (storageKey) {
        const raw = window.localStorage.getItem(storageKey);
        if (raw !== null) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setCheckedIds(parsed.filter((v): v is string => typeof v === 'string'));
          }
        } else if (defaultCheckedIds.length > 0) {
          setCheckedIds(defaultCheckedIds);
        }
      } else if (defaultCheckedIds.length > 0) {
        setCheckedIds(defaultCheckedIds);
      }
    } catch {
      // Ignore storage read errors in restricted or private contexts
    } finally {
      setHydrated(true);
    }
  }, [storageKey, defaultCheckedIds]);

  useEffect(() => {
    if (!hydrated || !storageKey || typeof window === 'undefined') return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write errors (e.g., quota exceeded)
    }
  }, [checkedIds, hydrated, storageKey]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setCheckedIds([]);
  };

  const completedCount = items.filter((item) => checkedIds.includes(item.id)).length;
  const totalCount = items.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
            {eyebrow}
          </p>
          <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
          {subtitle && <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="text-xs font-semibold text-slate-700 bg-[#edf4fb] border border-blue-100 px-3 py-1.5 rounded-full">
            {completedCount} of {totalCount} completed ({percentage}%)
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-blue-700 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <ul className="space-y-3">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`w-full text-left rounded-2xl border p-4 transition flex items-start gap-3.5 ${
                  isChecked
                    ? 'border-blue-200 bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/60'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                    isChecked
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <Check size={13} strokeWidth={2.75} />
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span
                    className={`block text-sm font-semibold ${
                      isChecked ? 'text-slate-500 line-through' : 'text-slate-900'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.note && (
                    <span className="block text-xs text-slate-600 leading-relaxed">
                      {item.note}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
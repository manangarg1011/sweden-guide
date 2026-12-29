'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

export interface ChecklistItem {
  id: string;
  label: string;
  note?: string;
}

export interface ProgressChecklistProps {
  items: ChecklistItem[];
  storageKey?: string;
  defaultCheckedIds?: readonly string[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
}

const STORAGE_PREFIX = 'nowyouknow:checklist:v1:';

function readStoredIds(namespacedKey: string): string[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(namespacedKey);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return Array.from(new Set(parsed.filter((v): v is string => typeof v === 'string')));
  } catch {
    return null;
  }
}

function writeStoredIds(namespacedKey: string, ids: readonly string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(namespacedKey, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-mode write errors
  }
}

export default function ProgressChecklist({
  items,
  storageKey,
  defaultCheckedIds = [],
  eyebrow = 'Checklist',
  heading = 'Readiness checklist',
  subtitle,
}: ProgressChecklistProps) {
  const namespacedKey = storageKey ? `${STORAGE_PREFIX}${storageKey}` : null;
  const validIds = useMemo(() => new Set(items.map((item) => item.id)), [items]);

  const defaultCheckedRef = useRef(defaultCheckedIds);
  defaultCheckedRef.current = defaultCheckedIds;

  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    Array.from(new Set(defaultCheckedRef.current.filter((id) => validIds.has(id))))
  );
  const [hydratedKey, setHydratedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!namespacedKey) {
      setCheckedIds(Array.from(new Set(defaultCheckedRef.current.filter((id) => validIds.has(id)))));
      setHydratedKey(null);
      return;
    }

    const stored = readStoredIds(namespacedKey);
    if (stored !== null) {
      setCheckedIds(stored.filter((id) => validIds.has(id)));
    } else {
      setCheckedIds(Array.from(new Set(defaultCheckedRef.current.filter((id) => validIds.has(id)))));
    }
    setHydratedKey(namespacedKey);

    const onStorage = (e: StorageEvent) => {
      if (e.key !== namespacedKey) return;
      const next = readStoredIds(namespacedKey);
      setCheckedIds(next ? next.filter((id) => validIds.has(id)) : []);
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [namespacedKey, validIds]);

  useEffect(() => {
    if (!namespacedKey || hydratedKey !== namespacedKey) return;
    writeStoredIds(namespacedKey, checkedIds);
  }, [checkedIds, hydratedKey, namespacedKey]);

  const toggleItem = useCallback((id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const resetAll = useCallback(() => {
    setCheckedIds([]);
    if (namespacedKey) {
      writeStoredIds(namespacedKey, []);
    }
  }, [namespacedKey]);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);
  const completedCount = items.filter((item) => checkedSet.has(item.id)).length;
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

      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-blue-700 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <ul className="space-y-3">
        {items.map((item) => {
          const isChecked = checkedSet.has(item.id);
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
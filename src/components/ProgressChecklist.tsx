'use client';

import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

export interface ChecklistItem {
  id: string;
  label: string;
  note: string;
}

interface ProgressChecklistProps {
  heading: string;
  subtitle: string;
  items: ChecklistItem[];
  defaultCheckedIds?: string[];
}

export default function ProgressChecklist({
  heading,
  subtitle,
  items,
  defaultCheckedIds = [],
}: ProgressChecklistProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(defaultCheckedIds);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPercent =
    items.length === 0 ? 0 : Math.round((checkedIds.length / items.length) * 100);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-7 md:p-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold">{heading}</h2>
          <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
        </div>
        <span className="text-sm font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full">
          {progressPercent}% ready
        </span>
      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-[#1558a6] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="divide-y divide-slate-100">
        {items.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className="w-full text-left py-4 flex items-start gap-3.5 hover:bg-slate-50/80 px-2 rounded-xl transition"
            >
              {checked ? (
                <CheckCircle2 size={20} className="text-blue-700 flex-shrink-0 mt-0.5" />
              ) : (
                <Circle size={20} className="text-slate-300 flex-shrink-0 mt-0.5" />
              )}
              <div>
                <div
                  className={`font-semibold text-sm ${
                    checked ? 'line-through text-slate-400' : 'text-slate-900'
                  }`}
                >
                  {item.label}
                </div>
                <p className="text-xs text-slate-500 mt-1">{item.note}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
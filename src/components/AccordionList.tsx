'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  id: string;
  title: string;
  badge?: string;
  summary?: string;
  points: string[];
}

interface AccordionListProps {
  heading?: string;
  subtitle?: string;
  items: AccordionItem[];
  defaultOpenIds?: string[];
  allowMultiple?: boolean;
}

export default function AccordionList({
  heading,
  subtitle,
  items,
  defaultOpenIds,
  allowMultiple = true,
}: AccordionListProps) {
  const initialOpen =
    defaultOpenIds ?? (items.length > 0 ? [items[0].id] : []);

  const [openIds, setOpenIds] = useState<string[]>(initialOpen);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  return (
    <div className="space-y-4">
      {(heading || subtitle) && (
        <div className="space-y-1">
          {heading && <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>}
          {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
        </div>
      )}

      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      0{index + 1}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-blue-50 text-blue-700 px-2.5 py-0.5 text-xs font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-bold text-slate-900">{item.title}</div>
                  {item.summary && (
                    <p className="text-sm text-slate-600">{item.summary}</p>
                  )}
                </div>

                <ChevronDown
                  size={20}
                  className={`text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                id={`accordion-panel-${item.id}`}
                className={`grid transition-all duration-200 ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                    <ul className="space-y-3">
                      {item.points.map((point, idx) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-slate-700"
                        >
                          <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold text-xs grid place-items-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
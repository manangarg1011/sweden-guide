'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  summary?: string;
  defaultOpen?: boolean;
  keepMounted?: boolean;
  collapsedLabel?: string;
  expandedLabel?: string;
  children: ReactNode;
}

export default function CollapsibleSection({
  id,
  eyebrow,
  title,
  summary,
  defaultOpen = false,
  keepMounted = false,
  collapsedLabel = 'Know more',
  expandedLabel = 'Show less',
  children,
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const panelClassName =
    'px-7 md:px-10 pb-8 md:pb-10 pt-4 border-t border-slate-100';

  return (
    <section
      id={id}
      className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full px-7 md:px-10 py-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
      >
        <div className="space-y-1">
          {eyebrow && (
            <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          {summary && <p className="text-sm text-slate-600">{summary}</p>}
        </div>

        <div className="flex flex-col items-center gap-1 flex-shrink-0 text-slate-500">
          <ChevronDown
            size={22}
            className={`transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-blue-700' : ''
            }`}
          />
          <span
            className={`text-[11px] font-semibold tracking-wide whitespace-nowrap ${
              isOpen ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            {isOpen ? expandedLabel : collapsedLabel}
          </span>
        </div>
      </button>

      {keepMounted ? (
        <div
          className={isOpen ? panelClassName : 'hidden'}
          aria-hidden={!isOpen}
        >
          {children}
        </div>
      ) : (
        isOpen && <div className={panelClassName}>{children}</div>
      )}
    </section>
  );
}
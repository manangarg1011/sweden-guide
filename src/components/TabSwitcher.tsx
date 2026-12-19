'use client';

import type { ComponentType } from 'react';

export interface TabOption<T extends string> {
  value: T;
  label: string;
  icon?: ComponentType<{ size?: number; className?: string }>;
}

interface TabSwitcherProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  variant?: 'pill' | 'step';
  numbered?: boolean;
  className?: string;
}

export default function TabSwitcher<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  variant = 'pill',
  numbered = false,
  className = '',
}: TabSwitcherProps<T>) {
  if (variant === 'step') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`flex flex-wrap gap-2 ${className}`}
      >
        {options.map((opt, index) => {
          const isSelected = opt.value === value;
          const Icon = opt.icon;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChange(opt.value)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                isSelected
                  ? 'bg-[#1558a6] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {numbered && <span>{index + 1}.</span>}
              {Icon && <Icon size={15} />}
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap rounded-xl bg-slate-100 p-1 ${className}`}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
              isSelected
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {Icon && <Icon size={15} />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
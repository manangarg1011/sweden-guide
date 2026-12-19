export type StatusVariant = 'available' | 'in-progress' | 'coming-soon';

interface StatusBadgeProps {
  status: StatusVariant;
  label?: string;
}

const badgeStyles: Record<StatusVariant, { classes: string; defaultLabel: string; showDot: boolean }> = {
  available: {
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    defaultLabel: 'Available now',
    showDot: true,
  },
  'in-progress': {
    classes: 'bg-amber-50 text-amber-800 border-amber-200',
    defaultLabel: 'In progress',
    showDot: false,
  },
  'coming-soon': {
    classes: 'bg-slate-100 text-slate-600 border-slate-200',
    defaultLabel: 'Coming soon',
    showDot: false,
  },
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const style = badgeStyles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap ${style.classes}`}
    >
      {style.showDot && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
      {label ?? style.defaultLabel}
    </span>
  );
}
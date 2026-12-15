import { Clock } from 'lucide-react';

export interface TimelinePhase {
  phase: string;
  title: string;
  items: string[];
}

interface StageTimelineProps {
  eyebrow?: string;
  heading: string;
  phases: TimelinePhase[];
}

export default function StageTimeline({
  eyebrow = 'Step-by-step pacing',
  heading,
  phases,
}: StageTimelineProps) {
  return (
    <section>
      <div className="mb-8">
        <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-2">
          {eyebrow}
        </p>
        <h2 className="text-2xl md:text-3xl font-bold">{heading}</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {phases.map((block, idx) => (
          <div
            key={block.phase}
            className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                <Clock size={13} /> Stage 0{idx + 1} · {block.phase}
              </span>
              <h3 className="text-lg font-bold mt-4">{block.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
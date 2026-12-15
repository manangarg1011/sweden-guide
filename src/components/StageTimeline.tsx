export interface TimelinePhase {
    phase: string;
    title: string;
    items: string[];
  }
  
  interface StageTimelineProps {
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
    phases: TimelinePhase[];
  }
  
  export default function StageTimeline({
    eyebrow = 'Step-by-step plan',
    heading,
    subtitle,
    phases,
  }: StageTimelineProps) {
    return (
      <section className="bg-white rounded-3xl border border-slate-200 p-7 md:p-10 shadow-sm">
        {heading && (
          <div className="pb-6 border-b border-slate-100">
            {eyebrow && (
              <p className="text-blue-700 font-semibold text-xs uppercase tracking-widest mb-1">
                {eyebrow}
              </p>
            )}
            <h2 className="text-2xl font-bold text-slate-900">{heading}</h2>
            {subtitle && (
              <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">{subtitle}</p>
            )}
          </div>
        )}
  
        <div className={`${heading ? 'mt-7' : ''} grid md:grid-cols-3 gap-6`}>
          {phases.map((stage, index) => (
            <div
              key={stage.phase}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                    {stage.phase}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{stage.title}</h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-700 shrink-0 mt-2" />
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
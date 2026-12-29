import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const CHECKLIST_ITEMS = [
  'Prepare essential documents',
  'Explore housing options',
  'Learn about registration',
  'Understand everyday services',
] as const;

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0b376c] via-[#1558a6] to-[#2e81b7] text-white">
      <div className="absolute -right-24 -top-28 w-96 h-96 rounded-full border-[60px] border-white/5 pointer-events-none" />
      <div className="absolute right-20 bottom-[-190px] w-[500px] h-[500px] rounded-full border-[80px] border-white/5 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 py-24 md:py-28 grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3">
            <p className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.18em] text-[#FFFFFF] mb-5">
                <span>🇸🇪</span>
                <span>Your new chapter starts here</span>
            </p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.12] tracking-tight">
            Moving to Sweden?
            <br />
            <span className="text-[#f7ce55]">Feel at home faster.</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-xl mt-7 leading-relaxed">
            Clear, practical guides to help you navigate housing, work, healthcare, family life and everyday essentials in Sweden.
          </p>
          <div className="flex flex-wrap gap-3 mt-9">
            <Link
              href="/topics/before-you-move?from=hero"
              className="bg-[#f7ce55] hover:bg-yellow-300 text-slate-950 rounded-full px-7 py-3.5 font-bold flex items-center gap-2 transition"
            >
              Start: Before you move <ArrowRight size={18} />
            </Link>
            <a
              href="#topics"
              className="border border-white/50 hover:bg-white/10 rounded-full px-7 py-3.5 font-semibold transition"
            >
              Browse all topics
            </a>
          </div>
        </div>

        <div className="md:col-span-2 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-6 shadow-2xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="rounded-xl bg-white/20 p-3">
              <CheckCircle2 />
            </span>
            <div>
              <div className="font-bold text-lg">Your arrival checklist</div>
              <div className="text-blue-100 text-sm">A simple place to begin</div>
            </div>
          </div>

          {CHECKLIST_ITEMS.map((item, i) => (
            <div key={item} className="flex items-center gap-3 py-3 border-t border-white/15">
              <span
                className={`w-6 h-6 rounded-full grid place-items-center text-xs shrink-0 ${
                  i === 0 ? 'bg-[#f7ce55] text-slate-900 font-bold' : 'border border-white/50'
                }`}
              >
                {i === 0 ? '✓' : i + 1}
              </span>
              <span className="text-sm">{item}</span>
            </div>
          ))}

          <p className="text-xs text-blue-100 mt-4">
            Illustrative checklist. Requirements vary by situation.
          </p>
        </div>
      </div>
    </section>
  );
}
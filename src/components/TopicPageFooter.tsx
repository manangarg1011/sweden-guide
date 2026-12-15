import { ShieldCheck } from 'lucide-react';

export default function TopicPageFooter() {
  return (
    <footer className="bg-[#102b4c] text-white mt-12">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm">
        <span className="font-semibold">🇸🇪 Your Sweden Guide</span>
        <span className="text-blue-200 inline-flex items-center gap-1.5">
          <ShieldCheck size={15} /> General guidance only — always verify with official Swedish agencies
        </span>
      </div>
    </footer>
  );
}
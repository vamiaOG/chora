import { ArrowRight } from 'lucide-react';

export default function FeatureCard({ icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full min-h-[116px] p-5 rounded-2xl bg-white border border-[#E2EAE3] hover:border-[#244D3B] shadow-[0_4px_18px_rgba(27,67,50,0.05)] hover:shadow-[0_8px_24px_rgba(27,67,50,0.09)] transition-all text-left flex items-center gap-4 cursor-pointer relative"
    >
      <div
        className="w-14 h-14 rounded-full bg-[#D8ECD9] text-[#1E4635] flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        <Icon className="w-7 h-7" />
      </div>

      <div className="flex-1 min-w-0 pr-8">
        <h2 className="text-base sm:text-lg font-bold text-[#1B4332] leading-snug">{title}</h2>
        <p className="text-xs sm:text-sm text-[#4B5563] mt-0.5 leading-relaxed">{subtitle}</p>
      </div>

      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full bg-[#E6F2E8] group-hover:bg-[#244D3B] text-[#1E4635] group-hover:text-white flex items-center justify-center shrink-0 self-end transition-colors"
      >
        <ArrowRight className="w-4 h-4" />
      </span>
    </button>
  );
}

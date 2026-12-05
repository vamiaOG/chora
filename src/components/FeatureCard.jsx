export default function FeatureCard({ icon: Icon, title, subtitle, accentColor, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full min-h-[120px] p-5 rounded-2xl bg-white border border-[#E5E0D5] hover:border-[#1B4332] shadow-sm hover:shadow transition-all text-left flex flex-col justify-between gap-3 cursor-pointer"
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${accentColor}`}
        aria-hidden="true"
      >
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h2 className="text-base font-bold text-[#1F2937] leading-snug">{title}</h2>
        <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{subtitle}</p>
      </div>
    </button>
  );
}

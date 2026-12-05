import { MapPin, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FacilityCard({ facility, onSelect }) {
  const { t } = useLanguage();

  return (
    <article className="bg-white border border-[#E5E0D5] rounded-2xl p-4 shadow-sm space-y-3">
      <div className="flex items-start justify-between gap-2">
        <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#1F2937]">
          {t('app.notRealService')}
        </span>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F3EFE8] text-[#1B4332]">
          {t(`findHelp.categories.${facility.category}`)}
        </span>
      </div>

      <div>
        <h3 className="text-base font-bold text-[#1F2937]">{facility.name}</h3>
        <p className="text-xs text-[#4B5563] mt-1 inline-flex items-start gap-1">
          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <span>{facility.fictionalLocation}</span>
        </p>
      </div>

      <p className="text-sm text-[#374151] leading-relaxed">{facility.shortDescription}</p>

      <button
        type="button"
        onClick={() => onSelect(facility)}
        className="w-full min-h-12 px-4 rounded-full border border-[#CFE3D2] bg-[#EDF5EE] hover:bg-[#DFEDE1] text-[#1B4332] text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
      >
        <span>{t('findHelp.viewDetails')}</span>
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </article>
  );
}

import { ArrowLeft, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTLINES } from '../data/hotlines';
import HotlineCard from './HotlineCard';

export default function EmergencyAccess({ onBack }) {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#C0392B]">{t('emergency.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('emergency.subtitle')}</p>
      </header>

      {language !== 'en' && t('emergency.draftReviewNotice') && (
        <div
          role="note"
          className="p-3 rounded-xl bg-[#FEF3C7] border border-[#D97706]/40 text-xs font-bold text-[#1F2937]"
        >
          {t('emergency.draftReviewNotice')}
        </div>
      )}

      <div className="space-y-3">
        {HOTLINES.map((item) => (
          <HotlineCard key={item.id} hotline={item} />
        ))}
      </div>

      <footer className="bg-[#FAF8F5] border border-[#E5E0D5] rounded-2xl p-4 space-y-1.5 text-xs text-[#4B5563] leading-relaxed">
        <p className="flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 text-[#1B4332] mt-0.5" aria-hidden="true" />
          <span>{t('emergency.availabilityNote')}</span>
        </p>
        <p>{t('emergency.callDisclaimer')}</p>
        <p>{t('emergency.separateNote')}</p>
        <p>{t('app.historyNotice')}</p>
      </footer>
    </div>
  );
}

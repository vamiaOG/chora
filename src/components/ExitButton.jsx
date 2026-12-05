import { LogOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ExitButton({ onExit }) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onExit}
      aria-label={t('nav.exitAria')}
      className="min-h-12 px-4 rounded-xl bg-[#1F2937] hover:bg-[#111827] text-[#FAF8F5] text-sm font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
    >
      <LogOut className="w-4 h-4" aria-hidden="true" />
      <span>{t('nav.exit')}</span>
    </button>
  );
}

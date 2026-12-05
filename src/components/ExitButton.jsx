import { LogOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ExitButton({ onExit }) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onExit}
      aria-label={t('nav.exitAria')}
      className="min-h-12 px-4 rounded-full border border-[#D4E0D7] bg-white hover:bg-[#EDF5EE] text-[#1B4332] text-sm font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors shadow-[0_1px_3px_rgba(27,67,50,0.05)]"
    >
      <LogOut className="w-4 h-4" aria-hidden="true" />
      <span>{t('nav.exit')}</span>
    </button>
  );
}

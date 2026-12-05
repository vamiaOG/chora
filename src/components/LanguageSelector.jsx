import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage, languages, t } = useLanguage();

  return (
    <div className="inline-flex items-center gap-1.5">
      <Globe className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
      <label htmlFor="app-language-select" className="sr-only">
        {t('app.languageLabel')}
      </label>
      <select
        id="app-language-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="h-12 px-2.5 py-0 leading-normal rounded-xl border border-[#D1C9BA] bg-white text-sm font-medium text-[#1F2937] cursor-pointer"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

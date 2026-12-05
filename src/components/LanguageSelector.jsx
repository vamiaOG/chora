import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage, languages, t } = useLanguage();

  return (
    <div className="relative inline-flex items-center">
      <Globe
        className="w-4 h-4 text-[#244D3B] absolute left-3.5 pointer-events-none"
        aria-hidden="true"
      />
      <label htmlFor="app-language-select" className="sr-only">
        {t('app.languageLabel')}
      </label>
      <select
        id="app-language-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="appearance-none h-12 pl-9 pr-8 rounded-full border border-[#D4E0D7] bg-white hover:bg-[#F3F8F4] text-sm font-semibold text-[#1B4332] cursor-pointer transition-colors"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeLabel}
          </option>
        ))}
      </select>
      <ChevronDown
        className="w-4 h-4 text-[#244D3B] absolute right-3 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

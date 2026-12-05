import { useState } from 'react';
import { ArrowLeft, Plus, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Neutral Safe Mode screen triggered by PIN 0000.
 * Displays zero references to support services, safety features, or private user data.
 */
export default function SafeMode({ onReturnToPuzzle }) {
  const { t } = useLanguage();
  const [count, setCount] = useState(0);
  const [note, setNote] = useState('');

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col items-center justify-center px-4 py-8">
      <main className="w-full max-w-[420px] bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-6 space-y-6">
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#1F2937]">{t('safeMode.title')}</h1>
            <p className="text-sm text-[#4B5563] mt-0.5">{t('safeMode.subtitle')}</p>
          </div>
        </header>

        <section className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#6B7280]">
              {t('safeMode.tallyLabel')}
            </p>
            <p className="text-3xl font-bold text-[#1B4332] tabular-nums mt-0.5">{count}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCount(0)}
              aria-label={t('safeMode.reset')}
              className="min-h-12 min-w-12 px-3 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-[#1F2937] inline-flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              className="min-h-12 px-4 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t('safeMode.increment')}</span>
            </button>
          </div>
        </section>

        <section className="space-y-2">
          <label htmlFor="safe-scratchpad" className="block text-sm font-medium text-[#1F2937]">
            {t('safeMode.noteLabel')}
          </label>
          <textarea
            id="safe-scratchpad"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('safeMode.notePlaceholder')}
            className="w-full rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] p-3 text-sm text-[#1F2937]"
          />
        </section>

        <button
          type="button"
          onClick={onReturnToPuzzle}
          className="w-full min-h-12 px-4 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold text-[#1F2937] inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('safeMode.returnToPuzzle')}</span>
        </button>
      </main>
    </div>
  );
}

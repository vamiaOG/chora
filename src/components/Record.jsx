import { useState, useEffect } from 'react';
import { ArrowLeft, Play, Square, FileText, Trash2, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Record({ onBack }) {
  const { t } = useLanguage();
  const [simRunning, setSimRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [draftNote, setDraftNote] = useState('');
  const [sessionPreviews, setSessionPreviews] = useState([]);

  useEffect(() => {
    if (!simRunning) return;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [simRunning]);

  const formatDuration = (totalSec) => {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleToggleSim = () => {
    if (simRunning) {
      setSimRunning(false);
    } else {
      setSeconds(0);
      setSimRunning(true);
    }
  };

  const handleAddPreview = (e) => {
    e.preventDefault();
    const clean = draftNote.trim();
    if (!clean) return;
    setSessionPreviews((prev) => [
      { id: Date.now(), text: clean, duration: formatDuration(seconds) },
      ...prev,
    ]);
    setDraftNote('');
  };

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
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-2xl font-bold text-[#1B4332]">{t('record.title')}</h1>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#1F2937]">
            {t('app.simulatedBadge')}
          </span>
        </div>
      </header>

      <div
        role="note"
        className="p-3.5 rounded-xl bg-[#FDE8E5] border border-[#C0392B]/30 text-xs font-semibold text-[#1F2937] flex items-start gap-2.5 leading-relaxed"
      >
        <ShieldAlert className="w-4 h-4 text-[#C0392B] shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t('record.simulatedBanner')}</span>
      </div>

      {/* Simulated Timer Controls (No mic/camera APIs) */}
      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-4 text-center">
        <p className="text-3xl font-mono font-bold text-[#1F2937] tabular-nums">
          {formatDuration(seconds)}
        </p>
        <p role="status" className="text-xs text-[#4B5563]">
          {simRunning ? t('record.statusRunning') : t('record.statusIdle')}
        </p>
        <button
          type="button"
          onClick={handleToggleSim}
          className={`w-full min-h-12 px-4 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
            simRunning
              ? 'bg-[#C0392B] hover:bg-[#A93226] text-white'
              : 'bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5]'
          }`}
        >
          {simRunning ? (
            <>
              <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{t('record.stopSimulated')}</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{t('record.startSimulated')}</span>
            </>
          )}
        </button>
      </section>

      {/* Simulated Draft Note (Memory only) */}
      <form
        onSubmit={handleAddPreview}
        className="bg-white border border-[#E5E0D5] rounded-2xl p-4 space-y-3"
      >
        <label htmlFor="sim-note" className="block text-sm font-semibold text-[#1F2937]">
          {t('record.noteLabel')}
        </label>
        <textarea
          id="sim-note"
          rows={3}
          value={draftNote}
          onChange={(e) => setDraftNote(e.target.value)}
          placeholder={t('record.notePlaceholder')}
          className="w-full rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] p-3 text-sm"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!draftNote.trim()}
            className="flex-1 min-h-12 px-4 rounded-xl border border-[#1B4332] text-[#1B4332] hover:bg-[#E8F0EC] disabled:opacity-40 text-sm font-semibold cursor-pointer"
          >
            {t('record.addDemoEntry')}
          </button>
          {sessionPreviews.length > 0 && (
            <button
              type="button"
              onClick={() => setSessionPreviews([])}
              aria-label={t('record.clearSessionEntries')}
              className="min-h-12 px-3 rounded-xl border border-[#D1C9BA] hover:bg-[#F3EFE8] text-[#C0392B] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('record.clearSessionEntries')}</span>
            </button>
          )}
        </div>
      </form>

      {sessionPreviews.length > 0 && (
        <div className="space-y-2">
          {sessionPreviews.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-white border border-[#E5E0D5] flex items-start justify-between gap-3"
            >
              <p className="text-sm text-[#1F2937]">{item.text}</p>
              <span className="text-xs font-mono text-[#6B7280] shrink-0">
                {t('app.simulatedBadge')} ({item.duration})
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Synthetic Demonstration Examples */}
      <section className="space-y-3 pt-2 border-t border-[#E5E0D5]">
        <h2 className="text-sm font-bold text-[#374151]">{t('record.examplesHeading')}</h2>

        <article className="bg-[#FAF8F5] border border-dashed border-[#D1C9BA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
              <FileText className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              {t('record.examples.oneTitle')}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
              {t('record.syntheticTag')}
            </span>
          </div>
          <p className="text-xs text-[#4B5563] leading-relaxed">{t('record.examples.oneBody')}</p>
        </article>

        <article className="bg-[#FAF8F5] border border-dashed border-[#D1C9BA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
              <FileText className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              {t('record.examples.twoTitle')}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
              {t('record.syntheticTag')}
            </span>
          </div>
          <p className="text-xs text-[#4B5563] leading-relaxed">{t('record.examples.twoBody')}</p>
        </article>
      </section>
    </div>
  );
}

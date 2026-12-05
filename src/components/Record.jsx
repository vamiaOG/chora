import { useState, useEffect } from 'react';
import { ArrowLeft, Play, Square, FileText, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Record({ onBack }) {
  const { t } = useLanguage();
  const [timerRunning, setTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [draftNote, setDraftNote] = useState('');
  const [sessionNotes, setSessionNotes] = useState([]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const formatDuration = (totalSec) => {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleToggleTimer = () => {
    if (timerRunning) {
      setTimerRunning(false);
    } else {
      setSeconds(0);
      setTimerRunning(true);
    }
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    const clean = draftNote.trim();
    if (!clean) return;
    setSessionNotes((prev) => [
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
          className="min-h-12 px-3 -ml-3 rounded-full hover:bg-[#EDF5EE] text-sm font-medium text-[#1B4332] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('record.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('record.simulatedBanner')}</p>
      </header>

      {/* Session Timer */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl shadow-[0_4px_18px_rgba(27,67,50,0.05)] p-5 space-y-4 text-center">
        <p className="text-3xl font-mono font-bold text-[#1F2937] tabular-nums">
          {formatDuration(seconds)}
        </p>
        <p role="status" className="text-xs text-[#4B5563]">
          {timerRunning ? t('record.statusRunning') : t('record.statusIdle')}
        </p>
        <button
          type="button"
          onClick={handleToggleTimer}
          className={`w-full min-h-12 px-5 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            timerRunning
              ? 'bg-[#C0392B] hover:bg-[#A93226] text-white'
              : 'bg-[#244D3B] hover:bg-[#1B4332] text-white'
          }`}
        >
          {timerRunning ? (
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

      {/* Session Draft Note (Memory only) */}
      <form
        onSubmit={handleAddNote}
        className="bg-white border border-[#E2EAE3] rounded-2xl shadow-[0_4px_18px_rgba(27,67,50,0.05)] p-4 space-y-3"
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
          className="w-full rounded-xl border border-[#D4E0D7] bg-[#FAF8F5] p-3 text-sm"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!draftNote.trim()}
            className="flex-1 min-h-12 px-4 rounded-full border border-[#CFE3D2] bg-[#EDF5EE] hover:bg-[#DFEDE1] text-[#1B4332] disabled:opacity-40 text-sm font-semibold cursor-pointer transition-colors"
          >
            {t('record.addDemoEntry')}
          </button>
          {sessionNotes.length > 0 && (
            <button
              type="button"
              onClick={() => setSessionNotes([])}
              aria-label={t('record.clearSessionEntries')}
              className="min-h-12 px-4 rounded-full border border-[#D1C9BA] hover:bg-[#F3EFE8] text-[#C0392B] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('record.clearSessionEntries')}</span>
            </button>
          )}
        </div>
      </form>

      {sessionNotes.length > 0 && (
        <div className="space-y-2">
          {sessionNotes.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-white border border-[#E2EAE3] flex items-start justify-between gap-3"
            >
              <p className="text-sm text-[#1F2937]">{item.text}</p>
              <span className="text-xs font-mono text-[#6B7280] shrink-0">{item.duration}</span>
            </div>
          ))}
        </div>
      )}

      {/* Sample Entries */}
      <section className="space-y-3 pt-2 border-t border-[#E2EAE3]">
        <h2 className="text-sm font-bold text-[#374151]">{t('record.examplesHeading')}</h2>

        <article className="bg-[#FAF8F5] border border-dashed border-[#D1C9BA] rounded-2xl p-4 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
            <FileText className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            {t('record.examples.oneTitle')}
          </span>
          <p className="text-xs text-[#4B5563] leading-relaxed">{t('record.examples.oneBody')}</p>
        </article>

        <article className="bg-[#FAF8F5] border border-dashed border-[#D1C9BA] rounded-2xl p-4 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2937]">
            <FileText className="w-4 h-4 text-[#244D3B]" aria-hidden="true" />
            {t('record.examples.twoTitle')}
          </span>
          <p className="text-xs text-[#4B5563] leading-relaxed">{t('record.examples.twoBody')}</p>
        </article>
      </section>
    </div>
  );
}

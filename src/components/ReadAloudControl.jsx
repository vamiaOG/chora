import { useState, useEffect } from 'react';
import { Volume2, Square, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ReadAloudControl({ text }) {
  const { language, t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [voiceWarning, setVoiceWarning] = useState(false);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported, text]);

  if (!isSupported) {
    return (
      <p className="text-xs text-[#6B7280] inline-flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{t('readAloud.unsupported')}</span>
      </p>
    );
  }

  const handleToggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = language.toLowerCase();
    const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix));

    if (match) {
      utterance.voice = match;
      utterance.lang = match.lang;
      setVoiceWarning(false);
    } else {
      utterance.lang = language;
      setVoiceWarning(true);
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={handleToggle}
        className={`min-h-12 px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
          speaking
            ? 'border-[#C0392B] bg-[#C0392B] text-white'
            : 'border-[#D1C9BA] bg-[#FAF8F5] hover:bg-[#F3EFE8] text-[#1F2937]'
        }`}
      >
        {speaking ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{t('readAloud.stop')}</span>
          </>
        ) : (
          <>
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>{t('readAloud.listen')}</span>
          </>
        )}
      </button>

      {voiceWarning && (
        <p className="text-xs text-[#B45309] bg-[#FEF3C7] px-2.5 py-1.5 rounded-lg">
          {t('readAloud.noVoiceForLang')} {t('readAloud.networkNote')}
        </p>
      )}
    </div>
  );
}

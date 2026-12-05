import { useState } from 'react';
import { ArrowLeft, AlertCircle, Send, Bot } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HOTLINES } from '../data/hotlines';
import HotlineCard from './HotlineCard';

/**
 * Deterministic multilingual keyword detection for urgent help terms across
 * English, Amharic, Afaan Oromoo, and Tigrinya. Not an AI or risk assessment.
 */
const URGENT_KEYWORDS = [
  // English
  'help', 'emergency', 'urgent', 'danger', 'unsafe', 'hurt', 'hit', 'police', 'ambulance', 'fire', 'attack', 'threat', 'now',
  // Amharic (Ethiopic & Latin)
  'እርዳታ', 'አደጋ', 'አስቸኳይ', 'ፖሊስ', 'አምቡላንስ', 'እሳት', 'ድረሱ', 'erdeta', 'irdata', 'adega', 'asichequay', 'polis',
  // Afaan Oromoo
  'gargaarsa', 'gargaari', 'balaa', 'hatattama', 'hatattamaa', 'poolisii', 'ambulaansii', 'ibidda',
  // Tigrinya (Ethiopic & Latin)
  'ሓገዝ', 'ሓደጋ', 'ህጹጽ', 'ኣምቡላንስ', 'ባርዕ', 'hagez', 'hadega', 'hitsuts',
];

export default function ScriptedAssistant({ onBack }) {
  const { language, t } = useLanguage();
  const [input, setInput] = useState('');
  const [activeKey, setActiveKey] = useState('default');
  const [urgentTriggered, setUrgentTriggered] = useState(false);

  const handleTopic = (topicKey) => {
    setActiveKey(topicKey);
    setUrgentTriggered(topicKey === 'urgent');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = input.trim().toLowerCase();
    if (!text) return;

    const hasUrgent = URGENT_KEYWORDS.some((kw) => text.includes(kw));
    if (hasUrgent) {
      setActiveKey('urgent');
      setUrgentTriggered(true);
    } else if (text.includes('talk') || text.includes('word') || text.includes('haasa') || text.includes('መናገር')) {
      setActiveKey('talk');
      setUrgentTriggered(false);
    } else if (text.includes('sms') || text.includes('contact') || text.includes('message') || text.includes('እውቂያ')) {
      setActiveKey('contacts');
      setUrgentTriggered(false);
    } else if (text.includes('priv') || text.includes('data') || text.includes('iccit') || text.includes('ግላዊ')) {
      setActiveKey('privacy');
      setUrgentTriggered(false);
    } else {
      setActiveKey('default');
      setUrgentTriggered(false);
    }
    setInput('');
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
          <h1 className="text-xl font-bold text-[#1B4332]">{t('assistant.title')}</h1>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#1F2937]">
            {t('app.notConnectedBadge')}
          </span>
        </div>
      </header>

      <div className="p-3.5 rounded-xl bg-[#FEF3C7] text-xs font-semibold text-[#1F2937] leading-relaxed">
        {t('assistant.disclaimer')}
      </div>

      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-4 space-y-4">
        <p className="text-xs font-medium text-[#4B5563]">{t('assistant.prompt')}</p>

        <div className="flex flex-wrap gap-2">
          {['urgent', 'talk', 'contacts', 'privacy'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleTopic(key)}
              className="min-h-12 px-3.5 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] hover:bg-[#E8F0EC] text-xs font-semibold text-[#1F2937] cursor-pointer"
            >
              {t(`assistant.quickTopics.${key}`)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="scripted-input" className="sr-only">
            {t('assistant.inputPlaceholder')}
          </label>
          <input
            id="scripted-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('assistant.inputPlaceholder')}
            className="flex-1 min-w-0 min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
          />
          <button
            type="submit"
            className="min-h-12 px-4 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t('assistant.send')}</span>
          </button>
        </form>

        <div
          role="status"
          className="p-4 rounded-xl bg-[#E8F0EC] border border-[#2D6A4F]/30 flex items-start gap-2.5"
        >
          <Bot className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-[#1F2937] leading-relaxed">
            {t(`assistant.responses.${activeKey}`)}
          </p>
        </div>
      </section>

      {urgentTriggered && (
        <section className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#FDE8E5] border border-[#C0392B]/40 text-xs font-semibold text-[#1F2937] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#C0392B] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t('assistant.urgentMatchBanner')}</span>
          </div>
          {language !== 'en' && (
            <p className="text-xs font-semibold text-[#B45309] bg-[#FEF3C7] px-3 py-2 rounded-xl">
              {t('emergency.draftReviewNotice')}
            </p>
          )}
          <div className="space-y-3">
            {HOTLINES.map((item) => (
              <HotlineCard key={item.id} hotline={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

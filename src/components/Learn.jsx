import { useState } from 'react';
import {
  ArrowLeft,
  AlertCircle,
  MessageCircle,
  Scale,
  HeartPulse,
  Building2,
  CheckSquare,
  Square,
  Bot,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import ReadAloudControl from './ReadAloudControl';
import ScriptedAssistant from './ScriptedAssistant';

const PATH_CONFIG = [
  { key: 'helpNow', icon: AlertCircle, color: 'text-[#C0392B] bg-[#FDE8E5]' },
  { key: 'someoneToTalk', icon: MessageCircle, color: 'text-[#1B4332] bg-[#E8F0EC]' },
  { key: 'legalInfo', icon: Scale, color: 'text-[#B45309] bg-[#FEF3C7]' },
  { key: 'medicalSupport', icon: HeartPulse, color: 'text-[#C0392B] bg-[#FDE8E5]' },
  { key: 'findFacility', icon: Building2, color: 'text-[#1F2937] bg-[#F3EFE8]' },
];

const SAFETY_PLAN_KEYS = ['saferPlace', 'trustedPerson', 'essentials', 'codeWord'];

export default function Learn({ safetyPlan, setSafetyPlan, onBack }) {
  const { language, t } = useLanguage();
  const [selectedPath, setSelectedPath] = useState('helpNow');
  const [showAssistant, setShowAssistant] = useState(false);

  if (showAssistant) {
    return <ScriptedAssistant onBack={() => setShowAssistant(false)} />;
  }

  const toggleSafetyItem = (key) => {
    setSafetyPlan((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const activeTitle = t(`learn.paths.${selectedPath}.title`);
  const activeSummary = t(`learn.paths.${selectedPath}.summary`);
  const activePoints = t(`learn.paths.${selectedPath}.points`);
  const phrases = t('learn.phrases');

  const combinedGuideText = [
    activeTitle,
    activeSummary,
    ...(Array.isArray(activePoints) ? activePoints : []),
  ].join('. ');

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('learn.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('learn.subtitle')}</p>
        {language !== 'en' && (
          <p className="text-xs font-semibold text-[#B45309] bg-[#FEF3C7] px-3 py-2 rounded-xl">
            {t('learn.draftNotice')}
          </p>
        )}
      </header>

      {/* Five Learning Paths Selector */}
      <nav aria-label={t('learn.title')} className="grid grid-cols-1 gap-2.5">
        {PATH_CONFIG.map(({ key, icon: Icon, color }) => {
          const isSelected = selectedPath === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedPath(key)}
              aria-current={isSelected ? 'true' : undefined}
              className={`w-full min-h-14 p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#1B4332] bg-[#E8F0EC]'
                  : 'border-[#E5E0D5] bg-white hover:bg-[#FAF8F5]'
              }`}
            >
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#1F2937]">{t(`learn.paths.${key}.title`)}</p>
                <p className="text-xs text-[#4B5563]">{t(`learn.paths.${key}.summary`)}</p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Selected Learning Path Content */}
      <article className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-[#1B4332]">{activeTitle}</h2>
        <p className="text-sm text-[#374151]">{activeSummary}</p>
        <ul className="space-y-2 text-sm text-[#1F2937] list-disc list-inside leading-relaxed">
          {Array.isArray(activePoints) &&
            activePoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
        </ul>
        <div className="pt-1">
          <ReadAloudControl text={combinedGuideText} />
        </div>
      </article>

      {/* Words I Can Say */}
      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-3">
        <div>
          <h2 className="text-base font-bold text-[#1F2937]">{t('learn.phrasesTitle')}</h2>
          <p className="text-xs text-[#4B5563] mt-0.5">{t('learn.phrasesSubtitle')}</p>
        </div>
        <div className="space-y-2.5">
          {Array.isArray(phrases) &&
            phrases.map((phrase, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] text-sm text-[#1F2937] space-y-2"
              >
                <p className="leading-relaxed">&ldquo;{phrase}&rdquo;</p>
                <ReadAloudControl text={phrase} />
              </div>
            ))}
        </div>
      </section>

      {/* Personal Safety Plan (Memory Only) */}
      <section className="bg-white border border-[#E5E0D5] rounded-2xl p-5 space-y-3">
        <div>
          <h2 className="text-base font-bold text-[#1F2937]">{t('learn.safetyPlanTitle')}</h2>
          <p className="text-xs text-[#4B5563] mt-0.5">{t('learn.safetyPlanSubtitle')}</p>
        </div>
        <div className="space-y-2">
          {SAFETY_PLAN_KEYS.map((key) => {
            const checked = Boolean(safetyPlan[key]);
            return (
              <button
                key={key}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleSafetyItem(key)}
                className="w-full min-h-12 p-3 rounded-xl border border-[#E5E0D5] bg-[#FAF8F5] hover:bg-[#F3EFE8] text-left flex items-start gap-3 cursor-pointer"
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-[#6B7280] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span className={`text-sm leading-relaxed ${checked ? 'line-through text-[#6B7280]' : 'text-[#1F2937]'}`}>
                  {t(`learn.safetyPlanItems.${key}`)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Optional Scripted Assistant */}
      <button
        type="button"
        onClick={() => setShowAssistant(true)}
        className="w-full min-h-12 px-4 rounded-xl border border-[#1B4332] bg-white hover:bg-[#E8F0EC] text-[#1B4332] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <Bot className="w-4 h-4" aria-hidden="true" />
        <span>{t('learn.assistantOpen')}</span>
      </button>
    </div>
  );
}

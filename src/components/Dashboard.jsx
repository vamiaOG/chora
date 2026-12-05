import { Users, MapPin, ClipboardList, BookOpen, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FeatureCard from './FeatureCard';
import { HeroBotanicalBg, CornerLeavesAccent } from './BotanicalArtwork';

export default function Dashboard({ onNavigate }) {
  const { t } = useLanguage();

  const features = [
    {
      id: 'contacts',
      icon: Users,
      title: t('dashboard.cards.contacts.title'),
      subtitle: t('dashboard.cards.contacts.subtitle'),
    },
    {
      id: 'find-help',
      icon: MapPin,
      title: t('dashboard.cards.findHelp.title'),
      subtitle: t('dashboard.cards.findHelp.subtitle'),
    },
    {
      id: 'record',
      icon: ClipboardList,
      title: t('dashboard.cards.record.title'),
      subtitle: t('dashboard.cards.record.subtitle'),
    },
    {
      id: 'learn',
      icon: BookOpen,
      title: t('dashboard.cards.learn.title'),
      subtitle: t('dashboard.cards.learn.subtitle'),
    },
  ];

  return (
    <div className="relative space-y-6 pb-8">
      {/* Calm Botanical Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#DFECE1] px-6 py-8 sm:py-10">
        <HeroBotanicalBg />
        <div className="relative z-10 sm:pl-24 sm:text-center max-w-lg mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4332] tracking-tight leading-tight">
            {t('dashboard.title')}
          </h1>
          <p className="text-sm sm:text-base text-[#374151] mt-2 leading-relaxed">
            {t('dashboard.subtitle')}
          </p>
          <svg
            viewBox="0 0 180 10"
            className="w-36 h-2.5 mt-3 sm:mx-auto text-[#7CB088]"
            aria-hidden="true"
          >
            <path
              d="M4 7 Q 90 1 176 6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </section>

      {/* Exactly four main feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((item) => (
          <FeatureCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>

      {/* Prominent Need Help Now? Emergency Access Card */}
      <section className="rounded-2xl bg-[#E5F2E7] border border-[#CFE3D2] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_16px_rgba(27,67,50,0.04)]">
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full bg-[#244D3B] text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <PhoneCall className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1B4332]">
              {t('dashboard.emergencyBannerTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#374151] mt-0.5 leading-relaxed">
              {t('dashboard.emergencyBannerSubtitle')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('emergency')}
          className="min-h-12 px-5 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors"
        >
          <span>{t('dashboard.emergencyBannerButton')}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>

      {/* Privacy Notice Footer */}
      <footer className="relative pt-4 border-t border-[#E2EAE3] flex items-start gap-3 pr-16">
        <ShieldCheck className="w-6 h-6 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
          {t('app.privacyNote')}
        </p>
        <div className="absolute -bottom-8 -right-4 pointer-events-none">
          <CornerLeavesAccent />
        </div>
      </footer>
    </div>
  );
}

import { Users, MapPin, Mic, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FeatureCard from './FeatureCard';

export default function Dashboard({ onNavigate }) {
  const { t } = useLanguage();

  const features = [
    {
      id: 'contacts',
      icon: Users,
      title: t('dashboard.cards.contacts.title'),
      subtitle: t('dashboard.cards.contacts.subtitle'),
      accentColor: 'bg-[#E8F0EC] text-[#1B4332]',
    },
    {
      id: 'find-help',
      icon: MapPin,
      title: t('dashboard.cards.findHelp.title'),
      subtitle: t('dashboard.cards.findHelp.subtitle'),
      accentColor: 'bg-[#FEF3C7] text-[#B45309]',
    },
    {
      id: 'record',
      icon: Mic,
      title: t('dashboard.cards.record.title'),
      subtitle: t('dashboard.cards.record.subtitle'),
      accentColor: 'bg-[#FDE8E5] text-[#C0392B]',
    },
    {
      id: 'learn',
      icon: BookOpen,
      title: t('dashboard.cards.learn.title'),
      subtitle: t('dashboard.cards.learn.subtitle'),
      accentColor: 'bg-[#F3EFE8] text-[#1F2937]',
    },
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('dashboard.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('dashboard.subtitle')}</p>
      </header>

      {/* Exactly four main feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {features.map((item) => (
          <FeatureCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            accentColor={item.accentColor}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>

      <p className="text-xs text-[#4B5563] bg-white border border-[#E5E0D5] rounded-xl p-3.5 leading-relaxed">
        {t('app.privacyNote')}
      </p>
    </div>
  );
}

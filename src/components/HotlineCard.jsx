import { Phone, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { buildTelUri } from '../utils/privacyUtils';

export default function HotlineCard({ hotline }) {
  const { t } = useLanguage();
  const { autoCalling, requestCall } = useSettings();
  const telHref = buildTelUri(hotline.number);
  const serviceName = t(hotline.nameKey);

  return (
    <article className="bg-white border border-[#E5E0D5] rounded-2xl p-4 shadow-sm space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-[#1F2937]">{serviceName}</h2>
          <p className="text-2xl font-bold font-mono text-[#C0392B] mt-0.5">{hotline.number}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#1F2937] shrink-0">
          <AlertTriangle className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
          <span>{t('emergency.verifyBadge')}</span>
        </span>
      </div>

      <p className="text-sm text-[#374151] leading-relaxed">{t(hotline.descriptionKey)}</p>

      {autoCalling ? (
        <a
          href={telHref || '#'}
          className="w-full min-h-12 px-5 rounded-full bg-[#C0392B] hover:bg-[#A93226] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>
            {t('emergency.callButton')} {hotline.number}
          </span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            requestCall({
              name: serviceName,
              phone: hotline.number,
              isDemo: false,
            })
          }
          className="w-full min-h-12 px-5 rounded-full bg-[#C0392B] hover:bg-[#A93226] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>
            {t('emergency.callButton')} {hotline.number}
          </span>
        </button>
      )}
    </article>
  );
}

import { Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildTelUri } from '../utils/privacyUtils';

export default function CallConfirmModal({ target, onClose }) {
  const { t } = useLanguage();
  if (!target) return null;

  const telHref = buildTelUri(target.phone);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1F2937]/45 backdrop-blur-[1px] flex items-center justify-center px-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-confirm-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[400px] bg-white border border-[#E2EAE3] rounded-3xl shadow-xl p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full bg-[#D8ECD9] text-[#1E4635] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Phone className="w-5 h-5" />
            </div>
            <h2 id="call-confirm-title" className="text-lg font-bold text-[#1B4332]">
              {t('callConfirm.title')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('app.close')}
            className="min-h-12 min-w-12 rounded-full hover:bg-[#EDF5EE] text-[#374151] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-[#F7FAF7] border border-[#DFECE1] space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-base font-bold text-[#1F2937]">{target.name}</p>
            {target.isDemo && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
                {t('contacts.demoBadge')}
              </span>
            )}
          </div>
          <p className="text-xl font-mono font-bold text-[#244D3B]">{target.phone}</p>
        </div>

        <p className="text-xs text-[#4B5563] leading-relaxed">{t('callConfirm.notice')}</p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 px-4 rounded-full border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold text-[#1F2937] cursor-pointer"
          >
            {t('app.cancel')}
          </button>
          <a
            href={telHref || '#'}
            onClick={onClose}
            className="min-h-12 px-4 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t('callConfirm.confirm')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

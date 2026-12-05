import { useState, useCallback } from 'react';
import { ArrowLeft, MapPin, Send, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildSmsUri } from '../utils/privacyUtils';
import LocationDescription from './LocationDescription';

export default function SmsPreview({ contact, onClose }) {
  const { t } = useLanguage();
  // 'ask' | 'with_location' | 'without_location'
  const [step, setStep] = useState('ask');
  const [messageBody, setMessageBody] = useState(() => t('sms.templateWithoutLocation'));

  const handleSelectWithoutLocation = () => {
    setMessageBody(t('sms.templateWithoutLocation'));
    setStep('without_location');
  };

  const handleLocationChange = useCallback(
    (desc) => {
      const cleaned = desc ? desc.replace(/^near\s+/i, '').trim() : '';
      if (cleaned) {
        setMessageBody(t('sms.templateWithLocation', { location: cleaned }));
      } else {
        setMessageBody(t('sms.templateWithoutLocation'));
      }
    },
    [t]
  );

  const handleRemoveLocation = useCallback(() => {
    setMessageBody(t('sms.templateWithoutLocation'));
    setStep('without_location');
  }, [t]);

  const smsHref = buildSmsUri(contact.phone, messageBody);

  return (
    <section className="bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-5 space-y-5">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h2 className="text-xl font-bold text-[#1B4332]">{t('sms.title')}</h2>
      </header>

      <div className="p-3 rounded-xl bg-[#F3EFE8] text-sm flex flex-wrap items-center gap-2">
        <div>
          <span className="font-semibold text-[#1F2937]">{t('sms.recipient')}: </span>
          <span className="text-[#1B4332] font-bold">{contact.name}</span>
          <span className="text-[#4B5563] font-mono ml-2">({contact.phone})</span>
        </div>
        {contact.isDemo && (
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
            {t('contacts.demoBadge')}
          </span>
        )}
      </div>

      {step === 'ask' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] space-y-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#1F2937]">{t('sms.stepLocationQuestion')}</p>
            </div>
            <p className="text-xs text-[#4B5563] leading-relaxed">{t('sms.locationConsentNote')}</p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setStep('with_location')}
              className="w-full min-h-12 px-4 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] text-sm font-semibold cursor-pointer"
            >
              {t('sms.includeLocationYes')}
            </button>
            <button
              type="button"
              onClick={handleSelectWithoutLocation}
              className="w-full min-h-12 px-4 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-[#1F2937] text-sm font-semibold cursor-pointer"
            >
              {t('sms.includeLocationNo')}
            </button>
          </div>
        </div>
      )}

      {step !== 'ask' && (
        <div className="space-y-4">
          {step === 'with_location' && (
            <LocationDescription
              onLocationChange={handleLocationChange}
              onRemoveLocation={handleRemoveLocation}
            />
          )}

          <div className="space-y-1.5">
            <label htmlFor="sms-message-editor" className="block text-sm font-semibold text-[#1F2937]">
              {t('sms.previewLabel')}
            </label>
            <textarea
              id="sms-message-editor"
              rows={5}
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              className="w-full rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] p-3 text-sm text-[#1F2937] leading-relaxed"
            />
          </div>

          <a
            href={smsHref || '#'}
            className="w-full min-h-12 px-4 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] font-semibold text-sm inline-flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t('sms.openSmsApp')}</span>
          </a>

          <div className="flex items-start gap-2 text-xs text-[#4B5563] bg-[#FEF3C7]/60 p-3 rounded-xl leading-relaxed">
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#B45309] mt-0.5" aria-hidden="true" />
            <div>
              <p>{t('sms.smsHonesty')}</p>
              <p className="mt-1">{t('app.historyNotice')}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

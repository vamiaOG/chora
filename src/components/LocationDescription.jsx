import { useState, useEffect } from 'react';
import { MapPin, Loader2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { requestApproximatePlace } from '../utils/locationUtils';

export default function LocationDescription({ onLocationChange, onRemoveLocation }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState('locating'); // locating | matched | outside_coverage | denied | unavailable | unsupported
  const [placeText, setPlaceText] = useState('');

  useEffect(() => {
    let active = true;
    requestApproximatePlace().then((res) => {
      if (!active) return;
      setStatus(res.status);
      if (res.status === 'matched' && res.description) {
        setPlaceText(res.description);
        onLocationChange(res.description);
      }
    });
    return () => {
      active = false;
    };
  }, [onLocationChange]);

  const handleManualChange = (val) => {
    setPlaceText(val);
    onLocationChange(val.trim());
  };

  return (
    <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] space-y-3">
      {status === 'locating' && (
        <div className="flex items-center gap-2 text-sm text-[#1B4332] font-medium">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>{t('sms.locating')}</span>
        </div>
      )}

      {status === 'matched' && (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B4332]">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('sms.locationMatched')}</span>
          </div>
          <p className="text-xs text-[#4B5563]">{t('sms.locationApproximateNotice')}</p>
        </div>
      )}

      {status !== 'locating' && status !== 'matched' && (
        <p className="text-xs text-[#B45309] bg-[#FEF3C7] p-2.5 rounded-lg leading-relaxed">
          {t('sms.locationUnavailable')}
        </p>
      )}

      <div>
        <label htmlFor="manual-location-desc" className="block text-xs font-semibold text-[#1F2937] mb-1">
          {t('sms.manualLocationLabel')}
        </label>
        <input
          id="manual-location-desc"
          type="text"
          value={placeText}
          onChange={(e) => handleManualChange(e.target.value)}
          placeholder={t('sms.manualLocationPlaceholder')}
          className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-white text-sm"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          setPlaceText('');
          onRemoveLocation();
        }}
        className="min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-xs font-semibold text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
        <span>{t('sms.removeLocation')}</span>
      </button>
    </div>
  );
}

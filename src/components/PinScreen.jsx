import { useState } from 'react';
import { Delete, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function PinScreen({ onVerifyPin, onUnlock, onSafeMode, onCancel }) {
  const { t } = useLanguage();
  const [digits, setDigits] = useState('');
  const [checking, setChecking] = useState(false);

  const evaluatePin = async (code) => {
    setChecking(true);
    try {
      if (code === '0000') {
        onSafeMode();
        return;
      }
      const valid = await onVerifyPin(code);
      if (valid) {
        onUnlock();
      } else {
        // Return silently to the puzzle without revealing hints
        onCancel();
      }
    } finally {
      setChecking(false);
    }
  };

  const handleDigit = (d) => {
    if (checking || digits.length >= 4) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === 4) {
      setTimeout(() => evaluatePin(next), 120);
    }
  };

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setDigits('');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col items-center justify-center px-4 py-8">
      <main className="w-full max-w-[380px] bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-12 min-w-12 px-3 rounded-xl hover:bg-[#F3EFE8] text-[#1F2937] inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t('app.back')}</span>
          </button>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#1F2937]">
            {t('app.demoBadge')}
          </span>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-[#1F2937]">{t('pin.title')}</h1>
          <p className="text-sm text-[#4B5563] mt-1">{t('pin.subtitle')}</p>

          <div
            className="flex justify-center gap-3 mt-5"
            aria-label={`${digits.length} of 4 digits entered`}
          >
            {[0, 1, 2, 3].map((slot) => {
              const filled = slot < digits.length;
              return (
                <div
                  key={slot}
                  className={`w-11 h-12 rounded-xl border-2 flex items-center justify-center text-xl font-bold ${
                    filled
                      ? 'border-[#1B4332] bg-[#E8F0EC] text-[#1B4332]'
                      : 'border-[#D1C9BA] bg-[#FAF8F5]'
                  }`}
                >
                  {filled ? '•' : ''}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleDigit(num)}
              className="min-h-14 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFE8] active:bg-[#E5E0D5] border border-[#E5E0D5] text-xl font-semibold text-[#1F2937] cursor-pointer"
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={handleClear}
            className="min-h-14 rounded-xl bg-[#F3EFE8] hover:bg-[#E5E0D5] text-sm font-medium text-[#1F2937] cursor-pointer"
          >
            {t('pin.clear')}
          </button>
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="min-h-14 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFE8] active:bg-[#E5E0D5] border border-[#E5E0D5] text-xl font-semibold text-[#1F2937] cursor-pointer"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            aria-label={t('pin.backspace')}
            className="min-h-14 rounded-xl bg-[#F3EFE8] hover:bg-[#E5E0D5] text-[#1F2937] flex items-center justify-center cursor-pointer"
          >
            <Delete className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs text-[#6B7280] text-center mt-5">{t('pin.demoDisclaimer')}</p>
      </main>
    </div>
  );
}

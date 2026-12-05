import { useState } from 'react';
import { ArrowLeft, Lock, PhoneCall, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';

export default function Settings({ onBack }) {
  const { t } = useLanguage();
  const {
    pinEnabled,
    autoCalling,
    enablePinProtection,
    changePin,
    disablePinProtection,
    setAutoCalling,
  } = useSettings();

  // 'none' | 'enable' | 'change' | 'disable'
  const [pinFlow, setPinFlow] = useState('none');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [pinStatus, setPinStatus] = useState('');

  const resetPinFields = () => {
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setPinError('');
  };

  const handleTogglePin = () => {
    setPinStatus('');
    resetPinFields();
    if (!pinEnabled) {
      setPinFlow((prev) => (prev === 'enable' ? 'none' : 'enable'));
    } else {
      setPinFlow((prev) => (prev === 'disable' ? 'none' : 'disable'));
    }
  };

  const sanitizePinInput = (val) => val.replace(/\D/g, '').slice(0, 4);

  const handleEnableSubmit = async (e) => {
    e.preventDefault();
    setPinError('');
    if (!/^\d{4}$/.test(newPin)) {
      setPinError(t('settings.pinLengthError'));
      return;
    }
    if (newPin === '0000') {
      setPinError(t('settings.pinReservedError'));
      return;
    }
    if (newPin !== confirmPin) {
      setPinError(t('settings.pinMismatchError'));
      return;
    }
    await enablePinProtection(newPin);
    resetPinFields();
    setPinFlow('none');
    setPinStatus(t('settings.pinEnabledSuccess'));
  };

  const handleChangeSubmit = async (e) => {
    e.preventDefault();
    setPinError('');
    if (!/^\d{4}$/.test(currentPin) || !/^\d{4}$/.test(newPin)) {
      setPinError(t('settings.pinLengthError'));
      return;
    }
    if (newPin === '0000') {
      setPinError(t('settings.pinReservedError'));
      return;
    }
    if (newPin !== confirmPin) {
      setPinError(t('settings.pinMismatchError'));
      return;
    }
    const ok = await changePin(currentPin, newPin);
    if (!ok) {
      setPinError(t('settings.pinIncorrectError'));
      return;
    }
    resetPinFields();
    setPinFlow('none');
    setPinStatus(t('settings.pinChangedSuccess'));
  };

  const handleDisableSubmit = async (e) => {
    e.preventDefault();
    setPinError('');
    if (!/^\d{4}$/.test(currentPin)) {
      setPinError(t('settings.pinLengthError'));
      return;
    }
    const ok = await disablePinProtection(currentPin);
    if (!ok) {
      setPinError(t('settings.pinIncorrectError'));
      return;
    }
    resetPinFields();
    setPinFlow('none');
    setPinStatus(t('settings.pinDisabledSuccess'));
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 px-3 -ml-3 rounded-full hover:bg-[#EDF5EE] text-sm font-medium text-[#1B4332] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('settings.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('settings.subtitle')}</p>
      </header>

      {/* Optional PIN Protection */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl shadow-[0_4px_18px_rgba(27,67,50,0.05)] p-5 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="w-11 h-11 rounded-full bg-[#D8ECD9] text-[#1E4635] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 id="pin-toggle-label" className="text-base font-bold text-[#1B4332]">
                {t('settings.pinProtectionLabel')}
              </h2>
              <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">
                {t('settings.pinProtectionDesc')}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={pinEnabled}
            aria-labelledby="pin-toggle-label"
            onClick={handleTogglePin}
            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
              pinEnabled
                ? 'bg-[#244D3B] border-[#244D3B]'
                : 'bg-[#E5E7EB] border-[#D1D5DB]'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                pinEnabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-start gap-2 text-xs text-[#1F2937] bg-[#FEF3C7]/70 p-3 rounded-xl leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t('settings.pinDemoNotice')}</span>
        </div>

        {pinStatus && (
          <p
            role="status"
            className="text-xs font-semibold text-[#1B4332] bg-[#EDF5EE] px-3 py-2.5 rounded-xl flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{pinStatus}</span>
          </p>
        )}

        {pinEnabled && pinFlow === 'none' && (
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                setPinStatus('');
                resetPinFields();
                setPinFlow('change');
              }}
              className="min-h-12 px-4 rounded-full border border-[#CFE3D2] bg-[#EDF5EE] hover:bg-[#DFEDE1] text-[#1B4332] text-sm font-semibold cursor-pointer transition-colors"
            >
              {t('settings.changePinButton')}
            </button>
            <button
              type="button"
              onClick={() => {
                setPinStatus('');
                resetPinFields();
                setPinFlow('disable');
              }}
              className="min-h-12 px-4 rounded-full border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-[#1F2937] text-sm font-semibold cursor-pointer transition-colors"
            >
              {t('settings.disablePinButton')}
            </button>
          </div>
        )}

        {pinFlow === 'enable' && (
          <form onSubmit={handleEnableSubmit} className="p-4 rounded-xl bg-[#F7FAF7] border border-[#DFECE1] space-y-3">
            <h3 className="text-sm font-bold text-[#1B4332]">{t('settings.createPinTitle')}</h3>
            {pinError && (
              <p role="alert" className="text-xs font-semibold text-[#C0392B] bg-[#FDE8E5] p-2.5 rounded-lg">
                {pinError}
              </p>
            )}
            <div>
              <label htmlFor="pin-create-1" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.newPinLabel')}
              </label>
              <input
                id="pin-create-1"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div>
              <label htmlFor="pin-create-2" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.confirmPinLabel')}
              </label>
              <input
                id="pin-create-2"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                maxLength={4}
                value={confirmPin}
                onChange={(e) => setConfirmPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-12 px-4 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                {t('settings.savePinButton')}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetPinFields();
                  setPinFlow('none');
                }}
                className="min-h-12 px-4 rounded-full border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold cursor-pointer"
              >
                {t('app.cancel')}
              </button>
            </div>
          </form>
        )}

        {pinFlow === 'change' && (
          <form onSubmit={handleChangeSubmit} className="p-4 rounded-xl bg-[#F7FAF7] border border-[#DFECE1] space-y-3">
            <h3 className="text-sm font-bold text-[#1B4332]">{t('settings.changePinButton')}</h3>
            {pinError && (
              <p role="alert" className="text-xs font-semibold text-[#C0392B] bg-[#FDE8E5] p-2.5 rounded-lg">
                {pinError}
              </p>
            )}
            <div>
              <label htmlFor="pin-change-curr" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.currentPinLabel')}
              </label>
              <input
                id="pin-change-curr"
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                maxLength={4}
                value={currentPin}
                onChange={(e) => setCurrentPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div>
              <label htmlFor="pin-change-1" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.newPinLabel')}
              </label>
              <input
                id="pin-change-1"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div>
              <label htmlFor="pin-change-2" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.confirmPinLabel')}
              </label>
              <input
                id="pin-change-2"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                maxLength={4}
                value={confirmPin}
                onChange={(e) => setConfirmPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-12 px-4 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                {t('settings.savePinButton')}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetPinFields();
                  setPinFlow('none');
                }}
                className="min-h-12 px-4 rounded-full border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold cursor-pointer"
              >
                {t('app.cancel')}
              </button>
            </div>
          </form>
        )}

        {pinFlow === 'disable' && (
          <form onSubmit={handleDisableSubmit} className="p-4 rounded-xl bg-[#F7FAF7] border border-[#DFECE1] space-y-3">
            <h3 className="text-sm font-bold text-[#1B4332]">{t('settings.disablePinButton')}</h3>
            {pinError && (
              <p role="alert" className="text-xs font-semibold text-[#C0392B] bg-[#FDE8E5] p-2.5 rounded-lg">
                {pinError}
              </p>
            )}
            <div>
              <label htmlFor="pin-disable-curr" className="block text-xs font-semibold text-[#1F2937] mb-1">
                {t('settings.currentPinLabel')}
              </label>
              <input
                id="pin-disable-curr"
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                maxLength={4}
                value={currentPin}
                onChange={(e) => setCurrentPin(sanitizePinInput(e.target.value))}
                placeholder="••••"
                className="w-full min-h-12 px-3 rounded-xl border border-[#D4E0D7] bg-white text-sm tracking-widest"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-12 px-4 rounded-full bg-[#C0392B] hover:bg-[#A93226] text-white text-sm font-semibold cursor-pointer"
              >
                {t('settings.confirmDisablePin')}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetPinFields();
                  setPinFlow('none');
                }}
                className="min-h-12 px-4 rounded-full border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold cursor-pointer"
              >
                {t('app.cancel')}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Automatic Calling Preference */}
      <section className="bg-white border border-[#E2EAE3] rounded-2xl shadow-[0_4px_18px_rgba(27,67,50,0.05)] p-5 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="w-11 h-11 rounded-full bg-[#D8ECD9] text-[#1E4635] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h2 id="autocall-toggle-label" className="text-base font-bold text-[#1B4332]">
                {t('settings.autoCallingLabel')}
              </h2>
              <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">
                {t('settings.autoCallingDesc')}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={autoCalling}
            aria-labelledby="autocall-toggle-label"
            onClick={() => setAutoCalling(!autoCalling)}
            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
              autoCalling
                ? 'bg-[#244D3B] border-[#244D3B]'
                : 'bg-[#E5E7EB] border-[#D1D5DB]'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                autoCalling ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <p className="text-xs text-[#4B5563] bg-[#F7FAF7] border border-[#DFECE1] p-3 rounded-xl leading-relaxed">
          {autoCalling ? t('settings.autoCallingOnNote') : t('settings.autoCallingOffNote')}
        </p>
      </section>
    </div>
  );
}

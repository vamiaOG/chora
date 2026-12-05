import { useState } from 'react';
import { UserCheck, LogIn, UserPlus, KeyRound, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';
import ExitButton from './ExitButton';

export default function AccountAccess({
  onEnterApp,
  onQuickExit,
  sessionPin,
  onUpdateSessionPin,
}) {
  const { t } = useLanguage();
  const [mode, setMode] = useState(null); // 'login' | 'register' | null
  const [nickname, setNickname] = useState('');
  const [demoCode, setDemoCode] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinSaved, setPinSaved] = useState(false);

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    onEnterApp(mode || 'guest');
  };

  const handlePinUpdate = (e) => {
    e.preventDefault();
    if (/^\d{4}$/.test(newPin) && newPin !== '0000') {
      onUpdateSessionPin(newPin);
      setNewPin('');
      setPinSaved(true);
      setTimeout(() => setPinSaved(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] px-4 py-6">
      <div className="w-full max-w-[420px] mx-auto space-y-5">
        <div className="flex items-center justify-between gap-2">
          <LanguageSelector />
          <ExitButton onExit={onQuickExit} />
        </div>

        <main className="bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-6 space-y-5">
          <header>
            <h1 className="text-2xl font-bold text-[#1B4332]">{t('account.title')}</h1>
            <p className="text-sm text-[#4B5563] mt-1">{t('account.subtitle')}</p>
          </header>

          {/* Prominent Guest Option */}
          <div className="p-4 rounded-2xl bg-[#E8F0EC] border-2 border-[#1B4332]">
            <button
              type="button"
              onClick={() => onEnterApp('guest')}
              className="w-full min-h-12 px-4 py-3 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] font-semibold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-5 h-5" aria-hidden="true" />
              <span>{t('account.guestButton')}</span>
            </button>
            <p className="text-xs text-[#1B4332] mt-2.5 text-center font-medium">
              {t('account.guestDescription')}
            </p>
          </div>

          {/* Optional Demo Login & Register */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? null : 'login')}
              aria-expanded={mode === 'login'}
              className={`min-h-12 px-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === 'login'
                  ? 'border-[#1B4332] bg-[#F3EFE8] text-[#1B4332]'
                  : 'border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-[#1F2937]'
              }`}
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{t('account.loginButton')}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === 'register' ? null : 'register')}
              aria-expanded={mode === 'register'}
              className={`min-h-12 px-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === 'register'
                  ? 'border-[#1B4332] bg-[#F3EFE8] text-[#1B4332]'
                  : 'border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-[#1F2937]'
              }`}
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>{t('account.registerButton')}</span>
            </button>
          </div>

          {mode && (
            <form
              onSubmit={handleDemoSubmit}
              className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1F2937] bg-[#FEF3C7] px-3 py-2 rounded-lg">
                <ShieldAlert className="w-4 h-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                <span>{t('account.demoNotice')}</span>
              </div>

              <div>
                <label htmlFor="demo-nick" className="block text-sm font-medium text-[#1F2937] mb-1">
                  {t('account.demoUsernameLabel')}
                </label>
                <input
                  id="demo-nick"
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={t('account.demoUsernamePlaceholder')}
                  className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-white text-sm"
                />
              </div>

              <div>
                <label htmlFor="demo-code" className="block text-sm font-medium text-[#1F2937] mb-1">
                  {t('account.demoPasscodeLabel')}
                </label>
                <input
                  id="demo-code"
                  type="text"
                  autoComplete="off"
                  value={demoCode}
                  onChange={(e) => setDemoCode(e.target.value)}
                  placeholder={t('account.demoPasscodePlaceholder')}
                  className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-white text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-12 px-4 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-semibold text-sm cursor-pointer"
              >
                {t('account.enterDemo')}
              </button>
            </form>
          )}

          {/* Demo PIN Configuration (Session Memory Only) */}
          <section className="pt-3 border-t border-[#E5E0D5] space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
              <KeyRound className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <h2>{t('account.customPinTitle')}</h2>
            </div>
            <p className="text-xs text-[#4B5563] leading-relaxed">
              {t('account.customPinDescription')} (Active: <span className="font-mono font-semibold">{sessionPin}</span>)
            </p>
            <form onSubmit={handlePinUpdate} className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                pattern="\d{4}"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder={t('account.customPinPlaceholder')}
                aria-label={t('account.customPinPlaceholder')}
                className="flex-1 min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm font-mono"
              />
              <button
                type="submit"
                disabled={!/^\d{4}$/.test(newPin) || newPin === '0000'}
                className="min-h-12 px-4 rounded-xl border border-[#1B4332] text-[#1B4332] hover:bg-[#E8F0EC] disabled:opacity-40 text-sm font-semibold cursor-pointer"
              >
                {t('account.updatePin')}
              </button>
            </form>
            {pinSaved && (
              <p role="status" className="text-xs font-medium text-[#1B4332]">
                {t('account.pinUpdated')}
              </p>
            )}
          </section>

          <p className="text-xs text-[#4B5563] leading-relaxed border-t border-[#E5E0D5] pt-3">
            {t('app.privacyNote')}
          </p>
        </main>
      </div>
    </div>
  );
}

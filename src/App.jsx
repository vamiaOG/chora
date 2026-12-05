import { useState, useEffect, useCallback } from 'react';
import { PhoneCall, Home, Wifi, WifiOff, Settings as SettingsIcon } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { performQuickExit } from './utils/privacyUtils';
import SlidingPuzzle from './components/SlidingPuzzle';
import PinScreen from './components/PinScreen';
import SafeMode from './components/SafeMode';
import AccountAccess from './components/AccountAccess';
import Dashboard from './components/Dashboard';
import TrustedContacts from './components/TrustedContacts';
import FindHelp from './components/FindHelp';
import Record from './components/Record';
import Learn from './components/Learn';
import EmergencyAccess from './components/EmergencyAccess';
import Settings from './components/Settings';
import LanguageSelector from './components/LanguageSelector';
import ExitButton from './components/ExitButton';

const VALID_VIEWS = new Set([
  'dashboard',
  'contacts',
  'find-help',
  'record',
  'learn',
  'emergency',
  'settings',
]);

function readHashView() {
  if (typeof window === 'undefined') return 'dashboard';
  const raw = window.location.hash.replace(/^#\/?/, '');
  return VALID_VIEWS.has(raw) ? raw : 'dashboard';
}

function AppShell() {
  const { t } = useLanguage();
  const { pinEnabled, verifyCurrentPin } = useSettings();
  // 'puzzle' | 'pin' | 'safe' | 'account' | 'unlocked'
  const [stage, setStage] = useState('puzzle');
  const [activeView, setActiveView] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Temporary in-memory-only user data (never persisted to browser storage)
  const [contacts, setContacts] = useState([]);
  const [safetyPlan, setSafetyPlan] = useState({});

  const clearSessionData = useCallback(() => {
    setContacts([]);
    setSafetyPlan({});
    setActiveView('dashboard');
  }, []);

  const handleQuickExit = useCallback(() => {
    performQuickExit(clearSessionData);
  }, [clearSessionData]);

  const navigateTo = useCallback((view) => {
    const next = VALID_VIEWS.has(view) ? view : 'dashboard';
    setActiveView(next);
    if (typeof window !== 'undefined') {
      window.location.hash = `#/${next}`;
      window.scrollTo(0, 0);
    }
  }, []);

  const handlePuzzleComplete = useCallback(() => {
    setStage(pinEnabled ? 'pin' : 'account');
  }, [pinEnabled]);

  // Online / offline status listener
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Hash navigation sync when unlocked
  useEffect(() => {
    if (stage !== 'unlocked') return;
    const onHashChange = () => {
      setActiveView(readHashView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [stage]);

  // Escape key quick exit on unlocked / account screens
  useEffect(() => {
    if (stage !== 'unlocked' && stage !== 'account') return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleQuickExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, handleQuickExit]);

  // Clear memory if tab/page hides or unloads
  useEffect(() => {
    const onPageHide = () => {
      clearSessionData();
    };
    window.addEventListener('pagehide', onPageHide);
    return () => window.removeEventListener('pagehide', onPageHide);
  }, [clearSessionData]);

  if (stage === 'puzzle') {
    return <SlidingPuzzle onCompletePuzzle={handlePuzzleComplete} />;
  }

  if (stage === 'pin') {
    return (
      <PinScreen
        onVerifyPin={verifyCurrentPin}
        onUnlock={() => setStage('account')}
        onSafeMode={() => setStage('safe')}
        onCancel={() => setStage('puzzle')}
      />
    );
  }

  if (stage === 'safe') {
    return <SafeMode onReturnToPuzzle={() => setStage('puzzle')} />;
  }

  if (stage === 'account') {
    return (
      <AccountAccess
        onEnterApp={() => {
          setStage('unlocked');
          navigateTo('dashboard');
        }}
        onQuickExit={handleQuickExit}
      />
    );
  }

  const isDashboard = activeView === 'dashboard';

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col overflow-x-hidden">
      {/* Persistent Top Bar on all unlocked screens (includes Settings, Language, Exit) */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E2EAE3] px-4 py-2.5">
        <div className="w-full max-w-[680px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="inline-flex items-center gap-2 min-h-12 pr-1 rounded-full cursor-pointer"
            >
              <img
                src="./icons/icon-192.png"
                alt=""
                aria-hidden="true"
                className="w-8 h-8 rounded-lg object-cover shrink-0"
              />
              <span className="text-lg font-bold text-[#1B4332] tracking-tight">
                {t('app.brandName')}
              </span>
            </button>
            <span
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                isOnline
                  ? 'bg-[#EDF5EE] border-[#CFE3D2] text-[#1B4332]'
                  : 'bg-[#FEF3C7] border-[#D97706]/40 text-[#1F2937]'
              }`}
            >
              {isOnline ? (
                <Wifi className="w-3 h-3 shrink-0" aria-hidden="true" />
              ) : (
                <WifiOff className="w-3 h-3 shrink-0" aria-hidden="true" />
              )}
              <span>{isOnline ? t('app.online') : t('app.offline')}</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('settings')}
              aria-current={activeView === 'settings' ? 'page' : undefined}
              className={`min-h-12 px-3 sm:px-4 rounded-full border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeView === 'settings'
                  ? 'border-[#244D3B] bg-[#244D3B] text-white'
                  : 'border-[#D4E0D7] bg-white hover:bg-[#EDF5EE] text-[#1B4332]'
              }`}
            >
              <SettingsIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('nav.settings')}</span>
            </button>
            <LanguageSelector />
            <ExitButton onExit={handleQuickExit} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-[680px] mx-auto px-4 py-6 ${
          isDashboard ? 'pb-10' : 'pb-24'
        }`}
      >
        {!isOnline && (
          <div className="sm:hidden mb-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FEF3C7] border border-[#D97706]/40 text-[#1F2937]">
            <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t('app.offline')}</span>
          </div>
        )}

        {activeView === 'dashboard' && <Dashboard onNavigate={navigateTo} />}
        {activeView === 'contacts' && (
          <TrustedContacts
            contacts={contacts}
            setContacts={setContacts}
            onBack={() => navigateTo('dashboard')}
          />
        )}
        {activeView === 'find-help' && (
          <FindHelp onBack={() => navigateTo('dashboard')} />
        )}
        {activeView === 'record' && (
          <Record onBack={() => navigateTo('dashboard')} />
        )}
        {activeView === 'learn' && (
          <Learn
            safetyPlan={safetyPlan}
            setSafetyPlan={setSafetyPlan}
            onBack={() => navigateTo('dashboard')}
          />
        )}
        {activeView === 'emergency' && (
          <EmergencyAccess onBack={() => navigateTo('dashboard')} />
        )}
        {activeView === 'settings' && (
          <Settings onBack={() => navigateTo('dashboard')} />
        )}
      </main>

      {/* Sticky Bottom Bar on Sub-Views so Emergency Access & Home are 1 tap away */}
      {!isDashboard && (
        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 inset-x-0 z-20 bg-white/95 backdrop-blur-sm border-t border-[#E2EAE3] px-4 py-2.5"
        >
          <div className="w-full max-w-[680px] mx-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className="min-h-12 px-4 rounded-full bg-[#EDF5EE] hover:bg-[#DFEDE1] text-[#1B4332] text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>{t('nav.dashboard')}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('emergency')}
              aria-current={activeView === 'emergency' ? 'page' : undefined}
              className={`flex-1 min-h-12 px-5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                activeView === 'emergency'
                  ? 'bg-[#A93226] text-white ring-2 ring-[#D97706]'
                  : 'bg-[#244D3B] hover:bg-[#1B4332] text-white'
              }`}
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>{t('nav.emergency')}</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <AppShell />
      </SettingsProvider>
    </LanguageProvider>
  );
}

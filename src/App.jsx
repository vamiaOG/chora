import { useState, useEffect, useCallback } from 'react';
import { PhoneCall, Home, Wifi, WifiOff } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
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
import LanguageSelector from './components/LanguageSelector';
import ExitButton from './components/ExitButton';

const VALID_VIEWS = new Set([
  'dashboard',
  'contacts',
  'find-help',
  'record',
  'learn',
  'emergency',
]);

function readHashView() {
  if (typeof window === 'undefined') return 'dashboard';
  const raw = window.location.hash.replace(/^#\/?/, '');
  return VALID_VIEWS.has(raw) ? raw : 'dashboard';
}

function AppShell() {
  const { t } = useLanguage();
  // 'puzzle' | 'pin' | 'safe' | 'account' | 'unlocked'
  const [stage, setStage] = useState('puzzle');
  const [activeView, setActiveView] = useState('dashboard');
  const [sessionPin, setSessionPin] = useState('1234');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Temporary in-memory-only user data (never persisted to browser storage)
  const [contacts, setContacts] = useState([]);
  const [safetyPlan, setSafetyPlan] = useState({});

  const clearSessionData = useCallback(() => {
    setContacts([]);
    setSafetyPlan({});
    setSessionPin('1234');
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
    return <SlidingPuzzle onRevealPin={() => setStage('pin')} />;
  }

  if (stage === 'pin') {
    return (
      <PinScreen
        expectedPin={sessionPin}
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
        sessionPin={sessionPin}
        onUpdateSessionPin={setSessionPin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] flex flex-col">
      {/* Persistent Top Bar (Exit button in fixed position on every unlocked screen) */}
      <header className="sticky top-0 z-20 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5E0D5] px-4 py-2.5">
        <div className="w-full max-w-[440px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border ${
                isOnline
                  ? 'bg-[#E8F0EC] border-[#2D6A4F]/30 text-[#1B4332]'
                  : 'bg-[#FEF3C7] border-[#D97706]/40 text-[#1F2937]'
              }`}
            >
              {isOnline ? (
                <Wifi className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isOnline ? t('app.online') : t('app.offline')}</span>
            </span>
            <LanguageSelector />
          </div>

          <ExitButton onExit={handleQuickExit} />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[440px] mx-auto px-4 py-6 pb-24">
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
      </main>

      {/* Persistent Bottom Navigation keeping Emergency Access 1 tap away */}
      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 inset-x-0 z-20 bg-white/95 backdrop-blur-sm border-t border-[#E5E0D5] px-4 py-2"
      >
        <div className="w-full max-w-[440px] mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            aria-current={activeView === 'dashboard' ? 'page' : undefined}
            className={`min-h-12 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-[#E8F0EC] text-[#1B4332]'
                : 'bg-[#F3EFE8] hover:bg-[#E5E0D5] text-[#1F2937]'
            }`}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{t('nav.dashboard')}</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('emergency')}
            aria-current={activeView === 'emergency' ? 'page' : undefined}
            className={`flex-1 min-h-12 px-4 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer ${
              activeView === 'emergency'
                ? 'bg-[#A93226] text-white ring-2 ring-[#D97706]'
                : 'bg-[#C0392B] hover:bg-[#A93226] text-white'
            }`}
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>{t('nav.emergency')}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

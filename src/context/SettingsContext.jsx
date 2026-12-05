import { createContext, useContext, useState, useCallback } from 'react';
import {
  loadDevicePrefs,
  saveDevicePrefs,
  generateSaltHex,
  hashPinWithSalt,
  verifySaltedPin,
} from '../utils/pinUtils';
import CallConfirmModal from '../components/CallConfirmModal';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [prefs, setPrefs] = useState(() => loadDevicePrefs());
  const [pendingCall, setPendingCall] = useState(null);

  const persistPrefs = useCallback((next) => {
    setPrefs(next);
    saveDevicePrefs(next);
  }, []);

  const enablePinProtection = useCallback(
    async (newPin) => {
      const salt = generateSaltHex(16);
      const hash = await hashPinWithSalt(newPin, salt);
      persistPrefs({
        ...prefs,
        pinEnabled: true,
        pinSalt: salt,
        pinHash: hash,
      });
    },
    [prefs, persistPrefs]
  );

  const verifyCurrentPin = useCallback(
    async (candidatePin) => {
      return verifySaltedPin(candidatePin, prefs.pinSalt, prefs.pinHash);
    },
    [prefs.pinSalt, prefs.pinHash]
  );

  const changePin = useCallback(
    async (currentPin, nextPin) => {
      const ok = await verifySaltedPin(currentPin, prefs.pinSalt, prefs.pinHash);
      if (!ok) return false;
      const salt = generateSaltHex(16);
      const hash = await hashPinWithSalt(nextPin, salt);
      persistPrefs({
        ...prefs,
        pinEnabled: true,
        pinSalt: salt,
        pinHash: hash,
      });
      return true;
    },
    [prefs, persistPrefs]
  );

  const disablePinProtection = useCallback(
    async (currentPin) => {
      const ok = await verifySaltedPin(currentPin, prefs.pinSalt, prefs.pinHash);
      if (!ok) return false;
      persistPrefs({
        ...prefs,
        pinEnabled: false,
        pinSalt: '',
        pinHash: '',
      });
      return true;
    },
    [prefs, persistPrefs]
  );

  const setAutoCalling = useCallback(
    (enabled) => {
      persistPrefs({
        ...prefs,
        autoCalling: Boolean(enabled),
      });
    },
    [prefs, persistPrefs]
  );

  const requestCall = useCallback((target) => {
    setPendingCall(target);
  }, []);

  const clearPendingCall = useCallback(() => {
    setPendingCall(null);
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        pinEnabled: prefs.pinEnabled,
        autoCalling: prefs.autoCalling,
        enablePinProtection,
        verifyCurrentPin,
        changePin,
        disablePinProtection,
        setAutoCalling,
        requestCall,
        clearPendingCall,
      }}
    >
      {children}
      <CallConfirmModal target={pendingCall} onClose={clearPendingCall} />
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return ctx;
}

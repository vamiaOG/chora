import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import en from '../locales/en.json';
import am from '../locales/am.json';
import om from '../locales/om.json';
import ti from '../locales/ti.json';

const TRANSLATIONS = { en, am, om, ti };

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'am', label: 'Amharic', nativeLabel: 'አማርኛ' },
  { code: 'om', label: 'Afaan Oromoo', nativeLabel: 'Afaan Oromoo' },
  { code: 'ti', label: 'Tigrinya', nativeLabel: 'ትግርኛ' },
];

const LanguageContext = createContext(null);

function resolveKey(obj, keyPath) {
  const parts = keyPath.split('.');
  let current = obj;
  for (const part of parts) {
    if (current == null || typeof current !== 'object' || !(part in current)) {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (keyPath, vars) => {
      const activeDict = TRANSLATIONS[language] || TRANSLATIONS.en;
      let value = resolveKey(activeDict, keyPath);
      if (value === undefined) {
        value = resolveKey(TRANSLATIONS.en, keyPath);
      }
      if (value === undefined) {
        return keyPath;
      }
      if (typeof value === 'string' && vars) {
        return value.replace(/\{(\w+)\}/g, (_, name) =>
          Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : `{${name}}`
        );
      }
      return value;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

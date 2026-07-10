'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getDictionary } from './dictionaries';
import { LOCALE_COOKIE } from './constants';

const LocaleContext = createContext(null);

export function LocaleProvider({ locale: initialLocale, children }) {
  const router = useRouter();
  const [locale, setLocaleState] = useState(initialLocale);

  const setLocale = useCallback(
    (newLocale) => {
      document.cookie = `${LOCALE_COOKIE}=${newLocale}; path=/; max-age=31536000`;
      setLocaleState(newLocale);
      router.refresh();
    },
    [router]
  );

  return (
    <LocaleContext.Provider value={{ locale, t: getDictionary(locale), setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within a LocaleProvider');
  return ctx;
}

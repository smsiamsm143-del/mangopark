'use client';

import { useLocale } from '@/lib/i18n/LocaleProvider';

export default function LanguageToggle({ className }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <button
      onClick={() => setLocale(locale === 'bn' ? 'en' : 'bn')}
      className={
        className ||
        'flex items-center gap-1 rounded-full border border-line px-2 py-1 text-xs font-bold text-ink-muted transition-colors hover:border-orange-dark hover:text-orange-dark'
      }
      title={t.nav.languageToggle}
      aria-label={t.nav.languageToggle}
    >
      <span className={locale === 'bn' ? 'text-orange-dark' : ''}>বাং</span>
      <span className="text-line">|</span>
      <span className={locale === 'en' ? 'text-orange-dark' : ''}>EN</span>
    </button>
  );
}

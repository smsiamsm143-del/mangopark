'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { WHATSAPP_PHONE_NUMBER } from '@/lib/constants';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const DISMISS_KEY = 'mp_whatsapp_hidden';

const FloatingWhatsAppButton = () => {
  const { t } = useLocale();
  const [hidden, setHidden] = useState(true); // default hidden until we read localStorage, avoids hydration flash

  useEffect(() => {
    setHidden(window.localStorage.getItem(DISMISS_KEY) === '1');
  }, []);

  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
    'Hello! I would like to know more about Mango Park products.'
  )}`;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, '1');
    setHidden(true);
  };

  const restore = () => {
    window.localStorage.removeItem(DISMISS_KEY);
    setHidden(false);
  };

  if (hidden) {
    return (
      <button
        type="button"
        onClick={restore}
        aria-label={t.nav.whatsapp}
        className="fixed bottom-36 right-0 z-toast flex items-center gap-2 rounded-l-full bg-[#25D366] py-2 pl-3 pr-2 text-white shadow-md transition-transform duration-200 ease-out hover:-translate-x-1 md:bottom-6"
      >
        <Image src="/WA.png" alt="" width={20} height={20} aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-36 right-4 z-toast flex items-center gap-1 md:bottom-6">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.whatsapp}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] p-3 shadow-lg transition-transform duration-200 ease-out hover:scale-105"
      >
        <Image src="/WA.png" alt="" width={28} height={28} aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label={t.common?.hide || 'Hide'}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink-muted shadow-sm transition-colors hover:text-ink"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default FloatingWhatsAppButton;

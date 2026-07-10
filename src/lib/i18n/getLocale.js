import { cookies } from 'next/headers';
import { LOCALE_COOKIE, LOCALES, DEFAULT_LOCALE } from './constants';

export async function getLocale() {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return LOCALES.includes(value) ? value : DEFAULT_LOCALE;
}

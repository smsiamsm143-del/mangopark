import bn from './bn';
import en from './en';

const dictionaries = { bn, en };

export function getDictionary(locale) {
  return dictionaries[locale] || dictionaries.bn;
}

import en from './locales/en';
import ru from './locales/ru';

export const supportedLocales = ['en', 'ru'] as const;
export type Locale = typeof supportedLocales[number];

const messages = {
  en,
  ru
};

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский'
};

let currentLocale: Locale = 'en';

export async function initI18n(): Promise<void> {
  try {
    const result = await browser.storage.sync.get('locale');
    if (
      typeof result.locale === 'string' &&
      (supportedLocales as readonly string[]).includes(result.locale)
    ) {
      currentLocale = result.locale as Locale;
      return;
    }

    const navLanguage = navigator.language.replace('-', '_');
    if ((supportedLocales as readonly string[]).includes(navLanguage)) {
      currentLocale = navLanguage as Locale;
      return;
    }

    const baseLanguage = navLanguage.split('_')[0];
    const match = supportedLocales.find(locale => locale.split('_')[0] === baseLanguage);
    if (match) {
      currentLocale = match;
    }
  } catch (error) {
    console.error('Failed to load locale:', error);
  }
}

export function getCurrentLocale(): Locale {
  return currentLocale;
}

export async function setLocale(locale: Locale): Promise<void> {
  currentLocale = locale;
  try {
    await browser.storage.sync.set({ locale });
  } catch (error) {
    console.error('Failed to save locale:', error);
  }
}

export function t(key: string): string {
  const paths = key.split('.');
  let result: any = messages[currentLocale];

  for (const path of paths) {
    if (result && result[path] !== undefined) {
      result = result[path];
    } else {
      result = getFromPath(messages.en, paths);
      break;
    }
  }

  return typeof result === 'string' ? result : key;
}

function getFromPath(obj: any, paths: string[]): any {
  let result = obj;
  for (const path of paths) {
    if (result && result[path] !== undefined) {
      result = result[path];
    } else {
      return undefined;
    }
  }
  return result;
}
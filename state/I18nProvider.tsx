import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import {
  getDeviceLanguage,
  getTranslation,
  languages,
  type Language,
  type TranslationKey,
  type TranslationParams,
} from '../utils/i18n';
import type { TranslationKey as TranslationKeyType } from '../utils/i18n';

const LANGUAGE_STORAGE_KEY = '@duskfern/language.v1';

export type { TranslationKey, TranslationParams };

interface I18nContextValue {
  language: Language;
  languages: Language[];
  setLanguage: (language: Language) => void;
  t: (key: TranslationKeyType, params?: TranslationParams) => string;
  isRTL: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: React.PropsWithChildren) {
  const [language, setLanguageState] = useState<Language>(() =>
    getDeviceLanguage(),
  );

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(LANGUAGE_STORAGE_KEY)
      .then((stored) => {
        if (!mounted || !stored) return;
        const next = languages.find((item) => item.id === stored);
        if (next) setLanguageState(next);
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const rtl = language.direction === 'rtl';
    I18nManager.allowRTL(true);
    if (!I18nManager.isRTL && rtl) {
      I18nManager.forceRTL(true);
    } else if (I18nManager.isRTL && !rtl) {
      I18nManager.forceRTL(false);
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, next.id).catch(() => undefined);
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    const translate = (
      key: TranslationKeyType,
      params?: TranslationParams,
    ): string => {
      const template = getTranslation(language.id, key);
      if (!params) return template;
      return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        Object.prototype.hasOwnProperty.call(params, name)
          ? String(params[name])
          : match,
      );
    };
    return {
      language,
      languages,
      setLanguage,
      t: translate,
      isRTL: language.direction === 'rtl',
    };
  }, [language, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used inside <I18nProvider>.');
  }
  return value;
}

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { TRANSLATIONS, interpolate } from './translations';
import {
  LanguageCode,
  LanguageMeta,
  SUPPORTED_LANGUAGES,
  TranslationDict,
} from './types';

const LANG_STORAGE_KEY = 'courier_field_lang_v1';

const VALID_CODES = new Set<LanguageCode>(
  SUPPORTED_LANGUAGES.map((l) => l.code),
);

function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && VALID_CODES.has(stored as LanguageCode)) {
      return stored as LanguageCode;
    }
  } catch {
    // Ignore storage errors in sandboxed contexts
  }

  const candidates =
    typeof navigator !== 'undefined'
      ? [...(navigator.languages ?? []), navigator.language].filter(Boolean)
      : [];

  for (const raw of candidates) {
    const base = raw.toLowerCase().split('-')[0] as LanguageCode;
    if (VALID_CODES.has(base)) {
      return base;
    }
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  languageMeta: LanguageMeta;
  languages: LanguageMeta[];
  setLanguage: (code: LanguageCode) => void;
  t: TranslationDict;
  fmt: (template: string, vars: Record<string, string | number>) => string;
  translateDistrict: (name: string) => string;
  translateParcel: (label: string) => string;
  translateVehicle: (
    id: string,
    fallbackName: string,
    fallbackTagline: string,
  ) => { name: string; tagline: string };
  translateTopper: (
    id: string,
    fallbackName: string,
    fallbackTagline: string,
  ) => { name: string; tagline: string };
  translateQuestTitle: (kind: string, fallbackTitle: string) => string;
  translateSpinSlice: (
    index: number,
    fallbackLabel: string,
    fallbackDetail: string,
  ) => { label: string; detail: string };
  translateBannerLabel: (label: string) => string;
  translateBannerDetail: (detail: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<LanguageCode>(
    detectInitialLanguage,
  );

  const setLanguage = useCallback((code: LanguageCode) => {
    if (!VALID_CODES.has(code)) return;
    setLanguageState(code);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const t = TRANSLATIONS[language];
    const en = TRANSLATIONS.en;
    const languageMeta =
      SUPPORTED_LANGUAGES.find((l) => l.code === language) ??
      SUPPORTED_LANGUAGES[0];

    const translateDistrict = (name: string) =>
      t.districts[name] ?? en.districts[name] ?? name;

    const translateParcel = (label: string) =>
      t.parcels[label] ?? en.parcels[label] ?? label;

    const translateVehicle = (
      id: string,
      fallbackName: string,
      fallbackTagline: string,
    ) => t.vehicles[id] ?? en.vehicles[id] ?? { name: fallbackName, tagline: fallbackTagline };

    const translateTopper = (
      id: string,
      fallbackName: string,
      fallbackTagline: string,
    ) => t.toppers[id] ?? en.toppers[id] ?? { name: fallbackName, tagline: fallbackTagline };

    const translateQuestTitle = (kind: string, fallbackTitle: string) =>
      t.questTitles[kind] ?? en.questTitles[kind] ?? fallbackTitle;

    const translateSpinSlice = (
      index: number,
      fallbackLabel: string,
      fallbackDetail: string,
    ) =>
      t.spinSlices[index] ??
      en.spinSlices[index] ?? { label: fallbackLabel, detail: fallbackDetail };

    const translateBannerLabel = (label: string) =>
      t.banners[label] ?? en.banners[label] ?? label;

    const translateBannerDetail = (detail: string) => {
      if (t.banners[detail]) return t.banners[detail];
      // Dynamic numeric banner details from GameCanvas
      const ptsCoins = detail.match(/^\+(\d+)\s*pts\s*·\s*\+(\d+)\s*Coins$/i);
      if (ptsCoins) {
        return `+${ptsCoins[1]} ${t.common.pts} · +${ptsCoins[2]} ${t.common.coins}`;
      }
      const ptsNeg = detail.match(/^-(\d+)\s*pts\s*·\s*(.+)$/);
      if (ptsNeg) {
        return `-${ptsNeg[1]} ${t.common.pts} · ${ptsNeg[2]}`;
      }
      const ptsTurbo = detail.match(/^\+(\d+)\s*pts\s*·\s*\+Turbo Charge$/i);
      if (ptsTurbo) {
        return `+${ptsTurbo[1]} ${t.common.pts} · +${t.hud.turbo}`;
      }
      const ptsLaunch = detail.match(/^\+(\d+)\s*pts\s*·\s*Turbo Launch!$/i);
      if (ptsLaunch) {
        return `+${ptsLaunch[1]} ${t.common.pts} · ${t.hud.rocketLaunch}`;
      }
      const hull = detail.match(/^(\d+)\/(\d+)\s*Van Hull$/i);
      if (hull) {
        return `${hull[1]}/${hull[2]} HP`;
      }
      return en.banners[detail] ?? detail;
    };

    return {
      language,
      languageMeta,
      languages: SUPPORTED_LANGUAGES,
      setLanguage,
      t,
      fmt: interpolate,
      translateDistrict,
      translateParcel,
      translateVehicle,
      translateTopper,
      translateQuestTitle,
      translateSpinSlice,
      translateBannerLabel,
      translateBannerDetail,
    };
  }, [language, setLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useTranslation(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used inside a LanguageProvider');
  }
  return ctx;
}

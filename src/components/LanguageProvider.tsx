"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translateText } from "@/components/translations";

export type Language = "en" | "bn";

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const STORAGE_KEY = "academy-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [storageReady, setStorageReady] = useState(false);

  // Read the saved preference only after hydration to avoid server/client mismatch.
  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
      if (savedLanguage === "bn" || savedLanguage === "en") {
        setLanguage(savedLanguage);
      }
    } catch {
      // Keep English as the default when browser storage is unavailable.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    if (!storageReady) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Language switching still works for the current session.
    }
  }, [language, storageReady]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (text: string) => translateText(text, language),
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}

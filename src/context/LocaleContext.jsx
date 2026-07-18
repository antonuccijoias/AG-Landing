import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getByPath, translations } from "../lib/content";

const LocaleContext = createContext(null);

function detectLanguage() {
  try {
    const saved = localStorage.getItem("ag-surf-language");
    if (translations[saved]) return saved;
  } catch {
    // Storage may be blocked; browser language remains a safe fallback.
  }

  const browserLanguage = navigator.language?.slice(0, 2);
  return translations[browserLanguage] ? browserLanguage : "pt";
}

export function LocaleProvider({ children }) {
  const [language, setLanguageState] = useState(detectLanguage);
  const dictionary = translations[language];

  const setLanguage = useCallback((nextLanguage) => {
    if (!translations[nextLanguage]) return;
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem("ag-surf-language", nextLanguage);
    } catch {
      // The selector still works when persistence is unavailable.
    }
  }, []);

  const t = useCallback(
    (path) => {
      const value = getByPath(dictionary, path);
      return typeof value === "string" ? value : "";
    },
    [dictionary],
  );

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : language === "en" ? "en-US" : "es-ES";
    document.title = dictionary.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", dictionary.meta.description);
  }, [dictionary, language]);

  const value = useMemo(() => ({ dictionary, language, setLanguage, t }), [dictionary, language, setLanguage, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}

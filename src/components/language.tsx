"use client";

import { ChevronDown } from "lucide-react";
import { createContext, useContext, useEffect, useState } from "react";
import messages from "@/data/translations.json";

const languages = { en: "English", de: "Deutsch", ar: "العربية", zh: "简体中文" };
type Language = keyof typeof languages;
const LanguageContext = createContext<Language>("en");
const ChoiceContext = createContext<(value: Language) => void>(() => {});
const key = "portfolio-language";

export function PortfolioLanguage({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved && Object.hasOwn(languages, saved)) setLanguage(saved as Language);
    } catch {}
  }, []);
  useEffect(() => {
    const html = document.documentElement;
    html.lang = language === "zh" ? "zh-Hans" : language;
    html.dir = language === "ar" ? "rtl" : "ltr";
    return () => { html.lang = "en"; html.dir = "ltr"; };
  }, [language]);

  function choose(value: Language) {
    setLanguage(value);
    try { localStorage.setItem(key, value); } catch {}
  }

  return (
    <LanguageContext.Provider value={language}>
      <ChoiceContext.Provider value={choose}>{children}</ChoiceContext.Provider>
    </LanguageContext.Provider>
  );
}

const dictionary: Record<string, Record<Exclude<Language, "en">, string>> = messages;

export function useTranslation() {
  const language = useContext(LanguageContext);
  return (text: string) => {
    if (language === "en") return text;
    const number = text.match(/\d+/)?.[0];
    const pattern = number ? text.replace(number, "{n}") : text;
    const translated = dictionary[text]?.[language] ?? dictionary[pattern]?.[language];
    return translated?.replace("{n}", number ?? "") ?? text;
  };
}

export function T({ children }: { children: string }) {
  return <>{useTranslation()(children)}</>;
}

export function LanguageSelect({ onOpen }: { onOpen: () => void }) {
  const language = useContext(LanguageContext);
  const choose = useContext(ChoiceContext);
  const t = useTranslation();
  return (
    <label className="language-select" dir="ltr">
      <span aria-hidden>{language.toUpperCase()}</span>
      <ChevronDown size={14} aria-hidden />
      <select
        aria-label={t("Portfolio language")}
        value={language}
        onFocus={onOpen}
        onPointerDown={onOpen}
        onChange={event => choose(event.target.value as Language)}
      >
        {Object.entries(languages).map(([code, label]) => (
          <option key={code} lang={code} dir="auto" value={code}>{label}</option>
        ))}
      </select>
    </label>
  );
}

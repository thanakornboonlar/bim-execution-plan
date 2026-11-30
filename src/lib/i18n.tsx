import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { translate } from "./translations";
import type { Language } from "./translations";
import { LanguageContext, useLanguage } from "./language-context";

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem("bep.language");
    if (saved === "th" || saved === "en") return saved;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return navigator.language.toLowerCase().startsWith("th") ? "th" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem("bep.language", language); } catch { /* Keep switching usable without storage. */ }
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: (key, values) => translate(language, key, values) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="language-switcher" role="group" aria-label={t("Language")}>
      <span>{t("Language")}</span>
      {(["th", "en"] as const).map((code) => (
        <button key={code} type="button" className={`btn ${language === code ? "btn-primary" : "btn-ghost"}`}
          aria-pressed={language === code} aria-label={code === "th" ? "ภาษาไทย" : "English"}
          onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>
      ))}
    </div>
  );
}

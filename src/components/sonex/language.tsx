import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Copy, Language } from "@/lib/sonex-content";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (l: Language) => void;
  t: (c: Copy) => string;
}>({ language: "en", setLanguage: () => {}, t: (c) => c[0] });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    const saved = sessionStorage.getItem("sonex-language");
    if (saved === "ar") setLanguage("ar");
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    sessionStorage.setItem("sonex-language", language);
  }, [language]);
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: (c) => c[language === "en" ? 0 : 1] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
export const useLanguage = () => useContext(LanguageContext);

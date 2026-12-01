"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { T } from "@/lib/content";

type Lang = "pt" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (t: T) => string };

const LangContext = createContext<Ctx>({ lang: "pt", setLang: () => {}, tr: (t) => t.pt });

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lê a preferência salva depois da hidratação
      if (localStorage.getItem("lang") === "en") setLangState("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const tr = useCallback((t: T) => t[lang], [lang]);

  // rerender-memo: o valor do contexto só muda quando o idioma muda.
  const value = useMemo(() => ({ lang, setLang, tr }), [lang, setLang, tr]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Texto bilíngue. O HTML estático sai em português (bom para o Google). */
export function Tx({ t }: { t: T }) {
  return <>{useLang().tr(t)}</>;
}

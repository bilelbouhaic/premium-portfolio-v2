"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ui, type Locale, type UI, LOCALES } from "../data/portfolio";

const STORAGE_KEY = "locale";
const EVENT = "locale-change";
const DEFAULT: Locale = "fr";

function read(): Locale {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "en" || v === "fr" ? v : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function write(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* private mode — the choice just won't persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

interface Ctx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: UI;
}

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  // French on the server and first paint; the saved choice applies on hydration.
  const locale = useSyncExternalStore(subscribe, read, () => DEFAULT);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale: write, t: ui[locale] as UI }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}

/** Segmented FR / EN switch. */
export function LanguageSwitch({ id }: { id: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <div
      role="radiogroup"
      aria-label={t.nav.language}
      className="relative flex items-center rounded-full border border-line-strong bg-white/[0.04] p-0.5"
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={active}
            lang={l}
            onClick={() => setLocale(l)}
            className={`relative z-0 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase transition-colors duration-300 ${
              active ? "text-ink" : "text-muted hover:text-fg"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-fg"
                transition={{ type: "spring", stiffness: 450, damping: 34 }}
              />
            )}
            {l}
          </button>
        );
      })}
    </div>
  );
}

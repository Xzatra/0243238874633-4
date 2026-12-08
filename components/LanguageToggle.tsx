import { useLocation, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { isTranslatablePath, onLangChange, readLang, setLang, startArabic, type Lang } from "@/lib/i18n/language";

/** Applies the chosen language to public pages. Mounted once in the root layout. */
export function LanguageController() {
  const { pathname } = useLocation();
  const idle = useRouterState({ select: (s) => s.status === "idle" && !s.isLoading });
  const [lang, setL] = useState<Lang>("en");
  useEffect(() => {
    setL(readLang());
    return onLangChange(() => setL(readLang()));
  }, []);
  useEffect(() => {
    if (lang !== "ar" || !idle || !isTranslatablePath(pathname)) return;
    // Wait until the page has finished hydrating so React's first render matches the server.
    let stop: (() => void) | undefined;
    const t = window.setTimeout(() => {
      stop = startArabic();
    }, 150);
    return () => {
      window.clearTimeout(t);
      stop?.();
    };
  }, [lang, idle, pathname]);
  return null;
}

/** EN / عربي switch shown in the site header. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { pathname } = useLocation();
  const [lang, setL] = useState<Lang>("en");
  useEffect(() => {
    setL(readLang());
    return onLangChange(() => setL(readLang()));
  }, []);
  if (!isTranslatablePath(pathname)) return null;
  const btn = (l: Lang, label: string) => (
    <button
      type="button"
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      lang={l}
      className={`px-2.5 py-1.5 text-xs font-medium transition-colors ${lang === l ? "bg-ink-foreground text-ink" : "opacity-75 hover:opacity-100"}`}
    >
      {label}
    </button>
  );
  return (
    <div data-no-translate dir="ltr" role="group" aria-label="Language" className={`inline-flex border border-ink-foreground/30 ${className}`}>
      {btn("en", "EN")}
      {btn("ar", "عربي")}
    </div>
  );
}

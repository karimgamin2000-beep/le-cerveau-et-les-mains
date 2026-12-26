"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { type Lang, useLanguage } from "@/lib/LanguageContext";

const OPTIONS: { code: Lang; short: string; label: string }[] = [
  { code: "fr", short: "FR", label: "Français" },
  { code: "en", short: "EN", label: "English" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = lang === "fr" ? "FR" : "EN";

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={lang === "fr" ? "Changer la langue" : "Switch language"}
        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-gray-300 hover:bg-gray-50"
      >
        <Languages className="h-3.5 w-3.5 text-gray-500" strokeWidth={1.9} />
        <span className="tracking-wide">{current}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.9}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={lang === "fr" ? "Langue du site" : "Site language"}
          className="absolute right-0 top-full z-50 mt-1.5 w-36 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg"
        >
          {OPTIONS.map((opt) => {
            const selected = opt.code === lang;
            return (
              <li key={opt.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLang(opt.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium transition ${
                    selected
                      ? "bg-brand-light font-semibold text-brand"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>
                    {opt.label}{" "}
                    <span className="text-[11px] opacity-70">({opt.short})</span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 text-brand" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

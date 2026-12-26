"use client";

import { Globe } from "lucide-react";
import { COPY_EN, CurrencyCode, SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface NavbarProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
}

export function Navbar({ currency, onCurrencyChange }: NavbarProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <img
            src={SITE_CONFIG.wordmarkPath}
            alt={SITE_CONFIG.brandName}
            className="h-5 w-auto sm:h-6"
          />
          <span className="hidden text-xs font-medium text-gray-400 sm:inline">
            |
          </span>
          <span className="hidden text-sm font-semibold text-gray-900 sm:inline">
            {isEn ? COPY_EN.title : SITE_CONFIG.title}
          </span>
        </a>

        <nav className="hidden items-center gap-5 whitespace-nowrap text-sm font-medium text-gray-600 lg:flex">
          <a href="#details" className="transition hover:text-gray-900">
            {isEn ? "Description" : "Description"}
          </a>
          <a href="#details" className="transition hover:text-gray-900">
            {isEn ? "Contents" : "Sommaire"}
          </a>
          <a href="#ressources" className="transition hover:text-gray-900">
            {isEn ? "Resources" : "Ressources"}
          </a>
          <a href="/book" className="transition hover:text-gray-900">
            {isEn ? "Book" : "Livre"}
          </a>
          <a href="/biographie" className="transition hover:text-gray-900">
            {isEn ? "Biography" : "Biographie"}
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => onCurrencyChange(currency === "XOF" ? "EUR" : "XOF")}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-100"
            aria-label={isEn ? "Switch display currency" : "Changer de devise d'affichage"}
          >
            <Globe className="h-3.5 w-3.5 text-gray-500" />
            <span className="hidden sm:inline">
              {isEn
                ? COPY_EN.countryLabels[currency]
                : SITE_CONFIG.prices[currency].countryLabel}
            </span>
            <span className="sm:hidden">{currency === "XOF" ? "FCFA" : "EUR"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

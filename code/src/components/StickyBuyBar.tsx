"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { COPY_EN, CurrencyCode, SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";

interface StickyBuyBarProps {
  currency: CurrencyCode;
}

export function StickyBuyBar({ currency }: StickyBuyBarProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const price = SITE_CONFIG.prices[currency];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={isEn ? SITE_CONFIG.coverImagePathEn : SITE_CONFIG.coverImagePath}
            alt={isEn ? COPY_EN.title : SITE_CONFIG.title}
            className="h-11 w-9 shrink-0 rounded border border-gray-200 object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-gray-900">
              {isEn ? COPY_EN.title : SITE_CONFIG.title}
            </p>
            <p className="truncate text-xs text-gray-500">
              {isEn ? "FR + EN Pack" : "Pack FR + EN"} · {SITE_CONFIG.pages} p. FR /{" "}
              {SITE_CONFIG.pagesEn} p. EN
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-base font-extrabold text-brand">{price.label}</p>
            <p className="text-[11px] text-gray-500">{price.approx}</p>
          </div>
          <a
            href={SITE_CONFIG.chariowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark sm:px-5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {isEn ? `Buy (${price.label})` : `Acheter (${price.label})`}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

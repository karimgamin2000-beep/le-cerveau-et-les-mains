"use client";

import { X, CreditCard, Download, Smartphone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";

interface HowToBuyModalProps {
  open: boolean;
  onClose: () => void;
}

export function HowToBuyModal({ open, onClose }: HowToBuyModalProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-buy-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <h2 id="how-to-buy-title" className="text-lg font-bold text-gray-900">
            {isEn
              ? "How to buy and receive the ebook?"
              : "Comment acheter et recevoir l'ebook ?"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label={isEn ? "Close" : "Fermer"}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ol className="mt-5 space-y-4 text-sm text-gray-600">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              <Smartphone className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-gray-900">
                {isEn
                  ? '1. Click "Get the FR + EN Pack"'
                  : "1. Cliquez sur « Obtenir le pack FR + EN »"}
              </p>
              <p>
                {isEn
                  ? "You are redirected to the secure Chariow checkout page."
                  : "Vous êtes redirigé vers la page sécurisée Chariow."}
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              <CreditCard className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-gray-900">
                {isEn
                  ? "2. Pay via Mobile Money or card"
                  : "2. Payez par Mobile Money ou carte"}
              </p>
              <p>Wave, Orange Money, MTN MoMo, Moov Money, Visa, Mastercard.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand">
              <Download className="h-4 w-4" />
            </span>
            <div>
              <p className="font-semibold text-gray-900">
                {isEn ? "3. Instant download" : "3. Téléchargement immédiat"}
              </p>
              <p>
                {isEn ? (
                  <>
                    Both <strong>complete PDFs</strong> (French edition{" "}
                    {SITE_CONFIG.pages} pages + English edition{" "}
                    {SITE_CONFIG.pagesEn} pages) are delivered instantly on
                    screen and by email.
                  </>
                ) : (
                  <>
                    Les <strong>2 PDF complets</strong> (édition française{" "}
                    {SITE_CONFIG.pages} pages + édition anglaise{" "}
                    {SITE_CONFIG.pagesEn} pages) sont envoyés instantanément sur
                    votre écran et par e-mail.
                  </>
                )}
              </p>
            </div>
          </li>
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          {isEn ? "Got it" : "Compris"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  FileText,
  FolderGit2,
  HelpCircle,
  Share2,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { COPY_EN, CurrencyCode, SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { ProductTabs } from "@/components/ProductTabs";
import { HowToBuyModal } from "@/components/HowToBuyModal";
import { StickyBuyBar } from "@/components/StickyBuyBar";

export default function HomePage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const copy = isEn ? COPY_EN : SITE_CONFIG;

  const [currency, setCurrency] = useState<CurrencyCode>("XOF");
  const [coverLang, setCoverLang] = useState<"FR" | "EN">("FR");
  const [showHowToBuy, setShowHowToBuy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCoverLang(lang === "en" ? "EN" : "FR");
  }, [lang]);

  const price = SITE_CONFIG.prices[currency];

  const handleShare = async () => {
    const shareUrl = SITE_CONFIG.siteUrl;
    if (navigator.share) {
      try {
        await navigator.share({
          title: copy.title,
          text: copy.tagline,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white pb-20">
      <Navbar currency={currency} onCurrencyChange={setCurrency} />

      <main>
        {/* Hero 50/50 style Chariow */}
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Colonne gauche : Couverture FR / EN */}
            <div className="flex flex-col items-center gap-3">
              <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-4 shadow-sm sm:p-6">
                <img
                  src={
                    coverLang === "FR"
                      ? SITE_CONFIG.coverImagePath
                      : SITE_CONFIG.coverImagePathEn
                  }
                  alt={
                    coverLang === "FR"
                      ? `Couverture française — ${SITE_CONFIG.title}`
                      : "English cover — The Brain and the Hands"
                  }
                  className="mx-auto h-auto w-full rounded-lg border border-gray-200 bg-white object-contain shadow-md"
                />
              </div>
              <div className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setCoverLang("FR")}
                  className={`rounded-full px-3.5 py-1 transition ${
                    coverLang === "FR"
                      ? "bg-brand text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {isEn ? `French Cover (${SITE_CONFIG.pages} p.)` : `Couverture FR (${SITE_CONFIG.pages} p.)`}
                </button>
                <button
                  type="button"
                  onClick={() => setCoverLang("EN")}
                  className={`rounded-full px-3.5 py-1 transition ${
                    coverLang === "EN"
                      ? "bg-brand text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  English Cover ({SITE_CONFIG.pagesEn} p.)
                </button>
              </div>
              <a
                href="/book"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {isEn
                    ? "View all covers & 3D preview"
                    : "Voir toutes les couvertures (3D & galerie)"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Colonne droite : Offre & CTA */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                  {isEn ? "FR + EN Pack included" : "Pack FR + EN inclus"}
                </span>
                <span className="inline-flex items-center rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
                  {copy.edition}
                </span>
                <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700">
                  {SITE_CONFIG.pages} p. FR · {SITE_CONFIG.pagesEn} p. EN
                </span>
                <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700">
                  {SITE_CONFIG.diagrams} {isEn ? "vector diagrams" : "schémas vectoriels"}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                {copy.title}
              </h1>
              <p className="mt-1.5 text-lg font-medium text-gray-700">
                {copy.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {copy.tagline}{" "}
                {isEn ? (
                  <>
                    Dual learning track:{" "}
                    <strong className="font-semibold text-gray-900">
                      In Plain English / No-Code
                    </strong>{" "}
                    &amp;{" "}
                    <strong className="font-semibold text-gray-900">
                      Under the Hood (Python)
                    </strong>
                    .
                  </>
                ) : (
                  <>
                    Double piste pédagogique :{" "}
                    <strong className="font-semibold text-gray-900">
                      En clair / Sans code
                    </strong>{" "}
                    &amp;{" "}
                    <strong className="font-semibold text-gray-900">
                      Sous le capot (Python)
                    </strong>
                    .
                  </>
                )}
              </p>

              {/* Prix unique */}
              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-tight text-brand">
                    {price.label}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    ({price.approx})
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  {isEn ? (
                    <>
                      Single price · <strong>2 PDFs included</strong> (FR{" "}
                      {SITE_CONFIG.pages} p. + EN {SITE_CONFIG.pagesEn} p.) ·
                      Secure checkout via Chariow
                    </>
                  ) : (
                    <>
                      Prix unique · <strong>2 PDF inclus</strong> (FR{" "}
                      {SITE_CONFIG.pages} p. + EN {SITE_CONFIG.pagesEn} p.) ·
                      Paiement sécurisé via Chariow
                    </>
                  )}
                </p>

                <a
                  href={SITE_CONFIG.chariowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>
                    {isEn
                      ? `Get the FR + EN Pack — ${price.label}`
                      : `Obtenir le pack FR + EN — ${price.label}`}
                  </span>
                </a>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm">
                  <a
                    href={SITE_CONFIG.previewPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-brand underline-offset-4 hover:underline"
                  >
                    <FileText className="h-4 w-4" />
                    {isEn ? "Free preview (PDF)" : "Aperçu gratuit (PDF)"}
                  </a>
                  <span className="text-gray-300">|</span>
                  <a
                    href={SITE_CONFIG.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-gray-700 underline-offset-4 hover:text-gray-900 hover:underline"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    {isEn ? "Free GitHub repo" : "Dépôt GitHub gratuit"}
                  </a>
                </div>
              </div>

              {/* Moyens de paiement */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {isEn
                    ? "Accepted payment methods (via Chariow)"
                    : "Moyens de paiement acceptés (via Chariow)"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SITE_CONFIG.paymentMethods.map((method) => (
                    <span
                      key={method}
                      className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions secondaires */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-4 text-xs font-medium text-gray-600">
                <button
                  type="button"
                  onClick={() => setShowHowToBuy(true)}
                  className="inline-flex items-center gap-1.5 transition hover:text-gray-900"
                >
                  <HelpCircle className="h-4 w-4" />
                  {isEn ? "How to buy?" : "Comment acheter ?"}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 transition hover:text-gray-900"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      {isEn ? "Link copied" : "Lien copié"}
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      {isEn ? "Share" : "Partager"}
                    </>
                  )}
                </button>
                <span className="inline-flex items-center gap-1.5 text-gray-500">
                  <ShieldCheck className="h-4 w-4 text-gray-400" />
                  {isEn ? "Secure payment" : "Paiement sécurisé"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Onglets : Description / Sommaire & Aperçu / Ressources gratuites */}
        <ProductTabs />

        {/* À propos de l'auteur */}
        <section
          id="auteur"
          className="border-y border-gray-200 bg-gray-50 py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-3 md:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand">
                  {isEn ? "About the author" : "À propos de l'auteur"}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {SITE_CONFIG.author}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {isEn
                    ? `Computer Science & AI Student (IIT Côte d'Ivoire) · Founder of ${SITE_CONFIG.brandName}`
                    : `Étudiant en informatique & IA (IIT Côte d'Ivoire) · Fondateur de ${SITE_CONFIG.brandName}`}
                </p>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-gray-600 md:col-span-2">
                <p>
                  {isEn ? (
                    <>
                      At the International Institute of Technology (IIT) in Côte
                      d&apos;Ivoire, the motto{" "}
                      <strong className="font-semibold text-gray-900">
                        Mens et Manus
                      </strong>{" "}
                      (&ldquo;mind and hand&rdquo;) sums up my entire approach:
                      understand the models deeply, then build systems that truly
                      hold up in production.
                    </>
                  ) : (
                    <>
                      À l&apos;Institut International de Technologie (IIT) en Côte
                      d&apos;Ivoire, la devise{" "}
                      <strong className="font-semibold text-gray-900">
                        Mens et Manus
                      </strong>{" "}
                      (« l&apos;esprit et la main ») résume toute ma démarche :
                      comprendre les modèles en profondeur, puis bâtir des systèmes
                      qui tiennent vraiment en production.
                    </>
                  )}
                </p>
                <p>
                  {isEn
                    ? `Every day I explore AI agent engineering, business workflow automation (code & no-code), and pragmatic digital products with ${SITE_CONFIG.brandName}.`
                    : `J'explore au quotidien l'ingénierie d'agents IA, l'automatisation de processus métier (code & no-code) et la création de produits numériques pragmatiques avec ${SITE_CONFIG.brandName}.`}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={SITE_CONFIG.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-800 transition hover:border-brand hover:text-brand"
                  >
                    X (Twitter)
                  </a>
                  <a
                    href="/biographie"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-light px-3.5 py-2 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
                  >
                    {isEn ? "Read biography" : "Lire la biographie"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bientôt disponible */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
            <BookOpen className="h-4 w-4 text-brand" />
            <span>
              {isEn
                ? `Coming soon from ${SITE_CONFIG.brandName}`
                : `Prochainement chez ${SITE_CONFIG.brandName}`}
            </span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {copy.comingSoon.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-dashed border-gray-300 bg-white p-5"
              >
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
                  {item.tag}
                </span>
                <h3 className="mt-3 text-base font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-gray-500 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.wordmarkPath}
              alt={SITE_CONFIG.brandName}
              className="h-4 w-auto"
            />
            <span>© 2027 {SITE_CONFIG.author} · Abidjan, Côte d&apos;Ivoire</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              X
            </a>
            <a
              href={SITE_CONFIG.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              {isEn ? "Companion GitHub" : "GitHub compagnon"}
            </a>
            <a
              href={SITE_CONFIG.previewPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              {isEn ? "PDF Preview" : "Aperçu PDF"}
            </a>
            <button
              type="button"
              onClick={() => setShowHowToBuy(true)}
              className="hover:text-gray-900"
            >
              {isEn ? "Help & buying" : "Aide & achat"}
            </button>
          </div>
        </div>
      </footer>

      <StickyBuyBar currency={currency} />
      <HowToBuyModal open={showHowToBuy} onClose={() => setShowHowToBuy(false)} />
    </div>
  );
}

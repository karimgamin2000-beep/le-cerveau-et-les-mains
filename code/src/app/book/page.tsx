"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  ShoppingBag,
  X,
} from "lucide-react";
import { COPY_EN, SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface SlideItem {
  id: string;
  label: string;
  labelEn: string;
  type: "single" | "spread";
  src?: string;
  alt?: string;
  backSrc?: string;
  frontSrc?: string;
  spineText?: string;
}

const SLIDES: SlideItem[] = [
  {
    id: "fr-front",
    label: "1ʳᵉ de couverture (FR)",
    labelEn: "Front Cover (FR)",
    type: "single",
    src: SITE_CONFIG.coverImagePath,
    alt: "Couverture française — Le Cerveau et les Mains",
  },
  {
    id: "fr-back",
    label: "4ᵉ de couverture (FR)",
    labelEn: "Back Cover (FR)",
    type: "single",
    src: "/quatrieme-couverture.png",
    alt: "4e de couverture française — Le Cerveau et les Mains",
  },
  {
    id: "fr-spread",
    label: "Couverture complète (FR)",
    labelEn: "Full Cover Spread (FR)",
    type: "spread",
    backSrc: "/quatrieme-couverture.png",
    frontSrc: SITE_CONFIG.coverImagePath,
    spineText: "LE CERVEAU ET LES MAINS  ·  KARIM KONATE",
  },
  {
    id: "en-front",
    label: "Front Cover (EN)",
    labelEn: "Front Cover (EN)",
    type: "single",
    src: SITE_CONFIG.coverImagePathEn,
    alt: "English cover — The Brain and the Hands",
  },
  {
    id: "en-back",
    label: "Back Cover (EN)",
    labelEn: "Back Cover (EN)",
    type: "single",
    src: "/quatrieme-couverture-en.png",
    alt: "English back cover — The Brain and the Hands",
  },
  {
    id: "en-spread",
    label: "Full Cover Spread (EN)",
    labelEn: "Full Cover Spread (EN)",
    type: "spread",
    backSrc: "/quatrieme-couverture-en.png",
    frontSrc: SITE_CONFIG.coverImagePathEn,
    spineText: "THE BRAIN AND THE HANDS  ·  KARIM KONATE",
  },
];

export default function BookPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const copy = isEn ? COPY_EN : SITE_CONFIG;

  const [startIdx, setStartIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % SLIDES.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + SLIDES.length) % SLIDES.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const handlePrev = () => {
    setStartIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 1) % SLIDES.length);
  };

  const visibleIndices = [
    startIdx % SLIDES.length,
    (startIdx + 1) % SLIDES.length,
    (startIdx + 2) % SLIDES.length,
  ];

  const gridColsClass = visibleIndices.map((i) =>
    SLIDES[i].type === "spread" ? "lg:col-span-2" : "lg:col-span-1"
  );

  const activeLightbox = lightboxIdx !== null ? SLIDES[lightboxIdx] : null;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src={SITE_CONFIG.wordmarkPath}
              alt={SITE_CONFIG.brandName}
              className="h-5 w-auto sm:h-6"
            />
            <span className="hidden text-xs font-medium text-gray-400 sm:inline">
              |
            </span>
            <span className="hidden text-sm font-semibold text-gray-900 sm:inline">
              {copy.title}
            </span>
          </Link>

          <nav className="flex items-center gap-3 text-sm font-medium text-gray-600 sm:gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{isEn ? "Store" : "Boutique"}</span>
            </Link>
            <Link
              href="/biographie"
              className="hidden transition hover:text-gray-900 sm:inline"
            >
              {isEn ? "Biography" : "Biographie"}
            </Link>
            <LanguageSwitcher />
            <a
              href={SITE_CONFIG.chariowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark sm:text-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{isEn ? "FR + EN Pack" : "Pack FR + EN"}</span>
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Band 1: Hero sombre présentant le livre */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#340509] via-[#4C070E] to-[#6B0A13] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.15fr_1fr] md:py-14 lg:gap-10">
            <div className="relative mx-auto w-full">
              <img
                src="/book-hero-3d.png"
                alt={
                  isEn
                    ? "The Brain and the Hands — 3D front and back covers"
                    : "Le Cerveau et les Mains — 1re et 4e de couverture en 3D"
                }
                className="block h-auto w-full object-contain"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 92% 92% at 50% 50%, black 76%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse 92% 92% at 50% 50%, black 76%, transparent 100%)",
                }}
              />
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {copy.title}
              </h1>
              <div className="space-y-4 text-[0.98rem] leading-[1.78] text-white/90">
                {isEn ? (
                  <>
                    <p>
                      <strong>The Brain and the Hands</strong> is far more than
                      another AI tutorial: it is a practical guide to designing{" "}
                      <strong>AI agents</strong> that truly hold up in
                      production. Rigorous yet accessible, it bridges the gap
                      between jargon-heavy research papers and fragile demos
                      that break on the first real case.
                    </p>
                    <p>
                      Built around one unforgettable metaphor —{" "}
                      <em>the brain</em> (the LLM that reasons) and{" "}
                      <em>the hands</em> (tools, APIs, durable memory, and code
                      guardrails that act) — the book covers the{" "}
                      <strong>6 essential pillars</strong>: job spec, tools,
                      memory, guardrails, trapped evaluations, and cloud
                      triggers.
                    </p>
                    <p>
                      Delivered as a <strong>bilingual FR + EN Pack</strong> (
                      {SITE_CONFIG.pages} pages in French +{" "}
                      {SITE_CONFIG.pagesEn} pages in English), with{" "}
                      <strong>45 vector diagrams</strong> and a dual{" "}
                      <em>In Plain English / No-Code</em> &amp;{" "}
                      <em>Under the Hood (Python)</em> track, it serves
                      developers, students, founders, and no-code builders
                      alike.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong>Le Cerveau et les Mains</strong> est bien plus
                      qu&apos;un simple tutoriel sur l&apos;IA : c&apos;est un
                      guide pratique pour concevoir des{" "}
                      <strong>agents d&apos;IA</strong> qui tiennent vraiment en
                      production. À travers une approche rigoureuse et
                      accessible, l&apos;ouvrage comble le fossé entre les
                      papiers de recherche jargonneux et les démos fragiles qui
                      s&apos;effondrent au premier cas réel.
                    </p>
                    <p>
                      Construit autour d&apos;une métaphore inoubliable —{" "}
                      <em>le cerveau</em> (le LLM qui raisonne) et{" "}
                      <em>les mains</em> (les outils, API, mémoire durable et
                      garde-fous en code qui agissent) — le livre réunit les{" "}
                      <strong>6 piliers essentiels</strong> : fiche de poste,
                      outils, mémoire, garde-fous, évaluations piégées et
                      déclencheurs cloud.
                    </p>
                    <p>
                      Livré en <strong>Pack bilingue FR + EN</strong> (
                      {SITE_CONFIG.pages} pages en français +{" "}
                      {SITE_CONFIG.pagesEn} pages en anglais,{" "}
                      <em>The Brain and the Hands</em>), avec{" "}
                      <strong>45 schémas vectoriels</strong> et une double
                      piste <em>En clair / Sans code</em> &amp;{" "}
                      <em>Sous le capot (Python)</em>, il s&apos;adresse autant
                      aux développeurs et étudiants qu&apos;aux entrepreneurs et
                      profils no-code.
                    </p>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.chariowUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand shadow-md transition hover:bg-gray-100"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {isEn
                      ? "Get the FR + EN Pack — 5,000 FCFA"
                      : "Obtenir le Pack FR + EN — 5 000 FCFA"}
                  </span>
                </a>
                <a
                  href={SITE_CONFIG.previewPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <FileText className="h-4 w-4" />
                  <span>{isEn ? "PDF Preview" : "Extrait PDF"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: À propos de l'auteur */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6">
          <div className="flex items-center gap-5">
            <h2 className="shrink-0 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {isEn ? "About the author" : "À propos de l'auteur"}
            </h2>
            <div className="h-2.5 flex-1 bg-brand" aria-hidden="true" />
          </div>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-[260px_1fr] md:gap-12">
            <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <img
                src="/karim-1.jpg"
                alt="Karim Konate"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <div className="space-y-4 text-[1.02rem] leading-[1.78] text-gray-700">
              {isEn ? (
                <>
                  <p>
                    <strong className="font-semibold text-gray-900">
                      Karim Konate
                    </strong>{" "}
                    is a Computer Science student at the International Institute
                    of Technology (<strong>IIT / VITIB</strong>, Côte
                    d&apos;Ivoire, bilingual English track), founder of{" "}
                    <strong className="font-semibold text-gray-900">
                      {SITE_CONFIG.brandName}
                    </strong>
                    , and author of{" "}
                    <em>
                      {COPY_EN.title}: {COPY_EN.subtitle}
                    </em>{" "}
                    ({COPY_EN.edition}).
                  </p>
                  <p>
                    Certified in{" "}
                    <strong className="font-semibold text-gray-900">
                      GenAI in Data Analytics
                    </strong>{" "}
                    (<em>Meta</em>),{" "}
                    <strong className="font-semibold text-gray-900">
                      AI Fundamentals
                    </strong>{" "}
                    (<em>Microsoft</em>), and{" "}
                    <strong className="font-semibold text-gray-900">
                      Introduction to AI at Work
                    </strong>{" "}
                    (<em>DataCamp</em>), he builds reliable AI agents and
                    automations meant to move from prototype to real production
                    — guided by the motto{" "}
                    <em>
                      <strong>Mens et Manus</strong>
                    </em>{" "}
                    (&ldquo;mind and hand&rdquo;).
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="font-semibold text-gray-900">
                      Karim Konate
                    </strong>{" "}
                    est étudiant en Computer Science à l&apos;Institut
                    International de Technologie (<strong>IIT / VITIB</strong>,
                    Côte d&apos;Ivoire, cursus bilingue anglais), fondateur de{" "}
                    <strong className="font-semibold text-gray-900">
                      {SITE_CONFIG.brandName}
                    </strong>{" "}
                    et auteur de{" "}
                    <em>
                      {SITE_CONFIG.title} : {SITE_CONFIG.subtitle}
                    </em>{" "}
                    ({SITE_CONFIG.edition}).
                  </p>
                  <p>
                    Certifié{" "}
                    <strong className="font-semibold text-gray-900">
                      GenAI dans l&apos;analyse des données
                    </strong>{" "}
                    (<em>Meta</em>),{" "}
                    <strong className="font-semibold text-gray-900">
                      Les Bases de l&apos;IA
                    </strong>{" "}
                    (<em>Microsoft</em>) et{" "}
                    <strong className="font-semibold text-gray-900">
                      Introduction à l&apos;IA au travail
                    </strong>{" "}
                    (<em>DataCamp</em>), il conçoit des agents d&apos;IA et des
                    automatisations fiables pensés pour passer du prototype à la
                    production réelle — selon la devise{" "}
                    <em>
                      <strong>Mens et Manus</strong>
                    </em>{" "}
                    (« l&apos;esprit et la main »).
                  </p>
                </>
              )}
              <div className="pt-1">
                <Link
                  href="/biographie"
                  className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  {isEn ? "Read the full biography →" : "Lire la biographie complète →"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Asymmetric book gallery carousel */}
        <section className="border-t border-gray-100 bg-gray-50/70 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={isEn ? "Previous view" : "Vue précédente"}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition hover:bg-brand"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="grid flex-1 items-center gap-5 lg:grid-cols-4">
                {visibleIndices.map((slideIdx, pos) => {
                  const slide = SLIDES[slideIdx];
                  const slideLabel = isEn ? slide.labelEn : slide.label;
                  if (slide.type === "single") {
                    return (
                      <button
                        key={`${slide.id}-${pos}`}
                        type="button"
                        onClick={() => setLightboxIdx(slideIdx)}
                        className={`group flex flex-col items-center gap-2.5 text-left ${gridColsClass[pos]}`}
                      >
                        <div className="relative w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition duration-200 group-hover:-translate-y-1 group-hover:shadow-xl">
                          <img
                            src={slide.src}
                            alt={slide.alt}
                            className="aspect-[7/9.18] w-full bg-white object-contain"
                          />
                          <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-900/75 text-white opacity-0 transition group-hover:opacity-100">
                            <Maximize2 className="h-4 w-4" />
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-gray-600 group-hover:text-brand">
                          {slideLabel}
                        </span>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={`${slide.id}-${pos}`}
                      type="button"
                      onClick={() => setLightboxIdx(slideIdx)}
                      className={`group flex flex-col items-center gap-2.5 text-left ${gridColsClass[pos]}`}
                    >
                      <div className="relative flex w-full items-stretch overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition duration-200 group-hover:-translate-y-1 group-hover:shadow-xl">
                        <div className="flex-1 bg-white">
                          <img
                            src={slide.backSrc}
                            alt="4e de couverture"
                            className="aspect-[7/9.18] h-full w-full object-contain"
                          />
                        </div>
                        <div
                          className="flex w-7 shrink-0 items-center justify-center bg-brand text-[7.5px] font-bold tracking-[0.2em] text-white sm:w-8"
                          style={{ writingMode: "vertical-rl" }}
                        >
                          <span className="rotate-180 whitespace-nowrap">
                            {slide.spineText}
                          </span>
                        </div>
                        <div className="flex-1 bg-white">
                          <img
                            src={slide.frontSrc}
                            alt="1re de couverture"
                            className="aspect-[7/9.18] h-full w-full object-contain"
                          />
                        </div>
                        <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-900/75 text-white opacity-0 transition group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 group-hover:text-brand">
                        {slideLabel}{" "}
                        {isEn ? "(click to zoom)" : "(cliquer pour agrandir)"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={isEn ? "Next view" : "Vue suivante"}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition hover:bg-brand"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStartIdx(i)}
                  aria-label={isEn ? s.labelEn : s.label}
                  className={`h-2 rounded-full transition-all ${
                    i === startIdx
                      ? "w-6 bg-brand"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Fullscreen Lightbox */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label={isEn ? "Close" : "Fermer"}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-gray-800/90 text-white transition hover:bg-brand"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (i) => (i === null ? null : (i - 1 + SLIDES.length) % SLIDES.length)
              );
            }}
            aria-label={isEn ? "Previous image" : "Image précédente"}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-800/90 text-white transition hover:bg-brand sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="flex max-h-[88vh] max-w-[90vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {activeLightbox.type === "single" ? (
              <img
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                className="max-h-[80vh] w-auto rounded-lg bg-white object-contain shadow-2xl"
              />
            ) : (
              <div className="flex max-h-[80vh] items-stretch overflow-hidden rounded-lg bg-white shadow-2xl">
                <img
                  src={activeLightbox.backSrc}
                  alt="4e de couverture"
                  className="max-h-[80vh] w-auto object-contain"
                />
                <div
                  className="flex w-9 shrink-0 items-center justify-center bg-brand text-[9px] font-bold tracking-[0.22em] text-white"
                  style={{ writingMode: "vertical-rl" }}
                >
                  <span className="rotate-180 whitespace-nowrap">
                    {activeLightbox.spineText}
                  </span>
                </div>
                <img
                  src={activeLightbox.frontSrc}
                  alt="1re de couverture"
                  className="max-h-[80vh] w-auto object-contain"
                />
              </div>
            )}
            <p className="text-sm font-medium text-white/90">
              {isEn ? activeLightbox.labelEn : activeLightbox.label}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) =>
                i === null ? null : (i + 1) % SLIDES.length
              );
            }}
            aria-label={isEn ? "Next image" : "Image suivante"}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-800/90 text-white transition hover:bg-brand sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* Dark Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 text-gray-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.wordmarkPath}
              alt={SITE_CONFIG.brandName}
              className="h-4 w-auto brightness-0 invert"
            />
            <span>© 2027 {SITE_CONFIG.author} · Abidjan, Côte d&apos;Ivoire</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="transition hover:text-white">
              {isEn ? "Store" : "Boutique"}
            </Link>
            <Link href="/biographie" className="transition hover:text-white">
              {isEn ? "Biography" : "Biographie"}
            </Link>
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              X
            </a>
            <a
              href={SITE_CONFIG.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

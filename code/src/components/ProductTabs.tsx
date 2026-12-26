"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderGit2,
  Layers,
} from "lucide-react";
import { COPY_EN, SITE_CONFIG } from "@/lib/config";
import { useLanguage } from "@/lib/LanguageContext";

type TabId = "description" | "sommaire" | "ressources";

export function ProductTabs() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [activeTab, setActiveTab] = useState<TabId>("description");

  const copy = isEn ? COPY_EN : SITE_CONFIG;

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: "description",
      label: isEn ? "Description" : "Description",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: "sommaire",
      label: isEn ? "Contents & Preview (12 ch.)" : "Sommaire & Aperçu (12 ch.)",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: "ressources",
      label: isEn ? "Free Resources (4)" : "Ressources gratuites (4)",
      icon: <FolderGit2 className="h-4 w-4" />,
    },
  ];

  return (
    <section id="details" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-gray-200">
        <div
          className="flex gap-1 overflow-x-auto sm:gap-4"
          role="tablist"
          aria-label={isEn ? "Book details" : "Informations sur le livre"}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold transition sm:px-4 ${
                  isActive
                    ? "border-brand text-brand"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-900"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-8">
        {activeTab === "description" && (
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  {isEn
                    ? "Between a chatbot and real production, a practical bridge is missing."
                    : "Entre le chatbot et la vraie mise en production, il manque un pont concret."}
                </h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {isEn
                    ? "Many users still treat an LLM as a simple answer engine: ask a question, copy-paste the reply, repeat. On the other hand, advanced tutorials drown in jargon and collapse on the first real deployment."
                    : "Beaucoup d'utilisateurs exploitent encore un LLM comme un simple moteur de réponse : poser une question, copier-coller le texte, recommencer. À l'inverse, les tutoriels avancés se perdent dans le jargon et s'effondrent dès le premier déploiement réel."}
                </p>
                <p className="mt-3 leading-relaxed text-gray-600">
                  {isEn ? (
                    <>
                      Inspired by the motto{" "}
                      <strong className="font-semibold text-gray-900">
                        Mens et Manus
                      </strong>{" "}
                      (&ldquo;mind and hand&rdquo;), this guide builds on one
                      clear image:{" "}
                      <strong className="font-semibold text-gray-900">
                        the brain
                      </strong>{" "}
                      is the language model that reasons and decides;{" "}
                      <strong className="font-semibold text-gray-900">
                        the hands
                      </strong>{" "}
                      are the tools, APIs, durable memory, and deterministic
                      code guardrails that act on the real world.
                    </>
                  ) : (
                    <>
                      Inspiré de la devise{" "}
                      <strong className="font-semibold text-gray-900">
                        Mens et Manus
                      </strong>{" "}
                      (« l&apos;esprit et la main »), ce guide repose sur une
                      image simple :{" "}
                      <strong className="font-semibold text-gray-900">
                        le cerveau
                      </strong>{" "}
                      est le modèle de langage qui raisonne et décide ;{" "}
                      <strong className="font-semibold text-gray-900">
                        les mains
                      </strong>{" "}
                      sont les outils, les API, la mémoire durable et les
                      garde-fous déterministes en code qui agissent sur le monde
                      réel.
                    </>
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand">
                  {isEn ? "What you will master" : "Ce que vous allez maîtriser"}
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {copy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-gray-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {isEn
                    ? "A dual track built for taking action"
                    : "Une double piste pensée pour passer à l'action"}
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {isEn ? "Track 1" : "Piste 1"}
                    </p>
                    <p className="mt-1 font-bold text-gray-900">
                      {isEn ? "In Plain English / No-Code" : "En clair / Sans code"}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {isEn
                        ? "Ideal for beginners, founders, and no-code builders who want to understand, steer, and automate without unnecessary math."
                        : "Idéal pour les débutants, entrepreneurs et profils no-code qui veulent comprendre, piloter et automatiser sans maths superflues."}
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      {isEn ? "Track 2" : "Piste 2"}
                    </p>
                    <p className="mt-1 font-bold text-gray-900">
                      {isEn ? "Under the Hood (Python)" : "Sous le capot (Python)"}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {isEn
                        ? "Built for students and developers: strict schemas, validators, SQLite memory, trapped evals, and cloud routines."
                        : "Conçu pour les étudiants et développeurs : schémas stricts, validateurs, mémoire SQLite, evals piégées et routines cloud."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                  {isEn ? "Specifications" : "Fiche technique"}
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">{isEn ? "Edition" : "Édition"}</dt>
                    <dd className="font-semibold text-gray-900">{copy.edition}</dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">{isEn ? "Pages" : "Pagination"}</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.pages} p. (FR) · {SITE_CONFIG.pagesEn} p. (EN)
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">
                      {isEn ? "Vector diagrams" : "Schémas vectoriels"}
                    </dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.diagrams} {isEn ? "figures" : "figures"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">{isEn ? "Length" : "Volume"}</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.words} {isEn ? "words" : "mots"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">{isEn ? "Format" : "Format"}</dt>
                    <dd className="font-semibold text-gray-900">{copy.format}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">{isEn ? "Language" : "Langue"}</dt>
                    <dd className="font-semibold text-gray-900">{copy.language}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-light p-5">
                <p className="text-sm font-bold text-brand">
                  {isEn
                    ? "Why a 5,000 FCFA entry price?"
                    : "Pourquoi un prix d'entrée à 5 000 FCFA ?"}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  {isEn
                    ? "This edition aims to make agent engineering accessible to students, developers, and creators across Francophone Africa and worldwide without a price barrier."
                    : "L'objectif de cette édition est de rendre l'ingénierie d'agents accessible aux étudiants, développeurs et créateurs en Afrique francophone comme à l'international, sans barrière de prix."}
                </p>
              </div>
            </aside>
          </div>
        )}

        {activeTab === "sommaire" && (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold text-gray-900">
                  {isEn ? "Free preview available" : "Aperçu gratuit disponible"}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {isEn
                    ? "Browse the front matter, foreword, and full table of contents before buying."
                    : "Consultez les pages liminaires, l'avant-propos et la table des matières complète avant d'acheter."}
                </p>
              </div>
              <a
                href={SITE_CONFIG.previewPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-brand hover:text-brand"
              >
                <FileText className="h-4 w-4" />
                {isEn ? "Open PDF preview" : "Ouvrir l'extrait PDF"}
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {copy.tableOfContents.map((part) => (
                <div
                  key={part.label}
                  className="rounded-xl border border-gray-200 bg-white p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{part.label}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-gray-900">
                    {part.title}
                  </h3>
                  <ul className="mt-4 divide-y divide-gray-100">
                    {part.chapters.map((chapter) => (
                      <li key={chapter.number} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-sm font-semibold text-gray-900">
                          <span className="mr-2 text-brand">{chapter.number}</span>
                          {chapter.title}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {chapter.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                {isEn ? "Included Appendices" : "Annexes incluses"}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {copy.annexes.map((annexe) => (
                  <div
                    key={annexe.code}
                    className="flex items-start justify-between gap-3 rounded-lg bg-gray-50 px-4 py-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-brand">{annexe.code}</p>
                      <p className="text-sm font-medium text-gray-800">
                        {annexe.title}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-gray-500">
                      {annexe.page}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "ressources" && (
          <div id="ressources" className="grid gap-4 md:grid-cols-2">
            {copy.freeResources.map((res) => (
              <a
                key={res.title}
                href={res.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition hover:border-brand hover:shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand">
                    {res.badge}
                  </span>
                  <h3 className="mt-3 flex items-center gap-2 text-base font-bold text-gray-900 group-hover:text-brand">
                    <span>{res.title}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-brand" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {res.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

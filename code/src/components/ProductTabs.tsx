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
import { SITE_CONFIG } from "@/lib/config";

type TabId = "description" | "sommaire" | "ressources";

export function ProductTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("description");

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: "description",
      label: "Description",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      id: "sommaire",
      label: "Sommaire & Aperçu (12 ch.)",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: "ressources",
      label: "Ressources gratuites (4)",
      icon: <FolderGit2 className="h-4 w-4" />,
    },
  ];

  return (
    <section id="details" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-gray-200">
        <div
          className="flex gap-1 overflow-x-auto sm:gap-4"
          role="tablist"
          aria-label="Informations sur le livre"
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
                  Entre le chatbot et la vraie mise en production, il manque un
                  pont concret.
                </h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  Beaucoup d&apos;utilisateurs exploitent encore un LLM comme un
                  simple moteur de réponse : poser une question, copier-coller
                  le texte, recommencer. À l&apos;inverse, les tutoriels avancés
                  se perdent dans le jargon et s&apos;effondrent dès le premier
                  déploiement réel.
                </p>
                <p className="mt-3 leading-relaxed text-gray-600">
                  Inspiré de la devise{" "}
                  <strong className="font-semibold text-gray-900">
                    Mens et Manus
                  </strong>{" "}
                  (« l&apos;esprit et la main »), ce guide repose sur une image
                  simple :{" "}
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
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand">
                  Ce que vous allez maîtriser
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {SITE_CONFIG.highlights.map((item) => (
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
                  Une double piste pensée pour passer à l&apos;action
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Piste 1
                    </p>
                    <p className="mt-1 font-bold text-gray-900">
                      En clair / Sans code
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      Idéal pour les débutants, entrepreneurs et profils no-code
                      qui veulent comprendre, piloter et automatiser sans maths
                      superflues.
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Piste 2
                    </p>
                    <p className="mt-1 font-bold text-gray-900">
                      Sous le capot (Python)
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      Conçu pour les étudiants et développeurs : schémas stricts,
                      validateurs, mémoire SQLite, evals piégées et routines
                      cloud.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                  Fiche technique
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">Édition</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.edition}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">Pagination</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.pages} p. (FR) · {SITE_CONFIG.pagesEn} p. (EN)
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">Schémas vectoriels</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.diagrams} figures
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">Volume</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.words} mots
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <dt className="text-gray-500">Format</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.format}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Langue</dt>
                    <dd className="font-semibold text-gray-900">
                      {SITE_CONFIG.language}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-light p-5">
                <p className="text-sm font-bold text-brand">
                  Pourquoi un prix d&apos;entrée à 5 000 FCFA ?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  L&apos;objectif de cette édition est de rendre
                  l&apos;ingénierie d&apos;agents accessible aux étudiants,
                  développeurs et créateurs en Afrique francophone comme à
                  l&apos;international, sans barrière de prix.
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
                  Aperçu gratuit disponible
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Consultez les pages liminaires, l&apos;avant-propos et la
                  table des matières complète avant d&apos;acheter.
                </p>
              </div>
              <a
                href={SITE_CONFIG.previewPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-brand hover:text-brand"
              >
                <FileText className="h-4 w-4" />
                Ouvrir l&apos;extrait PDF
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {SITE_CONFIG.tableOfContents.map((part) => (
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
                          <span className="mr-2 text-brand">
                            {chapter.number}
                          </span>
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
                Annexes incluses
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {SITE_CONFIG.annexes.map((annexe) => (
                  <div
                    key={annexe.code}
                    className="flex items-start justify-between gap-3 rounded-lg bg-gray-50 px-4 py-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-brand">
                        {annexe.code}
                      </p>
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
            {SITE_CONFIG.freeResources.map((res) => (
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

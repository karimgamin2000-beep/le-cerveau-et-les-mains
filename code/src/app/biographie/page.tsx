import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, ShoppingBag } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: `Biographie — ${SITE_CONFIG.author} | ${SITE_CONFIG.brandName}`,
  description:
    "Biographie de Karim Konate : étudiant en Computer Science à l'IIT Côte d'Ivoire, fondateur de SoftwareFactory et auteur de Le Cerveau et les Mains (Édition 2027).",
};

export default function BiographiePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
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
              {SITE_CONFIG.title}
            </span>
          </Link>

          <nav className="flex items-center gap-4 text-sm font-medium text-gray-600">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-gray-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Boutique</span>
            </Link>
            <Link href="/book" className="transition hover:text-gray-900">
              Livre
            </Link>
            <a
              href={SITE_CONFIG.chariowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark sm:text-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Pack FR + EN</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Breadcrumb bar (style AfricanGeek) */}
      <div className="border-b border-gray-200 bg-gray-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 text-xs font-medium sm:px-6">
          <Link
            href="/"
            className="text-gray-300 transition hover:text-white"
          >
            {SITE_CONFIG.title}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gray-500" />
          <span className="font-semibold text-red-400">Biographie</span>
        </div>
      </div>

      <main>
        {/* Minimal editorial hero */}
        <section className="border-b border-gray-100 bg-gray-50/70">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16">
            <h1 className="font-serif text-4xl font-normal tracking-tight text-brand sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.author}
            </h1>
          </div>
        </section>

        {/* Two alternating 50/50 editorial blocks */}
        <section className="mx-auto max-w-6xl space-y-20 px-4 py-14 sm:px-6 sm:py-20">
          {/* Block 1: Monochrome portrait left / prose right */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-gray-200 bg-gray-100">
              <img
                src="/karim-1.jpg"
                alt="Portrait de Karim Konate"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>

            <div className="space-y-5 text-[1.02rem] leading-[1.8] text-gray-700">
              <p>
                <strong className="font-semibold text-gray-900">
                  Karim Konate
                </strong>{" "}
                est étudiant en Computer Science, fondateur de{" "}
                <strong className="font-semibold text-gray-900">
                  {SITE_CONFIG.brandName}
                </strong>{" "}
                et auteur de l&apos;ouvrage pratique{" "}
                <em>
                  {SITE_CONFIG.title} : {SITE_CONFIG.subtitle}
                </em>{" "}
                ({SITE_CONFIG.edition}). Il conçoit des systèmes
                d&apos;automatisation et des agents d&apos;IA pensés pour passer
                du simple prototype à la mise en production réelle.
              </p>

              <p>
                Basé à Abidjan (Côte d&apos;Ivoire) et formé en Licence 2
                d&apos;informatique à l&apos;Institut International de
                Technologie (<strong>IIT / VITIB</strong>, cursus bilingue
                anglais), il s&apos;appuie sur des bases solides en
                algorithmique, bases de données SQL, mathématiques appliquées,
                réseaux et introduction à la robotique / systèmes embarqués.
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
                (<em>DataCamp</em>), il allie rigueur académique et culture du
                déploiement rapide.
              </p>

              <p>
                Convaincu que la technologie ne vaut que par son impact concret,
                il a fait sienne la devise de l&apos;IIT —{" "}
                <strong className="font-semibold text-gray-900">
                  <em>Mens et Manus</em>
                </strong>{" "}
                (« l&apos;esprit et la main ») : comprendre comment les modèles
                raisonnent, puis maîtriser les outils, les API et les garde-fous
                qui agissent vraiment.
              </p>

              <p>
                Au-delà de la technique, il développe{" "}
                <strong className="font-semibold text-gray-900">
                  {SITE_CONFIG.brandName}
                </strong>
                , une approche solopreneur d&apos;automatisation métier, de
                création de sites web et de workflows éditoriaux propulsés par
                des agents IA autonomes. Son approche est pragmatique :
                privilégier la simplicité, la fiabilité mesurable et le meilleur
                ratio valeur/effort entre code Python sur mesure et
                automatisation no-code.
              </p>
            </div>
          </div>

          {/* Block 2: Prose left / Monochrome speaking photo right */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 space-y-5 text-[1.02rem] leading-[1.8] text-gray-700 lg:order-1">
              <p>
                À travers{" "}
                <strong className="font-semibold text-gray-900">
                  {SITE_CONFIG.brandName}
                </strong>{" "}
                et ses projets techniques, Karim Konate accompagne la transition
                vers des workflows augmentés par l&apos;IA : triage intelligent
                d&apos;e-mails, veille automatisée, génération de contenu
                structuré et orchestration d&apos;agents avec garde-fous
                déterministes. Il travaille au quotidien avec Python, SQL,
                TypeScript/Next.js, Git/GitHub et les écosystèmes d&apos;agents
                modernes.
              </p>

              <p>
                En 2026–2027, il publie{" "}
                <em>
                  <strong>{SITE_CONFIG.title}</strong>
                </em>{" "}
                (en pack bilingue français — {SITE_CONFIG.pages} pages — et
                anglais — {SITE_CONFIG.pagesEn} pages,{" "}
                <em>The Brain and the Hands</em>), un guide conçu pour combler
                le fossé entre les papiers de recherche théoriques et les démos
                fragiles. L&apos;ouvrage propose une double piste —{" "}
                <em>En clair / Sans code</em> et <em>Sous le capot (Python)</em>{" "}
                — pour rendre l&apos;ingénierie d&apos;agents accessible aux
                développeurs, étudiants et entrepreneurs francophones comme
                anglophones.
              </p>

              <p>
                En parallèle de ses études et de son activité de créateur de
                produits numériques, il partage régulièrement ses
                apprentissages, retours d&apos;expérience et veilles techniques
                sur LinkedIn, X et son blog technique. Son cap est clair :
                devenir un{" "}
                <strong className="font-semibold text-gray-900">
                  AI Engineer
                </strong>{" "}
                complet, ancré dans la Data Science, les systèmes autonomes et
                l&apos;IA physique / robotique.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-brand hover:text-brand"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-brand hover:text-brand"
                >
                  X (Twitter)
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  <span>Découvrir le livre</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="order-1 mx-auto w-full max-w-md overflow-hidden rounded-xl border border-gray-200 bg-gray-100 lg:order-2">
              <img
                src="/karim-2.jpg"
                alt="Karim Konate en présentation"
                className="aspect-[3/4] w-full object-cover object-center"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-900 text-gray-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.wordmarkPath}
              alt={SITE_CONFIG.brandName}
              className="h-4 w-auto brightness-0 invert"
            />
            <span>
              © 2027 {SITE_CONFIG.author} · Abidjan, Côte d&apos;Ivoire
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="transition hover:text-white">
              Le livre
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

export type CurrencyCode = "XOF" | "EUR";

export interface ChapterItem {
  number: string;
  title: string;
  summary: string;
}

export interface PartSection {
  label: string;
  title: string;
  chapters: ChapterItem[];
}

export const SITE_CONFIG = {
  brandName: "SoftwareFactory",
  title: "Le Cerveau et les Mains",
  subtitle: "Concevoir des agents IA en production",
  tagline:
    "Un ingénieur révèle comment les 1 % les plus performants conçoivent des agents d'IA.",
  edition: "Édition 2027",
  author: "Karim Konate",
  pages: 119,
  pagesEn: 115,
  words: "31 700+",
  diagrams: 45,
  format: "Pack FR + EN (2 PDF haute qualité)",
  language: "Français & Anglais (Pack FR + EN)",
  // URL officielle du produit sur Chariow
  chariowUrl: "https://yywjnlux.mychariow.shop/prd_m37tsq7o",
  isCheckoutConfigured: true,
  siteUrl: "https://lecerveauetlesmains.vercel.app",
  githubRepoUrl: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains",
  social: {
    linkedin: "https://www.linkedin.com/in/abdoul-karim-konate-15635b3b0",
    x: "https://x.com/Karimpromax1",
  },
  previewPdfPath: "/apercu-le-cerveau-et-les-mains.pdf",
  coverImagePath: "/couverture.png",
  coverImagePathEn: "/couverture-en.png",
  wordmarkPath: "/software-factory-wordmark.png",
  prices: {
    XOF: {
      code: "XOF" as CurrencyCode,
      label: "5 000 FCFA",
      countryLabel: "Côte d'Ivoire (FCFA)",
      approx: "≈ 7,50 €",
    },
    EUR: {
      code: "EUR" as CurrencyCode,
      label: "7,50 €",
      countryLabel: "International (EUR)",
      approx: "5 000 FCFA",
    },
  },
  paymentMethods: [
    "Wave",
    "Orange Money",
    "MTN MoMo",
    "Moov Money",
    "Carte bancaire",
    "Visa / Mastercard",
  ],
  highlights: [
    "Distinguer un simple chatbot d'un vrai agent autonome qui tourne en boucle",
    "Définir des critères de fiabilité mesurables avant d'écrire une ligne de code",
    "Assembler les 6 piliers : poste, outils, mémoire, garde-fous, evals et déclencheurs",
    "Arbitrer lucidement entre Python sur mesure et automatisation no-code (n8n / Make)",
    "Protéger vos agents contre les hallucinations et les injections de prompt",
    "Maîtriser les 57 notions clés (MCP, connecteur, skill, plugin, artefact, context rot)",
  ],
  tableOfContents: [
    {
      label: "Partie 1",
      title: "Le Cerveau",
      chapters: [
        {
          number: "Ch. 1",
          title: "Qu'est-ce qu'un agent d'IA (vraiment) ?",
          summary: "Boucle d'agent, autonomie, différence avec un chatbot réactif.",
        },
        {
          number: "Ch. 2",
          title: "Histoire & paysage 2026 des agents",
          summary: "OpenClaw vs NanoClaw, agents grand public et cas PME à Abidjan.",
        },
        {
          number: "Ch. 3",
          title: "Le socle technique sans maths inutiles",
          summary: "Tokens, fenêtre de contexte, température, budget et MarkItDown.",
        },
        {
          number: "Ch. 4",
          title: "Pilier 1 : La description du poste",
          summary: "Définir « fiable », précision/rappel, mode plan et validateur Python.",
        },
      ],
    },
    {
      label: "Partie 2",
      title: "Les Mains",
      chapters: [
        {
          number: "Ch. 5",
          title: "Pilier 2 : Les outils",
          summary: "Schémas stricts, messages d'erreur guidants et moindre privilège.",
        },
        {
          number: "Ch. 6",
          title: "Pilier 3 : La mémoire",
          summary: "SQLite durable, RAG et guide pratique « Cerveau IA » sur Git.",
        },
        {
          number: "Ch. 7",
          title: "Passer à l'action (Code & No-Code)",
          summary: "API, webhooks, MCP et arbitrage réaliste Python vs n8n / Make.",
        },
      ],
    },
    {
      label: "Partie 3",
      title: "La Production",
      chapters: [
        {
          number: "Ch. 8",
          title: "Pilier 4 : Les garde-fous",
          summary: "Contrôles déterministes en code, fail loudly et anti-injection.",
        },
        {
          number: "Ch. 9",
          title: "Pilier 5 : Les tests (evals)",
          summary: "Jeu étiqueté + 4 pièges, détection de régression et tableau 6 chiffres.",
        },
        {
          number: "Ch. 10",
          title: "Pilier 6 : Les déclencheurs",
          summary: "Routines cloud, prompt autosuffisant, fuseaux horaires et secrets.",
        },
      ],
    },
    {
      label: "Partie 4",
      title: "Ce que font les 1 % & Demain",
      chapters: [
        {
          number: "Ch. 11",
          title: "Étude de cas complète & passage à l'échelle",
          summary: "Agent de veille complet, multi-agents, 10 erreurs fatales et plan 30 jours.",
        },
        {
          number: "Ch. 12",
          title: "De l'écran au monde physique",
          summary: "IA physique, robots humanoïdes, modèles VLA et superviseur de sécurité.",
        },
      ],
    },
  ] satisfies PartSection[],
  annexes: [
    {
      code: "Annexe A",
      title: "Glossaire thématique (57 notions) & Checklist 6 piliers",
      page: "p. 98",
    },
    {
      code: "Annexe B",
      title: "Fiche de contexte prête à copier (AGENTS.md / CLAUDE.md)",
      page: "p. 102",
    },
    {
      code: "Annexe C",
      title: "Métiers IA & Data + 5 roadmaps roadmap.sh",
      page: "p. 103",
    },
    {
      code: "Annexe D",
      title: "Bibliographie, standards techniques & outils",
      page: "p. 104",
    },
    {
      code: "Annexe E",
      title: "Corrigés détaillés des 9 mini-exercices",
      page: "p. 104",
    },
    {
      code: "Annexe F",
      title: "10 templates prêts à copier (fiche de poste, evals, SKILL.md, ROI)",
      page: "p. 108",
    },
    {
      code: "Annexe G",
      title: "Atlas visuel : 15 schémas de synthèse & architectures",
      page: "p. 111",
    },
  ],
  freeResources: [
    {
      title: "Glossaire thématique (57 notions)",
      description:
        "Fondamentaux IA/ML, infra, context rot, RAG, sécurité et jargon plateforme (MCP, connecteur, skill, plugin, artefact, browser use).",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/glossaire.md",
      badge: "Accès libre · GitHub",
    },
    {
      title: "Fiche de contexte AGENTS.md",
      description:
        "9 principes d'ingénierie d'agents à copier directement dans vos dépôts ou votre pipeline RAG.",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/AGENTS.md",
      badge: "Accès libre · GitHub",
    },
    {
      title: "Checklist de mise en production",
      description:
        "Liste de contrôle opérationnelle couvrant les 6 piliers avant chaque déploiement d'agent.",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/checklist-production.md",
      badge: "Accès libre · GitHub",
    },
    {
      title: "Extrait PDF (pages liminaires & avant-propos)",
      description:
        "Découvrez le style du livre, l'anecdote Mens et Manus et la table des matières détaillée.",
      href: "/apercu-le-cerveau-et-les-mains.pdf",
      badge: "Aperçu PDF gratuit",
    },
  ],
  comingSoon: [
    {
      title: "Kit d'évals & scripts Python",
      description:
        "Jeux de test piégés, validateurs de schémas et templates SQLite prêts à l'emploi.",
      tag: "Bientôt",
    },
    {
      title: "Ateliers pratiques agents IA",
      description:
        "Sessions guidées pour concevoir et déployer un premier agent métier de bout en bout.",
      tag: "À venir",
    },
  ],
};

export const COPY_EN = {
  title: "The Brain and the Hands",
  subtitle: "Designing Production-Ready AI Agents",
  tagline:
    "An engineer reveals how the top 1% design reliable AI agents.",
  edition: "2027 Edition",
  format: "FR + EN Pack (2 high-quality PDFs)",
  language: "French & English (FR + EN Pack)",
  countryLabels: {
    XOF: "Côte d'Ivoire (FCFA)",
    EUR: "International (EUR)",
  },
  highlights: [
    "Distinguish a simple chatbot from a true autonomous agent running in a loop",
    "Define measurable reliability criteria before writing a single line of code",
    "Assemble the 6 pillars: job spec, tools, memory, guardrails, evals, and triggers",
    "Choose pragmatically between custom Python and no-code automation (n8n / Make)",
    "Protect your agents against hallucinations and prompt injections",
    "Master 57 key concepts (MCP, connector, skill, plugin, artifact, context rot)",
  ],
  tableOfContents: [
    {
      label: "Part 1",
      title: "The Brain",
      chapters: [
        {
          number: "Ch. 1",
          title: "From Chatbot to Agent",
          summary: "Agent loop, autonomy, and how it differs from a reactive chatbot.",
        },
        {
          number: "Ch. 2",
          title: "Brief History & 2026 Agent Landscape",
          summary: "OpenClaw vs NanoClaw, consumer agents, and an Abidjan SME case.",
        },
        {
          number: "Ch. 3",
          title: "Technical Foundations Without Unnecessary Math",
          summary: "Tokens, context window, temperature, budget, and MarkItDown.",
        },
        {
          number: "Ch. 4",
          title: "Pillar 1: The Job Description",
          summary: "Defining 'reliable', precision/recall, plan mode, and Python validator.",
        },
      ],
    },
    {
      label: "Part 2",
      title: "The Hands",
      chapters: [
        {
          number: "Ch. 5",
          title: "Pillar 2: The Tools",
          summary: "Strict schemas, guiding error messages, and least privilege.",
        },
        {
          number: "Ch. 6",
          title: "Pillar 3: Memory",
          summary: "Durable SQLite, RAG, and a practical 'AI Brain' guide on Git.",
        },
        {
          number: "Ch. 7",
          title: "Taking Action (Code & No-Code)",
          summary: "APIs, webhooks, MCP, and realistic Python vs n8n / Make trade-offs.",
        },
      ],
    },
    {
      label: "Part 3",
      title: "Production",
      chapters: [
        {
          number: "Ch. 8",
          title: "Pillar 4: Guardrails",
          summary: "Deterministic checks in code, fail loudly, and anti-injection.",
        },
        {
          number: "Ch. 9",
          title: "Pillar 5: Testing (Evals)",
          summary: "Labeled set + 4 traps, regression detection, and 6-number dashboard.",
        },
        {
          number: "Ch. 10",
          title: "Pillar 6: Triggers",
          summary: "Cloud routines, self-contained prompts, timezones, and secrets.",
        },
      ],
    },
    {
      label: "Part 4",
      title: "What the Top 1% Do & Tomorrow",
      chapters: [
        {
          number: "Ch. 11",
          title: "Full Case Study & Scaling Up",
          summary: "End-to-end watch agent, multi-agent, 10 fatal mistakes, and 30-day plan.",
        },
        {
          number: "Ch. 12",
          title: "From Screen to the Physical World",
          summary: "Physical AI, humanoid robots, VLA models, and safety supervisor.",
        },
      ],
    },
  ] satisfies PartSection[],
  annexes: [
    {
      code: "Appendix A",
      title: "Thematic Glossary (57 concepts) & 6-Pillar Checklist",
      page: "p. 98",
    },
    {
      code: "Appendix B",
      title: "Copy-ready Context Sheet (AGENTS.md / CLAUDE.md)",
      page: "p. 102",
    },
    {
      code: "Appendix C",
      title: "AI & Data Careers + 5 roadmap.sh Paths",
      page: "p. 103",
    },
    {
      code: "Appendix D",
      title: "Bibliography, Technical Standards & Tools",
      page: "p. 104",
    },
    {
      code: "Appendix E",
      title: "Detailed Solutions for the 9 Mini-Exercises",
      page: "p. 104",
    },
    {
      code: "Appendix F",
      title: "10 Copy-Ready Templates (job spec, evals, SKILL.md, ROI)",
      page: "p. 108",
    },
    {
      code: "Appendix G",
      title: "Visual Atlas: 15 Architecture & Synthesis Diagrams",
      page: "p. 111",
    },
  ],
  freeResources: [
    {
      title: "Thematic Glossary (57 concepts)",
      description:
        "AI/ML fundamentals, infra, context rot, RAG, safety, and platform jargon (MCP, connector, skill, plugin, artifact, browser use).",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/glossaire.md",
      badge: "Free access · GitHub",
    },
    {
      title: "AGENTS.md Context Sheet",
      description:
        "9 agent engineering principles ready to copy into your repos or RAG pipeline.",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/AGENTS.md",
      badge: "Free access · GitHub",
    },
    {
      title: "Production Checklist",
      description:
        "Operational checklist covering all 6 pillars before every agent deployment.",
      href: "https://github.com/karimgamin2000-beep/le-cerveau-et-les-mains/blob/main/checklist-production.md",
      badge: "Free access · GitHub",
    },
    {
      title: "Free PDF Preview (front matter & foreword)",
      description:
        "Explore the book's style, the Mens et Manus anecdote, and the full table of contents.",
      href: "/apercu-le-cerveau-et-les-mains.pdf",
      badge: "Free PDF preview",
    },
  ],
  comingSoon: [
    {
      title: "Evals Kit & Python Scripts",
      description:
        "Trapped test sets, schema validators, and ready-to-use SQLite templates.",
      tag: "Soon",
    },
    {
      title: "Hands-On AI Agent Workshops",
      description:
        "Guided sessions to design and ship your first end-to-end business agent.",
      tag: "Upcoming",
    },
  ],
};

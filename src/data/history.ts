import type { Locale } from "@/i18n/config";

export type HistoryEntry = {
  period: string;
  role: string;
  org: string;
  /** Shown in the bubble that opens on hover/click. */
  summary: string;
  highlights: string[];
  stack: string[];
};

/** Experience timeline, per locale — facts from the CV and docs/addInfo.md. */
export const history: Record<Locale, HistoryEntry[]> = {
  en: [
    {
      period: "Dec 2025 — now",
      role: "Senior Full Stack & AI Engineer",
      org: "Novity — Freelance",
      summary:
        "Software for clients across Europe: an all-in-one management platform used by about 10,000 organizations, a credit brokerage platform and other finance products.",
      highlights: [
        "AI-assisted delivery with Claude Code: study each need, design the solution and let AI challenge it, build it, then review and validate every deliverable",
        "Built a standalone invoicing service in NestJS + Next.js + MariaDB, with OCR and legally signed documents",
        "Upgraded 2 microservices, the main monolith and 4 internal Symfony SDKs from PHP 7 to 8 and Symfony 5 to 6/7",
        "Maintain 7 finance and credit microservices and a monolith across Spring Boot, Symfony and Vue.js",
        "Set the team's AI-assisted development guidelines, enforced by a quality gate (PHPUnit, PHPStan, Rector, GrumPHP)",
      ],
      stack: ["Python", "TypeScript", "Next.js", "NestJS", "Vue.js", "Spring Boot", "Symfony", "Claude Code"],
    },
    {
      period: "Feb 2026 — Jul 2026",
      role: "Full Stack Engineer, AI-assisted",
      org: "Padel Now · France — Freelance, fixed price",
      summary:
        "Padel tournament platform connected to French Tennis Federation data, covering players, referees, clubs and their courts.",
      highlights: [
        "Built the referee back-office: registrations and waitlists, draw sheets, court scheduling, convocations and payments",
        "Player journey: pair registration with partner invites, Stripe checkout and an Apple/Google Wallet player card",
        "Supabase/Postgres backend: 150+ tables secured by 400+ row-level security policies, 40 edge functions, scheduled jobs",
        "Python/FastAPI scrapers that import federation tournaments, clubs and official rankings",
        "Delivered against a fixed spec with Claude Code and a set of custom role-based sub-agents",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Python / FastAPI", "Stripe"],
    },
    {
      period: "Dec 2023 — Dec 2025",
      role: "Senior PHP Engineer",
      org: "Ubiweb · Canada — Freelance",
      summary:
        "Multi-tenant digital-marketing SaaS for about 3,000 businesses (SMEs and investors).",
      highlights: [
        "Designed the async platform on Temporal + RoadRunner: 20 parent workflows, ~48,000 runs a day, ~1.5M a month",
        "Workflows sync Google Business Profile, Facebook, Instagram and Yext, collect data periodically and send timezone-aware notifications",
        "Extracted core business domains into REST microservices (Symfony + RoadRunner + Temporal SDK)",
        "AI microservice for automated replies to reviews and emails",
        "5 reusable PHP SDKs published on Packagist to standardize service-to-service calls",
      ],
      stack: ["Symfony", "Temporal", "RoadRunner", "MySQL", "MongoDB", "OpenAI"],
    },
    {
      period: "Jan 2022 — Mar 2023",
      role: "Full Stack Engineer",
      org: "Unlocked GG · Netherlands — part-time",
      summary:
        "E-sports tournament platform with 16 main tenants running national and international competitions across Europe.",
      highlights: [
        "React, TypeScript and Redux front-end",
        "Tournament matchmaking service using regression and classification",
        "Marketplace with Stripe payments",
        "Tipping module integrated with live streams, and a web-scraping microservice",
      ],
      stack: ["React", "TypeScript", "Redux", "Symfony", "Node.js", "Stripe"],
    },
    {
      period: "Jul 2020 — Jun 2025",
      role: "Technical Lead · team of 5",
      org: "Kleap · Switzerland — part-time, founding team",
      summary: "AI website builder hosting about 50,000 sites.",
      highlights: [
        "Led a team of 5: planning, code reviews, architecture decisions, reporting to the CEO and server ops",
        "Led the migration from headless WordPress to Next.js + Symfony: faster page loads, data cut from ~75 GB to ~25 GB",
        "Built-in tenant management and an in-app editing mode that made the builder much easier for end users",
        "Microservices for accounting, marketplace, workspace, layout and admin, plus in-house translation",
        "AI content tools with OpenAI, Replicate, Mastra and CopilotKit",
      ],
      stack: ["Next.js", "React", "TypeScript", "Symfony", "Mercure", "OpenAI"],
    },
    {
      period: "Dec 2018 — Jan 2022",
      role: "Full Stack Engineer",
      org: "Pulse · Axian Group · Madagascar",
      summary:
        "Software house building telecom and service apps for Madagascar, Togo, Réunion and the Comoros.",
      highlights: [
        "Selfcare, Mbalik, Parasol and SimS across Symfony 2 → 4",
        "Parasol: geolocated REST API with PostGIS",
        "Selfcare Togo and a payment gateway in Java/Spring Boot behind WSO2",
        "Technical studies, design and documentation with the team",
      ],
      stack: ["Symfony", "Java / Spring Boot", "WSO2", "PostGIS", "SOAP", "Phalcon"],
    },
    {
      period: "Dec 2018 — Mar 2019",
      role: "Symfony / React Developer",
      org: "Levea · France — Freelance, evenings",
      summary: "Online ordering for restaurants, alongside the full-time Pulse role.",
      highlights: [
        "Maintained and built React restaurant storefronts",
        "Upgraded the backend from Symfony 2.4 to 4",
        "Stripe payments and real-time order tracking via Urbantz",
      ],
      stack: ["Symfony", "React", "Stripe"],
    },
    {
      period: "Dec 2017 — Dec 2018",
      role: "PHP Developer",
      org: "Ingenosya · Madagascar",
      summary:
        "Web development and SEO for French clients (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      highlights: ["Development, maintenance and SEO optimization", "WordPress and CodeIgniter"],
      stack: ["PHP", "WordPress", "CodeIgniter"],
    },
    {
      period: "Sep 2017 — Dec 2017",
      role: "Java Developer",
      org: "ValueIT · Madagascar",
      summary: "First role: crawler plugin and module maintenance.",
      highlights: ["Built a crawler plugin in Java/Groovy", "Plugin and module maintenance under Git"],
      stack: ["Java", "Groovy", "Git"],
    },
  ],
  fr: [
    {
      period: "déc. 2025 — en cours",
      role: "Senior Full Stack & AI Engineer",
      org: "Novity — Freelance",
      summary:
        "Logiciels pour des clients en Europe : une plateforme de gestion tout-en-un utilisée par environ 10 000 organisations, une plateforme de courtage en crédit et d'autres produits financiers.",
      highlights: [
        "Livraison assistée par IA avec Claude Code : étude de chaque besoin, conception challengée par l'IA, développement, puis revue et validation de chaque livrable",
        "Service de facturation autonome en NestJS + Next.js + MariaDB, avec OCR et signature légale des documents",
        "Migration de 2 microservices, du monolithe principal et de 4 SDK Symfony internes de PHP 7 à 8 et de Symfony 5 à 6/7",
        "Maintenance de 7 microservices finance et crédit et d'un monolithe en Spring Boot, Symfony et Vue.js",
        "Règles de développement assisté par IA pour l'équipe, contrôlées par une quality gate (PHPUnit, PHPStan, Rector, GrumPHP)",
      ],
      stack: ["Python", "TypeScript", "Next.js", "NestJS", "Vue.js", "Spring Boot", "Symfony", "Claude Code"],
    },
    {
      period: "févr. 2026 — juil. 2026",
      role: "Full Stack Engineer, assisté par IA",
      org: "Padel Now · France — Freelance, au forfait",
      summary:
        "Plateforme de tournois de padel reliée aux données de la Fédération Française de Tennis : joueurs, juges-arbitres, clubs et terrains.",
      highlights: [
        "Back-office juge-arbitre : inscriptions et liste d'attente, tableaux, planning des terrains, convocations et paiements",
        "Parcours joueur : inscription en binôme avec invitation du partenaire, paiement Stripe et carte joueur Apple/Google Wallet",
        "Backend Supabase/Postgres : plus de 150 tables protégées par plus de 400 politiques RLS, 40 edge functions, tâches planifiées",
        "Scrapers Python/FastAPI qui importent les tournois, les clubs et les classements officiels de la fédération",
        "Livré sur cahier des charges avec Claude Code et des sous-agents spécialisés par rôle",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Python / FastAPI", "Stripe"],
    },
    {
      period: "déc. 2023 — déc. 2025",
      role: "Senior PHP Engineer",
      org: "Ubiweb · Canada — Freelance",
      summary:
        "SaaS de marketing digital multi-tenant pour environ 3 000 établissements (PME et investisseurs).",
      highlights: [
        "Conception de la plateforme asynchrone Temporal + RoadRunner : 20 workflows parents, ~48 000 exécutions par jour, ~1,5 M par mois",
        "Les workflows synchronisent Google Business Profile, Facebook, Instagram et Yext, collectent des données et envoient des notifications selon le fuseau horaire",
        "Extraction de domaines métier en microservices REST (Symfony + RoadRunner + SDK Temporal)",
        "Microservice IA de réponse automatique aux avis et aux e-mails",
        "5 SDK PHP réutilisables publiés sur Packagist pour standardiser les échanges entre services",
      ],
      stack: ["Symfony", "Temporal", "RoadRunner", "MySQL", "MongoDB", "OpenAI"],
    },
    {
      period: "janv. 2022 — mars 2023",
      role: "Full Stack Engineer",
      org: "Unlocked GG · Pays-Bas — temps partiel",
      summary:
        "Plateforme de tournois e-sport avec 16 tenants principaux organisant des compétitions nationales et internationales en Europe.",
      highlights: [
        "Front-end React, TypeScript et Redux",
        "Service de matchmaking des tournois par régression et classification",
        "Marketplace avec paiement Stripe",
        "Module de pourboires intégré aux streams et microservice de web scraping",
      ],
      stack: ["React", "TypeScript", "Redux", "Symfony", "Node.js", "Stripe"],
    },
    {
      period: "juil. 2020 — juin 2025",
      role: "Lead technique · équipe de 5",
      org: "Kleap · Suisse — temps partiel, équipe fondatrice",
      summary: "Website builder IA hébergeant environ 50 000 sites.",
      highlights: [
        "Encadrement d'une équipe de 5 : planification, revues de code, choix d'architecture, reporting au CEO et OPS serveurs",
        "Migration de WordPress headless vers Next.js + Symfony : pages plus rapides, données réduites de ~75 Go à ~25 Go",
        "Gestion des tenants intégrée et mode d'édition dans l'app, bien plus simples pour les utilisateurs",
        "Microservices comptabilité, marketplace, workspace, layout et admin, plus un service de traduction maison",
        "Outils de contenu IA avec OpenAI, Replicate, Mastra et CopilotKit",
      ],
      stack: ["Next.js", "React", "TypeScript", "Symfony", "Mercure", "OpenAI"],
    },
    {
      period: "déc. 2018 — janv. 2022",
      role: "Développeur Full Stack",
      org: "Pulse · Axian Group · Madagascar",
      summary:
        "Éditeur d'applications télécom et de services pour Madagascar, le Togo, La Réunion et les Comores.",
      highlights: [
        "Selfcare, Mbalik, Parasol et SimS de Symfony 2 → 4",
        "Parasol : API REST géolocalisée avec PostGIS",
        "Selfcare Togo et passerelle de paiement en Java/Spring Boot derrière WSO2",
        "Études techniques, conception et documentation avec l'équipe",
      ],
      stack: ["Symfony", "Java / Spring Boot", "WSO2", "PostGIS", "SOAP", "Phalcon"],
    },
    {
      period: "déc. 2018 — mars 2019",
      role: "Développeur Symfony / React",
      org: "Levea · France — Freelance, en soirée",
      summary: "Commande en ligne pour restaurants, en parallèle du poste chez Pulse.",
      highlights: [
        "Maintenance et création des vitrines React des restaurants",
        "Migration du backend de Symfony 2.4 à 4",
        "Paiement Stripe et suivi des commandes en temps réel via Urbantz",
      ],
      stack: ["Symfony", "React", "Stripe"],
    },
    {
      period: "déc. 2017 — déc. 2018",
      role: "Développeur PHP",
      org: "Ingenosya · Madagascar",
      summary:
        "Développement web et SEO pour des clients français (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      highlights: ["Développement, maintenance et optimisation SEO", "WordPress et CodeIgniter"],
      stack: ["PHP", "WordPress", "CodeIgniter"],
    },
    {
      period: "sept. 2017 — déc. 2017",
      role: "Développeur Java",
      org: "ValueIT · Madagascar",
      summary: "Premier poste : plugin de crawler et maintenance de modules.",
      highlights: ["Plugin de crawler en Java/Groovy", "Maintenance de plugins et modules sous Git"],
      stack: ["Java", "Groovy", "Git"],
    },
  ],
  de: [
    {
      period: "Dez. 2025 — heute",
      role: "Senior Full Stack & AI Engineer",
      org: "Novity — Freelance",
      summary:
        "Software für Kunden in Europa: eine All-in-one-Verwaltungsplattform für rund 10.000 Organisationen, eine Plattform für Kreditvermittlung und weitere Finanzprodukte.",
      highlights: [
        "KI-gestützte Umsetzung mit Claude Code: Analyse jedes Bedarfs, von der KI hinterfragte Konzeption, Entwicklung, dann Review und Abnahme jedes Ergebnisses",
        "Eigenständiger Rechnungsservice mit NestJS + Next.js + MariaDB, OCR und rechtsgültig signierten Dokumenten",
        "2 Microservices, den Haupt-Monolithen und 4 interne Symfony-SDKs von PHP 7 auf 8 und Symfony 5 auf 6/7 migriert",
        "Betreuung von 7 Finanz- und Kredit-Microservices und einem Monolithen mit Spring Boot, Symfony und Vue.js",
        "Richtlinien für KI-gestützte Entwicklung im Team, abgesichert durch ein Quality Gate (PHPUnit, PHPStan, Rector, GrumPHP)",
      ],
      stack: ["Python", "TypeScript", "Next.js", "NestJS", "Vue.js", "Spring Boot", "Symfony", "Claude Code"],
    },
    {
      period: "Feb. 2026 — Juli 2026",
      role: "Full Stack Engineer, KI-gestützt",
      org: "Padel Now · Frankreich — Freelance, Festpreis",
      summary:
        "Padel-Turnierplattform mit Daten des französischen Tennisverbands: Spieler, Turnierleiter, Clubs und ihre Plätze.",
      highlights: [
        "Backoffice für Turnierleiter: Anmeldungen und Warteliste, Tableaus, Platzplanung, Einladungen und Zahlungen",
        "Spieler-Journey: Doppel-Anmeldung mit Partnereinladung, Stripe-Checkout und Spielerkarte für Apple/Google Wallet",
        "Supabase/Postgres-Backend: 150+ Tabellen mit 400+ Row-Level-Security-Policies, 40 Edge Functions, geplante Jobs",
        "Python/FastAPI-Scraper für Turniere, Clubs und offizielle Ranglisten des Verbands",
        "Nach festem Lastenheft geliefert, mit Claude Code und eigenen rollenbasierten Sub-Agents",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Python / FastAPI", "Stripe"],
    },
    {
      period: "Dez. 2023 — Dez. 2025",
      role: "Senior PHP Engineer",
      org: "Ubiweb · Kanada — Freelance",
      summary:
        "Multi-Tenant-SaaS für digitales Marketing mit rund 3.000 Betrieben (KMU und Investoren).",
      highlights: [
        "Asynchrone Plattform mit Temporal + RoadRunner entworfen: 20 Parent-Workflows, ~48.000 Ausführungen pro Tag, ~1,5 Mio. pro Monat",
        "Die Workflows synchronisieren Google Business Profile, Facebook, Instagram und Yext, sammeln Daten und versenden zeitzonenbasierte Benachrichtigungen",
        "Kerndomänen in REST-Microservices ausgelagert (Symfony + RoadRunner + Temporal SDK)",
        "KI-Microservice für automatische Antworten auf Bewertungen und E-Mails",
        "5 wiederverwendbare PHP-SDKs auf Packagist zur Vereinheitlichung der Service-Kommunikation",
      ],
      stack: ["Symfony", "Temporal", "RoadRunner", "MySQL", "MongoDB", "OpenAI"],
    },
    {
      period: "Jan. 2022 — März 2023",
      role: "Full Stack Engineer",
      org: "Unlocked GG · Niederlande — Teilzeit",
      summary:
        "E-Sport-Turnierplattform mit 16 Haupt-Tenants, die nationale und internationale Wettbewerbe in Europa ausrichten.",
      highlights: [
        "Frontend mit React, TypeScript und Redux",
        "Turnier-Matchmaking-Service mit Regression und Klassifikation",
        "Marktplatz mit Stripe-Zahlungen",
        "In Streams integriertes Trinkgeld-Modul und ein Web-Scraping-Microservice",
      ],
      stack: ["React", "TypeScript", "Redux", "Symfony", "Node.js", "Stripe"],
    },
    {
      period: "Juli 2020 — Juni 2025",
      role: "Technical Lead · 5er-Team",
      org: "Kleap · Schweiz — Teilzeit, Gründungsteam",
      summary: "KI-Website-Builder mit rund 50.000 Websites.",
      highlights: [
        "Leitung eines 5er-Teams: Planung, Code-Reviews, Architekturentscheidungen, Reporting an den CEO und Server-Ops",
        "Migration von Headless-WordPress zu Next.js + Symfony: schnellere Seiten, Daten von ~75 GB auf ~25 GB reduziert",
        "Integrierte Tenant-Verwaltung und Bearbeitungsmodus in der App, deutlich einfacher für Endnutzer",
        "Microservices für Buchhaltung, Marktplatz, Workspace, Layout und Admin sowie ein eigener Übersetzungsservice",
        "KI-Content-Tools mit OpenAI, Replicate, Mastra und CopilotKit",
      ],
      stack: ["Next.js", "React", "TypeScript", "Symfony", "Mercure", "OpenAI"],
    },
    {
      period: "Dez. 2018 — Jan. 2022",
      role: "Full Stack Engineer",
      org: "Pulse · Axian Group · Madagaskar",
      summary:
        "Softwarehaus für Telekom- und Service-Apps in Madagaskar, Togo, Réunion und auf den Komoren.",
      highlights: [
        "Selfcare, Mbalik, Parasol und SimS über Symfony 2 → 4",
        "Parasol: geolokalisierte REST-API mit PostGIS",
        "Selfcare Togo und ein Payment-Gateway in Java/Spring Boot hinter WSO2",
        "Technische Studien, Konzeption und Dokumentation im Team",
      ],
      stack: ["Symfony", "Java / Spring Boot", "WSO2", "PostGIS", "SOAP", "Phalcon"],
    },
    {
      period: "Dez. 2018 — März 2019",
      role: "Symfony / React Developer",
      org: "Levea · Frankreich — Freelance, abends",
      summary: "Online-Bestellungen für Restaurants, neben der Vollzeitstelle bei Pulse.",
      highlights: [
        "Pflege und Aufbau der React-Storefronts der Restaurants",
        "Backend-Migration von Symfony 2.4 auf 4",
        "Stripe-Zahlungen und Echtzeit-Bestellverfolgung über Urbantz",
      ],
      stack: ["Symfony", "React", "Stripe"],
    },
    {
      period: "Dez. 2017 — Dez. 2018",
      role: "PHP Developer",
      org: "Ingenosya · Madagaskar",
      summary:
        "Webentwicklung und SEO für französische Kunden (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      highlights: ["Entwicklung, Wartung und SEO-Optimierung", "WordPress und CodeIgniter"],
      stack: ["PHP", "WordPress", "CodeIgniter"],
    },
    {
      period: "Sept. 2017 — Dez. 2017",
      role: "Java Developer",
      org: "ValueIT · Madagaskar",
      summary: "Erste Stelle: Crawler-Plugin und Modulwartung.",
      highlights: ["Crawler-Plugin in Java/Groovy entwickelt", "Wartung von Plugins und Modulen mit Git"],
      stack: ["Java", "Groovy", "Git"],
    },
  ],
};

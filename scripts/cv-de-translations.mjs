import { topHtml } from "./cv-content.mjs";

/** English → German replacements for the CV HTML template (longest keys first at runtime). */
export const enToDe = {
  // Header, profile, skills and recent experiences: generated from cv-content.mjs as one block.
  [topHtml("en")]: topHtml("de"),

  // Header / positioning
  "Développeur fullstack Php / Symfony / Typescript / Java / AI-Driven Developper":
    "Développeur fullstack Php / Symfony / Typescript / Java / AI-Driven Developper",
  "Antananarivo, Madagascar · Remote · UTC+3": "Antananarivo, Madagaskar · Remote · UTC+3",

  // Summary paragraph (exact string incl. inline <strong> tags, so the whole-sentence match fires)
  "<strong>Senior fullstack engineer</strong> with <strong>9 years of experience</strong> building, modernizing and scaling <strong>multi-tenant SaaS platforms</strong> — microservices, REST APIs and AI-powered features in production — with a strong focus on maintainability and automated testing (PHPUnit, PHPStan, Rector). I've worked with international teams across Europe and North America, pairing technical leadership with strong product and business understanding. React/Next.js and AI-assisted engineering (Claude Code, Cursor) round out a fullstack, AI-fluent profile.":
    "<strong>Senior Fullstack-Entwickler</strong> mit <strong>9 Jahren Erfahrung</strong> im Aufbau, in der Modernisierung und Skalierung von <strong>Multi-Tenant-SaaS-Plattformen</strong> — Microservices, REST-APIs und KI-gestützte Funktionen im Produktivbetrieb — mit starkem Fokus auf Wartbarkeit und automatisierte Tests (PHPUnit, PHPStan, Rector). Ich habe mit internationalen Teams in Europa und Nordamerika zusammengearbeitet und verbinde technische Führung mit einem klaren Verständnis von Produkt- und Geschäftsanforderungen. React/Next.js und KI-gestützte Entwicklung (Claude Code, Cursor) ergänzen ein Fullstack- und KI-affines Profil.",

  "Core expertise": "Kernkompetenzen",
  "PHP 8.x · Symfony · API Platform · REST APIs · Microservices · Multi-tenant SaaS · Async Processing (Temporal, RoadRunner) · PHPUnit · PHPStan · Rector · Docker · Redis · MySQL/PostgreSQL · React · Next.js · AI-Assisted Engineering":
    "PHP 8.x · Symfony · API Platform · REST-APIs · Microservices · Multi-Tenant-SaaS · Asynchrone Verarbeitung (Temporal, RoadRunner) · PHPUnit · PHPStan · Rector · Docker · Redis · MySQL/PostgreSQL · React · Next.js · KI-gestützte Entwicklung",

  "Microservices · REST APIs": "Microservices · REST-APIs",
  "Async Processing": "Asynchrone Verarbeitung",
  "AI-Assisted Engineering": "KI-gestützte Entwicklung",

  // Novity
  "— full-time": "— Vollzeit",
  "Online platform managing core processes for organizations and associations (CRM, accounting, website management).":
    "Online-Plattform zur Steuerung sämtlicher Prozesse von Organisationen und Vereinen (CRM, Buchhaltung, Website-Verwaltung).",
  "Modernized the platform's Symfony codebase, reducing technical debt and improving maintainability.":
    "Modernisierung der Symfony-Codebasis der Plattform, Reduzierung technischer Schulden und Verbesserung der Wartbarkeit.",
  "Built agentic workflows and contributed to orchestrating AI-assisted development pipelines — task breakdown, analysis and execution — using <strong>Claude Code</strong> and <strong>Cursor</strong>.":
    "Aufbau von Agentic Workflows und Mitwirkung an der Orchestrierung KI-gestützter Entwicklungs-Pipelines — Aufgabenzerlegung, Analyse und Umsetzung — mit <strong>Claude Code</strong> und <strong>Cursor</strong>.",
  "Designed and shipped new product features end to end.":
    "Konzeption und Auslieferung neuer Produktfunktionen End-to-End.",
  "Maintained and monitored asynchronous task processing and several internal PHP SDKs.":
    "Wartung und Überwachung der asynchronen Aufgabenverarbeitung sowie mehrerer interner PHP-SDKs.",

  // Ubiweb
  "(Canada) — Freelance": "(Kanada) — Freelance",
  "Multi-tenant digital marketing platform for SMEs and investors.":
    "Multi-Tenant-Plattform für digitales Marketing für KMUs und Investoren.",
  "Modernized the codebase and extracted core domains into REST microservices, improving deployment independence.":
    "Modernisierung der Codebasis und Extraktion der Kerndomänen in REST-Microservices zur Verbesserung der Deployment-Unabhängigkeit.",
  "Designed a multi-agent AI workflow (OpenAI) to automatically analyze and respond to customer reviews, with a formal tone tailored to each review's quality.":
    "Konzeption eines Multi-Agenten-KI-Workflows (OpenAI) zur automatisierten Analyse und Beantwortung von Kundenbewertungen mit einem an die jeweilige Bewertungsqualität angepassten, formellen Ton.",
  "Designed an asynchronous job platform for long-running/scheduled workloads (Temporal, RoadRunner) with execution-time forecasting.":
    "Konzeption einer Plattform für asynchrone Jobs für langlaufende/geplante Workloads (Temporal, RoadRunner) mit Prognose der Ausführungszeit.",
  "Designed and published 5 reusable PHP SDKs (built with Symfony) on Packagist to standardize communication with internal microservices.":
    "Konzeption und Veröffentlichung von 5 wiederverwendbaren PHP-SDKs (auf Symfony-Basis) auf Packagist zur Standardisierung der Kommunikation mit internen Microservices.",
  "Synchronized real-time data with third-party services powering the platform (Google My Business, Meta API, Yext, Kraken, AWS).":
    "Echtzeit-Synchronisation mit Drittanbieter-Diensten der Plattform (Google My Business, Meta API, Yext, Kraken, AWS).",
  "Used <strong>Cursor</strong> and <strong>Claude Code</strong> as core parts of the daily engineering workflow.":
    "<strong>Cursor</strong> und <strong>Claude Code</strong> als fester Bestandteil des täglichen Engineering-Workflows genutzt.",

  // Unlocked GG
  "(Netherlands) — part-time": "(Niederlande) — Teilzeit",
  "(Switzerland) — part-time": "(Schweiz) — Teilzeit",
  "(Madagascar)": "(Madagaskar)",
  "Online e-sports tournament hosting and digital marketing platform (League of Legends, R6 Siege, Clash Royale, FIFA…).":
    "Online-Plattform für E-Sport-Turniere und digitales Marketing (League of Legends, R6 Siege, Clash Royale, FIFA …).",
  "Built multiple REST microservices, including a tournament-matching engine using regression and classification to cover every competition format.":
    "Entwicklung mehrerer REST-Microservices, darunter eine Turnier-Matching-Engine mit Regression und Klassifikation für alle Wettkampfformate.",
  "Built the React frontend and an e-marketplace with integrated online payments (Stripe).":
    "Entwicklung des React-Frontends und eines E-Marketplace mit integrierter Online-Zahlung (Stripe).",
  "Built a streaming-integrated tipping/donations module and a web-scraping microservice.":
    "Entwicklung eines in Streaming integrierten Trinkgeld-/Spendenmoduls sowie eines Web-Scraping-Microservice.",

  // Kleap
  "Website builder and content-creation tools featuring AI-based capabilities.":
    "Website-Builder und Content-Erstellungstools mit KI-basierten Funktionen.",
  "Led the migration of the website builder from headless WordPress to Next.js and Symfony.":
    "Leitung der Migration des Website-Builders von Headless-WordPress zu Next.js und Symfony.",
  "Designed a flexible page-rendering data structure powering the builder's core product.":
    "Konzeption einer flexiblen Datenstruktur für das Seiten-Rendering, dem Kern des Produkts.",
  "Architected microservices (accounting, marketplace, workspace, layout, admin) plus an internal multilingual translation service for client sites.":
    "Architektur von Microservices (Buchhaltung, Marketplace, Workspace, Layout, Admin) sowie eines internen mehrsprachigen Übersetzungsdienstes für Kunden-Websites.",
  "Built AI-powered features, agents and tooling (OpenAI, Replicate, Mastra, CopilotKit), using <strong>Cursor</strong> as a core development tool.":
    "Entwicklung KI-gestützter Funktionen, Agenten und Tools (OpenAI, Replicate, Mastra, CopilotKit), mit <strong>Cursor</strong> als zentralem Entwicklungstool.",
  "Orchestrated multiple AI agents, tools and skills into agentic workflows to drive complex tasks end to end.":
    "Orchestrierung mehrerer KI-Agenten, -Tools und -Skills zu agentischen Workflows für die durchgängige Steuerung komplexer Aufgaben.",
  "Applied these workflows to generate client sites entirely through an AI chat interface, translate page content, and execute multiple in-app tools via chat-driven function calling.":
    "Einsatz dieser Workflows zur vollständig per KI-Chat gesteuerten Erstellung von Kundenseiten, zur Übersetzung von Seiteninhalten und zur Ausführung mehrerer App-Tools per Function Calling aus dem Chat heraus.",
  "Led a team of 5 — task planning, code reviews, technical mentoring, reporting to the CEO.":
    "Leitung eines 5-köpfigen Teams — Aufgabenplanung, Code-Reviews, technisches Mentoring, Reporting an den CEO.",
  "Owned infrastructure/ops for the platform (GridPane, DigitalOcean, Plesk, Vercel).":
    "Verantwortung für Infrastruktur/Ops der Plattform (GridPane, DigitalOcean, Plesk, Vercel).",

  // Pulse
  "Java/Spring Boot + WSO2 REST API": "Java/Spring Boot + WSO2 REST-API",
  "Java/Spring Boot": "Java/Spring Boot",
  "Software studio building web and mobile applications for clients in Madagascar and abroad (Togo, Réunion, Comoros).":
    "Softwarestudio für Web- und Mobile-Anwendungen für Kunden in Madagaskar und im Ausland (Togo, Réunion, Komoren).",
  "Technical analysis and design as part of a team, with technical documentation aligned to specs and functional needs.":
    "Technische Analyse und Konzeption im Team, mit technischer Dokumentation gemäß Spezifikationen und funktionalen Anforderungen.",
  "Designed, built and deployed projects:": "Konzeption, Entwicklung und Deployment von Projekten:",

  // Levea
  "(France) — Freelance, evenings, remote": "(Frankreich) — Freelance, abends, Remote",
  "Online food-ordering platform.": "Online-Plattform für Essensbestellungen.",
  "Maintained and developed the online food-ordering sites (React).":
    "Wartung und Entwicklung der Online-Essensbestellungsseiten (React).",
  "Migrated the backend from Symfony 2.4 to 4, integrated Stripe payments and real-time async order tracking (Urbantz).":
    "Migration des Backends von Symfony 2.4 auf 4, Integration von Stripe-Zahlungen und asynchronem Echtzeit-Bestelltracking (Urbantz).",

  // INGENOSYA / ValueIT
  "Development, maintenance and SEO optimization of WordPress and CodeIgniter sites (Nounous2Paris, Nounous2Nantes, Henri Fraise).":
    "Entwicklung, Wartung und SEO-Optimierung von WordPress- und CodeIgniter-Websites (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
  "Built a crawler plugin using Java/Groovy; maintained plugins and modules with Git versioning.":
    "Entwicklung eines Crawler-Plugins mit Java/Groovy; Wartung von Plugins und Modulen mit Git-Versionierung.",

  // Skills & tools
  "Skills &amp; tools": "Fähigkeiten &amp; Tools",
  "Backend": "Backend",
  "PHP 8.x · Symfony · API Platform · REST APIs · Microservices · PHPUnit · PHPStan · Rector · GrumPHP":
    "PHP 8.x · Symfony · API Platform · REST-APIs · Microservices · PHPUnit · PHPStan · Rector · GrumPHP",
  "Architecture": "Architektur",
  "Async / event-driven processing (Temporal, RoadRunner) · Multi-tenant SaaS":
    "Asynchrone / ereignisgesteuerte Verarbeitung (Temporal, RoadRunner) · Multi-Tenant-SaaS",
  "Frontend": "Frontend",
  "React · Next.js · TypeScript · Tailwind CSS": "React · Next.js · TypeScript · Tailwind CSS",
  "Databases": "Datenbanken",
  "MySQL · MariaDB · PostgreSQL + PostGIS · MongoDB": "MySQL · MariaDB · PostgreSQL + PostGIS · MongoDB",
  "Cloud / DevOps": "Cloud / DevOps",
  "Docker · AWS S3 · Azure · DigitalOcean · Nginx": "Docker · AWS S3 · Azure · DigitalOcean · Nginx",
  "Claude Code · Cursor · OpenAI API": "Claude Code · Cursor · OpenAI-API",
  "Versioning": "Versionierung",
  "GitHub · GitLab · Bitbucket": "GitHub · GitLab · Bitbucket",
  "Project management": "Projektmanagement",
  "Jira · ClickUp · Notion": "Jira · ClickUp · Notion",

  // Education & certifications
  "Education &amp; certifications": "Ausbildung &amp; Zertifizierungen",
  "Master's I &amp; II — Computer Science": "Master I &amp; II — Informatik",
  "ISSMI, Antananarivo — Madagascar (Master II awarded Nov. 2017)":
    "ISSMI, Antananarivo — Madagaskar (Master II verliehen Nov. 2017)",
  ", ETP Advanced 2 (level 11/11), Madagascar.": ", ETP Advanced 2 (Niveau 11/11), Madagaskar.",
  "Agile methodology": "Agile Methodik",
  "— Laytika.": "— Laytika.",
  "Secure Coding": "Secure Coding",
  "— Responsible Cyber": "— Responsible Cyber",
  "(credential online)": "(Zertifikat online)",
  "Claude Certified Architect – Foundations": "Claude Certified Architect – Foundations",
  "— Anthropic": "— Anthropic",

  // Languages
  "Languages": "Sprachen",
  "Native": "Muttersprache",
  "French": "Französisch",
  "English": "Englisch",
  "Fluent": "Fließend",
  "Certs": "Zertifikate",

  // Experience / job titles
  "Professional experience": "Berufserfahrung",
  "Fullstack Developer (confirmed)": "Fullstack-Entwickler (bestätigt)",
  "Fullstack Web Developer": "Fullstack-Webentwickler",
  "Symfony / React Developer": "Symfony-/React-Entwickler",
  "Senior PHP Developer": "Senior PHP-Entwickler",
  "Java 8 Developer": "Java-8-Entwickler",
  "PHP Developer": "PHP-Entwickler",

  // Dates
  "— Present": "— heute",
  "— Jun. 2025": "— Juni 2025",
  "— Mar. 2023": "— März 2023",
  "— Mar. 2019": "— März 2019",
  "— Jan. 2022": "— Jan. 2022",
  "— Dec. 2025": "— Dez. 2025",
  "— Dec. 2018": "— Dez. 2018",
  "— Dec. 2017": "— Dez. 2017",
  "Dec. 2025": "Dez. 2025",
  "Dec. 2023": "Dez. 2023",
  "Dec. 2018": "Dez. 2018",
  "Dec. 2017": "Dez. 2017",
  "Jul. 2020": "Juli 2020",
};

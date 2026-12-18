// Structured CV content (EN/FR/DE) for the top of the CV: header, profile, skills,
// and the experiences rewritten from the recruiter feedback + docs/addInfo.md.
// Pulse, Levea, Ingenosya, ValueIT and the education/languages footer are kept as is.

const S = {
  h2: "font-family:'IBM Plex Sans';font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#2f4d86;margin:0 0 2px;",
  tag: "font-family:'IBM Plex Mono',monospace;font-size:8.8px;color:#2f4d86;background:#eef2f8;border:1px solid #dbe3ef;border-radius:3px;padding:2px 7px;",
  skillLabel: "flex:0 0 108px;font-weight:600;font-size:9.5px;color:#3c4149;",
  skillValue: "font-family:'IBM Plex Mono',monospace;font-size:9px;color:#5b6068;",
  date: "flex:0 0 88px;font-family:'IBM Plex Mono',monospace;font-size:9.6px;line-height:1.45;color:#7b8088;padding-top:3px;",
  stack: "font-family:'IBM Plex Mono',monospace;font-size:9.6px;color:#5b6068;margin-top:4px;",
};

export const pieces = {
  title: {
    en: "Senior Full Stack Engineer · PHP / Symfony · React / Next.js · TypeScript",
    fr: "Ingénieur Full Stack Senior · PHP / Symfony · React / Next.js · TypeScript",
    de: "Senior Full Stack Engineer · PHP / Symfony · React / Next.js · TypeScript",
  },
  location: {
    en: "Antananarivo, Madagascar · Remote · UTC+3",
    fr: "Antananarivo, Madagascar · Remote · UTC+3",
    de: "Antananarivo, Madagaskar · Remote · UTC+3",
  },
  profile: {
    en: "<strong>Senior Full Stack Engineer</strong> with <strong>9+ years of experience</strong> building SaaS platforms, APIs and distributed systems for teams in Switzerland, Canada, the Netherlands and France. Backend first — <strong>PHP/Symfony</strong>, Node.js/NestJS, Temporal — with <strong>React, Next.js and TypeScript</strong> on the front end and AI features running in production. Former <strong>Tech Lead of a 5-person team</strong>. I work fully remote from Madagascar (UTC+3), on the team's hours or async with daily deliverables.",
    fr: "<strong>Ingénieur Full Stack Senior</strong>, <strong>9+ ans d'expérience</strong> sur des plateformes SaaS, des API et des systèmes distribués, pour des équipes en Suisse, au Canada, aux Pays-Bas et en France. Backend d'abord — <strong>PHP/Symfony</strong>, Node.js/NestJS, Temporal — avec <strong>React, Next.js et TypeScript</strong> côté front et de l'IA en production. Ancien <strong>Lead Technique d'une équipe de 5</strong>. Full remote depuis Madagascar (UTC+3), sur vos horaires ou en asynchrone avec livrable quotidien.",
    de: "<strong>Senior Full Stack Engineer</strong>, <strong>9+ Jahre Erfahrung</strong> mit SaaS-Plattformen, APIs und verteilten Systemen für Teams in der Schweiz, Kanada, den Niederlanden und Frankreich. Backend zuerst — <strong>PHP/Symfony</strong>, Node.js/NestJS, Temporal — mit <strong>React, Next.js und TypeScript</strong> im Frontend und KI im Produktivbetrieb. Ehemaliger <strong>Tech Lead eines 5er-Teams</strong>. Voll remote aus Madagaskar (UTC+3), zu Ihren Zeiten oder asynchron mit täglichen Lieferungen.",
  },
  tags: [
    { en: "PHP · Symfony", fr: "PHP · Symfony", de: "PHP · Symfony" },
    { en: "React · Next.js", fr: "React · Next.js", de: "React · Next.js" },
    { en: "Node.js · NestJS", fr: "Node.js · NestJS", de: "Node.js · NestJS" },
    { en: "Microservices", fr: "Microservices", de: "Microservices" },
    { en: "Temporal", fr: "Temporal", de: "Temporal" },
    { en: "AI in production", fr: "IA en production", de: "KI im Produktivbetrieb" },
    { en: "Tech Lead", fr: "Tech Lead", de: "Tech Lead" },
  ],
  skillsTitle: { en: "Skills &amp; tools", fr: "Compétences &amp; outils", de: "Kenntnisse &amp; Tools" },
  skills: [
    {
      label: { en: "Core expertise", fr: "Expertise principale", de: "Kernkompetenzen" },
      value: {
        en: "PHP 8 · Symfony · API Platform · React · Next.js · TypeScript · REST APIs · Microservices",
        fr: "PHP 8 · Symfony · API Platform · React · Next.js · TypeScript · API REST · Microservices",
        de: "PHP 8 · Symfony · API Platform · React · Next.js · TypeScript · REST-APIs · Microservices",
      },
    },
    {
      label: { en: "Also in production", fr: "Aussi en production", de: "Ebenfalls produktiv" },
      value: {
        en: "Node.js · NestJS · Java / Spring Boot · Python / FastAPI · Vue.js · Temporal · RoadRunner",
        fr: "Node.js · NestJS · Java / Spring Boot · Python / FastAPI · Vue.js · Temporal · RoadRunner",
        de: "Node.js · NestJS · Java / Spring Boot · Python / FastAPI · Vue.js · Temporal · RoadRunner",
      },
    },
    {
      label: { en: "Data", fr: "Données", de: "Datenbanken" },
      value: {
        en: "MySQL · MariaDB · PostgreSQL + PostGIS · Supabase (RLS) · MongoDB · Redis",
        fr: "MySQL · MariaDB · PostgreSQL + PostGIS · Supabase (RLS) · MongoDB · Redis",
        de: "MySQL · MariaDB · PostgreSQL + PostGIS · Supabase (RLS) · MongoDB · Redis",
      },
    },
    {
      label: { en: "Quality", fr: "Qualité", de: "Qualität" },
      value: {
        en: "PHPUnit · PHPStan · Rector · GrumPHP · Jest · code reviews",
        fr: "PHPUnit · PHPStan · Rector · GrumPHP · Jest · revues de code",
        de: "PHPUnit · PHPStan · Rector · GrumPHP · Jest · Code-Reviews",
      },
    },
    {
      label: { en: "Cloud / DevOps", fr: "Cloud / DevOps", de: "Cloud / DevOps" },
      value: {
        en: "Docker · AWS S3 · Azure · DigitalOcean · Vercel · Nginx · GitHub · GitLab",
        fr: "Docker · AWS S3 · Azure · DigitalOcean · Vercel · Nginx · GitHub · GitLab",
        de: "Docker · AWS S3 · Azure · DigitalOcean · Vercel · Nginx · GitHub · GitLab",
      },
    },
    {
      label: { en: "AI engineering", fr: "Ingénierie IA", de: "KI-Engineering" },
      value: {
        en: "Claude Code · Cursor · OpenAI API · Mastra · CopilotKit · agentic workflows",
        fr: "Claude Code · Cursor · API OpenAI · Mastra · CopilotKit · workflows agentiques",
        de: "Claude Code · Cursor · OpenAI API · Mastra · CopilotKit · agentische Workflows",
      },
    },
  ],
  experiences: [
    {
      comment: "Novity",
      date: { en: "Dec. 2025<br>— Present", fr: "Déc. 2025<br>— En cours", de: "Dez. 2025<br>— heute" },
      role: { en: "Senior Full Stack &amp; AI Engineer", fr: "Ingénieur Full Stack &amp; IA Senior", de: "Senior Full Stack &amp; AI Engineer" },
      org: "Novity",
      meta: { en: "— Freelance", fr: "— Freelance", de: "— Freelance" },
      desc: {
        en: "Software for clients across Europe: an all-in-one management platform used by about 10,000 organizations, a credit brokerage platform and other finance products.",
        fr: "Logiciels pour des clients en Europe : une plateforme de gestion tout-en-un utilisée par environ 10 000 organisations, une plateforme de courtage en crédit et d'autres produits financiers.",
        de: "Software für Kunden in Europa: eine All-in-one-Verwaltungsplattform für rund 10.000 Organisationen, eine Plattform für Kreditvermittlung und weitere Finanzprodukte.",
      },
      bullets: [
        {
          en: "AI-assisted delivery with <strong>Claude Code</strong>: study each need, design the solution and let AI challenge it, build it, then review and validate every deliverable.",
          fr: "Livraison assistée par IA avec <strong>Claude Code</strong> : étude de chaque besoin, conception challengée par l'IA, développement, puis revue et validation de chaque livrable.",
          de: "KI-gestützte Umsetzung mit <strong>Claude Code</strong>: Analyse jedes Bedarfs, von der KI hinterfragte Konzeption, Entwicklung, dann Review und Abnahme jedes Ergebnisses.",
        },
        {
          en: "Built a standalone invoicing microservice (NestJS, Next.js, MariaDB) with OCR and legally signed documents.",
          fr: "Développement d'un microservice de facturation autonome (NestJS, Next.js, MariaDB) avec OCR et signature légale des documents.",
          de: "Entwicklung eines eigenständigen Rechnungs-Microservice (NestJS, Next.js, MariaDB) mit OCR und rechtsgültig signierten Dokumenten.",
        },
        {
          en: "Upgraded 2 microservices, a monolith and 4 internal SDKs from PHP 7 to 8 and Symfony 5 to 6/7.",
          fr: "Migration de 2 microservices, d'un monolithe et de 4 SDK internes de PHP 7 à 8 et de Symfony 5 à 6/7.",
          de: "Migration von 2 Microservices, einem Monolithen und 4 internen SDKs von PHP 7 auf 8 und Symfony 5 auf 6/7.",
        },
        {
          en: "Maintain 7 finance and credit microservices and a monolith (Java/Spring Boot, Symfony, Vue.js); team guidelines for AI-assisted work, enforced by a quality gate.",
          fr: "Maintenance de 7 microservices finance et crédit et d'un monolithe (Java/Spring Boot, Symfony, Vue.js) ; règles d'équipe pour le travail assisté par IA, contrôlées par une quality gate.",
          de: "Betreuung von 7 Finanz- und Kredit-Microservices und einem Monolithen (Java/Spring Boot, Symfony, Vue.js); Team-Richtlinien für KI-gestützte Arbeit, abgesichert durch ein Quality Gate.",
        },
      ],
      stack: "Python · TypeScript · Next.js · NestJS · Vue.js · Java/Spring Boot · PHP/Symfony · MariaDB/MySQL · Redis · Docker · AWS S3 · Azure · Claude Code",
    },
    {
      comment: "Padel Now",
      date: { en: "Feb. 2026<br>— Jul. 2026", fr: "Févr. 2026<br>— Juil. 2026", de: "Feb. 2026<br>— Juli 2026" },
      role: { en: "Full Stack Engineer, AI-assisted", fr: "Ingénieur Full Stack, assisté par IA", de: "Full Stack Engineer, KI-gestützt" },
      org: "Padel Now",
      meta: { en: "(France) — Freelance, fixed price", fr: "(France) — Freelance, au forfait", de: "(Frankreich) — Freelance, Festpreis" },
      desc: {
        en: "Padel tournament platform connected to French Tennis Federation data, for players, tournament referees, clubs and their courts.",
        fr: "Plateforme de tournois de padel reliée aux données de la Fédération Française de Tennis, pour les joueurs, juges-arbitres, clubs et leurs terrains.",
        de: "Padel-Turnierplattform mit Daten des französischen Tennisverbands, für Spieler, Turnierleiter, Clubs und ihre Plätze.",
      },
      bullets: [
        {
          en: "Referee back-office: registrations, waitlists, draw sheets, court scheduling and payments.",
          fr: "Back-office juge-arbitre : inscriptions, liste d'attente, tableaux, planning des terrains et paiements.",
          de: "Backoffice für Turnierleiter: Anmeldungen, Warteliste, Tableaus, Platzplanung und Zahlungen.",
        },
        {
          en: "Player journey: pair registration, Stripe checkout and an Apple/Google Wallet player card.",
          fr: "Parcours joueur : inscription en binôme, paiement Stripe et carte joueur Apple/Google Wallet.",
          de: "Spieler-Journey: Doppel-Anmeldung, Stripe-Checkout und Spielerkarte für Apple/Google Wallet.",
        },
        {
          en: "Supabase/Postgres backend: 150+ tables, 400+ row-level security policies, 40 edge functions.",
          fr: "Backend Supabase/Postgres : 150+ tables, 400+ politiques RLS, 40 edge functions.",
          de: "Supabase/Postgres-Backend: 150+ Tabellen, 400+ Row-Level-Security-Policies, 40 Edge Functions.",
        },
        {
          en: "Python/FastAPI scrapers importing federation tournaments, clubs and official rankings.",
          fr: "Scrapers Python/FastAPI qui importent les tournois, les clubs et les classements officiels de la fédération.",
          de: "Python/FastAPI-Scraper für Turniere, Clubs und offizielle Ranglisten des Verbands.",
        },
        {
          en: "Delivered to a fixed spec with <strong>Claude Code</strong> and custom role-based sub-agents.",
          fr: "Livré sur cahier des charges avec <strong>Claude Code</strong> et des sous-agents par rôle.",
          de: "Nach Lastenheft geliefert, mit <strong>Claude Code</strong> und rollenbasierten Sub-Agents.",
        },
      ],
      stack: "Next.js · React · TypeScript · Tailwind · Supabase · PostgreSQL (RLS) · Python · FastAPI · Stripe · Vercel",
    },
    {
      comment: "Ubiweb",
      date: { en: "Dec. 2023<br>— Dec. 2025", fr: "Déc. 2023<br>— Déc. 2025", de: "Dez. 2023<br>— Dez. 2025" },
      role: { en: "Senior PHP Engineer", fr: "Ingénieur PHP Senior", de: "Senior PHP Engineer" },
      org: "Ubiweb",
      meta: { en: "(Canada) — Freelance", fr: "(Canada) — Freelance", de: "(Kanada) — Freelance" },
      desc: {
        en: "Multi-tenant digital marketing SaaS for about 3,000 businesses (SMEs and investors).",
        fr: "SaaS de marketing digital multi-tenant pour environ 3 000 établissements (PME et investisseurs).",
        de: "Multi-Tenant-SaaS für digitales Marketing mit rund 3.000 Betrieben (KMU und Investoren).",
      },
      bullets: [
        {
          en: "Designed the asynchronous platform on Temporal + RoadRunner: 20 parent workflows with child workflows, about <strong>48,000 runs a day and 1.5M a month</strong>, including one-shot scheduled workflows.",
          fr: "Plateforme asynchrone Temporal + RoadRunner : 20 workflows parents et leurs enfants, environ <strong>48 000 exécutions par jour et 1,5 M par mois</strong>.",
          de: "Asynchrone Plattform mit Temporal + RoadRunner: 20 Parent-Workflows mit Child-Workflows, rund <strong>48.000 Ausführungen pro Tag und 1,5 Mio. pro Monat</strong>.",
        },
        {
          en: "Workflows sync Google Business Profile, Facebook, Instagram and Yext and send timezone-aware notifications.",
          fr: "Synchronisation de Google Business Profile, Facebook, Instagram et Yext, et notifications selon le fuseau horaire.",
          de: "Synchronisierung von Google Business Profile, Facebook, Instagram und Yext sowie zeitzonenbasierte Benachrichtigungen.",
        },
        {
          en: "Extracted core domains into REST microservices (Symfony + RoadRunner + Temporal SDK), making deployments independent.",
          fr: "Extraction des domaines cœur en microservices REST (Symfony + RoadRunner + SDK Temporal).",
          de: "Auslagerung der Kerndomänen in REST-Microservices (Symfony + RoadRunner + Temporal SDK).",
        },
        {
          en: "Multi-agent AI workflow (OpenAI) that analyzes customer reviews and drafts matching replies.",
          fr: "Workflow IA multi-agent (OpenAI) qui analyse les avis clients et rédige des réponses adaptées.",
          de: "Multi-Agent-KI-Workflow (OpenAI), der Kundenbewertungen analysiert und passende Antworten verfasst.",
        },
        {
          en: "Published 5 reusable PHP SDKs on Packagist to standardize communication between internal microservices.",
          fr: "5 SDK PHP publiés sur Packagist pour standardiser les échanges entre microservices.",
          de: "5 PHP-SDKs auf Packagist zur Vereinheitlichung der Service-Kommunikation.",
        },
      ],
      stack: "Symfony · Temporal · RoadRunner · MySQL · MongoDB · OpenAI · Google API · Meta API · Yext · Redis · Docker · AWS S3 · PHPUnit",
    },
    {
      comment: "Unlocked GG",
      date: { en: "Jan. 2022<br>— Mar. 2023", fr: "Janv. 2022<br>— Mars 2023", de: "Jan. 2022<br>— März 2023" },
      role: { en: "Full Stack Engineer", fr: "Ingénieur Full Stack", de: "Full Stack Engineer" },
      org: "Unlocked GG",
      meta: { en: "(Netherlands) — part-time", fr: "(Pays-Bas) — temps partiel", de: "(Niederlande) — Teilzeit" },
      desc: {
        en: "E-sports tournament platform with 16 main tenants running national and international competitions across Europe (League of Legends, R6 Siege, Clash Royale, FIFA…).",
        fr: "Plateforme de tournois e-sport avec 16 tenants principaux organisant des compétitions nationales et internationales en Europe (League of Legends, R6 Siege, Clash Royale, FIFA…).",
        de: "E-Sport-Turnierplattform mit 16 Haupt-Tenants, die nationale und internationale Wettbewerbe in Europa ausrichten (League of Legends, R6 Siege, Clash Royale, FIFA…).",
      },
      bullets: [
        {
          en: "Built the React, TypeScript and Redux front-end of the platform.",
          fr: "Développement du front-end React, TypeScript et Redux de la plateforme.",
          de: "Entwicklung des React-, TypeScript- und Redux-Frontends der Plattform.",
        },
        {
          en: "Built REST microservices, including a tournament-matching engine using regression and classification for every competition format.",
          fr: "Microservices REST, dont un moteur d'appariement de tournois par régression et classification.",
          de: "REST-Microservices, darunter eine Turnier-Matching-Engine mit Regression und Klassifikation.",
        },
        {
          en: "Built an e-marketplace with Stripe payments, a streaming-integrated tipping module and a web-scraping microservice.",
          fr: "E-marketplace Stripe, module de cagnottes intégré au streaming et microservice de web scraping.",
          de: "E-Marktplatz mit Stripe, in Streams integriertes Trinkgeld-Modul und Web-Scraping-Microservice.",
        },
      ],
      stack: "React · TypeScript · Redux · Tailwind · Node.js · Symfony · MySQL · MongoDB · Puppeteer · Jest · Stripe · AWS · Docker",
    },
    {
      comment: "Kleap",
      date: { en: "Jul. 2020<br>— Jun. 2025", fr: "Juil. 2020<br>— Juin 2025", de: "Juli 2020<br>— Juni 2025" },
      role: { en: "Tech Lead · team of 5", fr: "Lead Technique · équipe de 5", de: "Tech Lead · 5er-Team" },
      org: "Kleap Co",
      meta: { en: "(Switzerland) — part-time, founding team", fr: "(Suisse) — temps partiel, équipe fondatrice", de: "(Schweiz) — Teilzeit, Gründungsteam" },
      desc: {
        en: "AI website builder hosting about 50,000 sites.",
        fr: "Website builder IA hébergeant environ 50 000 sites.",
        de: "KI-Website-Builder mit rund 50.000 Websites.",
      },
      bullets: [
        {
          en: "Led a team of 5 — planning, code reviews, architecture decisions, CEO reporting and server ops (GridPane, DigitalOcean, Vercel).",
          fr: "Direction d'une équipe de 5 — planification, revues de code, choix d'architecture, reporting au CEO et ops serveurs (GridPane, DigitalOcean, Vercel).",
          de: "Leitung eines 5er-Teams — Planung, Code-Reviews, Architekturentscheidungen, CEO-Reporting und Server-Ops (GridPane, DigitalOcean, Vercel).",
        },
        {
          en: "Led the migration from headless WordPress to Next.js + Symfony: faster page loads, data cut from <strong>~75 GB to ~25 GB</strong>, built-in tenant management and in-app editing.",
          fr: "Migration de WordPress headless vers Next.js + Symfony : pages plus rapides, données réduites de <strong>~75 Go à ~25 Go</strong>, gestion des tenants intégrée et édition dans l'app.",
          de: "Migration von Headless-WordPress zu Next.js + Symfony: schnellere Seiten, Daten von <strong>~75 GB auf ~25 GB</strong> reduziert, integrierte Tenant-Verwaltung und Bearbeitung in der App.",
        },
        {
          en: "Designed the flexible page-rendering data model and the microservices (accounting, marketplace, workspace, layout, admin, multilingual translation).",
          fr: "Modèle de données du rendu des pages et microservices (comptabilité, marketplace, workspace, layout, admin, traduction).",
          de: "Datenmodell für das Seiten-Rendering und Microservices (Buchhaltung, Marktplatz, Workspace, Layout, Admin, Übersetzung).",
        },
        {
          en: "AI features and agentic workflows (OpenAI, Replicate, Mastra, CopilotKit): site generation from chat, translation, function-calling tools.",
          fr: "Fonctionnalités IA et workflows agentiques (OpenAI, Replicate, Mastra, CopilotKit) : génération de sites par chat, traduction, outils par function calling.",
          de: "KI-Funktionen und agentische Workflows (OpenAI, Replicate, Mastra, CopilotKit): Website-Generierung per Chat, Übersetzung, Tools per Function Calling.",
        },
      ],
      stack: "React · TypeScript · Next.js · Tailwind · Mastra · CopilotKit · Auth0 · Tiptap · Symfony · API Platform · MariaDB · Mercure · OpenAI · Replicate · Stripe · Nginx · Docker · DigitalOcean · Vercel",
    },
  ],
  experienceTitle: { en: "Professional experience", fr: "Expérience professionnelle", de: "Berufserfahrung" },
};

const contact = {
  phone: "+261 34 80 203 62",
  email: "nix.nomena@gmail.com",
  linkedin: "https://www.linkedin.com/in/nisiah-nambinintsoa-nomena-0a5271110/",
  github: "https://github.com/nisiah78",
  portfolio: "https://nomena-nisiah.vercel.app",
};

const experienceHtml = (e, l) => `    <!-- ${e.comment} -->
    <div style="display:flex;gap:18px;margin-bottom:11px;break-inside:avoid;">
      <div style="${S.date}">${e.date[l]}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:600;">${e.role[l]} <span style="color:#98999d;font-weight:400;">·</span> <span style="color:#2f4d86;">${e.org}</span> <span style="color:#98999d;font-weight:400;font-size:10px;">${e.meta[l]}</span></div>
        <div style="color:#6c717a;font-style:italic;margin:2px 0 5px;font-size:11px;">${e.desc[l]}</div>
        <ul>
${e.bullets.map((b) => `          <li>${b[l]}</li>`).join("\n")}
        </ul>
        <div style="${S.stack}"><span style="color:#2f4d86;font-weight:500;">Stack</span> &nbsp;${e.stack}</div>
      </div>
    </div>
`;

/** HTML from the header comment up to (not including) the `<!-- Pulse -->` block. */
export function topHtml(l) {
  return `<!-- ============ HEADER ============ -->
  <header style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px;border-bottom:2px solid #17181a;padding-bottom:10px;">
    <div style="min-width:0;">
      <h1 style="font-family:'Newsreader',serif;font-weight:500;font-size:29px;line-height:1.05;letter-spacing:-.01em;margin:0 0 2px;color:#17181a;">NOMENA <span style="white-space:nowrap;">NAMBININTSOA</span></h1>
      <div style="font-size:9px;color:#7b8088;letter-spacing:.04em;margin-bottom:9px;">Tsiky Ihasambarana Nisiah</div>
      <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:500;color:#2f4d86;letter-spacing:.02em;">${pieces.title[l]}</div>
    </div>
    <div style="flex:0 0 auto;font-size:9.6px;line-height:1.75;color:#3c4149;text-align:right;font-family:'IBM Plex Mono',monospace;">
      <div>${contact.phone}</div>
      <div><a href="mailto:${contact.email}">${contact.email}</a></div>
      <div><a href="${contact.portfolio}">nomena-nisiah.vercel.app</a></div>
      <div><a href="${contact.linkedin}">linkedin.com/in/nisiah-nambinintsoa-nomena</a></div>
      <div><a href="${contact.github}">github.com/nisiah78</a></div>
      <div>${pieces.location[l]}</div>
    </div>
  </header>

  <!-- ============ PROFIL ============ -->
  <section style="margin-top:11px;">
    <p style="margin:0;font-size:11.8px;line-height:1.58;color:#2b2d31;text-wrap:pretty;">${pieces.profile[l]}</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;">
${pieces.tags.map((t) => `      <span style="${S.tag}">${t[l]}</span>`).join("\n")}
    </div>
  </section>

  <!-- ============ COMPETENCES / OUTILS ============ -->
  <section style="margin-top:12px;break-inside:avoid;">
    <h2 style="${S.h2}">${pieces.skillsTitle[l]}</h2>
    <div style="height:1px;background:#d9dbde;margin-bottom:8px;"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px 32px;">
${pieces.skills.map((s) => `      <div style="display:flex;gap:10px;"><div style="${S.skillLabel}">${s.label[l]}</div><div style="${S.skillValue}">${s.value[l]}</div></div>`).join("\n")}
    </div>
  </section>

  <!-- ============ EXPERIENCE ============ -->
  <section style="margin-top:12px;">
    <h2 style="${S.h2}">${pieces.experienceTitle[l]}</h2>
    <div style="height:1px;background:#d9dbde;margin-bottom:9px;"></div>

${pieces.experiences.map((e) => experienceHtml(e, l)).join("\n")}
    `;
}

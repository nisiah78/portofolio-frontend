import type { Locale } from "@/i18n/config";

export type Project = {
  slug: string;
  name: string;
  period: string;
  role: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
};

const img = {
  novity: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=80",
  padel: "https://images.unsplash.com/photo-1612534847738-b3af9bc31f0c?w=640&q=80",
  ubiweb: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=640&q=80",
  unlocked: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&q=80",
  kleap: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=640&q=80",
  pulse: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=640&q=80",
  levea: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=640&q=80",
  ingenosya: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=640&q=80",
  valueit: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=640&q=80",
};

/** Experience / projects — chronological (newest first), per locale. Facts from docs/addInfo.md and the CV. */
export const projects: Record<Locale, Project[]> = {
  en: [
    {
      slug: "novity",
      name: "Novity",
      period: "Dec 2025 — now",
      role: "Senior Full Stack & AI Engineer · freelance",
      description:
        "Software for clients across Europe, delivered with an AI-assisted workflow (Claude Code) in Python, Java, TypeScript or PHP: an all-in-one management platform used by about 10,000 organizations, a credit brokerage platform and other finance products. I upgraded two microservices, a monolith and four internal SDKs from PHP 7 to 8 and Symfony 5 to 6/7, built an invoicing service in NestJS + Next.js with OCR and legally signed documents, and maintain 7 finance and credit microservices (Spring Boot, Symfony, Vue.js).",
      tags: ["claude-code", "python", "nextjs", "spring-boot", "symfony"],
      image: img.novity,
      alt: "Novity — CRM and business platform dashboard",
    },
    {
      slug: "padel-now",
      name: "Padel Now",
      period: "Feb 2026 — Jul 2026",
      role: "Full Stack Engineer, AI-assisted · freelance",
      description:
        "Padel tournament platform in France, fed with French Tennis Federation data, for players, referees and clubs. Delivered on a fixed-price, fixed-scope contract: the referee back-office (registrations, draws, court scheduling, payments), player sign-up with Stripe and wallet passes, a Supabase backend secured by 400+ row-level security policies, and Python/FastAPI scrapers.",
      tags: ["nextjs", "supabase", "postgresql", "fastapi", "claude-code"],
      image: img.padel,
      alt: "Padel Now — padel racket on a court",
    },
    {
      slug: "ubiweb",
      name: "Ubiweb",
      period: "Dec 2023 — Dec 2025",
      role: "Senior PHP Engineer · freelance",
      description:
        "Multi-tenant digital-marketing SaaS for about 3,000 businesses. I designed the async platform on Temporal + RoadRunner: 20 parent workflows, around 48,000 runs a day and 1.5M a month, syncing Google Business Profile, Facebook, Instagram and Yext and sending timezone-aware notifications. I also extracted core domains into REST microservices and published 5 PHP SDKs on Packagist.",
      tags: ["symfony", "temporal", "roadrunner", "mongodb", "openai"],
      image: img.ubiweb,
      alt: "Ubiweb — digital marketing analytics platform",
    },
    {
      slug: "unlocked",
      name: "Unlocked GG",
      period: "Jan 2022 — Mar 2023",
      role: "Full Stack Engineer · part-time",
      description:
        "E-sports tournament platform with 16 main tenants running national and international competitions across Europe (LoL, R6, Clash Royale, FIFA). I built the React/TypeScript/Redux front-end and Symfony / Node.js services: tournament matchmaking (regression and classification), a Stripe marketplace and a tipping module integrated with live streams.",
      tags: ["react", "typescript", "nodejs", "symfony", "stripe"],
      image: img.unlocked,
      alt: "Unlocked — e-sports tournament platform",
    },
    {
      slug: "kleap",
      name: "Kleap",
      period: "Jul 2020 — Jun 2025",
      role: "Technical Lead, team of 5 · founding team",
      description:
        "AI website builder hosting about 50,000 sites. I led a team of five and the migration from headless WordPress to Next.js + Symfony: much faster pages, data cut from about 75 GB to 25 GB, built-in tenant management and in-app editing. I also built the microservices (accounting, marketplace, translation…) and the AI content tools.",
      tags: ["nextjs", "react", "symfony", "openai", "mastra"],
      image: img.kleap,
      alt: "Kleap — AI website builder",
    },
    {
      slug: "pulse",
      name: "Pulse (Axian Group)",
      period: "Dec 2018 — Jan 2022",
      role: "Full Stack Developer",
      description:
        "Telecom and service apps for Madagascar, Togo, Réunion and the Comoros: Selfcare, Mbalik, Parasol and SimS on Symfony 2 → 4, a geolocated REST API with PostGIS, and a payment gateway in Java/Spring Boot behind WSO2.",
      tags: ["symfony", "spring-boot", "postgis", "wso2", "java"],
      image: img.pulse,
      alt: "Pulse — telecom and mobile selfcare platforms",
    },
    {
      slug: "levea",
      name: "Levea",
      period: "Dec 2018 — Mar 2019",
      role: "Symfony / React Developer · freelance, evenings",
      description:
        "Online ordering for restaurants in France, as an evening freelance alongside Pulse. I maintained the React storefronts, upgraded the backend from Symfony 2.4 to 4, and added Stripe payments with real-time order tracking through Urbantz.",
      tags: ["react", "symfony", "stripe", "urbantz"],
      image: img.levea,
      alt: "Levea — online restaurant ordering platform",
    },
    {
      slug: "ingenosya",
      name: "Ingenosya",
      period: "Dec 2017 — Dec 2018",
      role: "PHP Developer",
      description:
        "Built, maintained and optimized for search WordPress and CodeIgniter sites for French clients (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      tags: ["php", "wordpress", "codeigniter", "seo"],
      image: img.ingenosya,
      alt: "Ingenosya — WordPress and CodeIgniter web projects",
    },
    {
      slug: "valueit",
      name: "ValueIT",
      period: "Sep 2017 — Dec 2017",
      role: "Java Developer",
      description:
        "First role: built a Java/Groovy crawler plugin and maintained plugins and modules under Git.",
      tags: ["java", "groovy", "crawler", "git"],
      image: img.valueit,
      alt: "ValueIT — Java crawler and plugin development",
    },
  ],
  fr: [
    {
      slug: "novity",
      name: "Novity",
      period: "déc. 2025 — en cours",
      role: "Senior Full Stack & AI Engineer · freelance",
      description:
        "Logiciels pour des clients en Europe, livrés avec un workflow assisté par IA (Claude Code) en Python, Java, TypeScript ou PHP : une plateforme de gestion tout-en-un utilisée par environ 10 000 organisations, une plateforme de courtage en crédit et d'autres produits financiers. J'ai migré deux microservices, un monolithe et quatre SDK internes de PHP 7 à 8 et de Symfony 5 à 6/7, développé un service de facturation en NestJS + Next.js avec OCR et signature légale des documents, et je maintiens 7 microservices finance et crédit (Spring Boot, Symfony, Vue.js).",
      tags: ["claude-code", "python", "nextjs", "spring-boot", "symfony"],
      image: img.novity,
      alt: "Novity — tableau de bord CRM et gestion",
    },
    {
      slug: "padel-now",
      name: "Padel Now",
      period: "févr. 2026 — juil. 2026",
      role: "Full Stack Engineer, assisté par IA · freelance",
      description:
        "Plateforme de tournois de padel en France, alimentée par les données de la Fédération Française de Tennis, pour les joueurs, les juges-arbitres et les clubs. Livrée au forfait sur un cahier des charges : back-office juge-arbitre (inscriptions, tableaux, planning des terrains, paiements), inscription joueur avec Stripe et carte Wallet, backend Supabase sécurisé par plus de 400 politiques RLS, et scrapers Python/FastAPI.",
      tags: ["nextjs", "supabase", "postgresql", "fastapi", "claude-code"],
      image: img.padel,
      alt: "Padel Now — raquette de padel sur un terrain",
    },
    {
      slug: "ubiweb",
      name: "Ubiweb",
      period: "déc. 2023 — déc. 2025",
      role: "Senior PHP Engineer · freelance",
      description:
        "SaaS de marketing digital multi-tenant pour environ 3 000 établissements. J'ai conçu la plateforme asynchrone sur Temporal + RoadRunner : 20 workflows parents, environ 48 000 exécutions par jour et 1,5 million par mois, pour synchroniser Google Business Profile, Facebook, Instagram et Yext et envoyer des notifications selon le fuseau horaire. J'ai aussi extrait des domaines métier en microservices REST et publié 5 SDK PHP sur Packagist.",
      tags: ["symfony", "temporal", "roadrunner", "mongodb", "openai"],
      image: img.ubiweb,
      alt: "Ubiweb — plateforme d'analyse marketing",
    },
    {
      slug: "unlocked",
      name: "Unlocked GG",
      period: "janv. 2022 — mars 2023",
      role: "Full Stack Engineer · temps partiel",
      description:
        "Plateforme de tournois e-sport avec 16 tenants principaux organisant des compétitions nationales et internationales en Europe (LoL, R6, Clash Royale, FIFA). J'ai développé le front-end React/TypeScript/Redux et des services Symfony / Node.js : matchmaking des tournois (régression et classification), une marketplace Stripe et un module de pourboires intégré aux streams.",
      tags: ["react", "typescript", "nodejs", "symfony", "stripe"],
      image: img.unlocked,
      alt: "Unlocked — plateforme de tournois e-sport",
    },
    {
      slug: "kleap",
      name: "Kleap",
      period: "juil. 2020 — juin 2025",
      role: "Lead technique, équipe de 5 · équipe fondatrice",
      description:
        "Website builder IA hébergeant environ 50 000 sites. J'ai encadré une équipe de cinq et mené la migration de WordPress headless vers Next.js + Symfony : pages bien plus rapides, données réduites d'environ 75 Go à 25 Go, gestion des tenants intégrée et édition directement dans l'app. J'ai aussi développé les microservices (comptabilité, marketplace, traduction…) et les outils de contenu IA.",
      tags: ["nextjs", "react", "symfony", "openai", "mastra"],
      image: img.kleap,
      alt: "Kleap — website builder IA",
    },
    {
      slug: "pulse",
      name: "Pulse (Axian Group)",
      period: "déc. 2018 — janv. 2022",
      role: "Développeur Full Stack",
      description:
        "Applications télécom et services pour Madagascar, le Togo, La Réunion et les Comores : Selfcare, Mbalik, Parasol et SimS sous Symfony 2 → 4, une API REST géolocalisée avec PostGIS, et une passerelle de paiement en Java/Spring Boot derrière WSO2.",
      tags: ["symfony", "spring-boot", "postgis", "wso2", "java"],
      image: img.pulse,
      alt: "Pulse — plateformes télécom et selfcare mobile",
    },
    {
      slug: "levea",
      name: "Levea",
      period: "déc. 2018 — mars 2019",
      role: "Développeur Symfony / React · freelance, en soirée",
      description:
        "Commande en ligne pour des restaurants en France, en freelance le soir en parallèle de Pulse. J'ai maintenu les vitrines React, migré le backend de Symfony 2.4 à 4, et ajouté le paiement Stripe avec le suivi des commandes en temps réel via Urbantz.",
      tags: ["react", "symfony", "stripe", "urbantz"],
      image: img.levea,
      alt: "Levea — plateforme de commande pour restaurants",
    },
    {
      slug: "ingenosya",
      name: "Ingenosya",
      period: "déc. 2017 — déc. 2018",
      role: "Développeur PHP",
      description:
        "Développement, maintenance et référencement de sites WordPress et CodeIgniter pour des clients français (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      tags: ["php", "wordpress", "codeigniter", "seo"],
      image: img.ingenosya,
      alt: "Ingenosya — projets WordPress et CodeIgniter",
    },
    {
      slug: "valueit",
      name: "ValueIT",
      period: "sept. 2017 — déc. 2017",
      role: "Développeur Java",
      description:
        "Premier poste : création d'un plugin de crawler en Java/Groovy et maintenance de plugins et modules sous Git.",
      tags: ["java", "groovy", "crawler", "git"],
      image: img.valueit,
      alt: "ValueIT — crawler Java et développement de plugins",
    },
  ],
  de: [
    {
      slug: "novity",
      name: "Novity",
      period: "Dez. 2025 — heute",
      role: "Senior Full Stack & AI Engineer · freelance",
      description:
        "Software für Kunden in Europa, umgesetzt mit einem KI-gestützten Workflow (Claude Code) in Python, Java, TypeScript oder PHP: eine All-in-one-Verwaltungsplattform für rund 10.000 Organisationen, eine Plattform für Kreditvermittlung und weitere Finanzprodukte. Ich habe zwei Microservices, einen Monolithen und vier interne SDKs von PHP 7 auf 8 und von Symfony 5 auf 6/7 migriert und einen Rechnungsservice mit NestJS + Next.js, OCR und rechtsgültig signierten Dokumenten gebaut. Außerdem betreue ich 7 Finanz- und Kredit-Microservices (Spring Boot, Symfony, Vue.js).",
      tags: ["claude-code", "python", "nextjs", "spring-boot", "symfony"],
      image: img.novity,
      alt: "Novity — CRM- und Business-Dashboard",
    },
    {
      slug: "padel-now",
      name: "Padel Now",
      period: "Feb. 2026 — Juli 2026",
      role: "Full Stack Engineer, KI-gestützt · Freelance",
      description:
        "Padel-Turnierplattform in Frankreich, gespeist mit Daten des französischen Tennisverbands, für Spieler, Turnierleiter und Clubs. Zum Festpreis nach Lastenheft geliefert: das Backoffice für Turnierleiter (Anmeldungen, Tableaus, Platzplanung, Zahlungen), die Spieleranmeldung mit Stripe und Wallet-Pass, ein Supabase-Backend mit über 400 Row-Level-Security-Policies sowie Python/FastAPI-Scraper.",
      tags: ["nextjs", "supabase", "postgresql", "fastapi", "claude-code"],
      image: img.padel,
      alt: "Padel Now — Padelschläger auf dem Platz",
    },
    {
      slug: "ubiweb",
      name: "Ubiweb",
      period: "Dez. 2023 — Dez. 2025",
      role: "Senior PHP Engineer · Freelance",
      description:
        "Multi-Tenant-SaaS für digitales Marketing mit rund 3.000 Betrieben. Ich habe die asynchrone Plattform auf Temporal + RoadRunner entworfen: 20 Parent-Workflows, etwa 48.000 Ausführungen pro Tag und 1,5 Mio. pro Monat, die Google Business Profile, Facebook, Instagram und Yext synchronisieren und zeitzonenbasierte Benachrichtigungen versenden. Außerdem habe ich Kerndomänen in REST-Microservices ausgelagert und 5 PHP-SDKs auf Packagist veröffentlicht.",
      tags: ["symfony", "temporal", "roadrunner", "mongodb", "openai"],
      image: img.ubiweb,
      alt: "Ubiweb — Marketing-Analytics-Plattform",
    },
    {
      slug: "unlocked",
      name: "Unlocked GG",
      period: "Jan. 2022 — März 2023",
      role: "Full Stack Engineer · Teilzeit",
      description:
        "E-Sport-Turnierplattform mit 16 Haupt-Tenants, die nationale und internationale Wettbewerbe in Europa ausrichten (LoL, R6, Clash Royale, FIFA). Ich habe das React/TypeScript/Redux-Frontend und Symfony- / Node.js-Services gebaut: Turnier-Matchmaking (Regression und Klassifikation), einen Stripe-Marktplatz und ein in Streams integriertes Trinkgeld-Modul.",
      tags: ["react", "typescript", "nodejs", "symfony", "stripe"],
      image: img.unlocked,
      alt: "Unlocked — E-Sport-Turnierplattform",
    },
    {
      slug: "kleap",
      name: "Kleap",
      period: "Juli 2020 — Juni 2025",
      role: "Technical Lead, 5er-Team · Gründungsteam",
      description:
        "KI-Website-Builder mit rund 50.000 Websites. Ich habe ein Team von fünf Personen und die Migration von Headless-WordPress zu Next.js + Symfony geleitet: deutlich schnellere Seiten, Daten von etwa 75 GB auf 25 GB reduziert, integrierte Tenant-Verwaltung und Bearbeitung direkt in der App. Außerdem habe ich die Microservices (Buchhaltung, Marktplatz, Übersetzung…) und die KI-Content-Tools gebaut.",
      tags: ["nextjs", "react", "symfony", "openai", "mastra"],
      image: img.kleap,
      alt: "Kleap — KI-Website-Builder",
    },
    {
      slug: "pulse",
      name: "Pulse (Axian Group)",
      period: "Dez. 2018 — Jan. 2022",
      role: "Full Stack Developer",
      description:
        "Telekom- und Service-Apps für Madagaskar, Togo, Réunion und die Komoren: Selfcare, Mbalik, Parasol und SimS auf Symfony 2 → 4, eine geolokalisierte REST-API mit PostGIS und ein Payment-Gateway in Java/Spring Boot hinter WSO2.",
      tags: ["symfony", "spring-boot", "postgis", "wso2", "java"],
      image: img.pulse,
      alt: "Pulse — Telekom- und Mobile-Selfcare-Plattformen",
    },
    {
      slug: "levea",
      name: "Levea",
      period: "Dez. 2018 — März 2019",
      role: "Symfony / React Developer · Freelance, abends",
      description:
        "Online-Bestellungen für Restaurants in Frankreich, als abendliche Freelance-Tätigkeit neben Pulse. Ich habe die React-Storefronts gepflegt, das Backend von Symfony 2.4 auf 4 migriert und Stripe-Zahlungen mit Echtzeit-Bestellverfolgung über Urbantz eingebaut.",
      tags: ["react", "symfony", "stripe", "urbantz"],
      image: img.levea,
      alt: "Levea — Online-Bestellplattform für Restaurants",
    },
    {
      slug: "ingenosya",
      name: "Ingenosya",
      period: "Dez. 2017 — Dez. 2018",
      role: "PHP Developer",
      description:
        "Entwicklung, Wartung und SEO-Optimierung von WordPress- und CodeIgniter-Websites für französische Kunden (Nounous2Paris, Nounous2Nantes, Henri Fraise).",
      tags: ["php", "wordpress", "codeigniter", "seo"],
      image: img.ingenosya,
      alt: "Ingenosya — WordPress- und CodeIgniter-Projekte",
    },
    {
      slug: "valueit",
      name: "ValueIT",
      period: "Sept. 2017 — Dez. 2017",
      role: "Java Developer",
      description:
        "Erste Stelle: Entwicklung eines Crawler-Plugins in Java/Groovy und Wartung von Plugins und Modulen mit Git.",
      tags: ["java", "groovy", "crawler", "git"],
      image: img.valueit,
      alt: "ValueIT — Java-Crawler und Plugin-Entwicklung",
    },
  ],
};

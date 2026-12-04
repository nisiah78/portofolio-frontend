import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export type Service = {
  key: keyof Dictionary["services"];
  fn: string;
  mini: string;
  description: Record<Locale, string>;
  image: string;
  alt: string;
};

/** Titles come from the dictionary (`services[key]`); descriptions are localized here. */
export const services: Service[] = [
  {
    key: "fullstack",
    fn: "fullstack()",
    mini: "fullstack",
    description: {
      en: "End-to-end ownership of a feature or product: data model, API, interface and production — and, when needed, leading the team that builds it.",
      fr: "Prise en charge complète d'une fonctionnalité ou d'un produit : modèle de données, API, interface et mise en production — et, si besoin, l'encadrement de l'équipe qui le construit.",
      de: "Volle Verantwortung für ein Feature oder Produkt: Datenmodell, API, Oberfläche und Produktion — und bei Bedarf die Leitung des Teams, das es baut.",
    },
    image: "/images/service-fullstack.jpg",
    alt: "Fullstack web development — code editor",
  },
  {
    key: "backend",
    fn: "backend()",
    mini: "backend",
    description: {
      en: "Symfony and API Platform services, Node.js/NestJS APIs, microservices and async job orchestration with Temporal and RoadRunner.",
      fr: "Services Symfony et API Platform, APIs Node.js/NestJS, microservices et orchestration de tâches asynchrones avec Temporal et RoadRunner.",
      de: "Symfony- und API-Platform-Services, Node.js/NestJS-APIs, Microservices und asynchrone Job-Orchestrierung mit Temporal und RoadRunner.",
    },
    image: "/images/service-backend.jpg",
    alt: "Backend architecture — servers",
  },
  {
    key: "frontend",
    fn: "frontend()",
    mini: "frontend",
    description: {
      en: "Fast, accessible React & Next.js interfaces with TypeScript and thoughtful motion.",
      fr: "Interfaces React & Next.js rapides et accessibles, en TypeScript, avec des animations soignées.",
      de: "Schnelle, barrierefreie React- & Next.js-Oberflächen mit TypeScript und durchdachten Animationen.",
    },
    image: "/images/service-frontend.jpg",
    alt: "Frontend engineering — code on screen",
  },
  {
    key: "devops",
    fn: "devops()",
    mini: "devops",
    description: {
      en: "Dockerized services, CI, Nginx, and deploys on Vercel, DigitalOcean and beyond.",
      fr: "Services conteneurisés avec Docker, CI, Nginx, et déploiements sur Vercel, DigitalOcean et au-delà.",
      de: "Containerisierte Services mit Docker, CI, Nginx und Deployments auf Vercel, DigitalOcean und darüber hinaus.",
    },
    image: "/images/service-devops.jpg",
    alt: "DevOps and deployment — network",
  },
  {
    key: "ai",
    fn: "ai()",
    mini: "ai",
    description: {
      en: "LLM features running in production: multi-agent OpenAI workflows, automated review replies, and AI content tools built with Mastra and CopilotKit.",
      fr: "Des fonctionnalités LLM en production : workflows multi-agents OpenAI, réponses automatiques aux avis, outils de contenu IA avec Mastra et CopilotKit.",
      de: "LLM-Funktionen im Produktivbetrieb: Multi-Agent-Workflows mit OpenAI, automatische Antworten auf Bewertungen und KI-Content-Tools mit Mastra und CopilotKit.",
    },
    image: "/images/service-ai.jpg",
    alt: "AI integration — neural network",
  },
];

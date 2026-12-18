import type { StaticImageData } from "next/image";
import type { ArtKey } from "../components/project-art";

// --- Screenshots (shown in the project detail view) ---
import TRetain from "../assets/Thumbnails/Thumbnail Retain.png";

import casnos1 from "../assets/casnos/casnos1.png";
import casnos4 from "../assets/casnos/casnos4.png";
import casnos5 from "../assets/casnos/casnos5.png";

import sonatrach1 from "../assets/sonatrach/sonatrach1.png";
import sonatrach2 from "../assets/sonatrach/sonatrach2.png";
import sonatrach3 from "../assets/sonatrach/sonatrach3.png";
import sonatrach4 from "../assets/sonatrach/sonatrach4.png";
import sonatrach5 from "../assets/sonatrach/sonatrach5.png";
import sonatrach6 from "../assets/sonatrach/sonatrach6.png";
import sonatrach7 from "../assets/sonatrach/sonatrach7.png";
import sonatrach10 from "../assets/sonatrach/sonatrach10.png";
import sonatrach11 from "../assets/sonatrach/sonatrach11.png";
import sonatrach12 from "../assets/sonatrach/sonatrach12.png";
import sonatrach13 from "../assets/sonatrach/sonatrach13.png";

import evolve1 from "../assets/evolveflows/evolve1.png";
import evolve2 from "../assets/evolveflows/evolve2.png";
import evolve3 from "../assets/evolveflows/evolve3.png";
import evolve4 from "../assets/evolveflows/evolve4.png";
import evolve5 from "../assets/evolveflows/evolve5.png";
import evolve6 from "../assets/evolveflows/evolve6.png";

import losh1 from "../assets/loshmedia/losh1.png";
import losh2 from "../assets/loshmedia/losh2.png";
import losh3 from "../assets/loshmedia/losh3.png";
import losh4 from "../assets/loshmedia/losh4.png";
import losh5 from "../assets/loshmedia/losh5.png";

export type Locale = "fr" | "en";
export const LOCALES: Locale[] = ["fr", "en"];
/** A value written once per language. */
export type L<T = string> = Record<Locale, T>;

/* ------------------------------------------------------------------ */
/*  Identity & contact (language-independent)                          */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Bouhaic Bilel Mehdi",
  email: "bilelbouhaic@gmail.com",
  phone: "0759251621",
  phoneDisplay: "07 59 25 16 21",
  cv: { href: "/CV.pdf", fileName: "CV_Bouhaic_Bilel.pdf" },
  socials: {
    github: "https://github.com/bilelbouhaic",
    linkedin: "https://www.linkedin.com/in/bilel-bouhaic-940715203/",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Interface copy                                                     */
/* ------------------------------------------------------------------ */

export const ui = {
  fr: {
    skip: "Aller au contenu",
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Parcours",
      contact: "Contact",
      home: "Accueil",
      cta: "Me contacter",
      cv: "CV",
      language: "Langue",
      mainLabel: "Navigation principale",
      mobileLabel: "Navigation mobile",
    },
    hero: {
      status: "En poste chez Ubisoft",
      statusRole: "Assistant Développeur CRM & Full Stack",
      role: "Développeur Full Stack",
      pitch: "Je conçois des applications web rapides, fiables et faites pour durer.",
      education: "Mastère Expert Full Stack · Ynov Paris",
      ctaWork: "Voir mes projets",
      ctaCv: "Télécharger le CV",
      call: "M'appeler",
      portraitAlt: "Portrait de Bouhaic Bilel Mehdi",
      scroll: "Faire défiler",
    },
    about: {
      eyebrow: "À propos",
      statement:
        "Du front à la donnée, je transforme des besoins métier en produits simples à utiliser. Cinq postes, trois pays, une même exigence : un code clair et des produits qui tiennent la charge.",
      facts: ["Basé à Paris", "Mastère · Ynov Paris", "Actuellement chez Ubisoft"],
      worked: "Ils m'ont fait confiance",
    },
    projects: {
      eyebrow: "Projets",
      title: "Ce que j'ai construit.",
      all: "Tous",
      filterLabel: "Filtrer par catégorie",
      explore: "Découvrir",
      exploreLabel: (n: string) => `Découvrir le projet ${n}`,
      visitLabel: (n: string) => `Visiter le site ${n}`,
      goTo: (i: number) => `Aller au projet ${i}`,
      overview: "Présentation",
      stack: "Technologies",
      visit: "Visiter le site",
      close: "Fermer",
      prev: "Capture précédente",
      next: "Capture suivante",
      showShot: (i: number) => `Afficher la capture ${i}`,
      shots: "captures",
    },
    skills: {
      eyebrow: "Compétences",
      title: "Du pixel à la donnée.",
    },
    experience: {
      eyebrow: "Parcours",
      title: "Cinq postes, trois pays.",
      current: "En poste",
    },
    contact: {
      eyebrow: "Contact",
      title: "Parlons de votre projet.",
      lede: "Projet, poste ou simple question : écrivez-moi.",
      copy: "Copier l'adresse e-mail",
      copied: "Adresse copiée",
      call: "M'appeler",
      cv: "Télécharger le CV",
      elsewhere: "Ailleurs",
    },
    footer: { top: "Haut de page", label: "Pied de page" },
  },
  en: {
    skip: "Skip to content",
    nav: {
      about: "About",
      projects: "Work",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
      home: "Home",
      cta: "Contact me",
      cv: "CV",
      language: "Language",
      mainLabel: "Main navigation",
      mobileLabel: "Mobile navigation",
    },
    hero: {
      status: "Currently at Ubisoft",
      statusRole: "CRM & Full Stack Developer Assistant",
      role: "Full Stack Developer",
      pitch: "I build fast, reliable web applications made to last.",
      education: "Master's in Full Stack Development · Ynov Paris",
      ctaWork: "View my work",
      ctaCv: "Download CV",
      call: "Call me",
      portraitAlt: "Portrait of Bouhaic Bilel Mehdi",
      scroll: "Scroll down",
    },
    about: {
      eyebrow: "About",
      statement:
        "From interface to data, I turn business needs into products people enjoy using. Five roles, three countries, one standard: clean code and products that hold up at scale.",
      facts: ["Based in Paris", "Master's · Ynov Paris", "Currently at Ubisoft"],
      worked: "Trusted by",
    },
    projects: {
      eyebrow: "Work",
      title: "Things I've built.",
      all: "All",
      filterLabel: "Filter by category",
      explore: "Explore",
      exploreLabel: (n: string) => `Explore the ${n} project`,
      visitLabel: (n: string) => `Visit the ${n} website`,
      goTo: (i: number) => `Go to project ${i}`,
      overview: "Overview",
      stack: "Tech stack",
      visit: "Visit site",
      close: "Close",
      prev: "Previous screenshot",
      next: "Next screenshot",
      showShot: (i: number) => `Show screenshot ${i}`,
      shots: "screenshots",
    },
    skills: {
      eyebrow: "Skills",
      title: "From pixel to data.",
    },
    experience: {
      eyebrow: "Experience",
      title: "Five roles, three countries.",
      current: "Current",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk.",
      lede: "Project, role or quick question — drop me a line.",
      copy: "Copy email address",
      copied: "Address copied",
      call: "Call me",
      cv: "Download CV",
      elsewhere: "Elsewhere",
    },
    footer: { top: "Back to top", label: "Footer" },
  },
};

export type UI = (typeof ui)["fr"];

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export interface Experience {
  company: string;
  date: L;
  role: L;
  location: L;
  isCurrent?: boolean;
  details: L<string[]>;
}

export const experienceData: Experience[] = [
  {
    company: "Ubisoft",
    date: { fr: "Oct. 2026 – Oct. 2027", en: "Oct 2026 – Oct 2027" },
    role: { fr: "Assistant Développeur CRM & Full Stack", en: "CRM & Full Stack Developer Assistant" },
    location: { fr: "Paris, France", en: "Paris, France" },
    isCurrent: true,
    details: {
      fr: [
        "Outils internes et applications web pour l'équipe Global Publishing / CRM.",
        "Fonctionnalités backend et interfaces pour des campagnes joueurs à fort trafic.",
        "Automatisation des flux de données marketing avec l'équipe data.",
      ],
      en: [
        "Internal tools and web apps for the Global Publishing / CRM team.",
        "Backend features and admin UIs for high-traffic player campaigns.",
        "Automated marketing data flows with the data engineering team.",
      ],
    },
  },
  {
    company: "Xerfi Data",
    date: { fr: "Févr. 2025 – Juin 2026", en: "Feb 2025 – Jun 2026" },
    role: { fr: "Développeur Full Stack", en: "Full Stack Developer" },
    location: { fr: "Paris, France", en: "Paris, France" },
    details: {
      fr: [
        "API REST optimisées pour réduire la latence.",
        "Interfaces responsives en Next.js et React.",
        "Modélisation et administration PostgreSQL / MySQL.",
        "Correctifs critiques et évolutions sur des microservices.",
      ],
      en: [
        "Optimized REST APIs to cut latency.",
        "Responsive interfaces with Next.js and React.",
        "PostgreSQL / MySQL modeling and administration.",
        "Critical fixes and improvements across microservices.",
      ],
    },
  },
  {
    company: "Veeva Systems",
    date: { fr: "Nov. 2024 – Avr. 2025", en: "Nov 2024 – Apr 2025" },
    role: { fr: "Ingénieur Data", en: "Data Engineer" },
    location: { fr: "Budapest, Hongrie", en: "Budapest, Hungary" },
    details: {
      fr: [
        "Pipelines ETL scalables et fiables.",
        "Optimisation SQL et tuning de Data Warehouses.",
        "Dashboards BI et monitoring automatisé.",
      ],
      en: [
        "Scalable, reliable ETL pipelines.",
        "SQL optimization and data warehouse tuning.",
        "BI dashboards and automated monitoring.",
      ],
    },
  },
  {
    company: "Sonatrach",
    date: { fr: "Févr. 2024 – Juin 2024", en: "Feb 2024 – Jun 2024" },
    role: { fr: "Ingénieur Logiciel", en: "Software Engineer" },
    location: { fr: "Algérie", en: "Algeria" },
    details: {
      fr: [
        "Bases SQL Server conçues pour de gros volumes.",
        "Backend ASP.NET et API REST.",
        "Interfaces Angular avec PrimeNG.",
        "Flux ETL SSIS pour la data-visualisation.",
      ],
      en: [
        "SQL Server databases built for large volumes.",
        "ASP.NET backend and REST APIs.",
        "Angular interfaces with PrimeNG.",
        "SSIS ETL flows feeding data visualization.",
      ],
    },
  },
  {
    company: "Retain",
    date: { fr: "Juil. 2023 – Janv. 2024", en: "Jul 2023 – Jan 2024" },
    role: { fr: "Développeur Front-end", en: "Front-end Developer" },
    location: { fr: "Algérie", en: "Algeria" },
    details: {
      fr: [
        "Composants React réutilisables connectés à des API tierces.",
        "Amélioration continue de l'UX/UI.",
      ],
      en: ["Reusable React components wired to third-party APIs.", "Continuous UX/UI improvements."],
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export interface SkillGroup {
  key: "frontend" | "backend" | "automation";
  title: L;
  description: L;
  tags: string[];
}

export const skillsData: SkillGroup[] = [
  {
    key: "frontend",
    title: { fr: "Front-end", en: "Front-end" },
    description: {
      fr: "Interfaces rapides, accessibles et responsives.",
      en: "Fast, accessible, responsive interfaces.",
    },
    tags: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Redux", "Tailwind", "Angular"],
  },
  {
    key: "backend",
    title: { fr: "Back-end & Data", en: "Back-end & Data" },
    description: {
      fr: "API, bases de données et pipelines solides.",
      en: "Robust APIs, databases and pipelines.",
    },
    tags: ["Node.js", "Express", "C#", "ASP.NET", "Python", "PostgreSQL", "MySQL", "SQL Server", "Redis", "Docker", "SSIS"],
  },
  {
    key: "automation",
    title: { fr: "IA & Automatisation", en: "AI & Automation" },
    description: {
      fr: "Des workflows automatisés qui font gagner des heures.",
      en: "Automated workflows that save hours.",
    },
    tags: ["Make.com", "Zapier", "OpenAI APIs", "Tidio", "ManyChat", "Klaviyo", "WooCommerce"],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export type CategoryKey = "application" | "saas" | "website" | "landing" | "training";

export const categoryLabels: Record<CategoryKey, L> = {
  application: { fr: "Application", en: "Application" },
  saas: { fr: "SaaS", en: "SaaS" },
  website: { fr: "Site vitrine", en: "Website" },
  landing: { fr: "Landing page", en: "Landing page" },
  training: { fr: "Formation", en: "Training" },
};

export interface Project {
  id: string;
  name: string;
  tagline: L;
  description: L;
  art: ArtKey;
  images: StaticImageData[];
  category: CategoryKey;
  technologies: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    id: "douzepile",
    name: "12'Pile",
    tagline: { fr: "Réservation beauté & bien-être en Algérie", en: "Beauty & wellness booking in Algeria" },
    description: {
      fr: "Place de marché pour réserver coiffeurs, barbiers, spas et instituts partout en Algérie, avec un espace pro (vitrine, agenda en ligne, rappels automatiques, fichier clients), en français et en arabe.",
      en: "Marketplace to book hairdressers, barbers, spas and beauty salons across Algeria, with a pro space (showcase page, online calendar, automatic reminders, customer records), in French and Arabic.",
    },
    art: "douzepile",
    images: [],
    category: "saas",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n FR / AR", "PWA", "Android"],
    link: "https://12pile.com/fr",
  },
  {
    id: "haddar",
    name: "Boucherie Haddar",
    tagline: { fr: "Boucherie halal & rôtisserie à Paris 18", en: "Halal butcher & rotisserie in Paris" },
    description: {
      fr: "Site vitrine bilingue français / arabe (avec mise en page RTL) pour une boucherie artisanale : spécialités, galerie, avis Google, horaires en direct et itinéraire.",
      en: "Bilingual French / Arabic website (with RTL layout) for an artisan butcher: specialties, gallery, Google reviews, live opening hours and directions.",
    },
    art: "haddar",
    images: [],
    category: "website",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n FR / AR", "Google Maps"],
    link: "https://boucherie-haddar.vercel.app/fr",
  },  {
    id: "gigafitness",
    name: "Giga Fitness",
    tagline: { fr: "Club de fitness à Alger", en: "Fitness club in Algiers" },
    description: {
      fr: "Site multipage d'une salle de sport : 27 activités, plannings filtrables par public, tarifs, bilan InBody et réservation de séance d'essai via WhatsApp.",
      en: "Multi-page website for a gym: 27 activities, class schedules filterable by audience, pricing, InBody check-ups and trial-session booking via WhatsApp.",
    },
    art: "gigafitness",
    images: [],
    category: "website",
    technologies: ["HTML", "Tailwind CSS", "JavaScript", "Vercel"],
    link: "https://gigafitnessdz.vercel.app/",
  },  {
    id: "sonatrach",
    name: "Sonatrach",
    tagline: { fr: "Calcul fiscal et aide à la décision", en: "Tax calculation & decision support" },
    description: {
      fr: "Outil interne qui automatise les calculs fiscaux de Sonatrach et transforme les données en tableaux de bord pour piloter la performance.",
      en: "Internal tool that automates Sonatrach's tax calculations and turns the data into dashboards to steer fiscal performance.",
    },
    art: "sonatrach",
    images: [
      sonatrach1,
      sonatrach2,
      sonatrach3,
      sonatrach4,
      sonatrach5,
      sonatrach6,
      sonatrach7,
      sonatrach10,
      sonatrach11,
      sonatrach12,
      sonatrach13,
    ],
    category: "application",
    technologies: [
      "C#",
      "ASP.NET",
      "SQL Server",
      "SSRS",
      "SSAS",
      "HTML",
      "CSS",
      "TypeScript",
      "AngularJs",
      "Entity Framework",
      "Identity",
      "Tailwind",
    ],
  },
  {
    id: "casnos",
    name: "CASNOS",
    tagline: { fr: "Supervision des services en ligne", en: "Online service monitoring" },
    description: {
      fr: "Projet de stage : suivi en temps réel des services en ligne de la CASNOS — statuts, performances et alertes en cas d'interruption.",
      en: "Internship project: real-time monitoring of CASNOS's online services — status, performance and outage alerts.",
    },
    art: "casnos",
    images: [casnos1, casnos4, casnos5],
    category: "application",
    technologies: ["HTML", "CSS", "TypeScript", "Angular", "NodeJs", "ExpressJs", "NodeMailer", "Ngx Charts", "MySql"],
  },
  {
    id: "retain",
    name: "Retain",
    tagline: { fr: "Cartes de fidélité digitales", en: "Digital loyalty cards" },
    description: {
      fr: "Startup que j'ai cofondée : un wallet mobile pour les cartes de fidélité et un dashboard pour gérer clients et campagnes.",
      en: "A startup I co-founded: a mobile wallet for loyalty cards and a dashboard for retailers to manage customers and campaigns.",
    },
    art: "retain",
    images: [TRetain],
    category: "saas",
    technologies: ["React", "Firebase", "Tailwind CSS"],
  },
  {
    id: "loshmedia",
    name: "LoshMedia",
    tagline: { fr: "Agence d'acquisition B2B", en: "B2B client acquisition agency" },
    description: {
      fr: "Site vitrine responsive qui met en avant le modèle orienté résultats de l'agence, avec des animations fluides.",
      en: "Responsive showcase site highlighting the agency's results-driven model, with smooth animations.",
    },
    art: "loshmedia",
    images: [losh1, losh2, losh3, losh4, losh5],
    category: "website",
    technologies: ["React Router", "Material UI", "Tailwind", "Framer Motion", "HTML", "CSS", "TypeScript"],
    link: "https://loshmedia-flax.vercel.app/",
  },


  {
    id: "evolveflows",
    name: "EvolveFlows",
    tagline: { fr: "Automatisation IA pour Shopify", en: "AI automation for Shopify" },
    description: {
      fr: "Landing page d'une agence d'automatisation IA : l'offre, la méthode et des appels à l'action clairs vers l'audit.",
      en: "Landing page for an AI automation agency: the offer, the method and clear calls to book an audit.",
    },
    art: "evolveflows",
    images: [evolve1, evolve2, evolve3, evolve4, evolve5, evolve6],
    category: "landing",
    technologies: ["React", "Vite", "Framer Motion"],
    link: "https://www.evolveflows.com/",
  },

];

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { href: "#about", key: "about" },
  { href: "#projects", key: "projects" },
  { href: "#skills", key: "skills" },
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

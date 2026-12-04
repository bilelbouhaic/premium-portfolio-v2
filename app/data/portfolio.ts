import type { StaticImageData } from "next/image";

// --- THUMBNAILS ---
import TSplit from "../assets/Thumbnails/Thumbnail Split the Bill.png";
import TCasnos from "../assets/Thumbnails/Thumbnail Casnos.png";
import TEvolve from "../assets/Thumbnails/Thumbnail EvolveFLows.png";
import TLosh from "../assets/Thumbnails/Thumbnail LoshMedia.png";
import TRetain from "../assets/Thumbnails/Thumbnail Retain.png";
import TSonatrach from "../assets/Thumbnails/Thumbnail Sonatrach.png";

// --- SCREENSHOTS ---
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

/* ------------------------------------------------------------------ */
/*  Profile & contact                                                  */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Bouhaic Mehdi",
  role: "Développeur Full Stack",
  currentPosition: "Assistant Développeur CRM & Full Stack @ Ubisoft",
  education: "Étudiant Mastère Expert en développement Full Stack @Ynov Paris",
  bio: "Passionné par l'ingénierie logicielle, je mets à profit mon expertise Full Stack (Web, Backend & Data) pour concevoir et faire évoluer des systèmes performants et scalables.",
  availability:
    "Disponible pour échanger sur vos projets ou de nouvelles opportunités.",
  email: "bilelbouhaic@gmail.com",
  phone: "0759251621",
  phoneDisplay: "07 59 25 16 21",
  cv: { href: "/CV.pdf", fileName: "Bouhaic_Mehdi_CV.pdf" },
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export interface Experience {
  company: string;
  date: string;
  role: string;
  location: string;
  isCurrent?: boolean;
  details: string[];
}

export const experienceData: Experience[] = [
  {
    company: "Ubisoft",
    date: "Oct. 2026 – Oct. 2027",
    role: "Assistant Développeur CRM et Full Stack",
    location: "Paris, France",
    isCurrent: true,
    details: [
      "Conception et évolution d'applications web et outils internes pour l'équipe Global Publishing / CRM.",
      "Développement de micro-fonctionnalités backend et interfaces de gestion pour les campagnes joueurs à fort trafic.",
      "Automatisation et intégration des flux de données marketing transverse en collaboration avec l'ingénierie data.",
    ],
  },
  {
    company: "Xerfi Data",
    date: "Févr. 2025 – Juin 2026",
    role: "Développeur Full Stack",
    location: "Paris, France",
    details: [
      "Développement et intégration d'API RESTful complexes, avec une forte optimisation du backend pour réduire les temps de latence.",
      "Conception d'interfaces web dynamiques et responsives en utilisant Next.js et React.",
      "Modélisation, requêtage et administration de bases de données relationnelles (PostgreSQL, MySQL).",
      "Résolution de bugs critiques et apport d'évolutions techniques sur les microservices existants.",
    ],
  },
  {
    company: "Veeva Systems",
    date: "Nov. 2024 – Avr. 2025",
    role: "Ingénieur Data",
    location: "Budapest, Hongrie",
    details: [
      "Création et maintenance de pipelines ETL scalables, assurant l'intégrité et la qualité des données.",
      "Optimisation avancée des requêtes SQL et tuning des performances des Data Warehouses.",
      "Mise en place de tableaux de bord et automatisation du monitoring pour l'aide à la décision (BI).",
    ],
  },
  {
    company: "Sonatrach",
    date: "Févr. 2024 – Juin 2024",
    role: "Ingénieur Logiciel",
    location: "Algérie",
    details: [
      "Architecture et optimisation de bases de données SQL Server pour ingérer de larges volumes d'informations.",
      "Développement de la logique métier (backend) en ASP.NET couplé à des API RESTful.",
      "Implémentation d'interfaces utilisateur interactives en Angular exploitant les composants PrimeNG.",
      "Orchestration des flux de données via SSIS (ETL) pour alimenter les outils de data-visualisation.",
    ],
  },
  {
    company: "Retain",
    date: "Juil. 2023 – Janv. 2024",
    role: "Développeur Front-end",
    location: "Algerie",
    details: [
      "Intégration web et développement de composants React réutilisables avec connexion aux API tierces.",
      "Amélioration continue de l'UX/UI et débogage proactif pour garantir une expérience utilisateur fluide.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export interface SkillGroup {
  key: "frontend" | "backend" | "automation";
  title: string;
  description: string;
  tags: string[];
}

export const skillsData: SkillGroup[] = [
  {
    key: "frontend",
    title: "Front-end",
    description:
      "Création d'applications web modernes, réactives et interactives, axées sur la performance et l'expérience utilisateur (UX).",
    tags: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Redux",
      "Tailwind",
      "Angular",
    ],
  },
  {
    key: "backend",
    title: "Back-end & Data",
    description:
      "Conception de solutions backend scalables et sécurisées, gestion de bases de données et d'API complexes.",
    tags: [
      "C#",
      "ASP.NET",
      "Entity Framework",
      "SQL Server",
      "MySQL",
      "PostgreSQL",
      "SSIS",
      "SSAS",
    ],
  },
  {
    key: "automation",
    title: "IA & Automatisation",
    description:
      "Automatisation de workflows d'entreprise via des outils basés sur l'IA pour augmenter l'efficacité et réduire les tâches manuelles.",
    tags: [
      "Make.com",
      "Zapier",
      "OpenAI APIs",
      "Tidio",
      "ManyChat",
      "Klaviyo",
      "WooCommerce",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export interface Project {
  title: string;
  thumbnail: StaticImageData;
  images: StaticImageData[];
  category: string;
  description: string;
  technologies: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Sonatrach - Tax Calculation & Decision-Making",
    thumbnail: TSonatrach,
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
    category: "Application",
    description:
      "A custom tool for Sonatrach's tax department to automate calculations and support decision-making. It provides insights through data visualizations, helping both operations and management track and analyze fiscal performance.",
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
    title: "CASNOS - Monitoring Online Service Offers",
    thumbnail: TCasnos,
    images: [casnos1, casnos4, casnos5],
    category: "Application",
    description:
      "During my internship at CASNOS, I developed a web application to monitor and analyze the organization's online service offers in real time. The app provides detailed status updates, performance metrics, and alerts for service interruptions.",
    technologies: [
      "HTML",
      "CSS",
      "TypeScript",
      "Angular",
      "NodeJs",
      "ExpressJs",
      "NodeMailer",
      "Ngx Charts",
      "MySql",
    ],
  },
  {
    title: "Retain - Digital Loyalty Card Platform",
    thumbnail: TRetain,
    images: [TRetain],
    category: "SAAS",
    description:
      "A startup I co-founded, Retain offers a mobile wallet for loyalty cards and a web dashboard for retailers to manage customers and run campaigns. Built with React, Firebase, and Tailwind CSS.",
    technologies: ["React", "Firebase", "Tailwind CSS"],
  },
  {
    title: "LoshMedia - Client Acquisition Agency",
    thumbnail: TLosh,
    images: [losh1, losh2, losh3, losh4, losh5],
    category: "Website",
    description:
      "A responsive showcase website for a B2B client acquisition agency. Built with React, Tailwind, and Framer Motion, it highlights their results-driven model and communicates their unique value through clean design and smooth animations.",
    technologies: [
      "React Router",
      "Material UI",
      "Tailwind",
      "Framer Motion",
      "HTML",
      "CSS",
      "TypeScript",
    ],
    link: "https://loshmedia-flax.vercel.app/",
  },
  {
    title: "EvolveFlows - Shopify Automation Agency",
    thumbnail: TEvolve,
    images: [evolve1, evolve2, evolve3, evolve4, evolve5, evolve6],
    category: "Landing Page",
    description:
      "A clean, responsive site for EvolveFlows, an AI automation agency for Shopify stores. It presents the offer, explains the automation process, and includes CTAs for audits and consultations.",
    technologies: ["React", "Vite", "Framer Motion"],
    link: "https://www.evolveflows.com/",
  },
  {
    title: "💸 Split The Bill App",
    thumbnail: TSplit,
    images: [TSplit],
    category: "Training Project",
    description:
      "A simple and intuitive React app that helps users fairly split expenses with friends. Users can add friends, select who paid, and enter bill values to instantly calculate who owes whom. Great for group outings or casual debt tracking.",
    technologies: ["React", "CSS", "JavaScript"],
  },
];

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { href: "#about", label: "À propos" },
  { href: "#projects", label: "Projets" },
  { href: "#skills", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#contact", label: "Contact" },
] as const;

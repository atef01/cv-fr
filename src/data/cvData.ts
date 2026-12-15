import { ContactInfo, Experience, Project, Education, Certification, SkillCategory } from '../types';

export type Language = 'fr' | 'en';

export const contactDataByLang: Record<Language, ContactInfo> = {
  fr: {
    name: "Atef Zoiaidi",
    title: "Développeur Full Stack Senior",
    subtitle: "Ingénierie IA • Backend & Outils pour développeurs • Java • Angular • Python",
    location: "Tunis, Tunisie",
    phone: "+216 55 791 882",
    email: "atef.zoiaidi@gmail.com",
    linkedin: "https://linkedin.com/in/atef-zoiaidi-010318aa",
    pdfUrl: "/Atef_Zoiaidi_CV.pdf"
  },
  en: {
    name: "Atef Zoiaidi",
    title: "Senior Full-Stack Developer",
    subtitle: "AI Engineering • Backend & Developer Tools • Java • Angular • Python",
    location: "Tunis, Tunisia",
    phone: "+216 55 791 882",
    email: "atef.zoiaidi@gmail.com",
    linkedin: "https://linkedin.com/in/atef-zoiaidi-010318aa",
    pdfUrl: "/Atef_Zoiaidi_CV.pdf"
  }
};

export const contactData = contactDataByLang.fr;

export const skillCategoriesByLang: Record<Language, SkillCategory[]> = {
  fr: [
    {
      category: "Langages de programmation",
      iconName: "Code2",
      skills: ["Java", "Python", "TypeScript", "JavaScript", "PHP"]
    },
    {
      category: "Frameworks & Technologies",
      iconName: "Layers",
      skills: ["Spring Boot", "Django", "Angular", "JavaFX", "FastAPI", "Webpack"]
    },
    {
      category: "Intelligence Artificielle & Ingénierie IA",
      iconName: "BrainCircuit",
      skills: ["LLM APIs (OpenAI, Claude)", "RAG", "Recherche Sémantique", "Embeddings", "Vector Search (Milvus, Qdrant)", "NLP (SpaCy, Gensim)", "Agents IA & Multi-Agent", "Machine Learning", "CLIP", "LangChain4j", "Scikit-learn", "Label Studio", "Doccano"]
    },
    {
      category: "E-commerce & CMS",
      iconName: "ShoppingCart",
      skills: ["PrestaShop", "Shopify", "Wix", "WooCommerce", "Magento"]
    },
    {
      category: "APIs & Intégrations",
      iconName: "Webhook",
      skills: ["REST APIs", "Google Cloud Console", "Facebook Meta Marketing API", "WIX APS", "Shopify APS", "Magento APIs", "Google Ads API"]
    },
    {
      category: "Cloud & DevOps",
      iconName: "Cloud",
      skills: ["Google Cloud Platform (GCP)", "AWS", "Docker", "Git"]
    },
    {
      category: "Bases de données",
      iconName: "Database",
      skills: ["PostgreSQL", "MySQL", "Elasticsearch", "Milvus", "Qdrant"]
    },
    {
      category: "Scraping & Automatisation",
      iconName: "Bot",
      skills: ["Beautiful Soup", "Playwright", "Selenium", "Scrapy", "Pytest"]
    }
  ],
  en: [
    {
      category: "Programming Languages",
      iconName: "Code2",
      skills: ["Java", "Python", "TypeScript", "JavaScript", "PHP"]
    },
    {
      category: "Frameworks & Technologies",
      iconName: "Layers",
      skills: ["Spring Boot", "Django", "Angular", "JavaFX", "FastAPI", "Webpack"]
    },
    {
      category: "Artificial Intelligence & AI Engineering",
      iconName: "BrainCircuit",
      skills: ["LLM APIs (OpenAI, Claude)", "RAG", "Semantic Search", "Embeddings", "Vector Search (Milvus, Qdrant)", "NLP (SpaCy, Gensim)", "AI Agents & Multi-Agent", "Machine Learning", "CLIP", "LangChain4j", "Scikit-learn", "Label Studio", "Doccano"]
    },
    {
      category: "E-commerce & CMS",
      iconName: "ShoppingCart",
      skills: ["PrestaShop", "Shopify", "Wix", "WooCommerce", "Magento"]
    },
    {
      category: "APIs & Integrations",
      iconName: "Webhook",
      skills: ["REST APIs", "Google Cloud Console", "Facebook Meta Marketing API", "WIX APS", "Shopify APS", "Magento APIs", "Google Ads API"]
    },
    {
      category: "Cloud & DevOps",
      iconName: "Cloud",
      skills: ["Google Cloud Platform (GCP)", "AWS", "Docker", "Git"]
    },
    {
      category: "Databases",
      iconName: "Database",
      skills: ["PostgreSQL", "MySQL", "Elasticsearch", "Milvus", "Qdrant"]
    },
    {
      category: "Scraping & Automation",
      iconName: "Bot",
      skills: ["Beautiful Soup", "Playwright", "Selenium", "Scrapy", "Pytest"]
    }
  ]
};

export const experiencesByLang: Record<Language, Experience[]> = {
  fr: [
    {
      id: "exp-1",
      role: "Développeur Full Stack Senior (Python / Angular)",
      company: "PulpTeck (certishopping.com)",
      companyUrl: "https://certishopping.com",
      location: "Tunis, Tunisie",
      period: "Mars 2020 – Mars 2026",
      startYear: 2020,
      isCurrent: true,
      highlights: [
        "Développement et maintenance d'applications web avec Django, APIs REST et Angular.",
        "Développement d'intégrations et de plugins pour PrestaShop, Magento, Shopify, Wix et WordPress.",
        "Web scraping et automatisation pour la synchronisation de produits.",
        "Solutions basées sur l'IA utilisant des LLM et des agents IA pour l'enrichissement de catalogues produits et l'optimisation de campagnes marketing.",
        "Intégration d'APIs de modèles de langage (LLM) pour la génération de contenu et le traitement automatisé de données."
      ],
      technologies: [
        "Python", "Django", "Angular", "REST API", "Google Ads API", "Meta API",
        "Webpack", "PHP", "Shopify", "PrestaShop", "Magento", "Wix",
        "Agents IA", "LLM APIs", "Web Scraping", "PostgreSQL"
      ]
    },
    {
      id: "exp-2",
      role: "Développeur Full Stack (Java / Angular / Python)",
      company: "CSA International",
      location: "Tunis, Tunisie",
      period: "Mai 2017 – Février 2020",
      startYear: 2017,
      highlights: [
        "Conception et développement d'applications métiers collaboratives et de solutions de gestion documentaire.",
        "Développement d'applications desktop, web et mobiles avec Java, Angular, JavaFX, PHP et Python.",
        "Solutions de recherche sémantique avec LangChain4j et embeddings.",
        "Dashboards d'administration et modules de gestion métier."
      ],
      technologies: [
        "Java", "Android", "Angular", "JavaFX", "PHP", "jQuery", "Bootstrap", "MySQL"
      ]
    }
  ],
  en: [
    {
      id: "exp-1",
      role: "Senior Full Stack Developer (Python / Angular)",
      company: "PulpTeck (certishopping.com)",
      companyUrl: "https://certishopping.com",
      location: "Tunis, Tunisia",
      period: "March 2020 – March 2026",
      startYear: 2020,
      isCurrent: true,
      highlights: [
        "Development and maintenance of web applications using Django, REST APIs, and Angular.",
        "Development of integrations and plugins for PrestaShop, Magento, Shopify, Wix, and WordPress.",
        "Web scraping and automation for product synchronization.",
        "AI-powered solutions using LLMs and AI agents for product catalog enrichment and marketing campaign optimization.",
        "Integration of language model APIs for content generation and automated data processing."
      ],
      technologies: [
        "Python", "Django", "Angular", "REST API", "Google Ads API", "Meta API",
        "Webpack", "PHP", "Shopify", "PrestaShop", "Magento", "Wix",
        "AI Agents", "LLM APIs", "Web Scraping", "PostgreSQL"
      ]
    },
    {
      id: "exp-2",
      role: "Full Stack Developer (Java / Angular / Python)",
      company: "CSA International",
      location: "Tunis, Tunisia",
      period: "May 2017 – February 2020",
      startYear: 2017,
      highlights: [
        "Development of collaborative business applications and document management solutions.",
        "Development of desktop, web, and mobile applications using Java, Angular, JavaFX, PHP, and Python.",
        "Semantic search solutions using LangChain4j and embeddings.",
        "Administration dashboards and business management modules."
      ],
      technologies: [
        "Java", "Android", "Angular", "JavaFX", "PHP", "jQuery", "Bootstrap", "MySQL"
      ]
    }
  ]
};

export const personalProjectsByLang: Record<Language, Project[]> = {
  fr: [
    {
      id: "pers-1",
      title: "PossumAgent",
      period: "Projet Open Source",
      category: "IA & NLP",
      url: "https://github.com/atef01/PossumAgent",
      imageUrl: "https://raw.githubusercontent.com/atef01/PossumAgent/main/assets/possumagent-header.jpeg",
      isPersonalProject: true,
      description: [
        "Espace de travail partagé pour les agents d'IA codeurs, supportant la coordination, le suivi des tâches, les instructions et la collaboration.",
        "Inclut un carnet de tâches par projet et un serveur MCP intégré pour le suivi du progrès et la passation entre agents."
      ],
      technologies: ["Node.js", "TypeScript", "MCP", "CLI"]
    },
    {
      id: "pers-2",
      title: "Texoryn",
      period: "Projet Open Source",
      category: "IA & NLP",
      url: "https://github.com/atef01/Texoryn",
      isPersonalProject: true,
      description: [
        "Plateforme d'intelligence PDF et RAG auto-hébergée avec traitement de documents, recherche sémantique, embeddings et récupération avec citations.",
        "Backend FastAPI, adaptateur parser Rust, persistance SQLite/PostgreSQL, recherche FTS5, embeddings optionnels (BAAI/bge-m3, pgvector/Qdrant)."
      ],
      technologies: ["Python", "FastAPI", "Rust", "SQLite", "PostgreSQL", "Recherche Vectorielle", "RAG"]
    },
    {
      id: "pers-3",
      title: "Themedna",
      period: "Projet Open Source",
      category: "Web & Cloud",
      url: "https://github.com/atef01/themedna",
      imageUrl: "https://raw.githubusercontent.com/atef01/themedna/main/assets/cover.png",
      isPersonalProject: true,
      description: [
        "Outil d'extraction de systèmes de design web générant des règles, compétences et documentation réutilisables pour les agents d'IA codage.",
        "Package npm avec serveur MCP, action GitHub et support multi-agents (Cursor, Copilot, Claude Code, Codex, etc.)."
      ],
      technologies: ["TypeScript", "Node.js", "MCP", "npm"]
    },
    {
      id: "pers-4",
      title: "AgentRoadmap",
      period: "Projet Open Source",
      category: "IA & NLP",
      url: "https://github.com/atef01/agentroadmap",
      isPersonalProject: true,
      description: [
        "Serveur MCP local offrant aux agents planificateur et codeur une boîte de réception partagée et une mémoire de projet pour le développement assisté par IA.",
        "Coordination sans appel d'API LLM, avec modes stdio et HTTP."
      ],
      technologies: ["TypeScript", "Node.js", "MCP"]
    },
    {
      id: "pers-5",
      title: "Texoryn PDF Text Parser",
      period: "Projet Open Source",
      category: "Web & Cloud",
      url: "https://github.com/atef01/texoryn-pdf-text-parser",
      isPersonalProject: true,
      description: [
        "Composant d'extraction de texte PDF basé sur Rust utilisé dans l'écosystème Texoryn.",
        "Extraction de la couche texte des pages PDF avec support OCR optionnel via Tesseract, sortie JSONL par page."
      ],
      technologies: ["Rust", "PDFium", "Tesseract", "JSONL"]
    }
  ],
  en: [
    {
      id: "pers-1",
      title: "PossumAgent",
      period: "Open Source Project",
      category: "IA & NLP",
      url: "https://github.com/atef01/PossumAgent",
      imageUrl: "https://raw.githubusercontent.com/atef01/PossumAgent/main/assets/possumagent-header.jpeg",
      isPersonalProject: true,
      description: [
        "Shared workspace for AI coding agents, supporting coordination, task tracking, instructions, and collaboration.",
        "Includes a per-project task ledger and a built-in MCP server for progress tracking and cross-agent handoff."
      ],
      technologies: ["Node.js", "TypeScript", "MCP", "CLI"]
    },
    {
      id: "pers-2",
      title: "Texoryn",
      period: "Open Source Project",
      category: "IA & NLP",
      url: "https://github.com/atef01/Texoryn",
      isPersonalProject: true,
      description: [
        "Self-hosted PDF intelligence and RAG platform featuring document processing, semantic search, embeddings, and citation-based retrieval.",
        "FastAPI backend, Rust parser adapter, SQLite/PostgreSQL persistence, FTS5 search, optional embeddings (BAAI/bge-m3, pgvector/Qdrant)."
      ],
      technologies: ["Python", "FastAPI", "Rust", "SQLite", "PostgreSQL", "Vector Search", "RAG"]
    },
    {
      id: "pers-3",
      title: "Themedna",
      period: "Open Source Project",
      category: "Web & Cloud",
      url: "https://github.com/atef01/themedna",
      imageUrl: "https://raw.githubusercontent.com/atef01/themedna/main/assets/cover.png",
      isPersonalProject: true,
      description: [
        "Tool for extracting website design systems and generating reusable instructions for AI coding agents.",
        "npm package with MCP server, GitHub Action, and multi-agent support (Cursor, Copilot, Claude Code, Codex, etc.)."
      ],
      technologies: ["TypeScript", "Node.js", "MCP", "npm"]
    },
    {
      id: "pers-4",
      title: "AgentRoadmap",
      period: "Open Source Project",
      category: "IA & NLP",
      url: "https://github.com/atef01/agentroadmap",
      isPersonalProject: true,
      description: [
        "Local MCP server giving planner and coder agents a shared mailbox and project memory for AI-assisted software development.",
        "No LLM API calls, with stdio and HTTP modes."
      ],
      technologies: ["TypeScript", "Node.js", "MCP"]
    },
    {
      id: "pers-5",
      title: "Texoryn PDF Text Parser",
      period: "Open Source Project",
      category: "Web & Cloud",
      url: "https://github.com/atef01/texoryn-pdf-text-parser",
      isPersonalProject: true,
      description: [
        "Rust-based PDF text extraction component used in the Texoryn ecosystem.",
        "Text-layer extraction from PDF pages with optional Tesseract OCR, JSONL output per page."
      ],
      technologies: ["Rust", "PDFium", "Tesseract", "JSONL"]
    }
  ]
};

export const professionalProjectsByLang: Record<Language, Project[]> = {
  fr: [
    {
      id: "proj-1",
      title: "Moteur de recherche d'images par IA",
      period: "Février 2024",
      clientOrContext: "Projet Freelance IA",
      category: "IA & NLP",
      description: [
        "Création d'un moteur de recherche d'images par IA utilisant CLIP et Milvus (base de données vectorielle).",
        "Implémentation d'outils de web scraping et d'automatisation pour l'extraction de données massives."
      ],
      technologies: ["Python", "CLIP", "Milvus", "Vector Search", "Web Scraping", "Playwright"]
    },
    {
      id: "proj-2",
      title: "Recherche Sémantique Droit & Juridique",
      period: "Projet Client",
      clientOrContext: "Cabinet Amamou - Encyclopédie Numérique du Droit (cabinetamamou.net)",
      url: "https://www.cabinetamamou.net",
      category: "IA & NLP",
      description: [
        "Conception et développement d'une solution de recherche sémantique basée sur LangChain4j et les embeddings.",
        "Amélioration de la pertinence des résultats grâce à l'analyse contextuelle et textuelle pour une encyclopédie numérique du droit."
      ],
      technologies: ["Java", "LangChain4j", "Embeddings", "Vector Search", "Angular", "Spring Boot"]
    },
    {
      id: "proj-3",
      title: "Application Web de Traitement Automatique du Langage Naturel (NLP)",
      period: "Janvier 2018 – Février 2020",
      clientOrContext: "Ubiai - ubiai.tools",
      url: "https://ubiai.tools",
      category: "IA & NLP",
      description: [
        "Conception et développement d'une application dédiée au traitement automatique du langage naturel.",
        "Intégration d'outils d'annotation de données textuelles et de pipelines NLP avancés."
      ],
      technologies: ["Angular", "Django", "Elasticsearch", "SpaCy", "AWS", "Machine Learning", "NLP"]
    },
    {
      id: "proj-4",
      title: "Dashboard d'Administration Juridique & Éditeur en Ligne",
      period: "Projet Client",
      clientOrContext: "Cabinet Amamou (cabinetamamou.net)",
      url: "https://www.cabinetamamou.net",
      category: "Web & Cloud",
      description: [
        "Conception et développement d'un dashboard d'administration avec Angular et Laravel pour la gestion des clients.",
        "Module complet de gestion des factures et éditeur en ligne permettant la mise à jour en temps réel d'une encyclopédie juridique."
      ],
      technologies: ["Angular", "Laravel", "PHP", "REST API", "MySQL", "Bootstrap"]
    },
    {
      id: "proj-5",
      title: "Plateforme Collaborative de Digitalisation Comptable",
      period: "Mai 2017 – Février 2020",
      clientOrContext: "Rosyscom (rosyscom.com)",
      url: "https://rosyscom.com",
      category: "Web & Cloud",
      description: [
        "Plateforme collaborative pour digitaliser la relation entre entreprises et experts-comptables.",
        "Échange, consultation et exploitation en temps réel des documents comptables et justificatifs."
      ],
      technologies: ["PHP", "jQuery", "Bootstrap", "MySQL", "Fintech"]
    }
  ],
  en: [
    {
      id: "proj-1",
      title: "AI Image Search Engine",
      period: "February 2024",
      clientOrContext: "AI Freelance Project",
      category: "IA & NLP",
      description: [
        "Engineered an AI-powered image search engine leveraging CLIP and Milvus vector database.",
        "Implemented high-volume web scraping and automation tools for data extraction."
      ],
      technologies: ["Python", "CLIP", "Milvus", "Vector Search", "Web Scraping", "Playwright"]
    },
    {
      id: "proj-2",
      title: "Legal Semantic Search System",
      period: "Client Project",
      clientOrContext: "Cabinet Amamou - Digital Legal Encyclopedia (cabinetamamou.net)",
      url: "https://www.cabinetamamou.net",
      category: "IA & NLP",
      description: [
        "Designed and developed a semantic search solution powered by LangChain4j and text embeddings.",
        "Significantly enhanced search relevance via contextual analysis for a digital legal reference engine."
      ],
      technologies: ["Java", "LangChain4j", "Embeddings", "Vector Search", "Angular", "Spring Boot"]
    },
    {
      id: "proj-3",
      title: "Natural Language Processing (NLP) Web Application",
      period: "January 2018 – February 2020",
      clientOrContext: "Ubiai - ubiai.tools",
      url: "https://ubiai.tools",
      category: "IA & NLP",
      description: [
        "Designed and developed a web app dedicated to automated natural language processing (NLP).",
        "Integrated text data annotation tools and advanced NLP production pipelines."
      ],
      technologies: ["Angular", "Django", "Elasticsearch", "SpaCy", "AWS", "Machine Learning", "NLP"]
    },
    {
      id: "proj-4",
      title: "Legal Admin Dashboard & Online Editor",
      period: "Client Project",
      clientOrContext: "Cabinet Amamou (cabinetamamou.net)",
      url: "https://www.cabinetamamou.net",
      category: "Web & Cloud",
      description: [
        "Engineered an administration dashboard using Angular and Laravel for client relationship management.",
        "Complete invoicing module and online editor allowing real-time content updates for legal encyclopedias."
      ],
      technologies: ["Angular", "Laravel", "PHP", "REST API", "MySQL", "Bootstrap"]
    },
    {
      id: "proj-5",
      title: "Collaborative Accounting Digitalization Platform",
      period: "May 2017 – February 2020",
      clientOrContext: "Rosyscom (rosyscom.com)",
      url: "https://rosyscom.com",
      category: "Web & Cloud",
      description: [
        "Collaborative web platform designed to digitalize client-accountant accounting operations.",
        "Real-time exchange, inspection, and automated processing of invoices and financial documents."
      ],
      technologies: ["PHP", "jQuery", "Bootstrap", "MySQL", "Fintech"]
    }
  ]
};

export const educationListByLang: Record<Language, Education[]> = {
  fr: [
    {
      degree: "Master en Big Data",
      institution: "Université iTeams",
      location: "Tunis, Tunisie",
      period: "2022 – 2024"
    },
    {
      degree: "Licence en Informatique de Gestion",
      institution: "ISG Gabès (Institut Supérieur de Gestion)",
      location: "Gabès, Tunisie",
      period: "2013 – 2015"
    }
  ],
  en: [
    {
      degree: "Master's Degree in Big Data",
      institution: "iTeams University",
      location: "Tunis, Tunisia",
      period: "2022 – 2024"
    },
    {
      degree: "Bachelor's Degree in Management Information Systems",
      institution: "ISG Gabès (Higher Institute of Management)",
      location: "Gabès, Tunisia",
      period: "2013 – 2015"
    }
  ]
};

export const certifications: Certification[] = [
  {
    title: "Oracle Certified Expert, Java Platform, EE 6 Web Component Developer",
    issuer: "Oracle Corporation"
  },
  {
    title: "Oracle Certified Professional, Java SE 7 Programmer",
    issuer: "Oracle Corporation"
  },
  {
    title: "Oracle Certified Associate, Java SE 7 Programmer",
    issuer: "Oracle Corporation"
  }
];

export const aiQnaByLang: Record<Language, { q: string; a: string }[]> = {
  fr: [
    {
      q: "Quelles sont les compétences principales d'Atef ?",
      a: "Atef est un Développeur Full Stack Senior maîtrisant Java (Spring Boot, JavaFX, Android), Python (Django, FastAPI, NLP, Agents IA), Angular, TypeScript et PHP (Laravel, plugins E-commerce PrestaShop/Shopify/Magento). Il possède une solide expertise en IA (LLM APIs, RAG, recherche sémantique, embeddings, Milvus, Qdrant, CLIP) et en bases de données vectorielles."
    },
    {
      q: "Quelle est son expérience en Intelligence Artificielle et LLM ?",
      a: "Atef a conçu et développé des moteurs de recherche d'images avec CLIP et Milvus, une solution de recherche sémantique avec LangChain4j pour une encyclopédie juridique, des pipelines NLP avec SpaCy et Elasticsearch chez Ubiai, ainsi que des agents IA et intégrations d'APIs LLM (OpenAI, Claude) pour l'optimisation de catalogues e-commerce chez PulpTeck. Il a également créé des projets open source autour de l'IA : PossumAgent (espace de travail pour agents IA), Texoryn (plateforme RAG PDF), AgentRoadmap (coordination MCP) et Themedna (extraction de design system)."
    },
    {
      q: "Quelles sont ses certifications professionnelles ?",
      a: "Atef est certifié par Oracle à 3 niveaux : Oracle Certified Expert Java EE 6 Web Component Developer, Oracle Certified Professional Java SE 7 Programmer, et Oracle Certified Associate Java SE 7 Programmer."
    },
    {
      q: "Quel est son parcours de formation ?",
      a: "Il est titulaire d'un Master en Big Data de l'Université iTeams (2022 - 2024) et d'une Licence en Informatique de Gestion de l'ISG Gabès (2013 - 2015)."
    }
  ],
  en: [
    {
      q: "What are Atef's core technical skills?",
      a: "Atef is a Senior Full-Stack Developer proficient in Java (Spring Boot, JavaFX, Android), Python (Django, FastAPI, NLP, AI Agents), Angular, TypeScript, and PHP (Laravel, PrestaShop/Shopify/Magento plugins). He possesses deep expertise in AI (LLM APIs, RAG, semantic search, embeddings, Milvus, Qdrant, CLIP) and vector databases."
    },
    {
      q: "What is his background in AI & LLMs?",
      a: "Atef built AI image search engines with CLIP & Milvus, semantic legal search engines using LangChain4j, NLP pipelines with SpaCy & Elasticsearch at Ubiai, and AI agents with LLM API integrations (OpenAI, Claude) for automated e-commerce catalog optimization at PulpTeck. He also created open-source AI projects: PossumAgent (shared workspace for AI coding agents), Texoryn (self-hosted PDF RAG platform), AgentRoadmap (MCP-based planning), and Themedna (design system extraction for AI agents)."
    },
    {
      q: "What professional certifications does he hold?",
      a: "Atef holds 3 official Oracle certifications: Oracle Certified Expert Java EE 6 Web Component Developer, Oracle Certified Professional Java SE 7 Programmer, and Oracle Certified Associate Java SE 7 Programmer."
    },
    {
      q: "What is his educational background?",
      a: "He holds a Master's Degree in Big Data from iTeams University (2022 - 2024) and a Bachelor's Degree in Management Information Systems from ISG Gabès (2013 - 2015)."
    }
  ]
};

export const uiTranslations = {
  fr: {
    nav: {
      about: "À propos",
      experiences: "Expériences",
      projects: "Projets",
      skills: "Compétences",
      education: "Certifications",
      aiAssistant: "Assistant IA",
      downloadCv: "Télécharger CV",
      cvShort: "CV",
    },
    hero: {
      available: "Développeur Full Stack Senior • Disponible pour Opportunités",
      keyTechTitle: "Technologies Clés (Cliquer pour filtrer) :",
      overviewTitle: "Aperçu Professionnel",
      expMetric: "+8 Ans d'Expérience",
      expMetricSub: "Développement Full Stack & IA",
      degreeMetric: "Master Big Data",
      degreeMetricSub: "Université iTeams (2022-2024)",
      certMetric: "3x Certifié Oracle",
      certMetricSub: "Java EE Web & Java SE 7",
      downloadPdf: "Télécharger le CV PDF",
    },
    experiences: {
      badge: "Parcours Professionnel",
      title: "Expériences Professionnelles",
      filteredBy: "Filtré par :",
      clearFilter: "Effacer",
      recentPost: "Poste Actuel / Récent",
      keyAchievements: "Missions & Réalisations Clés :",
      techEnv: "Environnement Technique :",
    },
    projects: {
      badge: "Réalisations Clés",
      title: "Projets & Innovations IA",
      personalSection: "Projets Open Source Personnels",
      professionalSection: "Projets Professionnels & Freelance",
      contextLabel: "Contexte :",
      visitProject: "Visiter le projet",
      viewSource: "Voir le code source",
      categories: {
        all: "Tous",
        ia: "IA & NLP",
        web: "Web & Cloud",
      }
    },
    skills: {
      badge: "Stack & Expertise",
      title: "Environnement Technologique",
      searchPlaceholder: "Rechercher un langage, framework...",
      skillCount: "compétences",
      levelLabel: "Expertise maîtrisée",
    },
    education: {
      certBadge: "Accréditations Officielles",
      certTitle: "Certifications Oracle",
      certIssuer: "Émetteur :",
      eduBadge: "Cursus Académique",
      eduTitle: "Formation Supérieure",
    },
    aiAssistant: {
      badge: "Assistant Virtuel Recrutement",
      title: "Posez vos questions sur le profil d'Atef",
      faqTitle: "Questions Fréquentes :",
      inputPlaceholder: "Ex: Quelle est son expérience avec Spring Boot ou Shopify ?",
      submitBtn: "Questionner",
      customAnswerTitle: "Réponse personnalisée :",
    },
    footer: {
      tagline: "Développeur Full Stack Senior • Java, Angular, Python & IA",
      top: "Haut de page",
      rights: "Tous droits réservés. Développé avec React, TypeScript & Tailwind CSS.",
    }
  },
  en: {
    nav: {
      about: "About",
      experiences: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Certifications",
      aiAssistant: "AI Assistant",
      downloadCv: "Download CV",
      cvShort: "CV",
    },
    hero: {
      available: "Senior Full Stack Developer • Available for Opportunities",
      keyTechTitle: "Key Technologies (Click to filter):",
      overviewTitle: "Professional Overview",
      expMetric: "+8 Years Experience",
      expMetricSub: "Full Stack & AI Development",
      degreeMetric: "Master's in Big Data",
      degreeMetricSub: "iTeams University (2022-2024)",
      certMetric: "3x Oracle Certified",
      certMetricSub: "Java EE Web & Java SE 7",
      downloadPdf: "Download PDF Resume",
    },
    experiences: {
      badge: "Career Path",
      title: "Professional Experience",
      filteredBy: "Filtered by:",
      clearFilter: "Clear",
      recentPost: "Current / Recent Role",
      keyAchievements: "Key Missions & Achievements:",
      techEnv: "Technical Environment:",
    },
    projects: {
      badge: "Key Achievements",
      title: "Projects & AI Innovations",
      personalSection: "Personal Open-Source Projects",
      professionalSection: "Professional & Freelance Projects",
      contextLabel: "Context:",
      visitProject: "Visit project",
      viewSource: "View source code",
      categories: {
        all: "All",
        ia: "AI & NLP",
        web: "Web & Cloud",
      }
    },
    skills: {
      badge: "Stack & Expertise",
      title: "Technology Stack",
      searchPlaceholder: "Search language, framework...",
      skillCount: "skills",
      levelLabel: "Mastered expertise",
    },
    education: {
      certBadge: "Official Accreditations",
      certTitle: "Oracle Certifications",
      certIssuer: "Issuer:",
      eduBadge: "Academic Background",
      eduTitle: "Higher Education",
    },
    aiAssistant: {
      badge: "Virtual Recruitment Assistant",
      title: "Ask questions about Atef's profile",
      faqTitle: "Frequently Asked Questions:",
      inputPlaceholder: "E.g., What is his experience with Spring Boot or Shopify?",
      submitBtn: "Ask Question",
      customAnswerTitle: "Personalized answer:",
    },
    footer: {
      tagline: "Senior Full Stack Developer • Java, Angular, Python & AI",
      top: "Back to top",
      rights: "All rights reserved. Built with React, TypeScript & Tailwind CSS.",
    }
  }
};


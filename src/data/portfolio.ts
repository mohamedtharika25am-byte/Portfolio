export type ProjectCategory = 'web' | 'ai' | 'mobile';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  purpose: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  roleNote?: string;
  highlights: string[];
  screenshots?: ProjectScreenshot[];
  statusLabel: string;
  accentFrom: string;
  accentTo: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Mohamed Tharik A',
  initials: 'MT',
  role: 'CSE (AI & ML) Student Developer',
  tagline:
    'Building practical web applications, native Android utilities, and applied AI tools from concept to working code.',
  location: 'Coimbatore, Tamil Nadu, India',
  institute: 'KGISL Institute of Technology',
  degree: 'B.E. Computer Science Engineering (Artificial Intelligence and Machine Learning)',
  studyPeriod: '2025–2029',
  codingExperience: '2 Years of Coding Experience',
  webExperience: '1+ Year in Web & App Development',
  email: 'tharikkiraht2711@gmail.com',
  githubUsername: 'mohamedtharika25am-byte',
  githubUrl: 'https://github.com/mohamedtharika25am-byte',
  linkedinUrl:
    'https://www.linkedin.com/in/mohamed-tharik-10842b380?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  profilePhotos: ['/profile.jpg', '/Tharik.jpeg', '/profile.png', '/profile.webp'],
};

export const PROGRAMMING_FOUNDATIONS: { name: string; focus: string }[] = [
  { name: 'HTML', focus: 'Semantic markup & accessible web layouts' },
  { name: 'C', focus: 'Structured programming & file-based systems' },
  { name: 'C++', focus: 'Object-oriented logic & problem solving' },
  { name: 'Python', focus: 'Backend APIs, automation & AI workflows' },
  { name: 'Java', focus: 'Core OOP & algorithmic practice' },
];

export const PROJECT_TOOL_GROUPS: SkillGroup[] = [
  {
    title: 'Web & Frontend Development',
    description: 'Verified across SurpriseUngaluk, Terravault, Samad, and VULNTRIAGE',
    items: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Vue.js', 'Leaflet', 'CSS3'],
  },
  {
    title: 'Backend, APIs & Data',
    description: 'Verified across WiFiLens, Syllabus-2-Slides, KIRAHT-AI, and SurpriseUngaluk',
    items: ['FastAPI', 'Express.js', 'WebSockets', 'SQLite', 'Supabase', 'REST APIs', 'Pydantic'],
  },
  {
    title: 'Applied AI & Prototyping Tools',
    description: 'Verified across KIRAHT-AI, Syllabus-2-Slides, SurpriseUngaluk, and Streamlit work',
    items: [
      'Google Gemini API',
      'Ollama (Local LLMs)',
      'Streamlit',
      'python-pptx',
      'AI-Assisted Prototyping',
    ],
  },
  {
    title: 'App Building & Workflow',
    description: 'Verified across Kaiko, Terravault, and Git/GitHub repositories',
    items: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'App Building', 'Git & GitHub', 'Vercel'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'surprise-ungaluk',
    title: 'Surprise Ungaluku',
    subtitle: 'Interactive Celebration Web Platform',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    purpose:
      'Create and share personalized Birthday, Wedding, and Anniversary surprise pages with interactive mini-experiences and scheduled unlocks.',
    description:
      'A multi-module celebration app featuring virtual cake cutting, balloon popping, canvas scratch cards, a sealed message envelope, IST countdown locks, music/voice players, and Gemini-powered wish generation, backed by Supabase with an automatic in-memory fallback.',
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Express',
      'Supabase',
      'Google Gemini API',
    ],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/SurpriseUngaluk',
    liveUrl: 'https://surprise-ungaluk.vercel.app',
    statusLabel: 'Live on Vercel',
    highlights: [
      '13+ interactive celebration modules including HTML5 Canvas scratch cards, virtual cake slicing, and countdown locks (IST).',
      'Hybrid persistence using Supabase PostgreSQL/Storage with automatic Express in-memory fallback for zero-setup demos.',
      'Integrated @google/genai to generate personalized wishes, trivia quizzes, and captions on demand.',
    ],
    accentFrom: '#10b981',
    accentTo: '#0ea5e9',
  },
  {
    id: 'syllabus-to-slides',
    title: 'Syllabus to Slides',
    subtitle: 'AI PowerPoint Generator for Mathematics Educators',
    category: 'ai',
    categoryLabel: 'Applied AI & Backend',
    purpose:
      'Convert pasted or PDF mathematics syllabi into structured, classroom-ready .pptx decks with equations, worked examples, and misconception slides.',
    description:
      'FastAPI service that parses syllabi into topic trees, streams generation progress via Server-Sent Events (SSE), renders LaTeX equations and geometric diagrams, and assembles multi-slide presentations using python-pptx.',
    techStack: [
      'Python',
      'FastAPI',
      'Pydantic',
      'python-pptx',
      'pdfplumber',
      'LaTeX2MathML',
      'OpenAI / Gemini',
    ],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/Syllabus-2-Slides',
    statusLabel: 'FastAPI + SSE Pipeline',
    highlights: [
      'Multi-tier PDF extraction with pdfplumber and Tesseract OCR fallback alongside structured LLM topic parsing.',
      'Generates Concept, Prerequisite Recap, Formula/Theorem, Worked Examples, Common Misconception, and Practice slides.',
      'Real-time SSE progress streaming (/api/stream/{id}) and automated pytest coverage in backend/tests.',
    ],
    accentFrom: '#f59e0b',
    accentTo: '#10b981',
  },
  {
    id: 'wifilens',
    title: 'WiFiLens',
    subtitle: 'Local-First Wi-Fi Telemetry & Heatmap Dashboard',
    category: 'ai',
    categoryLabel: 'Systems & Diagnostics',
    purpose:
      'Measure real RF signal health, isolate Wi-Fi link latency from ISP speed, and map coverage across floorplans without fabricated metrics.',
    description:
      'Turns a laptop into a diagnostic mission-control dashboard using native Windows netsh telemetry, an Inverse Distance Weighting (IDW) floorplan heatmap studio, 2.4/5 GHz channel congestion analysis, ARP subnet discovery, and QR-paired mobile camera HUD.',
    techStack: ['Python', 'FastAPI', 'WebSockets', 'SQLite', 'psutil', 'HTML / CSS / JS'],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/WiFiLens',
    statusLabel: 'Hardware & Network Tool',
    highlights: [
      'Decouples local gateway hop latency from WAN throughput to separate RF attenuation from ISP bottlenecks.',
      'Interactive floorplan calibration with IDW spatial heatmaps, weak-zone detection (< -75 dBm), and PNG export.',
      'Includes automated 10-minute background scheduler, SQLite time-series storage, and unit tests.',
    ],
    accentFrom: '#06b6d4',
    accentTo: '#3b82f6',
  },
  {
    id: 'kiraht-ai',
    title: 'KIRAHT AI',
    subtitle: 'Personal AI Assistant · Tactical HUD, Voice & Automation',
    category: 'ai',
    categoryLabel: 'Personal AI & Systems',
    purpose:
      'A full personal AI assistant—beyond simple chat—combining local Ollama and Gemini reasoning with voice control, persistent memory, live system telemetry, and Windows automation.',
    description:
      'Built from scratch from a terminal prototype into a FastAPI + WebSocket Tactical Web HUD. More than a chatbot, KIRAHT AI acts as a personal desktop assistant with hybrid Ollama (qwen2.5:3b) + Gemini failover, live CPU/RAM/Battery/Disk gauges, voice STT/TTS, calendar/alarms/timer/prayer modules, and native Windows automation tools.',
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'Ollama',
      'Google Gemini API',
      'faster-whisper',
      'pywin32',
    ],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/KIRAHT-AI',
    statusLabel: 'Currently Developing',
    highlights: [
      'Dual-engine failover between local Ollama (qwen2.5:3b) and Google Gemini with permission-gated tool execution.',
      'Hybrid STT/TTS voice pipeline combining WAV resampling, parallel ASR, automatic hardware mic selection, and echo-loop prevention.',
      'Personal productivity suite: Calendar (Indian holidays & Hijri dates), Alarms, Pomodoro Timer, Prayer schedule, and 11+ deterministic desktop tools.',
    ],
    screenshots: [
      {
        src: '/projects/kiraht-ai-hud.png',
        caption: 'Personal AI Tactical HUD with live CPU, RAM, Battery, Disk & Ollama/Gemini status',
      },
      {
        src: '/projects/kiraht-ai-voice.png',
        caption: 'Fullscreen Voice-Detecting mode with automatic hardware microphone selection',
      },
      {
        src: '/projects/kiraht-ai-modules.png',
        caption: 'Integrated Calendar (Holidays & Hijri), Alarms, Pomodoro Timer & Prayer modules',
      },
      {
        src: '/projects/kiraht-ai-chat.jpg',
        caption: 'Personal AI directives stream covering automation, coding support, and memory',
      },
    ],
    accentFrom: '#6366f1',
    accentTo: '#0ea5e9',
  },
  {
    id: 'kaiko',
    title: 'Kaiko',
    subtitle: 'Discreet Android Emergency SOS Prototype',
    category: 'mobile',
    categoryLabel: 'Android App Building',
    purpose:
      'Enable rapid, discreet emergency SOS triggers offline over standard cellular SMS with multi-guardian escalation.',
    description:
      'Native Kotlin Android prototype supporting 3x Volume-Down AccessibilityService triggers, a disguised "Daily Memo" home widget, Quick Settings tile, a 13-state local SOS escalation machine, carrier retry handling, and incoming SMS ACK verification.',
    techStack: [
      'Kotlin',
      'Android SDK',
      'Coroutines',
      'Play Services Location',
      'SmsManager',
      'AlarmManager',
    ],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/Kaiko',
    statusLabel: 'Android Prototype (v1.8.4)',
    highlights: [
      '100% on-device architecture using AccessibilityService, AlarmManager, BroadcastReceivers, and FusedLocationProvider.',
      'Sequential multi-guardian escalation (30s/60s/120s) with single-retry SMS failure handling and instant escalation.',
      'Guardian SMS Acknowledgement (KAIKO ACK) validation that halts pending escalation timers safely.',
    ],
    accentFrom: '#f43f5e',
    accentTo: '#f59e0b',
  },
  {
    id: 'vulntriage',
    title: 'VULNTRIAGE (Cybersecurity)',
    subtitle: 'Contextual CVE Prioritization & Risk Simulator',
    category: 'ai',
    categoryLabel: 'Security Engineering',
    purpose:
      'Help security teams prioritize CVEs for their actual tech stack by combining CVSS, CISA KEV, and FIRST EPSS with what-if patch simulation.',
    description:
      'Deterministic vulnerability triage platform featuring organizational risk modifiers, explainable score breakdowns, an interactive What-If Risk Simulator, dirty CSV/JSON dataset sanitization, CSP/traversal security hardening, and a grounded AI Threat Advisor.',
    techStack: ['Python', 'Vue.js', 'HTML / CSS / JS', 'Featherless AI', 'Security Hardening'],
    githubUrl: 'https://github.com/michealanand124123-lang/cybersecurity',
    roleNote:
      'Team repository initiated by collaborator michealanand124123-lang; Mohamed led ongoing engineering, bug fixes, codebase cleanup, security hardening, AI advisor integration, and feature upgrades (authoring the latest commits).',
    statusLabel: 'Lead Contributor',
    highlights: [
      'Deterministic Top-5 CVE ranking weighted by normalized CVSS, binary CISA KEV status, and FIRST EPSS probability.',
      'Implemented security hardening (CSP, X-Frame-Options, path normalization) and unified active dataset flow.',
      'What-If Risk Simulator calculates projected risk drops and "Best First Fix" patches without mutating baseline data.',
    ],
    accentFrom: '#14b8a6',
    accentTo: '#6366f1',
  },
];

export const OTHER_PROJECTS: ProjectItem[] = [
  {
    id: 'terravault',
    title: 'Terravault',
    subtitle: 'GIS Cadastral Land Records & Dispute Prototype',
    category: 'mobile',
    categoryLabel: 'Web + Android App',
    purpose:
      'Explore unified land-record intelligence, cadastral GIS mapping, and conflict detection across web and mobile.',
    description:
      'Dual-target prototype containing a React 19 + Leaflet web workspace (dashboard, GIS map, parcel details, analytics) alongside a native Kotlin Jetpack Compose Android application with Room persistence.',
    techStack: ['React', 'TypeScript', 'Vite', 'Leaflet', 'Kotlin', 'Jetpack Compose'],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/Terravault',
    statusLabel: 'Web + Android Prototype',
    highlights: [
      'Interactive Leaflet map and role-based department landing views in the React/TypeScript web module.',
      'Native Android UI built with Jetpack Compose, Material 3, Navigation Compose, and Room.',
    ],
    accentFrom: '#10b981',
    accentTo: '#84cc16',
  },
  {
    id: 'samad-matrimonial',
    title: 'Samad Thirumana Thagaval Maiyam',
    subtitle: 'Bilingual Tamil & English Matrimonial Centre Web UI',
    category: 'web',
    categoryLabel: 'Frontend Web',
    purpose:
      'Provide a community-accessible bilingual matrimonial registration site with WhatsApp-formatted profile submission.',
    description:
      'Responsive React + TypeScript interface supporting instant Tamil/English language switching, structured registration validation, WhatsApp message formatting, and configurable Google Sheets integration.',
    techStack: ['React', 'TypeScript', 'i18n (Tamil / English)', 'WhatsApp Deep Links'],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/SAMAD-THIRUMANA-THAGAVAL-MAIYAM',
    statusLabel: 'Bilingual Frontend',
    highlights: [
      'Complete Tamil and English translations across hero, registration form, FAQ, and contact sections.',
      'Centralized siteConfig.ts and formatted WhatsApp submission helper for low-friction inquiry handling.',
    ],
    accentFrom: '#ec4899',
    accentTo: '#f59e0b',
  },
];

export const GITHUB_HIGHLIGHTS = [
  {
    label: 'Public Repositories',
    value: '12+',
    detail: 'Web apps, Python backends, Android builds, and coursework',
  },
  {
    label: 'Pinned Highlights',
    value: '4 Pinned',
    detail: 'KIRAHT-AI, SurpriseUngaluk, Kaiko, and Cybersecurity',
  },
  {
    label: 'Core Workflow',
    value: 'Git + GitHub',
    detail: 'Branching, iterative commits, README documentation & Vercel deploys',
  },
];

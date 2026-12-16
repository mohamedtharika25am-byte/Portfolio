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
  role: 'Fullstack Developer · DevOps · ML Engineer',
  tagline:
    'I build practical web apps, Android tools, and applied AI systems—turning ideas into working software.',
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
  { name: 'HTML', focus: 'Semantic markup & accessible layouts' },
  { name: 'C', focus: 'Structured programming & memory basics' },
  { name: 'C++', focus: 'Object-oriented logic & DSA' },
  { name: 'Python', focus: 'Backend APIs, automation & ML workflows' },
  { name: 'Java', focus: 'Core OOP & problem solving' },
];

export const PROJECT_TOOL_GROUPS: SkillGroup[] = [
  {
    title: 'Web & Frontend',
    description: 'Used in Surprise Ungaluku and web interfaces',
    items: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'CSS3'],
  },
  {
    title: 'Backend & Data',
    description: 'Used in KIRAHT AI, Syllabus to Slides, and Surprise Ungaluku',
    items: ['FastAPI', 'Express.js', 'WebSockets', 'Supabase', 'REST APIs', 'Pydantic'],
  },
  {
    title: 'AI & ML Tools',
    description: 'Used in KIRAHT AI, Syllabus to Slides, and Streamlit apps',
    items: ['Google Gemini API', 'Ollama (Local LLMs)', 'Streamlit', 'python-pptx'],
  },
  {
    title: 'Mobile & DevOps',
    description: 'Used in Kaiko and production deployments',
    items: ['Kotlin', 'Android SDK', 'App Building', 'Git & GitHub', 'Vercel'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'kiraht-ai',
    title: 'KIRAHT AI',
    subtitle: 'Personal AI Assistant · HUD, Voice & Automation',
    category: 'ai',
    categoryLabel: 'Personal AI & Systems',
    purpose:
      'A personal AI assistant that goes beyond chat—combining local Ollama and Gemini models with voice control, memory, live system stats, and Windows automation.',
    description:
      'Started as a terminal prototype and grew into a FastAPI + WebSocket HUD. KIRAHT AI pairs local Ollama (qwen2.5:3b) with Gemini failover, live hardware telemetry, voice STT/TTS, built-in calendar/alarms/timer/prayer tools, and desktop automation.',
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
      'Switches smoothly between local Ollama (qwen2.5:3b) and Google Gemini with permission-gated tools.',
      'Voice pipeline with WAV resampling, automatic mic selection, and echo-loop prevention.',
      'Includes Calendar (holidays & Hijri dates), Alarms, Pomodoro Timer, Prayer schedule, and 11+ desktop tools.',
    ],
    screenshots: [
      {
        src: '/projects/kiraht-ai-hud.png',
        caption: 'Personal AI HUD with live CPU, RAM, Battery, Disk & Ollama/Gemini status',
      },
      {
        src: '/projects/kiraht-ai-voice.png',
        caption: 'Fullscreen voice mode with automatic hardware microphone selection',
      },
      {
        src: '/projects/kiraht-ai-modules.png',
        caption: 'Calendar (Holidays & Hijri), Alarms, Pomodoro Timer & Prayer modules',
      },
      {
        src: '/projects/kiraht-ai-chat.jpg',
        caption: 'Personal AI directives stream covering automation, coding, and memory',
      },
    ],
    accentFrom: '#5dbb72',
    accentTo: '#c96a32',
  },
  {
    id: 'kaiko',
    title: 'Kaiko',
    subtitle: 'Discreet Android Emergency SOS App',
    category: 'mobile',
    categoryLabel: 'Android App Building',
    purpose:
      'Send fast, discreet SOS alerts offline over standard SMS with automatic multi-guardian escalation.',
    description:
      'Native Kotlin Android app triggered by 3x Volume-Down presses or a disguised "Daily Memo" widget. Built around a 13-state local SOS machine with carrier retry logic and incoming SMS ACK verification.',
    techStack: [
      'Kotlin',
      'Android SDK',
      'Coroutines',
      'Play Services Location',
      'SmsManager',
      'AlarmManager',
    ],
    githubUrl: 'https://github.com/mohamedtharika25am-byte/Kaiko',
    statusLabel: 'Android App (v1.8.4)',
    highlights: [
      'Runs 100% on-device using AccessibilityService, AlarmManager, BroadcastReceivers, and FusedLocationProvider.',
      'Sequential multi-guardian escalation (30s/60s/120s) with single-retry SMS failure handling.',
      'Validates incoming "KAIKO ACK" SMS replies to halt escalation timers safely.',
    ],
    accentFrom: '#b84a45',
    accentTo: '#c96a32',
  },
  {
    id: 'surprise-ungaluk',
    title: 'Surprise Ungaluku',
    subtitle: 'Interactive Celebration Web App',
    category: 'web',
    categoryLabel: 'Fullstack Web',
    purpose:
      'Create and share personalized Birthday, Wedding, and Anniversary surprise pages with interactive games and timed unlocks.',
    description:
      'Built with virtual cake cutting, balloon popping, scratch cards, a sealed letter, IST countdown locks, music/voice players, and Gemini-powered wish generation, backed by Supabase with an automatic in-memory fallback.',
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
      '13+ interactive modules including Canvas scratch cards, virtual cake cutting, and IST countdown locks.',
      'Hybrid persistence using Supabase PostgreSQL/Storage with Express in-memory fallback.',
      'Uses Google Gemini (@google/genai) to generate custom wishes, trivia quizzes, and captions.',
    ],
    accentFrom: '#5dbb72',
    accentTo: '#0ea5e9',
  },
  {
    id: 'syllabus-to-slides',
    title: 'Syllabus to Slides',
    subtitle: 'AI Slide Deck Generator for Math Educators',
    category: 'ai',
    categoryLabel: 'Applied AI & Backend',
    purpose:
      'Turn pasted or PDF math syllabi into structured .pptx slide decks with equations, worked examples, and misconception slides.',
    description:
      'FastAPI backend that parses syllabi into topic trees, streams build progress via Server-Sent Events (SSE), renders LaTeX equations and geometry diagrams, and exports presentations using python-pptx.',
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
    statusLabel: 'FastAPI + SSE',
    highlights: [
      'Multi-tier PDF extraction with pdfplumber and Tesseract OCR fallback.',
      'Builds Concept, Prerequisite Recap, Theorem, Worked Examples, Misconception, and Practice slides.',
      'Streams progress in real time over SSE (/api/stream/{id}) with pytest coverage.',
    ],
    accentFrom: '#c96a32',
    accentTo: '#5dbb72',
  },
];

export const GITHUB_HIGHLIGHTS = [
  {
    label: 'Public Repositories',
    value: '12+',
    detail: 'Web apps, Python APIs, Android builds & labs',
  },
  {
    label: 'Core Stack',
    value: 'Fullstack & AI',
    detail: 'React, TypeScript, FastAPI, Kotlin & local LLMs',
  },
  {
    label: 'Workflow',
    value: 'Git + Vercel',
    detail: 'Iterative commits, clean docs & automated deploys',
  },
];

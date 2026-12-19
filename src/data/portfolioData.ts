import type {
  AchievementItem,
  FeaturedProject,
  SkillGroup,
} from '../types/portfolio';

const CF =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const LANYARD_BADGE_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=' +
  encodeURIComponent(
    CF + 'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png'
  ) +
  '&w=1200&q=85';

export const PROFILE = {
  name: 'Tarun V',
  wordmark: 'TARUN V',
  scriptTag: 'full-stack',
  discipline: 'SOFTWARE · AI · EMBEDDED ENGINEERING',
  role: 'Full Stack Developer · AI & Data Science · Embedded Systems & Edge AI',
  subRole: 'Cloud Computing · IoT & Edge AI',
  supportingText:
    'Designing production web systems, RAG-driven engineering pipelines, ECG Edge AI telemetry, industrial digital twins, and ESP32 hardware.',
  education: {
    degree: 'B.Tech Artificial Intelligence and Data Science',
    institution: 'Rathinam Technical Campus',
    graduation: 'Expected Graduation: 2029',
  },
  location: 'Coimbatore, Tamil Nadu, India',
  githubUrl: 'https://github.com/tarunv307',
  githubUsername: 'tarunv307',
  linkedinUrl: 'https://www.linkedin.com/in/tarun-v-397202371/',
  email: 'tv4002328@gmail.com',
  resumeViewUrl:
    'https://drive.google.com/file/d/1wUlXBFqlfNLCi_5O2DuVX6i_9XR7hK3D/view?usp=sharing',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1wUlXBFqlfNLCi_5O2DuVX6i_9XR7hK3D',
  portraitSrc: '/tarun-portrait.jpg',
  portraitWebpSrc: '/tarun-portrait.webp',
  cutoutSrc: '/tarun-cutout.png',
  cutoutWebpSrc: '/tarun-cutout.webp',
};

export const BADGE_CARD = {
  headingLine1: 'ENGINEER',
  headingLine2: 'CARD',
  year: '2026',
  role: 'FULL STACK · AI · EMBEDDED',
  rows: [
    { label: 'NAME', value: 'TARUN V' },
    { label: 'FOCUS', value: 'AI & SYSTEMS' },
    { label: 'GH', value: '@TARUNV307' },
    { label: 'EMAIL', value: 'TV4002328@GMAIL.COM' },
  ],
};

export const ABOUT_COPY = [
  "I'm Tarun V, a B.Tech Artificial Intelligence and Data Science student at Rathinam Technical Campus (Class of 2029) passionate about full-stack development, AI & data science, cloud computing, embedded systems, and Edge AI.",
  'I focus on turning complex domain problems into structured software products—spanning RAG-assisted engineering procurement systems, client-side developer platforms, single-lead ECG Edge AI telemetry, real-time industrial digital twins, and ESP32 sensor firmware.',
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'zenvio-fxo',
    number: '01',
    ticketTitle: 'ZENVIO FXO',
    title: 'Zenvio FXO',
    tagline: 'Privacy-First Multi-Tool Developer & Document Studio',
    ticketRows: ['65+ UTILITIES', 'CLIENT-SIDE FIRST', 'VERCEL DEPLOYMENT'],
    descKey: '// zenvio fxo',
    descText:
      '— an all-in-one, privacy-first platform unifying 65+ document conversion, OCR, QR, and developer productivity tools in one workspace.',
    description:
      'An all-in-one platform bringing 65+ productivity, document conversion, OCR, QR studio, and developer utilities into one fast client-side workspace.',
    problemSolved:
      'Everyday developer and document workflows are fragmented across ad-heavy single-purpose sites that force unnecessary server uploads of private files.',
    engineeringApproach:
      'Designed a client-side-first processing architecture performing PDF-to-PPTX/DOCX/XLSX conversion, layout reconstruction, and OCR locally in the browser.',
    architectureNodes: [
      {
        layer: 'UI Runtime',
        detail: 'React 18, TypeScript, Vite, Tailwind CSS, React Router',
      },
      {
        layer: 'Document Engine',
        detail: 'pdfjs-dist, pdf-lib, pptxgenjs, docx, mammoth, xlsx, Tesseract.js OCR',
      },
      {
        layer: 'Cloud Services',
        detail: 'Supabase, Firebase, Vercel serverless & static edge hosting',
      },
    ],
    functionality: [
      'Dual-mode PDF to editable PowerPoint (.pptx) & Word (.docx) conversion',
      'In-browser OCR recovery for scanned slide decks and documents',
      'Unified QR Studio, image tools, and developer formatters',
    ],
    demoUrl: 'https://zenvio-fxo.vercel.app/',
    githubUrl: 'https://github.com/tarunv307/Zenvio-FXO',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'Zenvio-FXO',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Tesseract.js', 'Supabase'],
    category: 'Developer Platform',
  },
  {
    id: 'cardiosense-ai',
    number: '02',
    ticketTitle: 'CARDIOSENSE AI',
    title: 'CardioSense AI',
    tagline: 'Chest-Worn Single-Lead ECG & Movement Monitoring Platform',
    ticketRows: ['ECG + EDGE AI', 'ESP32-C3 + BLE', 'VERCEL DEPLOYMENT'],
    descKey: '// cardiosense ai',
    descText:
      '— a chest-worn, three-electrode, single-lead ECG and movement monitoring aid combining ESP32-C3 BLE firmware, FastAPI ECG signal processing, React web dashboard, and Android mobile companion.',
    description:
      'Chest-worn, three-electrode, single-lead ECG and movement monitoring platform built with React 18 + Vite, React Native (Android + BLE), FastAPI + PostgreSQL + Firebase, and ESP32-C3 + AD8232 + MPU6050.',
    problemSolved:
      'Continuous single-lead ECG and motion monitoring outside clinical environments requires deterministic signal filtering, resilient BLE streaming, and structured escalation workflows.',
    engineeringApproach:
      'Architected a full-stack monorepo pairing ESP32-C3 FreeRTOS firmware (AD8232 at 250 Hz + MPU6050 at 50 Hz) with FastAPI ECG DSP (0.5–40 Hz bandpass, 50 Hz notch, Pan-Tompkins) and live Recharts telemetry.',
    architectureNodes: [
      {
        layer: 'Web & Mobile',
        detail: 'React 18, TypeScript, Vite, Tailwind CSS, Recharts; React Native Android app (BLE)',
      },
      {
        layer: 'Backend & DSP',
        detail: 'FastAPI, PostgreSQL, Firebase, ECG DSP (0.5–40 Hz + 50 Hz notch + Pan-Tompkins), PDF/CSV',
      },
      {
        layer: 'Edge Firmware',
        detail: 'ESP32-C3 FreeRTOS, AD8232 ECG (250 Hz), MPU6050 IMU (50 Hz), BLE GATT + Wi-Fi fallback',
      },
    ],
    functionality: [
      'Live single-lead ECG web dashboard with signal quality screening and telemetry charts',
      'ESP32-C3 BLE GATT + Wi-Fi fallback streaming to Android mobile and cloud backend',
      'Server-side SOS countdown workflow and exportable PDF/CSV monitoring reports',
    ],
    demoUrl: 'https://cardiosense-ai-omega.vercel.app',
    githubUrl: 'https://github.com/tarunv307/cardiosense-ai',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'cardiosense-ai',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Firebase', 'ESP32-C3', 'React Native'],
    category: 'Edge AI & Health Telemetry',
    statusNote: 'Monitoring aid — not a medical diagnostic device.',
  },
  {
    id: 'engi-ai',
    number: '03',
    ticketTitle: 'ENGIAI 3.0',
    title: 'EngiAI 3.0 (Engi-AI)',
    tagline: 'AI-Powered Engineering Data & Procurement Assistant',
    ticketRows: ['TECHGIUM 10TH ED.', 'AI & DATA PIPELINE', 'NEXT.JS + FASTAPI'],
    descKey: '// engiai 3.0',
    descText:
      '— automating Centrifugal Pump procurement from Process Data Sheets (PDS) to Mechanical Data Sheets (MDS) and explainable Technical Bid Evaluation (TBE).',
    description:
      'Built for TECHgium 10th Edition (PID TG0910341) to automate Centrifugal Pump procurement workflows from Process Data Sheets to Mechanical Data Sheets and Technical Bid Evaluation.',
    problemSolved:
      'Manual engineering procurement requires cross-referencing dense Process Data Sheets (PDS), Mechanical Data Sheets (MDS), and vendor bids—slow, error-prone, and difficult to audit.',
    engineeringApproach:
      'Engineered an end-to-end async document processing and vector-indexed evaluation pipeline with interactive 3D pump visualization and explainable bid scoring.',
    architectureNodes: [
      {
        layer: 'Frontend',
        detail: 'Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Three.js / R3F, Recharts',
      },
      {
        layer: 'API & Workers',
        detail: 'FastAPI (/api/v1), SQLAlchemy 2, Pydantic v2, Celery + Redis task queue',
      },
      {
        layer: 'Data & AI',
        detail: 'PostgreSQL + pgvector, PyMuPDF, pandas, openpyxl, python-docx, OpenAI API',
      },
    ],
    functionality: [
      'PDS-to-MDS engineering datasheet extraction and structured validation',
      'Explainable Technical Bid Evaluation (TBE) across vendor proposals',
      'Containerized multi-service orchestration via Docker Compose',
    ],
    demoUrl: 'https://engi-ai-psi.vercel.app',
    githubUrl: 'https://github.com/tarunv307/Engi-AI',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'Engi-AI',
    stack: [
      'Next.js',
      'TypeScript',
      'Three.js / R3F',
      'FastAPI',
      'PostgreSQL + pgvector',
      'Redis + Celery',
      'Docker',
    ],
    category: 'AI Engineering Platform',
  },
  {
    id: 'digital-twin',
    number: '04',
    ticketTitle: 'DIGITAL TWIN',
    title: 'Digital Twin — Smart Shift Handover',
    tagline: 'Real-Time Industrial Telemetry & Shift Operations',
    ticketRows: ['INDUSTRIAL OPS', 'WEBSOCKET TWIN', '3-STAGE HANDOVER'],
    descKey: '// digital twin',
    descText:
      '— a digital twin-based shift handover platform for industrial operations with live telemetry, RBAC, QR machine passports, and ReportLab PDF logs.',
    description:
      'A digital twin-based shift handover platform for industrial operations featuring real-time WebSocket telemetry, operator access control, and structured 3-stage handovers.',
    problemSolved:
      'Factory shift transitions suffer from scattered paper logs and delayed visibility into machine health, abnormalities, and maintenance handoffs.',
    engineeringApproach:
      'Built an in-process SimulationController feeding SQLAlchemy persistence and live WebSocket streams into role-scoped 3D twin, operator, and analytics routes.',
    architectureNodes: [
      {
        layer: 'Web Views',
        detail: 'TypeScript + React (/digital-twin, /operator, /analytics, /qr/:qrToken)',
      },
      {
        layer: 'Realtime Stream',
        detail: 'WebSockets (/ws/digital-twin) & REST (/api/dt/*, /api/ps032/*)',
      },
      {
        layer: 'Core Backend',
        detail: 'Python FastAPI, SQLAlchemy, SimulationController, ReportLab PDF export',
      },
    ],
    functionality: [
      'Live telemetry ingestion and 3D factory state visualization',
      'Role-based operator & supervisor machine-shift assignments',
      'Printable QR Machine Passports & automated 3-stage handover PDFs',
    ],
    demoUrl: 'https://digital-twin-handover-project.onrender.com/',
    githubUrl: 'https://github.com/tarunv307/Digital-twin-handover-project',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'Digital-twin-handover-project',
    stack: ['TypeScript', 'React', 'FastAPI', 'SQLAlchemy', 'WebSockets', 'ReportLab'],
    category: 'Industrial Digital Twin',
  },
  {
    id: 'tarunsfxo-lms',
    number: '05',
    ticketTitle: 'TARUNSFXO LMS',
    title: 'TarunsFXO LMS',
    tagline: 'Full-Stack Learning Management & Coding Practice Platform',
    ticketRows: ['FLASK + REACT', 'CODING PRACTICE', 'RENDER DEPLOYMENT'],
    descKey: '// tarunsfxo lms',
    descText:
      '— a full-stack Learning Management System with courses, XP/streaks, multi-language coding practice, certificate generation, and Redis/RQ + n8n automation.',
    description:
      'Full-stack Learning Management System built with Flask, SQLAlchemy, and React + Vite featuring courses, gamified progress, multi-language coding practice, and admin workflows.',
    problemSolved:
      'Learners often juggle separate video course portals, external coding sandboxes, and manual certificate workflows without unified progress tracking.',
    engineeringApproach:
      'Combined a React + Vite workspace with a Flask + SQLAlchemy API, Redis/RQ background queues, and n8n workflow automation for certificates and coding practice.',
    architectureNodes: [
      {
        layer: 'Frontend',
        detail: 'React + Vite workspace with courses, XP, streaks, badges, and leaderboard',
      },
      {
        layer: 'Backend API',
        detail: 'Flask, SQLAlchemy, certificate generation, and admin dashboard',
      },
      {
        layer: 'Automation',
        detail: 'Redis/RQ background task queue & n8n workflow integration',
      },
    ],
    functionality: [
      'Multi-language coding practice (Python, C, C++, Java, JavaScript)',
      'Course progress tracking, XP, streaks, badges, and leaderboard',
      'Automated certificate generation and admin management dashboard',
    ],
    demoUrl: 'https://tarunsfxo-lms.onrender.com/login',
    githubUrl: 'https://github.com/tarunsfxo/tarunsfxo_LMS',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'tarunsfxo_LMS',
    stack: ['React', 'Vite', 'Flask', 'SQLAlchemy', 'Redis / RQ', 'n8n'],
    category: 'EdTech Platform',
  },
  {
    id: 'embedded-iot',
    number: '06',
    ticketTitle: 'EMBEDDED & IOT',
    title: 'ESP32 AQM & RoadSoS Edge Systems',
    tagline: 'Firmware, BLE Telemetry & Sensor-Fusion Safety',
    ticketRows: ['ESP32 FIRMWARE', 'BLE + I2C + WOKWI', 'OFFLINE EDGE SYNC'],
    descKey: '// embedded & iot',
    descText:
      '— register-level ESP32 Air Quality Monitor firmware with 128-bit BLE GATT and sensor-fusion RoadSoS emergency detection with offline SQLite sync.',
    description:
      'Hardware and edge engineering across ESP32 Air Quality Monitor (AQM-Tarun) firmware and the RoadSoS sensor-fusion accident detection platform (CoERS / RBG Labs / IIT Madras).',
    problemSolved:
      'Edge sensing devices must filter noisy I2C readings deterministically over low-power BLE, while safety responders need accident detection that operates even offline.',
    engineeringApproach:
      'Implemented register-level I2C acquisition with a 5-sample moving average filter and non-blocking Serial CLI on ESP32, plus offline-first SQLite + Haversine dispatch in RoadSoS.',
    architectureNodes: [
      {
        layer: 'Firmware & Edge',
        detail: 'ESP32 Arduino C++, direct I2C registers, 5-sample filter, 128-bit BLE GATT, Wokwi',
      },
      {
        layer: 'Mobile Companion',
        detail: 'Flutter cross-platform mobile apps (AQM-TARUN & RoadSoS)',
      },
      {
        layer: 'Edge Backend',
        detail: 'Python FastAPI (detection.py, location.py), offline SQLite + Supabase sync',
      },
    ],
    functionality: [
      'Live Wokwi ESP32 simulation & nRF Connect BLE GATT telemetry streaming',
      'Non-blocking Serial CLI for sampling interval and filtered sensor readout',
      'Sensor-fusion accident detection with offline Haversine nearest-service routing',
    ],
    demoUrl: 'https://wokwi.com/projects/479288353769854977',
    githubUrl: 'https://github.com/tarunv307/esp32-air-sensor-aqm',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'esp32-air-sensor-aqm',
    stack: ['ESP32', 'Embedded C++', 'BLE GATT', 'I2C', 'Flutter', 'FastAPI', 'SQLite'],
    category: 'Embedded & IoT Systems',
  },
  {
    id: 'mitra',
    number: '07',
    ticketTitle: 'MITRA',
    title: 'Mitra — Grocery ERP & Voice AI',
    tagline: 'Bilingual Retail Store POS, OCR Billing & Tamil/English Voice ERP',
    ticketRows: ['25 ERP MODULES', 'SARVAM VOICE AI', 'RENDER DEPLOYMENT'],
    descKey: '// mitra',
    descText:
      '— a 25-module retail store ERP & POS featuring Sarvam AI multilingual voice assistance, OCR supplier bill import, and English/Tamil bilingual UI.',
    description:
      'Production-ready Grocery Store Management ERP & POS built with FastAPI, PostgreSQL (Supabase), React + TypeScript, and Sarvam AI voice capabilities.',
    problemSolved:
      'Local retail stores struggle with fragmented billing, manual supplier bill entry, credit ledgers, expiry tracking, and English-only ERP tools.',
    engineeringApproach:
      'Built a bilingual (English & Tamil via i18next) 25-module ERP combining pytesseract + pdfplumber OCR bill import with a Confirm-Before-Write Voice AI assistant.',
    architectureNodes: [
      {
        layer: 'Frontend',
        detail: 'React, TypeScript, Vite, Tailwind CSS, i18next (English & Tamil)',
      },
      {
        layer: 'Backend API',
        detail: 'FastAPI, pytesseract + pdfplumber OCR bill extraction, PDF invoices',
      },
      {
        layer: 'AI & Data',
        detail: 'PostgreSQL (Supabase), Sarvam AI (saaras:v4 STT + bulbul:v3 TTS), Docker',
      },
    ],
    functionality: [
      '25 retail ERP modules including POS billing, inventory, udhaar ledger & expiry tracking',
      'Vani Voice AI assistant with Tamil/Hindi/English recognition and Confirm-Before-Write',
      'Automated supplier invoice OCR import from images and PDFs',
    ],
    demoUrl: 'https://grocery-yasd.onrender.com/',
    githubUrl: 'https://github.com/tarunv307/grocery',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'grocery',
    stack: [
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
      'Sarvam AI',
      'i18next',
    ],
    category: 'Voice AI & Retail ERP',
  },
  {
    id: 'be-happy-entertainment',
    number: '08',
    ticketTitle: 'BE HAPPY OTT',
    title: 'Be Happy Entertainment',
    tagline: 'Cinematic OTT Streaming & Production Showcase Platform',
    ticketRows: ['OTT STREAMING', 'REACT + SUPABASE', 'VERCEL DEPLOYMENT'],
    descKey: '// be happy entertainment',
    descText:
      '— an official cinematic OTT streaming platform showcasing feature films, short films, live concerts, and verified production credits.',
    description:
      'Official cinematic entertainment streaming platform and production showcase for Be Happy Entertainment featuring original video playback and verified production credits.',
    problemSolved:
      'Independent production banners lack a dedicated, branded streaming hub to present feature films, short films, and concerts without platform clutter.',
    engineeringApproach:
      'Built a responsive dark-gold cinematic OTT web app with React Router, React Hook Form + Zod schema validation, and Supabase integration.',
    architectureNodes: [
      {
        layer: 'Frontend',
        detail: 'React, TypeScript, Vite, Tailwind CSS, React Router',
      },
      {
        layer: 'Validation',
        detail: 'React Hook Form + Zod typed request/form validation',
      },
      {
        layer: 'Backend & Edge',
        detail: 'Supabase (@supabase/supabase-js), Vercel static & edge delivery',
      },
    ],
    functionality: [
      'Original video playback and curated film, short film & concert collections',
      'Verified production credits and official creator links',
      'Responsive OTT catalog and media navigation across desktop & mobile',
    ],
    demoUrl: 'https://be-happy-entertainment.vercel.app/',
    githubUrl: 'https://github.com/tarunv307/Be-Happy-Entertainment',
    githubLabel: 'GitHub Repository',
    isGithubProfileFallback: false,
    repoName: 'Be-Happy-Entertainment',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Supabase',
      'Zod',
    ],
    category: 'Cinematic OTT Platform',
  },
];

export const EXCLUDED_FEATURED_REPOS = new Set<string>([
  'engi-ai',
  'zenvio-fxo',
  'cardiosense-ai',
  'digital-twin-handover-project',
  'tarunsfxo_lms',
  'esp32-air-sensor-aqm',
  'grocery',
  'be-happy-entertainment',
]);

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'fullstack',
    category: 'Full Stack Development',
    roleSummary: 'End-to-end web applications, typed APIs, real-time sockets, and client-side tooling',
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'FastAPI',
      'Flask',
      'Node.js',
    ],
    verifiedProjects: ['EngiAI 3.0', 'Zenvio FXO', 'Digital Twin', 'TarunsFXO LMS'],
  },
  {
    id: 'ai-ds',
    category: 'AI & Data Science',
    roleSummary: 'RAG retrieval pipelines, vector search, signal quality screening, and applied ML',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'RAG',
      'Computer Vision',
    ],
    verifiedProjects: ['EngiAI 3.0 (pgvector + OpenAI)', 'CardioSense AI (ECG DSP + SQI)', 'Vizhi (SIH26228)'],
  },
  {
    id: 'cloud',
    category: 'Cloud Computing',
    roleSummary: 'Containerized deployments, serverless edge hosting, managed Postgres, and cloud services',
    items: ['AWS', 'Cloud Computing', 'Docker', 'Supabase', 'Vercel / Render'],
    verifiedProjects: ['AWS Cloud Foundation', 'CodeAlpha Cloud Computing', 'EngiAI Docker Compose'],
  },
  {
    id: 'embedded',
    category: 'Embedded Systems',
    roleSummary: 'Microcontroller firmware, direct register-level I2C drivers, and non-blocking Serial CLIs',
    items: ['ESP32', 'Embedded Systems', 'I2C', 'Serial CLI'],
    verifiedProjects: ['ESP32 Air Quality Monitor (AQM-Tarun)', 'Thisai / Triforge (SIH26098)'],
  },
  {
    id: 'iot',
    category: 'IoT',
    roleSummary: 'BLE GATT telemetry, sensor networks, and offline-to-cloud field synchronization',
    items: ['IoT', 'BLE GATT', 'Wokwi Simulation', 'WebSockets'],
    verifiedProjects: ['ESP32 AQM', 'RoadSoS Accident Detection', 'Digital Twin Telemetry'],
  },
  {
    id: 'edge-ai',
    category: 'Hardware & Edge AI',
    roleSummary: 'On-device signal filtering, sensor fusion, and hybrid edge-to-cloud architectures',
    items: ['Edge AI', 'Sensor Fusion', 'Moving-Average Filtering', 'Hardware Prototyping'],
    verifiedProjects: ['RoadSoS (CoERS / IIT Madras)', 'DhruveX OsteoGuard (SIH26004)', 'MineGuard AI (SIH26025)'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hackathons-participated',
    title: '7 Hackathons Participated',
    detail: 'Hands-on engineering builds across AI, full-stack, and hardware tracks',
    tag: 'Hackathons',
  },
  {
    id: 'hackathon-wins',
    title: '4 Hackathon Wins',
    detail: 'Awarded engineering sprints and innovation challenges',
    tag: 'Wins',
  },
  {
    id: 'ide-bootcamp',
    title: '1 IDE Boot Camp',
    detail: 'Completed Innovation, Design, and Entrepreneurship boot camp',
    tag: 'Boot Camp',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Foundation Certificate and Badge',
    detail: 'Verified AWS Cloud Foundation credential',
    tag: 'AWS Certification',
  },
  {
    id: 'codealpha-lor',
    title: 'CodeAlpha Cloud Computing Letter of Recommendation',
    detail: 'Issued for cloud computing internship performance',
    tag: 'Recognition',
  },
];

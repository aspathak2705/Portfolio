export const CONTACT = {
  email: 'atharvapathak2705@gmail.com',
  phone: '+91 7972615744',
  githubUser: 'aspathak2705',
  github: 'https://github.com/aspathak2705',
  linkedin: 'https://www.linkedin.com/in/atharva-pathak-38b63b22b',
  resume: '/Atharva_Pathak_Resume.pdf',
};

export const PROJECTS = [
  { t: 'AutoHR', repo: 'KoneAutoHR-Demo', tags: ['LLMs', 'RAG', 'LangGraph', 'FastAPI'], g: 'linear-gradient(135deg,#1d6b4f,#27348b)',
    d: 'Autonomous enterprise HR induction platform. LLM-powered workflows, RAG, FastAPI and Microsoft Teams automation run onboarding end to end: AI voice narration, presentation sync, participant monitoring and report generation. Built with NVIDIA NIM, LangGraph and Playwright. Jul 2026 – Present.' },
  { t: 'MeraVyapar AI', repo: 'MeraVyapar-AI', tags: ['LLMs', 'RAG', 'FastAPI', 'PostgreSQL'], g: 'linear-gradient(135deg,#fcbf0c,#e8553b)',
    d: 'A financial autopilot for merchants to track and reconcile transactions across multiple evidence sources, using a 5-stage pipeline: ingestion, parsing, normalization, reconciliation and market intelligence. Oct 2026 – Present.' },
  { t: 'BhoomiSakha', repo: 'BhommiFlow', tags: ['GraphRAG', 'LangGraph', 'FastAPI', 'AI'], g: 'linear-gradient(135deg,#6b3fa0,#e8368f)',
    d: 'Predictive land acquisition intelligence. AI-driven causal analysis finds evidence-backed delays and bottlenecks through a 6-stage pipeline: Case, Evidence, Parcel, Timeline, Graph, Prediction, built on GraphRAG and LangGraph. Aug 2026 – Oct 2026.' },
];

export const DATA = {
  stats: [{ n: 3, l: 'Case files' }, { n: 3, l: 'Internships' }, { n: 9, l: 'CGPA' }],
  skills: [
    { t: 'Languages & Tools', c: '#fcbf0c', i: ['Python', 'Git', 'Linux', 'SQL'] },
    { t: 'AI & Machine Learning', c: '#e8368f', i: ['PyTorch', 'Transformers', 'Hugging Face', 'LLMs', 'RAG', 'Agentic AI'] },
    { t: 'AI Frameworks', c: '#8fb6ff', i: ['LangChain', 'LangGraph', 'Multi-Agent Systems'] },
    { t: 'Retrieval & Data', c: '#7fd9ae', i: ['ChromaDB', 'PostgreSQL', 'Semantic Search', 'Vector Retrieval', 'Hybrid Search'] },
    { t: 'Backend & Deployment', c: '#f6d3ae', i: ['FastAPI', 'REST APIs', 'Playwright', 'Docker', 'Backend System Design'] },
  ],
  work: [
    { r: 'AI Intern', o: 'KONE Elevator India Pvt. Ltd · Mumbai · Jul 2026 – Present', st: 'Current',
      b: ['Developing AutoHR, an enterprise AI platform using LLMs, RAG, FastAPI, Playwright, Microsoft Teams automation and workflow orchestration.', 'Automates HR induction and employee onboarding.'] },
    { r: 'Machine Learning Intern', o: 'Suvidha Foundation (Suvidha Mahila Mandal) · Mumbai · Jan 2025 – Feb 2025',
      b: ['Structured multi-source news datasets and metadata pipelines for NLP analytics workflows.'] },
    { r: 'Data Science Intern', o: 'Exposys Data Labs · Mumbai · Aug 2024 – Sep 2024',
      b: ['Built a diabetes prediction model with Random Forest on healthcare datasets.', 'Applied LIME for model interpretability and feature-level explanations.'] },
  ],
  edu: [
    { r: 'B.Tech, Computer Science', o: 'Bharati Vidyapeeth Deemed University · Navi Mumbai · Aug 2024 – Present', b: ['CGPA 9, First Class with Distinction.'] },
    { r: 'High School Diploma, Computer Science', o: 'MSBTE · Jalgaon · May 2021 – Jun 2024', b: ['83.43%, First Class with Distinction.'] },
  ],
  certs: [
    { r: 'LangChain for LLM Application Development', o: 'DeepLearning.AI' },
    { r: 'Introduction to Large Language Models', o: 'Google Cloud / Udacity' },
    { r: 'ChatGPT Prompt Engineering for Developers', o: 'DeepLearning.AI' },
  ],
};

export const SOUNDTRACK = [
  { id: 't1', title: 'Kabira', artist: 'Yeh Jawaani Hai Deewani', spotifyId: '30NvhkdlOMQzFz92Q20Qf6', src: '/assets/audio/track1.mp3', cover: '/assets/covers/yjhd.jpg', color: '#fcbf0c', notes: [261.63, 329.63, 392.0, 493.88] },
  { id: 't2', title: 'Laal Ishq', artist: 'Goliyon Ki Raasleela Ram-Leela', spotifyId: '4HQ5wIx5RogdwLE6kiJ3d9', src: '/assets/audio/track2.mp3', cover: '/assets/covers/bajirao.jpg', color: '#e8368f', notes: [293.66, 349.23, 440.0, 523.25] },
  { id: 't3', title: 'Kalank Title Track', artist: 'Kalank · Arijit Singh', spotifyId: '3vGCHx20k2g4zE7AbG5q88', src: '/assets/audio/track3.mp3', cover: '/assets/covers/kalank.jpg', color: '#27348b', notes: [220.0, 261.63, 329.63, 392.0] },
  { id: 't4', title: 'Safarnama', artist: 'Tamasha · Lucky Ali', spotifyId: '6w458kA8WOAIZr1ublxnK9', src: '/assets/audio/track4.mp3', cover: '/assets/covers/raanjhanaa.jpg', color: '#1d6b4f', notes: [246.94, 293.66, 369.99, 440.0] },
];

export const RADIO_STATIONS = [
  { id: 'coding', label: 'My Playlist', freq: '92.4', spotifyId: '4K2QfzsfAa1YXlZhIyVsms', query: 'utm_source=generator&si=74f735357c9046d5' },
  { id: 'lofi', label: 'Lo-Fi Beats', freq: '98.8', spotifyId: '37i9dQZF1DWWQRwui0ExPn', query: 'utm_source=generator' },
  { id: 'indie', label: 'Hindi Indie', freq: '104.6', spotifyId: '37i9dQZF1DX5q67ZpWyRrZ', query: 'utm_source=generator' },
];

export const LINKEDIN_DATA = {
  name: 'Atharva Pathak',
  headline: 'AI Intern @ KONE Elevator India · LLMs, RAG, LangGraph & FastAPI',
  location: 'Mumbai, Maharashtra, India',
  school: 'Bharati Vidyapeeth Deemed University · B.Tech CS (CGPA 9.0)',
  badge: 'Open to AI / ML & Backend Roles',
  highlights: [
    { tag: 'Enterprise AI', title: 'Building AutoHR — autonomous HR induction with RAG, LangGraph & NVIDIA NIM' },
    { tag: 'Fintech AI', title: 'MeraVyapar AI — 5-stage merchant transaction reconciliation autopilot' },
    { tag: 'GraphRAG', title: 'BhoomiSakha — predictive land acquisition intelligence on LangGraph' },
  ],
};

export const FOLDS = [
  { cls: 'r', sheet: 'Case files', stamp: 'PR', tagImg: '/assets/tag-project.png', label: 'Projects', sub: '03 case files', aria: 'Open the Projects file',
    shot: '03', sh: 'linear-gradient(135deg,#fcbf0c,#e8553b)', title: 'Projects',
    desc: 'Three case files: enterprise HR automation, a merchant financial autopilot and land-acquisition intelligence with GraphRAG.', href: '#work', go: 'View Projects' },
  { cls: 'y', sheet: 'Stack', stamp: 'SK', tagImg: '/assets/tag-skill.png', label: 'Skills', sub: 'stack & tools', aria: 'Open the Skills file',
    icons: ['Python', 'SQL', 'Git', 'GitHub'], title: 'Skills',
    desc: 'LLMs, RAG and agentic AI on a Python and FastAPI backbone, with vector search and Docker for shipping.', href: '#skills', go: 'View Skills' },
  { cls: 'y', sheet: 'Timeline', stamp: 'XP', tagImg: '/assets/tag-experience.png', label: 'Experience', aria: 'Open the Experience file',
    shot: 'XP', sh: 'linear-gradient(135deg,#27348b,#2aa5c9)', title: 'Experience',
    desc: 'Internships in enterprise AI at KONE, NLP data pipelines and healthcare machine learning.', href: '#history', go: 'View Experience' },
];

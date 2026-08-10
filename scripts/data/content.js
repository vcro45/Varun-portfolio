export const experience = [
  {
  role: 'Product Lead & Lead Engineer',
  org: 'Zeduno',
  timeframe: 'Remote · June 2026 – Present',
  summary: `
    <ul style="list-style-type: none; padding-left: 0;">
      <li style="margin-bottom: 8px;"><b>> Shipped the full product surface:</b> Built the entire user-facing platform in Next.js, React, and TypeScript — recruiter workspace, candidate pipeline, and live interview interface — from first screen to production pilot.</li>
      <li style="margin-bottom: 8px;"><b>> Chose determinism over the model:</b> Kept candidate ranking a weighted scoring engine written in code rather than LLM inference, so every result is reproducible and auditable. The model narrates the ranking; it never produces it.</li>
      <li style="margin-bottom: 8px;"><b>> Architected Zed, the sourcing agent:</b> A LangGraph ReAct agent running on Claude Haiku 4.5 with 8 tools over MongoDB — searching candidates, checking pipeline status, pulling interview schedules and reports. Deliberately advisor-only: it recommends, the recruiter decides.</li>
      <li style="margin-bottom: 8px;"><b>> Directed Zuno, the live interview assistant:</b> Real-time transcription and follow-up question suggestions during interviews, with post-call reports where every claim traces back to the moment it was said.</li>
      <li><b>> Owned product and technical direction:</b> live with 3 client firms and 40+ recruiters, with 100K+ candidate profiles sourced and scored ahead of a pre-seed raise.</li>
    </ul>
  `,
  stack: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'LangGraph', 'LangChain', 'Claude API', 'Tailwind'],
},
{
  role: 'Co-Founder & Lead Engineer',
  org: 'Lurnigo (EdTech Startup)',
  timeframe: 'Bay Area / Remote · June 2023 – June 2026',
  summary: `
    <ul style="list-style-type: none; padding-left: 0;">
      <li style="margin-bottom: 8px;"><b>> Scaled to 3,000+ paid students:</b> Grew an admissions platform from zero to paying students across the USA and Australia, leading engineering and product decisions from inception through commercialization.</li>
      <li style="margin-bottom: 8px;"><b>> Built the Probability Engine:</b> A React/Node.js system that ingests a student's profile — GPA, test scores, activities, essays — and computes real-time acceptance likelihood. It was the platform's core differentiator and the reason most students stayed.</li>
      <li style="margin-bottom: 8px;"><b>> Automated the ops layer:</b> Wired the mentor payment pipeline from Notion straight through to Stripe, removing manual processing entirely and letting the platform scale to an 8-person team without adding admin headcount.</li>
      <li><b>> Owned the roadmap:</b> Set feature sequencing across test prep, counsellor matching, and university discovery based on how students actually used the product.</li>
    </ul>
  `,
  stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Notion API', 'GitHub Actions'],
},
{
  role: 'Software Engineering Intern',
  org: 'Leap AI',
  timeframe: 'Santa Clara · Summer 2025',
  summary: `
    <ul style="list-style-type: none; padding-left: 0;">
      <li style="margin-bottom: 8px;"><b>> Led a 6-person intern team:</b> Designed, built, and shipped a full-stack AI chatbot across Web, Android, and iOS in 4 weeks — from schema design to a fully demoed, documented product.</li>
      <li style="margin-bottom: 8px;"><b>> Built the backend:</b> FastAPI and PostgreSQL handling chat history persistence and session management, with OpenAI GPT-4 for context-aware responses and Redis caching to cut latency on repeat queries.</li>
      <li style="margin-bottom: 8px;"><b>> Streamed responses in real time:</b> Architected Server-Sent Events on the web client so AI replies arrive token-by-token instead of landing all at once after a wait.</li>
      <li><b>> Shipped the iOS client:</b> Built the native SwiftUI app consuming the same REST API as the web and Android clients.</li>
    </ul>
  `,
  stack: ['FastAPI', 'PostgreSQL', 'Redis', 'React', 'SwiftUI', 'OpenAI API', 'SSE'],
},
];

export const projects = [
  {
    name: 'MockMate',
    // We combine Category <br> Description just like the old code
    blurb:
      'AI + Realtime Systems<br>A voice-first interview coach that simulates a real recruiter. Built using OpenAI’s Realtime API and WebSockets for sub-200ms bi-directional audio streaming.',
    // We use 'highlight' (String) instead of 'stack' (Array)
    highlight: 'React · OpenAI Realtime API · WebSockets · Node.js',
    metrics: [{ label: 'latency', value: '<200ms', pct: 92 }],
    session: [
      { t: 'cmd', text: './mockmate --role "SWE Intern" --voice recruiter' },
      { t: 'muted', text: 'establishing WebSocket ··· connected (43ms)' },
      { t: 'ok', text: '● mic live — realtime session started' },
      { t: 'out', text: 'recruiter▸ "Walk me through a project you shipped."' },
      { t: 'out', text: 'you▸ "I built a probability engine that…"' },
      { t: 'muted', text: 'audio→text→audio round-trip: 187ms' },
      { t: 'out', text: 'recruiter▸ "What would you improve about it?"' },
      { t: 'ok', text: 'feedback: strong STAR structure · pace +12% fast' },
    ],
    docs: {
      why: 'Real interview practice is expensive, awkward to schedule, and impossible to repeat on demand. Text-based prep tools miss the thing that actually trips people up — speaking under pressure. MockMate makes rehearsal feel like the real thing.',
      thought: 'The design constraint was latency: past ~200ms of silence, conversation stops feeling natural. That single number drove every architecture decision — OpenAI\u2019s Realtime API over a traditional STT→LLM→TTS chain, WebSockets over polling, and streaming audio in both directions.',
      how: 'A React client streams mic audio over a WebSocket to a Node.js relay, which holds the bi-directional Realtime API session. The recruiter persona asks follow-ups, handles interruptions (barge-in), and scores each answer for structure and pacing at session end.',
    },
  },
  {
    name: 'Authentication Platform',
    blurb:
      'Cybersecurity + Systems<br>A high-throughput identity microservice protecting AI endpoints. Engineered with Redis caching, JWT rotation, and RBAC to handle 1,000+ concurrent requests.',
    highlight: 'FastAPI · Redis · PostgreSQL · Docker · JWT · OWASP',
    metrics: [{ label: 'throughput', value: '1,000+ concurrent', pct: 85 }],
    session: [
      { t: 'cmd', text: 'docker compose up auth-service' },
      { t: 'muted', text: 'redis cache warm · postgres pool ready' },
      { t: 'ok', text: '● listening :8000 — RBAC enforced' },
      { t: 'out', text: 'POST /v1/token      201   12ms   jwt rotated' },
      { t: 'out', text: 'GET  /v1/verify     200    3ms   cache hit' },
      { t: 'err', text: 'POST /v1/token      429   rate-limited (token bucket)' },
      { t: 'out', text: 'GET  /v1/verify     200    2ms   cache hit' },
      { t: 'ok', text: 'load: 1,014 concurrent · p99 41ms' },
    ],
    docs: {
      why: 'AI endpoints are expensive and publicly reachable — a leaked key or an unthrottled client can burn real money in minutes. I wanted to build the protection layer properly instead of bolting middleware onto one app.',
      thought: 'Auth is treated as its own microservice with an OWASP-first posture: short-lived rotating JWTs instead of long-lived tokens, role-based access control at the route level, and rate limiting as a first-class feature (Redis token bucket) rather than an afterthought. If it isn\u2019t measured under load, it isn\u2019t done — hence the 1,000+ concurrent benchmark.',
      how: 'FastAPI service fronting PostgreSQL for identity and Redis for token state + rate counters, shipped as Docker containers. Verification hits are cache-served in ~3ms; abusive clients get 429s from the token bucket before they ever reach an AI key.',
    },
  },
  {
    name: 'Fake News Classifier',
    blurb:
      'NLP Research + ML<br>An end-to-end misinformation detection pipeline. Trained on 44k articles using DistilBERT transformers vs. TF-IDF baselines to achieve 98.8% accuracy.',
    highlight: 'Python · PyTorch · HuggingFace · Scikit-learn · Pandas',
    metrics: [
      { label: 'accuracy', value: '98.8%', pct: 98.8 },
      { label: 'corpus', value: '44k articles', pct: 66 },
    ],
    session: [
      { t: 'cmd', text: 'python classify.py --model distilbert' },
      { t: 'muted', text: 'loading checkpoint ··· 44k-article corpus' },
      { t: 'ok', text: '● model ready (f1 0.988)' },
      { t: 'out', text: '"Scientists publish new study…"   → REAL  0.97' },
      { t: 'err', text: '"Miracle cure they banned…"       → FAKE  0.99' },
      { t: 'out', text: '"City council approves budget…"   → REAL  0.94' },
      { t: 'muted', text: 'baseline tf-idf: 0.912 · distilbert: 0.988 ✓' },
    ],
    docs: {
      why: 'Misinformation spreads faster than manual fact-checking can keep up. I wanted to know — with numbers, not vibes — how much modern transformers actually improve detection over classical NLP.',
      thought: 'The point was the comparison, not just the score: the same 44k-article corpus, the same splits, DistilBERT fine-tuning vs a TF-IDF + classical-ML baseline. Keeping the baseline honest makes the 0.912 → 0.988 gap a real finding instead of a leaderboard number.',
      how: 'An end-to-end pipeline — scraping/cleaning with Pandas, tokenization, HuggingFace fine-tuning in PyTorch, and a Scikit-learn baseline track — evaluated on held-out data for the 98.8% final accuracy.',
    },
  },
  {
    name: 'AggieClaim',
    blurb:
      'Computer Vision + Full-Stack<br>An intelligent lost-and-found matching engine. Matches "lost" items with "found" posts by analyzing semantic text embeddings and image similarity.',
    highlight: 'React · FastAPI · OpenCV · Vector Search · PostgreSQL',
    session: [
      { t: 'cmd', text: './aggieclaim match --new-post lost_backpack.json' },
      { t: 'muted', text: 'embedding text ··· extracting image features ···' },
      { t: 'out', text: 'candidate #241  "black jansport"    sim 0.91' },
      { t: 'out', text: 'candidate #198  "grey backpack"     sim 0.64' },
      { t: 'ok', text: '● match found → notifying owner (score 0.91)' },
      { t: 'muted', text: 'query time 28ms · vector index warm' },
    ],
    docs: {
      why: 'Campus lost-and-found is scattered across GroupMe threads, front desks, and flyers — items go unclaimed because \u201clost\u201d and \u201cfound\u201d posts never meet. AggieClaim closes that loop automatically.',
      thought: 'Keyword matching fails here: people describe the same backpack differently (\u201cblack Jansport\u201d vs \u201cdark school bag\u201d). Matching had to be semantic — text embeddings plus image similarity — so descriptions match on meaning, and a photo can vouch when words don\u2019t.',
      how: 'React front-end over a FastAPI service; new posts are embedded (text) and feature-extracted (OpenCV), then ranked against the opposite pool via vector search in PostgreSQL. High-confidence matches trigger owner notifications.',
    },
  },
  {
    name: 'Portfolio Website',
    blurb:
      'Creative Engineering<br>A cinematic, terminal-themed developer experience. Hand-built with zero frameworks — vanilla JS, a canvas matrix-rain background, a Web Audio ambient engine, and custom GSAP motion design.',
    highlight: 'HTML · CSS · Vanilla JS · GSAP · Web Audio API',
    session: [
      { t: 'cmd', text: './init_varun.exe --theme terminal' },
      { t: 'muted', text: 'boot sequence ··· matrix rain @ 20fps (rAF)' },
      { t: 'ok', text: '● zero frameworks · 100% vanilla JS' },
      { t: 'out', text: 'gsap: scroll timelines armed' },
      { t: 'out', text: 'web audio: ambient engine standby' },
      { t: 'muted', text: 'you are looking at it right now.' },
    ],
    docs: {
      why: 'Most developer portfolios are the same template with different names. This one is meant to be evidence of craft — if the site itself isn\u2019t interesting to inspect, why would the projects be?',
      thought: 'The terminal isn\u2019t decoration — it\u2019s the navigation model: a boot sequence, a working command line (try Ctrl+K), git-log experience, live project demos. Zero frameworks was a deliberate constraint to keep every effect hand-built and understood.',
      how: 'Vanilla JS modules, a canvas matrix rain (rAF, DPR-aware), GSAP scroll choreography, a Web Audio ambient engine, and CSS-variable-driven 3D tilt — all respecting prefers-reduced-motion.',
    },
  },
];
export const techStack = {
  Languages: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'C++', 'SQL', 'Swift'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'SwiftUI'],
  Backend: ['Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'Socket.IO', 'SSE'],
  'AI/ML': ['PyTorch', 'LangChain', 'LangGraph', 'OpenAI API', 'Claude API', 'HuggingFace', 'Scikit-learn', 'NLP'],
  DevOps: ['Docker', 'GitHub Actions', 'CI/CD', 'Vercel', 'Neon', 'Linux'],
  Security: ['JWT / OAuth 2.0', 'NextAuth', 'RBAC', 'OWASP Security'],
  Tooling: ['Claude Code', 'Cursor', 'Claude Design', 'Figma', 'Git'],
};

export const quickFacts = [
  'Currently: Junior CS @ UC Davis (Class of 2027).',
  'Focus: Real-time systems, applied AI, full-stack product.',
  'Learning: Distributed systems & system design.',
  'Availability: New grad SWE roles — 2027.',
];

export const heroStats = [
  { value: '0 → 1', label: 'Product Architect' },
  { value: 'n+1', label: 'Iterations' },
  { value: '∞', label: 'Curiosity' },
];

export const contactLinks = [
  { label: 'Resume', href: '/resume', newTab: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/varunc4545' },
  { label: 'Email', href: 'mailto:cvarun4545@gmail.com' },
];

// Set to your GitHub username to light up the contribution graph in #about.
// Leave '' to keep the panel hidden.
export const githubUsername = '';

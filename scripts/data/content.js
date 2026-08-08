export const experience = [
  {
    role: 'Co-Founder & Head of Engineering',
    org: 'Lurnigo (EdTech Startup)',
    timeframe: 'Bay Area · July 2023 - Present',
    summary: `
      <ul style="list-style-type: none; padding-left: 0;">
        <li style="margin-bottom: 8px;"><b>> Engineered the "Probability Engine":</b> Architected a predictive acceptance model using Python and Pandas that ingested student activity logs and scores to calculate real-time admission probabilities with 85%+ accuracy.</li>
        <li style="margin-bottom: 8px;"><b>> Scaled Team Operations:</b> Orchestrated the product lifecycle for a 20-person cross-functional team, establishing CI/CD pipelines (GitHub Actions) that accelerated feature deployment frequency by 40%.</li>
        <li style="margin-bottom: 8px;"><b>> Monetization Infrastructure:</b> Built a custom content delivery system integrating Stripe for payments and the Notion API for dynamic "pay-as-you-go" learning tracks.</li>
        <li><b>> Data-Driven Iteration:</b> Implemented granular analytics to track student progress, using insights to refine the curriculum and increase user retention by ~25% MoM.</li>
      </ul>
    `,
    stack: ['React', 'Node.js', 'Python', 'Pandas', 'PostgreSQL', 'GitHub Actions', 'Stripe'],
  },
  {
    role: 'Software Engineering Intern',
    org: 'SpanIdea Systems',
    timeframe: 'Santa Clara · Summer 2025',
    summary: `
      <ul style="list-style-type: none; padding-left: 0;">
        <li style="margin-bottom: 8px;"><b>> Unified Cross-Platform Architecture:</b> Designed a "Write Once, Logic Everywhere" backend using FastAPI that served a unified API to Web (React), Android (Kotlin), and iOS (SwiftUI) clients.</li>
        <li style="margin-bottom: 8px;"><b>> Real-Time Token Streaming:</b> Solved LLM latency issues by implementing Server-Sent Events (SSE) instead of polling, allowing AI responses to stream character-by-character (<200ms latency).</li>
        <li style="margin-bottom: 8px;"><b>> Resilient "Offline Mode":</b> Engineered a local caching system that queues user messages during outages and automatically synchronizes conflicts upon reconnection.</li>
        <li><b>> Production-Grade Reliability:</b> Implemented aggressive rate-limiting using Redis (token bucket) to protect OpenAI keys and designed automatic failover systems for high-traffic spikes.</li>
      </ul>
    `,
    stack: ['React', 'Kotlin', 'SwiftUI', 'FastAPI', 'Redis', 'Docker', 'SSE'],
  },
  {
    role: 'Web Developer',
    org: 'Matellio',
    timeframe: '2023',
    summary: `
      <ul style="list-style-type: none; padding-left: 0;">
        <li style="margin-bottom: 8px;"><b>> Performance Optimization:</b> Transformed a legacy site into a high-performance web app, achieving a perfect 100/100 Google Lighthouse score through image optimization (WebP) and aggressive caching.</li>
        <li style="margin-bottom: 8px;"><b>> Lead Generation Pipeline:</b> Integrated telemetry to track user behavior and redesigned the "Call to Action" flow, directly resulting in a 30% increase in inbound client inquiries.</li>
        <li style="margin-bottom: 8px;"><b>> Headless CMS Architecture:</b> Decoupled the frontend from content management, enabling non-technical staff to update the site instantly without code changes.</li>
        <li><b>> SEO & Accessibility:</b> Re-architected semantic HTML to meet WCAG 2.1 AA standards, significantly improving search rankings for local keywords.</li>
      </ul>
    `,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Headless CMS', 'Google Analytics', 'SEO'],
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
  Languages: ['Python', 'C++', 'Java', 'TypeScript', 'SQL', 'Bash'],
  Frontend: ['React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  Backend: ['FastAPI', 'Node.js', 'Redis', 'WebSockets', 'PostgreSQL', 'AWS'],
  'AI/ML': ['OpenAI Realtime API', 'HuggingFace', 'RAG Pipelines', 'PyTorch', 'LangChain'],
  Mobile: ['Kotlin', 'SwiftUI', 'React Native'],
  DevOps: ['Docker', 'GitHub Actions', 'Linux', 'CI/CD'],
  Security: ['JWT / OAuth', 'RBAC', 'OWASP Security', 'Rate Limiting'],
};

export const quickFacts = [
  'Currently: Junior CS @ UC Davis (Class of 2027).',
  'Focus: Real-time Systems, Distributed AI, & High-Frequency Engineering.',
  'Currently Learning: Advanced C++ memory management & System Design patterns.',
  'Availability: Summer 2026 SWE Internships.',
];

export const heroStats = [
  { value: '0 → 1', label: 'Product Architect' },
  { value: 'O(1)', label: 'Problem Solving' },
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

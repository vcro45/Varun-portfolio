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
    name: 'IPLAuction',
    blurb:
      'Real-Time Multiplayer<br>A live fantasy cricket auction you run with friends. Ten people join a room, take a franchise, and bid against each other in real time — one shared clock, one shared ledger, and a server that decides what actually happened.',
    highlight: 'Next.js · TypeScript · Node.js · Socket.IO · PostgreSQL · Drizzle ORM · Turborepo',
    metrics: [
      { label: 'concurrent bidders', value: '10 per room', pct: 80 },
      { label: 'state propagation', value: 'sub-100ms', pct: 92 },
    ],
    session: [
      { t: 'cmd', text: './auction --room MUM24 --set marquee' },
      { t: 'muted', text: 'socket.io ··· 10/10 franchises joined · host ready' },
      { t: 'ok', text: '● lot open — J. Bumrah (marquee) · base 2.00cr · 10s' },
      { t: 'out', text: 'CSK ▸ 2.20cr   accepted   purse 88.80cr · timer → 10s' },
      { t: 'out', text: 'MI  ▸ 2.40cr   accepted   purse 87.60cr · timer → 10s' },
      { t: 'err', text: 'RCB ▸ 2.45cr   rejected   below increment floor (2.60cr)' },
      { t: 'muted', text: 'GT disconnected ··· grace period armed, slot held' },
      { t: 'out', text: 'CSK ▸ 2.60cr   accepted   purse 88.40cr · timer → 10s' },
      { t: 'muted', text: 'GT reconnected ··· state replayed from checkpoint' },
      { t: 'ok', text: '● SOLD — J. Bumrah → CSK · 2.60cr · squad 1/25' },
    ],
    docs: {
      why: 'The IPL auction is the most fun night of the cricket calendar, and every group of friends wants to run their own. What they usually get is a spreadsheet and one person reading names out loud. The thing that makes the real auction good — the clock, the tension, watching someone overspend in real time — is exactly the thing a spreadsheet can’t do.',
      thought: 'Ten people, one clock, one purse ledger, all clicking at the same moment. The hard part was never the bidding — it was everything around it. Two bids landing in the same instant. A bid arriving as the timer expires. Someone’s tab closing mid-lot and coming back forty seconds later expecting the room to still be there. Any of those going wrong means two people see two different auctions, and the game is over. So the server became the only thing allowed to decide anything: clients send intent, the server resolves order, and everyone finds out together.',
      how: 'A serialized queue processes every bid one at a time, so concurrent bids and timer expirations can never interleave badly — each one is validated against purse, squad size, overseas caps, and increment rules before it counts. Timers run on absolute timestamps rather than countdowns, so a slow client and a fast one still agree on when the lot closes. Auction state lives in memory for speed with checkpoints written to PostgreSQL at every bid and lot result, which is what lets a dropped connection rejoin mid-lot and pick up exactly where the room is. On top of that: a broadcast-style three-column desktop layout that reorganizes into bottom-sheet drawers on mobile, live chat, and host controls to pause, skip, or end the auction.',
    },
  },
  {
    name: 'Pro Ro',
    blurb:
      'Full-Stack Platform<br>A UC Davis–only platform for the things students actually need — course and professor reviews, lost and found, and a campus board. Verified by university email, but nobody posts under their real name.',
    highlight: 'Next.js · TypeScript · PostgreSQL · Drizzle ORM · NextAuth · GitHub Actions · Neon',
    metrics: [
      { label: 'schema', value: '8+ related entities', pct: 80 },
      { label: 'status', value: 'V1 · test users', pct: 70 },
    ],
    session: [
      { t: 'cmd', text: 'POST /api/auth/callback/google' },
      { t: 'err', text: 'v.patel@gmail.com          403   domain not permitted' },
      { t: 'ok', text: 'v.patel@ucdavis.edu        200   verified · onboarding gate' },
      { t: 'muted', text: 'username check ··· case-insensitive unique index' },
      { t: 'err', text: 'claim "V.Patel"            409   taken (v.patel)' },
      { t: 'ok', text: 'claim "riverbend"          201   locked for 14 days' },
      { t: 'out', text: 'POST /reviews  ECS150 · Fa25   difficulty 4 · workload 5 · teaching 3' },
      { t: 'err', text: 'POST /reviews  ECS150 · Fa25   409   one review per offering' },
      { t: 'ok', text: '● posted as riverbend — real identity never leaves the session' },
    ],
    docs: {
      why: 'Everything a Davis student needs to know about a course lives somewhere it shouldn’t — a group chat that scrolls away, a review site with three ratings from 2019, a flyer on a corkboard. The information exists. It just never survives long enough or sits close enough together to be useful when you’re picking classes at 2am during pass one.',
      thought: 'The whole thing turns on one tension: honest reviews need anonymity, and anonymity invites abuse. Fully anonymous and it becomes a place people go to be cruel about professors. Real names attached and nobody tells you the truth about a hard grader. So identity got split in two — the university gates who gets in, and a public username carries everything you post. Your real name and email are verified once and then never surface anywhere a person can see. Usernames are unique case-insensitively, so nobody can impersonate you with different capitalization, and they lock for 14 days after a change so you can’t say something and immediately shed the name that said it. Accountable without being exposed.',
      how: 'Google OAuth restricted at the provider level to @ucdavis.edu, with a first-login onboarding gate that blocks the app until a username exists. Underneath it, a relational schema across 8+ entities — users, courses, professors, offerings, reviews, board posts, comments, votes, lost-and-found items — with UUID primary keys, foreign keys that cascade or restrict deliberately, and composite unique indexes that make rules like one-review-per-course-offering the database’s job rather than the application’s. Schema changes run through Drizzle migrations kept in sync between local Docker and production Neon, and every merge is gated by a CI pipeline running lint, typecheck, and build. Live in V1 with test users while the campus board is still being built out.',
    },
  },
  {
    name: 'CardioSense',
    blurb:
      'Applied ML + Signal Processing<br>A wearable ECG system that watches for atrial fibrillation continuously — the kind that only shows up in short bursts and hides from a ten-second reading at the clinic. Built in 24 hours at HackDavis 2026.',
    highlight: 'Python · PyTorch · SwiftUI · NumPy · SciPy · MIT-BIH',
    metrics: [
      { label: 'accuracy', value: '90.9%', pct: 90.9 },
      { label: 'macro-F1', value: '0.907', pct: 90.7 },
      { label: 'inference', value: '~10ms', pct: 94 },
    ],
    session: [
      { t: 'cmd', text: './cardiosense --stream ble --model cnn1d.pt' },
      { t: 'muted', text: 'ecg stream ··· 250Hz · bandpass 0.5–40Hz · 60Hz notch' },
      { t: 'ok', text: '● pan-tompkins locked — 68 bpm · 12 beats buffered' },
      { t: 'out', text: 'hrv   sdnn 18ms   rmssd 21ms   pnn50 3%   → NORMAL  0.96' },
      { t: 'out', text: 'hrv   sdnn 24ms   rmssd 29ms   pnn50 7%   → NORMAL  0.91' },
      { t: 'muted', text: 'rhythm irregular ··· rr intervals scattering' },
      { t: 'err', text: 'hrv   sdnn 115ms  rmssd 132ms  pnn50 61%  → AFIB    0.94' },
      { t: 'muted', text: 'signal quality low ··· holding classification' },
      { t: 'out', text: 'hrv   sdnn 109ms  rmssd 127ms  pnn50 58%  → UNCERTAIN' },
      { t: 'ok', text: '● event logged → ios client · rhythm transition NORMAL→AFIB' },
    ],
    docs: {
      why: 'Paroxysmal atrial fibrillation comes and goes. It can last a few minutes and vanish, which means the ten-second ECG you get at a checkup will very often catch nothing at all while the condition is still there. The only way to find something intermittent is to be looking the whole time — which is a monitoring problem before it’s a machine learning problem.',
      thought: 'The interesting failure came from the demo, not the model. I generated synthetic AFib waveforms to test the pipeline end to end, and the classifier never fired on any of them — it sat at NORMAL through signals that looked, to me, obviously irregular. The model wasn’t broken. My synthetic data just didn’t carry the statistical texture of real arrhythmia; it looked wrong to a human eye and completely unremarkable to something trained on MIT-BIH recordings. Swapping in real clinical playback fixed it immediately. It was a useful reminder that a model trained on real data has opinions about what real data looks like, and you don’t get to overrule those with something that merely resembles it.',
      how: 'ECG streams at 250Hz over BLE into a Python pipeline — Butterworth bandpass and a 60Hz notch to strip mains hum, baseline wander correction, then a Pan-Tompkins R-peak detector written from scratch rather than pulled from a library, feeding HRV features (SDNN, RMSSD, pNN50, mean RR). Those go to a 1D CNN in PyTorch, 43K parameters, trained on the MIT-BIH AFib and Arrhythmia databases — 90.9% accuracy and 0.907 macro-F1 on held-out records, inference in roughly 10ms, with a confidence gate that returns UNCERTAIN rather than guessing when signal quality drops. Four processes run concurrently and coordinate through an atomic-write JSON contract — write to a temp file, rename into place — so the iOS client never reads a half-written file without anyone needing locks. A native SwiftUI app polls the inference output every two seconds and surfaces rhythm-state transitions instead of a raw event log, because the useful signal is when the rhythm changed, not that it was normal 400 times in a row.',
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
  'Availability: New grad roles — 2027.',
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

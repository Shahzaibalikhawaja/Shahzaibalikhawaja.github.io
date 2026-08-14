export const profile = {
  name: 'Shahzaib Ali Khawaja',
  firstName: 'Shahzaib',
  titles: ['Full-stack Developer', 'Backend Engineer', 'AI Engineer', 'DevOps'],
  tagline:
    "I build solid, reliable systems that make web apps tick — APIs, databases, AI-powered features, and everything that runs behind the scenes.",
  email: 'shahzaib.ali.khawaja@gmail.com',
  location: 'Pakistan',
  socials: {
    github: 'https://github.com/Shahzaibalikhawaja',
    linkedin: 'https://linkedin.com/in/shahzaib-ali1',
    instagram: 'https://www.instagram.com/shahzaib._.ali/',
  },
  resumeUrl: null,
}

export const skills = [
  {
    group: 'Languages',
    items: ['JavaScript (Node.js)', 'TypeScript', 'Python', 'SQL', 'Kotlin', 'PHP', 'Go (learning)'],
  },
  {
    group: 'Backend',
    items: [
      'Express 4/5',
      'FastAPI',
      'Next.js API Routes',
      'REST APIs',
      'JWT / OAuth',
      'WebSockets',
      'Stripe',
      'BullMQ',
    ],
  },
  {
    group: 'Databases & Storage',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'SQLite (Prisma)', 'Qdrant (vector DB)', 'AWS S3'],
  },
  {
    group: 'Frontend',
    items: ['React 19', 'Vite', 'Next.js 15', 'Tailwind CSS', 'shadcn/ui', 'Redux Toolkit', 'TanStack Query', 'Zustand'],
  },
  {
    group: 'AI / ML',
    items: ['OpenAI', 'OpenRouter', 'RAG (Qdrant)', 'SSE streaming', 'Prompt engineering', 'LangChain-style pipelines'],
  },
  {
    group: 'DevOps & Tools',
    items: ['Docker', 'docker-compose', 'PM2', 'AWS EC2', 'GitHub Actions', 'VPS deploys', 'SSH', 'Nginx', 'MongoDB backups', 'Git'],
  },
]

export const projects = [
  {
    title: 'Sauced',
    tagline: 'Hot-sauce discovery app — production API powering a live App Store / Play Store app',
    description:
      'Backend for a social hot-sauce discovery platform with 5,000+ sauces. User reviews & check-ins, brand dashboards, admin panel, polls, giveaways, coupons, store directory, and Google Play + Apple App Store stats ingestion.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Firebase', 'AWS S3', 'JWT'],
    category: 'flagship',
    links: {
      github: 'https://github.com/markcoders1/sauced-backend',
    },
    highlights: [
      '480+ commits across production branches',
      'Rewards engine: giveaways + coupons',
      'Store approval flows & search revamp',
    ],
  },
  {
    title: 'EkoMind AI',
    tagline: 'Therapeutic AI chatbot with clinical RAG over 174 case files',
    description:
      'FastAPI service for an AI mental-health companion. Retrieval-augmented generation over clinical case files, limiting-belief detection via vector similarity, streaming chat via SSE, EN/FR localization, and an admin panel with dynamic prompt config.',
    stack: ['Python', 'FastAPI', 'OpenAI', 'OpenRouter', 'Qdrant', 'MongoDB', 'Docker'],
    category: 'flagship',
    links: {},
    highlights: ['RAG over 174 clinical documents', 'SSE streaming chat', 'S3 profile uploads'],
  },
  {
    title: 'Vehicle Ledgify',
    tagline: 'Hyperledger Fabric blockchain car-registration MVP',
    description:
      'Immutable car registration and ownership-transfer ledger for Pakistan\u2019s secondary car market. Node.js chaincode, Fabric gateway backend, PostgreSQL off-chain cache, React frontend, and multi-department clearance roles (CPLC / Police / Excise).',
    stack: ['Hyperledger Fabric', 'Node.js', 'Express', 'PostgreSQL', 'React', 'Docker'],
    category: 'flagship',
    links: {},
    highlights: ['Smart contracts for registration & transfer', '2-org test network with CAs', 'Architecture docs + beginner guide'],
  },
  {
    title: 'EDL Job Portal',
    tagline: 'Full-stack job portal suite — 3 repos, production deployment',
    description:
      'Complete job-seeking platform: Next.js 15 public portal with resume builder & PDF parsing, a React admin panel, and a TypeScript Express backend with BullMQ/Redis job queues, Playwright & Firecrawl scraping, and Jest-tested APIs.',
    stack: ['Next.js 15', 'React 19', 'Express 5', 'TypeScript', 'MongoDB', 'BullMQ', 'Redis'],
    category: 'flagship',
    links: {},
    highlights: ['Resume builder + PDF parsing', 'Background scraping pipeline', 'Netlify-deployed'],
  },
  {
    title: 'DQS — Dynamic Quoting System',
    tagline: 'Cabinetry pricing engine with Excel in/out and RBAC',
    description:
      'Full-stack ERP-style quoting tool for a cabinetry manufacturer. Turns order data (Excel uploads + MySQL source) into priced quotes for doors, panels, carcasses, BIC and more, using area-based formulas, dimension surcharges, and edging pricing. Includes KPI dashboard and GitHub-webhook auto-deploy.',
    stack: ['Express 5', 'MongoDB', 'MySQL', 'React 19', 'Tailwind', 'shadcn/ui', 'TanStack Query'],
    category: 'flagship',
    links: {},
    highlights: ['Complex pricing formulas', 'Excel import/export', 'Role-based access control'],
  },
  {
    title: 'HResque Check-in Backend',
    tagline: 'Production HR SaaS — geolocation check-ins, payslips, payroll',
    description:
      'Multi-tenant attendance management API: check-in/check-out with geolocation verification, breaks, automatic check-in cron, OTP password reset, device login logs, PDF payslips, and payroll/sales/finance models.',
    stack: ['Node.js', 'Express', 'MongoDB', 'AWS S3', 'node-cron', 'nodemailer'],
    category: 'flagship',
    links: {},
    highlights: ['240+ commits over 2 years', 'Geolocation-verified check-ins', 'Multi-tenant architecture'],
  },
  {
    title: 'Woodpecker',
    tagline: 'Centralized pricing platform — Express + Postgres + React monorepo',
    description:
      'Internal successor to DQS: a centralized hardware master catalog with change-request workflow and manager approval, full audit trail, and a PostgreSQL-backed API in an npm-workspaces monorepo.',
    stack: ['Express 5', 'TypeScript', 'PostgreSQL', 'React 19', 'Tailwind 4', 'Docker'],
    category: 'flagship',
    links: {},
    highlights: ['Approval workflow with audit trail', 'npm workspaces monorepo', 'Dockerized Postgres'],
  },
  {
    title: 'Showroom Audit',
    tagline: 'ELK showroom audit app — 120-criteria scoring engine + PDF reports',
    description:
      'Full-stack audit tool: auditors score 120 criteria across kitchen and BIC showroom instances with live scoring, 6-category summary, PDF export, and Excel template import.',
    stack: ['Express 5', 'MongoDB', 'React 19', 'Vite', 'Multer', 'pdfkit'],
    category: 'flagship',
    links: {},
    highlights: ['120-criteria scoring engine', 'Repeatable-instance forms', 'PDF report export'],
  },
  {
    title: 'Koinly MVP',
    tagline: 'Crypto tax tracker — Binance CSV import, FIFO P&L engine',
    description:
      'Backend for a crypto tax/transaction tracker. Parses Binance CSV history into session-based FIFO profit & loss, with a tagging system, advanced filters, and async CSV report generation.',
    stack: ['TypeScript', 'Express 5', 'MongoDB', 'zod', 'csv-parse', 'PM2'],
    category: 'flagship',
    links: {},
    highlights: ['FIFO P&L engine', 'Async report generation', 'PM2 deploy script'],
  },
  {
    title: 'ScanZilla',
    tagline: 'Scan / image management platform',
    description:
      'Full-stack platform for managing scans and images: React/Vite frontend with MUI, Express backend with Firebase auth, OpenAI integration, Stripe billing, and CSV handling.',
    stack: ['React', 'Vite', 'MUI', 'Express', 'Firebase', 'OpenAI', 'Stripe', 'MongoDB'],
    category: 'flagship',
    links: {},
    highlights: ['Stripe billing integration', 'OpenAI-powered features', 'CSV processing'],
  },
  {
    title: 'CRBN NFC Verification',
    tagline: 'Serverless NFC-tag verification for pickleball paddles',
    description:
      'Serverless backend verifying NFC tag scans, issuing one-time tokens, and serving per-model success pages — with a React frontend and landing pages for a pickleball brand.',
    stack: ['Node.js', 'Express (serverless)', 'MongoDB', 'React', 'Tailwind'],
    category: 'client',
    links: {},
    highlights: ['One-time token issuance', 'Serverless on Vercel', 'Per-model success pages'],
  },
  {
    title: 'Box-Blackbird',
    tagline: 'UCSF medical translation workflow automation',
    description:
      'Automates a medical translation pipeline: copies job folders in Box, creates translation folders, syncs translated output back, updates SQL counters, and closes ServiceHub tasks. Deployed on Vercel + Azure Container Registry.',
    stack: ['Node.js', 'Express', 'Box SDK', 'mssql', 'nodemailer', 'zod'],
    category: 'client',
    links: {},
    highlights: ['Box + SQL + ServiceHub integration', 'Production deploy', 'Medical translation workflows'],
  },
  {
    title: 'Canton Wallet Messaging Platform',
    tagline: 'DLT wallet + signed messaging MVP',
    description:
      'MVP for a Canton DLT wallet with secure signed messaging and CC token transfers: wallet setup, inbox, transfers, and settings, integrated with the Canton DevNet SDK.',
    stack: ['React', 'Express', 'MongoDB', 'Canton DLT SDK'],
    category: 'client',
    links: {},
    highlights: ['Canton DevNet integration', 'Signed messaging', 'Token transfers'],
  },
  {
    title: 'Rudder Stripe Payments',
    tagline: 'Custom Shopify partial-payment links',
    description:
      'Stripe-based partial payment links (ACH via Financial Connections, cards with fee logic) that post to Shopify and track outstanding balance — with server, custom Shopify app, and dashboard.',
    stack: ['Node.js', 'Express', 'Stripe', 'Shopify APIs', 'MongoDB', 'React'],
    category: 'client',
    links: {},
    highlights: ['ACH via Financial Connections', 'Shopify integration', 'Balance tracking'],
  },
  {
    title: 'KnobWheel',
    tagline: 'Turn a keyboard volume knob into a virtual steering wheel',
    description:
      'A clever Linux hardware hack: reads a mechanical keyboard\u2019s volume knob via evdev and writes a virtual ABS_WHEEL axis via uinput — with damped-spring steering physics for Euro Truck Simulator 2.',
    stack: ['Python', 'evdev', 'uinput'],
    category: 'personal',
    links: {
      github: 'https://github.com/Shahzaibalikhawaja/KnobWheel',
    },
    highlights: ['Original hardware/input engineering', 'Virtual joystick via uinput', 'Damped-spring physics'],
  },
  {
    title: 'SleepTracker',
    tagline: 'Full-stack sleep analytics platform — "Grafana for humans"',
    description:
      'Daily sleep/health logging with nested mood/food/exercise forms, plus real statistics: Pearson correlations, sleep debt, consistency score, circadian drift, weekend jetlag, and Welch t-tests for before/after experiments. Built in 101 documented test-driven steps.',
    stack: ['Express', 'TypeScript', 'Prisma', 'SQLite', 'React 19', 'Recharts', 'Vitest'],
    category: 'personal',
    links: {},
    highlights: ['Welch t-tests & correlations', '101-step TDD build log', 'GitHub-style heatmap'],
  },
  {
    title: 'Sleep Roulette',
    tagline: 'Android sleep logger & behavior coach for shift workers',
    description:
      'Kotlin Android app with clean architecture: "Tonight" states, editable sleep log, trends charts, and 12/24h clock preferences — with a product/roadmap vision as a dual sleep logger + behavior coach.',
    stack: ['Kotlin', 'Android', 'Gradle'],
    category: 'personal',
    links: {
      github: 'https://github.com/Shahzaibalikhawaja/sleep-roulette',
    },
    highlights: ['Kotlin + Jetpack-style clean architecture', 'Product docs & roadmap', 'Trends charts'],
  },
]

export const experience = [
  {
    role: 'Full-stack / Backend Developer',
    company: 'Markcoders (pvt. ltd.)',
    period: '2024 — Present',
    location: 'Pakistan',
    summary:
      'Building and shipping production systems for a wide range of clients — from consumer mobile backends and AI chatbots to ERP-style pricing engines, HR SaaS, blockchain MVPs, and full job-portal platforms.',
    points: [
      'Designed and maintained the Sauced hot-sauce app backend serving 5,000+ sauces to production users on the App Store and Play Store.',
      'Built EkoMind AI, a therapeutic chatbot with clinical RAG over 174 case files (FastAPI + Qdrant + OpenAI).',
      'Delivered a Hyperledger Fabric blockchain MVP for immutable car registration with smart contracts and multi-department clearance.',
      'Shipped the EDL job portal suite (Next.js portal + admin panel + Express/BullMQ backend) and the DQS cabinetry pricing engine.',
      'Deployed and operated services on AWS EC2 and VPS with Docker, PM2, and CI/CD — including automated database backups.',
    ],
  },
]

export const education = [
  {
    degree: 'BSc Mechatronics Engineering',
    school: 'University',
    period: 'Graduated',
    note: 'Robotics, control systems, and embedded systems foundation — the engineering mindset I bring to software.',
  },
]

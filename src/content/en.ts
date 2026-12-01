import type { Project } from "./site";

export const en = {
  meta: {
    title: "Leonardo Brito — Full-Stack Developer and founder of SUDO",
    description:
      "Technical portfolio of Leonardo Brito, founder of SUDO: WhatsApp AI assistants, business management systems, landing pages and paid media. React, Next.js, Python and n8n, based in Rio de Janeiro.",
  },
  nav: {
    about: "About",
    stack: "Stack",
    projects: "Projects",
    experience: "Experience",
    education: "Education",
    contact: "Contact",
    resume: "Resume",
    theme: "Toggle light/dark theme",
  },
  hero: {
    prompt: "leo@sudo:~$ whoami",
    name: "Leonardo Brito",
    subtitle:
      "Full-stack developer turning business processes into systems and customer support into AI automation.",
    stackLine: "React · Next.js · TypeScript · Python · n8n · AI agents",
    ctaProjects: "View projects",
    ctaSudo: "Meet SUDO",
    ctaResume: "Download resume",
  },
  clients: { title: "Clients and partners" },
  about: {
    title: "About",
    paragraphs: [
      "I'm a full-stack developer and the founder of SUDO (deusudo.com). Through SUDO I deliver to small and mid-sized businesses a WhatsApp AI assistant, management systems, landing pages, paid media and all of the business's data in one place: less repetitive work, more profit and control.",
      "This portfolio is the technical side of that work — what I've built and how. I work end to end: requirements gathering with the client, data modeling, deployment and performance reporting.",
      "I come from infrastructure: help desk, Linux servers, pfSense and structured cabling. That's why I understand a system from the cable up to the interface. I'm finishing my Computer Science degree (expected 2027) and studying Business Management, because good technology is the kind that produces business results.",
    ],
    facts: [
      { value: "2023", label: "In tech since" },
      { value: "USA", label: "International client" },
      { value: "Production", label: "AI agents in" },
      { value: "Advanced", label: "English" },
    ],
  },
  stack: { title: "Stack", lead: "Tools I run in production, not in tutorials." },
  projects: {
    title: "Projects",
    lead: "Real work. Client names appear where I have authorization.",
    viewCase: "Read the case study",
    confidential: "Client under NDA",
    all: "All projects",
  },
  experience: { title: "Experience" },
  education: { title: "Education", certsTitle: "Certifications", verify: "Verify" },
  contact: {
    title: "Let's build something?",
    lead: "Open to developer roles, freelance projects and technical partnerships.",
    cross: "Running a business and want less repetitive work and more profit and control? Meet SUDO.",
    crossCta: "deusudo.com",
  },
  case: {
    back: "Back to projects",
    next: "Next project",
    stack: "Stack",
    status: "Status",
    year: "Year",
    client: "Context",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Built with Next.js, hosted on Vercel.",
    sudo: "SUDO · deusudo.com",
  },
};

export const experienceEn = [
  {
    period: "2025 — present",
    role: "Founder · Full-Stack Developer & AI Automation",
    company: "SUDO — Digital Solutions",
    bullets: [
      "My own company, delivering to small and mid-sized businesses: WhatsApp AI assistants, management systems, landing pages, paid media and the business's data in one place.",
      "End-to-end delivery: requirements, data modeling, development, deployment on VPS/Vercel and performance reporting.",
      "Shipped to production: Espaço Granjear's AI assistant and patient dashboard, an electronic health record, client websites and Meta Ads campaigns for Na Flor da Pele and Carlito Botecaria.",
    ],
  },
  {
    period: "2025 — 2026",
    role: "Software Developer",
    company: "Fuzzy Lab",
    bullets: [
      "Built and maintained an AI-enabled video call platform across the full cycle: concept, implementation, delivery and documentation.",
      "Python/Django back-end; HTML, Tailwind CSS and JavaScript front-end with WebRTC.",
      "Docker containers, SQL data modeling, Git/GitHub in a team and agile rituals.",
    ],
  },
  {
    period: "2025 — present",
    role: "IT Technician — Network Specialist",
    company: "FUNDEC",
    bullets: [
      "Designed and deployed network infrastructure: structured cabling, routers and switches across classrooms and administrative areas.",
      "Administered Linux file and internet servers with pfSense.",
      "On-site and remote user support, ticket management and technical memos.",
    ],
  },
  {
    period: "2024 — 2025",
    role: "IT Instructor",
    company: "FUNDEC",
    bullets: [
      "Taught hardware, operating systems (Windows, Linux, macOS), Office and the use of AI tools for productivity.",
      "Developed public speaking and teaching skills now applied in client meetings and presentations.",
    ],
  },
  {
    period: "2023 — 2024",
    role: "Technical Support (Help Desk)",
    company: "Duque de Caxias City Hall",
    bullets: [
      "Level 1 and 2 hardware and software support; Linux servers and pfSense.",
      "Preventive and corrective maintenance, network cable crimping and printer servicing.",
    ],
  },
];

export const educationEn = [
  { course: "B.Sc. in Computer Science", org: "Universidade Veiga de Almeida", period: "Expected: 2027" },
  { course: "Business Management", org: "UNIASSELVI", period: "In progress" },
  { course: "Technical Degree in IT", org: "SESI", period: "Completed 2025" },
];

export const projectsEn: Project[] = [
  {
    slug: "deusudo",
    title: "SUDO website (deusudo.com)",
    year: "2026",
    status: "Live",
    client: "Own project (SUDO)",
    summary:
      "SUDO's sales site and showcase — “Less repetitive work. More profit and control.” — where visitors see the AI assistant working before they ever get in touch.",
    stack: ["Next.js", "React", "TypeScript", "CSS", "Groq", "Supabase", "next/og", "Vercel"],
    featured: true,
    links: [{ label: "deusudo.com", href: "https://deusudo.com" }],
    sections: [
      {
        title: "The challenge",
        body: [
          "SUDO needed a site that sells to small business owners without technical jargon and, at the same time, works as a showcase of what SUDO delivers: instead of describing an AI assistant, show one working.",
        ],
      },
      {
        title: "The solution",
        body: [
          "A WhatsApp assistant demo with an industry picker (clinic, beauty and others) and a fictional business, so visitors see the conversation in the context of their own business.",
          "An assistant configurator: tone of voice, hours, rules and limits on what it can answer.",
          "A quote showcase that turns into a WhatsApp order, and the “Do the math” calculator showing how much money is left on the table each month.",
          "A unified-data section, real client results and a diagnosis form that opens WhatsApp with the message ready to send.",
          "A floating “S” assistant and the brand catchphrase “Deu Sudo!”.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Next.js (App Router) with React and TypeScript, hand-written token-based CSS and fonts self-hosted through next/font.",
          "The “S” assistant answers through the Groq API with a model cascade: if one model fails or hits its limit, the next one takes over. Visitor interest is recorded in Supabase.",
          "Share images generated with next/og, one per case page.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "For non-technical buyers, a demo sells better than a description. Showing the assistant working answers “will this work for my business?” in one go.",
        ],
      },
    ],
  },
  {
    slug: "agente-ia-whatsapp",
    title: "WhatsApp AI support agent",
    year: "2025",
    status: "In production",
    client: "Espaço Granjear",
    summary:
      "Soraia, Espaço Granjear's virtual assistant: understands text and voice, answers with the clinic's real data and cuts manual support volume.",
    stack: ["n8n", "Evolution API", "PostgreSQL", "Groq (LLaMA 3.3 70B)", "Whisper", "Linux VPS", "Traefik/SSL"],
    featured: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "Espaço Granjear is a multidisciplinary clinic specialized in autism (ASD), with several locations in Rio de Janeiro. WhatsApp received a high volume of messages, and repeated questions (insurance, hours, location addresses, therapies offered) consumed the front desk. After hours, messages simply went unanswered.",
        ],
      },
      {
        title: "The solution",
        body: [
          "Soraia: a conversational agent with its own persona, grounded in the clinic's real data — locations, specialties, accepted insurance plans and scheduling rules.",
          "It handles both text and voice messages — audio is transcribed with Whisper before entering the flow, because a large share of patients send voice notes instead of typing.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Evolution API bridges WhatsApp and pushes events by webhook into n8n, which orchestrates the flow.",
          "Conversation history and context live in PostgreSQL, enabling continuity between messages and later auditing.",
          "Inference runs on Groq (LLaMA 3.3 70B) for cost and latency; Whisper handles audio transcription.",
          "Everything runs on a Linux VPS behind Traefik with automatic SSL, isolated in containers.",
        ],
      },
      {
        title: "Result",
        body: [
          "24/7 first-line support with triage before reaching a human. Patient data stays out of the prompt, and demo screens have sensitive information removed.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "A good agent is a scoped agent: the more explicit its limits, the less hallucination and the less human rework.",
          "Audio transcription isn't a detail — it's what makes real users adopt the tool.",
        ],
      },
    ],
  },
  {
    slug: "painel-granjear",
    title: "Granjear Dashboard — patient management",
    year: "2026",
    status: "In production",
    client: "Espaço Granjear",
    summary:
      "A system to register, view and update patients that underpins Espaço Granjear's management, with ongoing maintenance and a roadmap covering scheduling, invoicing and finance.",
    stack: ["[preencher — conferir package.json do granjear-cadastro]"],
    featured: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "With several locations and a multidisciplinary team, Espaço Granjear — a clinic specialized in autism (ASD) — needed a single, reliable patient base for the rest of its management to build on.",
        ],
      },
      {
        title: "The solution",
        body: [
          "A system to register, view and update patients, used as the foundation of the clinic's management.",
          "Ongoing maintenance by me, adjusted to the team's day-to-day routine.",
        ],
      },
      {
        title: "Next steps",
        body: ["Scheduling, invoice issuing, a finance module and expansion to new locations."],
      },
      {
        title: "What I learned",
        body: [
          "When a system becomes the backbone of operations, registration is the foundation: a solid patient model now is what enables scheduling and finance later, without rework.",
        ],
      },
    ],
  },
  {
    slug: "lg-solucoes",
    title: "Brand, website and CRM for LG Soluções",
    year: "2026",
    status: "In progress",
    client: "LG Soluções",
    summary:
      "A complete digital presence: briefing, visual identity, website, Instagram with the first batch of posts, paid media and a stage-based lead CRM.",
    stack: ["Visual identity", "Website", "Instagram", "Paid media", "CRM", "[preencher — stack do site e do CRM]"],
    featured: true,
    links: [
      { label: "Website", href: "https://lg-solucoes.vercel.app" },
      { label: "Instagram @lgfinancas", href: "https://www.instagram.com/lgfinancas/" },
    ],
    sections: [
      {
        title: "The solution",
        body: [
          "A complete digital presence project, starting with a client briefing and moving on to the visual identity.",
          "Institutional website and the @lgfinancas Instagram account with its first batch of posts.",
          "Paid media feeding contacts into a stage-based lead management system (CRM), so no lead gets lost along the way.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "Brand, website, ads and CRM work as a single funnel. Doing them together keeps leads from going cold without follow-up.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-performance",
    title: "Meta Ads campaigns with performance reporting",
    year: "2026",
    status: "Delivered",
    client: "Na Flor da Pele Spa & Estética (Tijuca, Rio) and Carlito Botecaria (São Paulo)",
    summary:
      "Click-to-WhatsApp message campaigns in partnership with Chama Marketing: from zero ad spend to 546 conversations in 120 days for Na Flor da Pele.",
    stack: ["Meta Ads", "Click-to-WhatsApp", "Landing pages", "Reporting"],
    featured: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "Na Flor da Pele Spa & Estética wasn't advertising: R$ 0 spent in the previous 90 days and no contacts coming from Facebook. Carlito Botecaria boosted posts with no targeting and no idea of the return.",
        ],
      },
      {
        title: "The solution",
        body: [
          "In partnership with Chama Marketing: a baseline diagnosis before spending, message campaigns that lead straight to WhatsApp instead of boosted posts, and recurring reports on cost per conversation.",
        ],
      },
      {
        title: "Result",
        body: [
          "Na Flor da Pele — baseline (Jul 2026): R$ 0 spent in the previous 90 days and 0 contacts from Facebook.",
          "Phase 1 (first 30 days): 138 WhatsApp conversations at R$ 3.35 per conversation. The best ad reached R$ 2.58 per conversation.",
          "120-day total (Jul 21 to Nov 17, 2026): 546 conversations at an average of R$ 5.01 per conversation.",
          "Carlito Botecaria: 167 conversations in 36 days after switching from boosted posts to targeted message campaigns.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "Without a baseline, any number looks good. Measuring first is what turns an ad into an argument.",
          "Creative fatigue and audience saturation show up first in cost per conversation. That's why I work in 3–4 week cycles with fresh creatives.",
        ],
      },
    ],
  },
  {
    slug: "prontuario-eletronico",
    title: "Electronic health record",
    year: "2025",
    status: "In production",
    client: "Espaço Granjear",
    summary:
      "Mobile-first system with role-based access control, SOAP clinical notes, voice dictation and LGPD (Brazilian GDPR) compliance.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "RBAC"],
    featured: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "Espaço Granjear is a multidisciplinary clinic specialized in autism (ASD), with several locations in Rio de Janeiro. Clinical records lived on paper and in spreadsheets. With no searchable history, every appointment started from zero and information travelled through insecure channels.",
        ],
      },
      {
        title: "The solution",
        body: [
          "A mobile-first record, designed to be used one-handed during an appointment.",
          "SOAP clinical notes (subjective, objective, assessment, plan) and voice dictation so practitioners don't lose time typing.",
          "Role-based access control: front desk, practitioner and management each see a different data set.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Supabase as database and auth layer, with access policies enforced in the database itself (row level security) rather than only in the front-end.",
          "A design system derived from the clinic's logo palette, so the product feels like part of the brand instead of a generic tool.",
          "Documented privacy decisions: data minimization, access trail and separation of clinical from administrative data.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "In healthcare software, access rules belong in the database. Front-end validation is convenience, not security.",
        ],
      },
    ],
  },
  {
    slug: "logistica-frota",
    title: "Logistics and fleet management system",
    year: "2025",
    status: "In development (MVP)",
    client: "Packaging distributor with its own fleet",
    summary:
      "Delivery tracking, invoice import, automatic WhatsApp notifications, proof of delivery and a fleet module with a live map.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "MapLibre", "Vercel"],
    featured: true,
    confidential: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "The distributor didn't know where each delivery was, and end customers called to ask. The fleet was tracked on paper: fuel, maintenance and driver hours with no searchable record.",
        ],
      },
      {
        title: "The solution",
        body: [
          "Delivery tracking with per-stage status and proof of delivery captured on the driver's phone.",
          "Invoice import to create deliveries without manual data entry.",
          "Automatic WhatsApp notifications to the end customer on dispatch and on arrival.",
          "Fleet module: live map, fuel control, maintenance and driver hours.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Technical discovery and data modeling ran before the first line of code — deliveries, routes, vehicles, drivers and events as separate entities.",
          "Supabase (PostgreSQL) for data and auth; MapLibre for mapping, with no proprietary licence dependency.",
          "Next.js front-end with shadcn/ui, deployed on Vercel.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "The value here was in the modeling, not the screens. Getting the domain model right first is what let the fleet module land without a rewrite.",
        ],
      },
    ],
  },
  {
    slug: "jogo-historia-computacao",
    title: "Educational game on the History of Computing",
    year: "2026",
    status: "In development (final thesis)",
    client: "Group thesis — Computer Science, UVA",
    summary:
      "A mobile-first 3D web game that teaches teenagers the history of computing through the problems each era had to solve.",
    stack: ["TypeScript", "React", "Three.js", "React Three Fiber", "Zustand", "Vite", "PWA", "Vitest", "Playwright"],
    featured: true,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7/history-computer" }],
    sections: [
      {
        title: "The challenge",
        body: [
          "Teaching the history of computing to teenagers without turning it into a lecture. The academic title sums it up: “An Endogenous Educational Game for Teaching the History of Computing through its Historical Problems” — the content lives inside the mechanics, not bolted on.",
        ],
      },
      {
        title: "The solution",
        body: [
          "Six eras of computing, each with platform stages and concept gates.",
          "A terminal mini-game at the end of each stage and a final boss, “BUG Day 0”.",
          "Efficiency-based scoring and an asynchronous leaderboard.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "React with React Three Fiber on top of Three.js for the 3D scene, Zustand for state and a Vite build, installable as a PWA.",
          "Unit tests with Vitest and end-to-end tests with Playwright.",
        ],
      },
    ],
  },
  {
    slug: "landing-espaco-granjear",
    title: "Espaço Granjear website",
    year: "2026",
    status: "Live",
    client: "Espaço Granjear",
    summary:
      "The clinic's institutional landing page, covering its five locations, plus a sales deck for partners: health insurers, schools and companies.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    featured: false,
    links: [{ label: "espacogranjear.com.br", href: "https://espacogranjear.com.br" }],
    sections: [
      {
        title: "The solution",
        body: [
          "Institutional landing page for Espaço Granjear, a multidisciplinary clinic specialized in autism (ASD), presenting its locations in Xerém, downtown Duque de Caxias, São Cristóvão, Botafogo and Copacabana.",
          "A sales presentation for partners: health insurers, schools and companies.",
        ],
      },
      {
        title: "Architecture",
        body: ["A static site, light on mobile, hosted on Vercel."],
      },
    ],
  },
  {
    slug: "plataforma-videochamada-ia",
    title: "AI-enabled video call platform",
    year: "2025 — 2026",
    status: "Delivered",
    client: "Fuzzy Lab",
    summary:
      "A WebRTC video call platform with AI features, built and maintained in a team from concept to technical documentation.",
    stack: ["Python", "Django", "WebRTC", "Tailwind CSS", "JavaScript", "Docker", "SQL"],
    featured: false,
    sections: [
      {
        title: "The solution",
        body: [
          "A WebRTC video call platform with integrated AI features, with involvement across the whole cycle: concept, implementation, delivery and documentation.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Python/Django back-end, HTML, Tailwind CSS and JavaScript front-end with WebRTC for real-time media.",
          "Docker containers, SQL data modeling and Git/GitHub in a team.",
          "Technical documentation with class diagrams and a domain model, used by the team as reference.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "WebRTC exposes every infrastructure weakness fast. Living documentation is what kept the project navigable.",
        ],
      },
    ],
  },
  {
    slug: "soumente",
    title: "Soumente",
    year: "2025",
    status: "Personal project",
    client: null,
    summary:
      "A personal-development mobile app with gamification in three stages: seeds, roots and fruit.",
    stack: ["React Native", "Expo", "Supabase", "Zustand", "Anthropic API"],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7" }],
    sections: [
      {
        title: "The solution",
        body: [
          "A personal-development app where progress is represented by a growth metaphor: seeds become roots, roots become fruit.",
          "Working authentication and content creation flows, with content generation supported by the Anthropic API.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "React Native with Expo to ship both platforms from one codebase.",
          "Supabase for auth and data; Zustand for local state, keeping the app light and predictable.",
        ],
      },
    ],
  },
  {
    slug: "video-ia-eua",
    title: "AI video series for a US brand",
    year: "2025",
    status: "Delivered",
    client: "CURAIV — IV therapy in Chicago (via Upwork)",
    summary:
      "Cinematic Reels, visual identity and per-platform cuts, with a fully AI-based production pipeline.",
    stack: ["Runway Gen-4", "ElevenLabs", "Suno", "CapCut"],
    featured: false,
    sections: [
      {
        title: "The solution",
        body: [
          "A series of cinematic Reels for an intravenous therapy brand in Chicago, with a consistent visual identity and per-platform cuts.",
        ],
      },
      {
        title: "Pipeline",
        body: [
          "Runway Gen-4 for scene generation, ElevenLabs for voiceover, Suno for the soundtrack and CapCut for editing.",
        ],
      },
      {
        title: "Result",
        body: ["The project ran entirely in English, from briefing to delivery, with an international client."],
      },
    ],
  },
  {
    slug: "site-chama-marketing",
    title: "Chama Marketing website",
    year: "2026",
    status: "[preencher]",
    client: "Chama Marketing (partner agency)",
    summary:
      "The agency's institutional website, built to receive lead generation campaigns from Meta Ads and Google Ads.",
    stack: ["HTML", "CSS", "JavaScript"],
    featured: false,
    links: [{ label: "GitHub", href: "https://github.com/SudoMaster7/Chama-MKT" }],
    sections: [
      {
        title: "The solution",
        body: [
          "Institutional website for Chama Marketing, a SUDO partner agency, structured as a destination for lead generation campaigns on Meta Ads and Google Ads.",
        ],
      },
    ],
  },
  {
    slug: "landing-deborah-bolos",
    title: "Deborah Bolos e Doces landing page",
    year: "2026",
    status: "[preencher]",
    client: "Deborah Bolos e Doces",
    summary:
      "A sales landing page for a home bakery (shop and delivery), focused on WhatsApp conversion and local SEO.",
    stack: ["[preencher]"],
    featured: false,
    links: [{ label: "Website", href: "[preencher]" }],
    sections: [
      {
        title: "The solution",
        body: [
          "A sales landing page for a home bakery with a shop and delivery, where the visitor's path ends in a WhatsApp conversation.",
          "Local SEO so the bakery shows up for people searching for cakes and sweets nearby.",
        ],
      },
    ],
  },
  {
    slug: "gestao-frota-pwa",
    title: "Offline fleet management app",
    year: "2026",
    status: "[preencher]",
    client: "Public agency (internal use)",
    summary:
      "A PWA to schedule and manage 5 vehicles and 5 drivers, designed for any staff member to use, that works offline and syncs when the connection comes back.",
    stack: ["PWA", "Offline-first", "[preencher]"],
    featured: false,
    confidential: true,
    sections: [
      {
        title: "The challenge",
        body: [
          "Managing 5 vehicles and 5 drivers — assigned cars and pool cars for deliveries and transport — in a way any staff member can use, with or without a connection.",
        ],
      },
      {
        title: "The solution",
        body: [
          "An installable web app (PWA) to schedule and track vehicle and driver usage.",
          "Works offline: records stay on the device and sync when the connection comes back.",
        ],
      },
    ],
  },
  {
    slug: "app-seguranca-mulheres",
    title: "Personal safety app for women",
    year: "2026",
    status: "In development (final thesis)",
    client: null,
    summary:
      "An emergency button that sends geolocation to a verification centre and records audio and images at the moment of activation.",
    stack: ["React Native", "Expo", "Supabase", "Geolocation"],
    featured: false,
    sections: [
      {
        title: "The challenge",
        body: ["In a moment of risk, the victim has no time to explain where she is or to prove what happened."],
      },
      {
        title: "The solution",
        body: [
          "A single tap sends geolocation to a verification centre and starts recording audio and images, creating evidence as the event happens.",
        ],
      },
    ],
  },
];

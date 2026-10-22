// All copy for the portfolio lives here. Edit this file to update the site;
// components only handle layout.

export const profile = {
  name: "Ricky Wijaya",
  role: "Epicor ERP Developer & Full-Stack Engineer",
  headline: "I build the systems businesses run on.",
  intro:
    "From Epicor ERP reports and dashboards to modern web apps and AI tools. I turn business requirements into software teams actually use.",
  location: "Bekasi, Indonesia",
  timezone: "GMT+7",
  availability: "Open to remote roles & projects",
  // The short "bit about me" lines under the hero intro.
  facts: [
    { label: "Studying", value: "Computer Science, President University" },
    { label: "Currently", value: "ERP Developer, Kairos Business Solutions" },
  ],
  email: "rickywijaya.it@gmail.com",
  photo: "/images/profile.webp",
  // Drop a PDF into /public and set this to e.g. "/Ricky-Wijaya-CV.pdf" to show a CV button.
  cvUrl: "",
  links: {
    linkedin: "https://www.linkedin.com/in/rickywijaya-id",
    github: "https://github.com/RickWijaya",
  },
};

export const stats = [
  { value: 8, suffix: "", label: "ERP clients supported across Australia & Singapore" },
  { value: 2, suffix: "", label: "Countries served remotely from Indonesia" },
  { value: 3, suffix: "", label: "Stacks in production: Epicor, Next.js and RAG / LLM" },
  { value: 4, suffix: "", label: "Languages spoken, English at professional level" },
];

// Scrolling strip under the hero.
export const marquee = [
  "Epicor ERP", "C#", "SQL Server", "SSRS", "BAQ", "Next.js", "TypeScript",
  "PostgreSQL", "Prisma", "Docker", "GitHub Actions", "RAG", "LLM APIs", "n8n",
];

export const services = [
  {
    title: "Epicor ERP",
    body: "Custom SSRS reports, BAQs, dashboards and menu customizations that give operations teams the visibility they need, without manual spreadsheets.",
    tags: ["BAQ", "SSRS / RDL / RDD", "C#", "REST API"],
  },
  {
    title: "Full-Stack Web",
    body: "Production web apps from Figma to deployment, with typed APIs, solid data models and CI/CD pipelines that keep shipping simple.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    title: "AI & Automation",
    body: "Retrieval-augmented assistants and workflow automation that put company knowledge to work, with tenant isolation and sources you can trust.",
    tags: ["RAG", "Embeddings", "LLM APIs", "n8n"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  // "chat" and "report" are animated demos; "screens" shows the screenshots in a laptop frame.
  visual: "chat" | "report" | "screens";
  images?: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "kathy-ai",
    title: "Kathy AI",
    kind: "Multi-tenant RAG assistant",
    period: "2026",
    summary:
      "An AI assistant for retail teams that answers questions from internal SOPs and product documents. Each tenant's data is fully isolated, and every answer cites its source.",
    highlights: [
      "Designed a multi-tenant RAG architecture with isolated ingestion pipelines and vector stores",
      "Built document ingestion, embedding, retrieval and LLM response flows on a reliable backend",
      "Role-based workspaces for managers, support staff and knowledge owners",
      "Admin analytics, model selection and retrieval tuning in one dashboard",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Vector embeddings"],
    visual: "chat",
    images: [
      { src: "/images/kathy-6.webp", alt: "Kathy AI chat interface answering a question with sources" },
      { src: "/images/kathy-2.webp", alt: "Kathy AI analytics dashboard" },
      { src: "/images/kathy-1.webp", alt: "Kathy AI document upload and feedback view" },
    ],
    links: [{ label: "View code", href: "https://github.com/RickWijaya/KathyAI" }],
  },
  {
    slug: "epicor-reporting",
    title: "ERP Reporting & Dashboards",
    kind: "Epicor client work · Kairos Business Solutions",
    period: "2026 – now",
    summary:
      "Custom reporting and dashboards for businesses running Epicor ERP. Client data stays confidential, so the demo here uses sample numbers.",
    highlights: [
      "Built SSRS reports end to end: BAQ queries, RDD data definitions and RDL layouts",
      "Designed dashboards and menu interfaces that removed manual reporting steps",
      "Resolved support tickets for 8 clients across Australia and Singapore",
      "Integrated with Epicor through its REST API and SQL Server",
    ],
    stack: ["Epicor ERP", "SSRS", "BAQ", "C#", "SQL Server"],
    visual: "report",
  },
  {
    slug: "smartpath",
    title: "SmartPath.id",
    kind: "Career development platform",
    period: "2025 – 2026",
    summary:
      "A platform that helps Indonesian students explore majors, build employability skills and find real opportunities, with an admin side to run it all.",
    highlights: [
      "Built full-stack features with personalized learning paths and mentor booking",
      "Designed REST APIs and a PostgreSQL schema with Express and Prisma",
      "Admin dashboard with analytics, CRUD workflows and role-based access",
      "Dockerized deployments shipped through GitHub Actions",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "Docker"],
    visual: "screens",
    images: [
      { src: "/images/smartpath-1.webp", alt: "SmartPath landing page" },
      { src: "/images/smartpath-3.webp", alt: "SmartPath e-learning management table" },
      { src: "/images/smartpath-4.webp", alt: "SmartPath e-learning detail page" },
    ],
    links: [{ label: "Visit site", href: "https://smartpath.id/" }],
  },
];

export const experience = [
  {
    company: "Kairos Business Solutions",
    role: "ERP Support & Development",
    period: "Mar 2026 – Present",
    location: "Remote",
    points: [
      "Resolve Epicor ERP tickets and troubleshoot operational issues for 8 clients in Australia and Singapore",
      "Develop custom SSRS reports with BAQ, RDL and RDD to improve operational visibility",
      "Build dashboards and menu interfaces tailored to each client, reducing manual reporting",
    ],
    stack: ["Epicor ERP", "SSRS", "C#", "SQL Server", "REST API"],
  },
  {
    company: "SmartPath",
    role: "Full-Stack Web Developer Intern",
    period: "Dec 2025 – Mar 2026",
    location: "Remote",
    points: [
      "Built full-stack apps with Next.js, Express, TypeScript, PostgreSQL and Prisma",
      "Designed REST APIs and data models; turned Figma designs into responsive UIs",
      "Shipped Docker-based deployments through GitHub Actions pipelines",
    ],
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Docker"],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "SQL", "Python"] },
  { group: "Web", items: ["Next.js", "React", "Express.js", "Laravel", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "SQL Server", "Prisma ORM"] },
  { group: "ERP", items: ["Epicor ERP", "BAQ", "SSRS", "RDL / RDD", "Epicor REST API"] },
  { group: "AI", items: ["RAG", "Vector embeddings", "LLM integration", "Prompt engineering"] },
  { group: "Tooling", items: ["Git", "GitHub Actions", "Docker", "n8n", "Figma"] },
];

export const about = {
  paragraphs: [
    "I work in two worlds most developers keep apart: enterprise ERP and modern web development. Day to day I help businesses in Australia and Singapore get more out of Epicor; the rest of the time I build web apps and AI tools.",
    "That mix means I can talk to operations teams about their reports and to engineers about their APIs, and build the thing that connects both.",
  ],
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "Malay", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Mandarin", level: "Basic" },
  ],
  education: [
    {
      school: "President University",
      detail: "B.Sc. Computer Science · Jababeka Scholarship recipient",
      period: "2024 – Present",
    },
  ],
  certifications: [
    "Speaker, “Navigating Life With AI” seminar for high school students (2025)",
    "BNSP certified Junior Web Developer",
    "AWS: Prompt Engineering, Machine Learning & Serverless foundations",
    "freeCodeCamp: Python, JavaScript Algorithms, Front End Libraries, Responsive Web Design",
  ],
};

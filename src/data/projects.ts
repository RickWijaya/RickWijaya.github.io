import kathyIcon from "@/assets/kathy-avatar.png";
import smartpathIcon from "@/assets/smartpathicon.png";
import smartpathScreenshot1 from "@/assets/smartpathScreenshot1.png";
import smartpathScreenshot2 from "@/assets/smartpathScreenshot2.png";
import smartpathScreenshot3 from "@/assets/smartpathScreenshot3.png";
import smartpathGif from "@/assets/smartpathGif.gif";
import smartpathScreenshot4 from "@/assets/smartpathScreenshot4.png";

import kathyScreenshot1 from "@/assets/kathyScreenshot1.png";
import kathyScreenshot2 from "@/assets/kathyScreenshot2.png";
import kathyScreenshot3 from "@/assets/kathyScreenshot3.png";
import kathyScreenshot4 from "@/assets/kathyScreenshot4.png";
import kathyScreenshot5 from "@/assets/kathyScreenshot5.png";
import kathyScreenshot6 from "@/assets/kathyScreenshot6.png";
import kathyGif from "@/assets/kathyGif.gif";

export type Project = {
  slug: string;
  title: string;
  icon: string;
  iconImage?: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  screenshots: string[];
  demoGif: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "smartpath-id",
    title: "Smartpath.id",
    icon: "SP",
    iconImage: smartpathIcon,
    description:
      "Career development platform that helps Indonesian students explore majors, build employability skills, and move into real opportunities with confidence.",
    fullDescription: `SmartPath is a cutting-edge educational technology platform designed to bridge the gap between academic learning and professional career success. The platform serves as a comprehensive ecosystem for:

Students seeking to enhance their skills and prepare for the job market
Professionals looking to upskill or switch careers
Corporations requiring customized training solutions for their teams`,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Express", "Prisma", "PostgreSQL"],
    features: [
  "Built fullstack platform with personalized learning paths and opportunity matching.",
  "Developed RESTful APIs and scalable PostgreSQL schema using Express & Prisma.",
  "Implemented mentor booking system with scheduling and progress tracking.",
  "Engineered admin dashboard with analytics, CRUD workflows, and role-based access control.",
  "Created reusable data table components with filtering, sorting, and pagination.",
],
    screenshots: [
      smartpathScreenshot1, smartpathScreenshot2, smartpathScreenshot3, smartpathScreenshot4
    ],
    demoGif: smartpathGif,
    liveUrl: "https://smartpath.id/",
    githubUrl: "",
  },
  {
    slug: "kathy-ai",
    title: "Kathy AI",
    icon: "KA",
    iconImage: kathyIcon,
    description:
      "Retail-ready AI assistant built for large stores that need fast knowledge retrieval, guided support, and a low-friction setup process.",
    fullDescription:
      "Kathy AI turns fragmented store knowledge into an assistant that teams can actually rely on during busy operating hours. The experience was shaped around speed, confidence, and operational simplicity: clean ingestion flows for documents, retrieval-augmented responses that cite relevant knowledge, and conversation patterns that feel helpful rather than robotic. For the portfolio presentation, the layout highlights practical business value first, then supports it with detailed product explanation, interface previews, and implementation notes that signal strong product thinking to recruiters.",
    techStack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    features: [
      "RAG-powered assistant that answers questions from internal SOPs and product documents.",
      "Role-based workspace setup for store managers, support teams, and knowledge owners.",
      "Prompt and response tuning focused on concise, trustworthy retail operations answers.",
      "Document ingestion flow with source attribution to reduce hallucination risk.",
    ],
    screenshots: [
      kathyScreenshot1, kathyScreenshot2, kathyScreenshot3, kathyScreenshot4, kathyScreenshot5, kathyScreenshot6
    ],
    demoGif: kathyGif,
    githubUrl: "https://github.com/RickWijaya/KathyAI",
  }
];

export const getProjectBySlug = (slug?: string) => projects.find((project) => project.slug === slug);

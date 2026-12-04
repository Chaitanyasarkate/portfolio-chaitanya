export interface NavItem {
  id: string;
  label: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  companyUrl?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  field: string;
}

export interface ProjectItem {
  title: string;
  subtitle?: string;
  description: string;
  liveUrl?: string;
  repoUrl: string;
  technologies: string[];
  stars?: number;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SpokenLanguage {
  language: string;
  proficiency: string;
}

export const PROFILE = {
  name: "Chaitanya Sarkate",
  title: "Full-Stack & Android Engineer",
  tagline:
    "Full-stack engineering, Android development, DevOps, and automation — building and understanding software from the system level up.",
  location: "Pune, Maharashtra, India",
  email: "sarkatechaitanya02@gmail.com",
  resumePath: "/Chaitanya_Sarkate_Profile.pdf",
  socials: {
    github: "https://github.com/Chaitanyasarkate",
    linkedin: "https://www.linkedin.com/in/chaitanya-sarkate/",
    leetcode: "https://leetcode.com/u/Chaitanya_Sarkate_13/",
    email: "mailto:sarkatechaitanya02@gmail.com",
  },
  contributionSnakeDarkUrl:
    "https://raw.githubusercontent.com/Chaitanyasarkate/Chaitanyasarkate/output/github-contribution-grid-snake-dark.svg",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills & Credentials" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Jun — Jul 2024",
    role: "Android Application Developer",
    company: "Rajavi Technologies Pvt Ltd",
    location: "Pune District, Maharashtra, India",
    summary:
      "Designed and developed native Android applications in Java and XML with a focus on responsive UI/UX, reliable device compatibility, and Firebase-backed persistence.",
    highlights: [
      "Integrated Firebase for authentication, real-time database, and cloud storage.",
      "Implemented login/signup flows, push notifications, and offline-friendly data persistence.",
      "Tested across multiple devices and Android versions using Git and GitHub for team collaboration.",
    ],
    technologies: ["Java", "XML", "Android", "Firebase", "Git", "GitHub"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "August 2025",
    degree: "Bachelor of Engineering (B.E.)",
    institution: "Savitribai Phule Pune University",
    field: "Information Technology",
  },
  {
    period: "Jun 2023 — Jul 2025",
    degree: "Diploma",
    institution: "Maharashtra State Board of Technical Education (MSBTE)",
    field: "Computer Engineering",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "QR-Drop",
    subtitle: "Ephemeral Streaming File-Transfer & S3 Engine",
    description:
      "Production-grade ephemeral streaming file-transfer and S3 object storage engine built with FastAPI (Python 3.12), PostgreSQL 16, and MinIO S3, fully containerized with Docker Compose.",
    liveUrl: "https://qrdrop-wsk2.onrender.com/",
    repoUrl: "https://github.com/Chaitanyasarkate/qrdrop",
    technologies: ["Python", "FastAPI", "PostgreSQL", "MinIO S3", "Docker"],
  },
  {
    title: "Git-Vault",
    subtitle: "Zero-Knowledge Password Manager & Authenticator",
    description:
      "Zero-server-storage password manager and authenticator that encrypts credentials client-side using AES-256-GCM and PBKDF2 and syncs directly with a private GitHub repository.",
    liveUrl: "https://git-vault-theta.vercel.app/vault/",
    repoUrl: "https://github.com/Chaitanyasarkate/git-vault",
    technologies: ["Django 5", "AES-256-GCM", "PBKDF2", "GitHub API", "HTML/CSS"],
    stars: 1,
  },
  {
    title: "PulseGuard Uptime Monitor",
    subtitle: "Real-Time Service Health & Latency Platform",
    description:
      "Full-stack uptime and keep-alive monitoring platform that polls service health and latency every 15 seconds with live summary charts, containerized via Docker Compose.",
    liveUrl: "https://uptime-monitor-red-xi.vercel.app",
    repoUrl: "https://github.com/Chaitanyasarkate/uptime-monitor",
    technologies: ["React 18", "Tailwind CSS", "Recharts", "Express", "PostgreSQL", "Docker"],
  },
  {
    title: "Substack AI Post Writer",
    subtitle: "RSS Trend Discovery & Voice-Matched Drafting",
    description:
      "Lightweight FastAPI and Gemini web app that scans RSS feeds (Hacker News, TechCrunch, or custom feeds) for trending topics and drafts voice-matched 800–1200 word Markdown articles via a two-pass pipeline.",
    liveUrl: "https://substack-writer.vercel.app",
    repoUrl: "https://github.com/Chaitanyasarkate/substack-writer",
    technologies: ["Python", "FastAPI", "Gemini API", "RSS", "Markdown"],
  },
  {
    title: "ConnectSpace",
    subtitle: "Multi-Participant Video Chat App",
    description:
      "Real-time multi-participant video conferencing web application built with Python, Flask 3.0+, JavaScript, and Twilio Video.",
    liveUrl: "https://flask-twilio-video-rose.vercel.app/",
    repoUrl: "https://github.com/Chaitanyasarkate/ConnectSpace",
    technologies: ["Python", "Flask", "JavaScript", "Twilio Video"],
  },
  {
    title: "Hotdog or Not Hotdog Detector",
    subtitle: "Vision Transformer Image Classifier",
    description:
      "AI-powered image classification app inspired by Silicon Valley, built with Streamlit and a pretrained Vision Transformer (ViT) model with confidence scoring.",
    liveUrl: "https://not-hotdog-detector.streamlit.app/",
    repoUrl: "https://github.com/Chaitanyasarkate/not-hotdog-detector",
    technologies: ["Python", "Streamlit", "Hugging Face", "ViT"],
  },
  {
    title: "CI/CD Pipeline Demo",
    subtitle: "Automated Testing & Container Delivery",
    description:
      "End-to-end continuous integration and delivery showcase automating Jest testing, Docker image builds, and deployment workflows with GitHub Actions.",
    repoUrl: "https://github.com/Chaitanyasarkate/ci-cd-demo",
    technologies: ["Node.js", "Express", "Jest", "Docker", "GitHub Actions"],
  },
  {
    title: "CryptoTracker",
    subtitle: "Live Cryptocurrency Market Dashboard",
    description:
      "Real-time cryptocurrency price tracker displaying live CoinGecko market data, 24h percentage changes, market cap, and trading volume across major coins.",
    liveUrl: "https://crypto-tracking-39e27.netlify.app/",
    repoUrl: "https://github.com/Chaitanyasarkate/CryptoTracker",
    technologies: ["JavaScript", "HTML/CSS", "CoinGecko API"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "JavaScript", "C++"],
  },
  {
    category: "Mobile, Backend & Data",
    items: [
      "Android",
      "FastAPI",
      "Node.js",
      "Flask",
      "PostgreSQL",
      "Firebase",
      "MinIO Object Storage",
    ],
  },
  {
    category: "DevOps & Automation",
    items: ["Docker", "Jenkins", "GitHub Actions", "CI/CD", "Linux", "Git", "n8n"],
  },
];

export const CERTIFICATIONS: string[] = [
  "Android App Development Master Class",
  "AWS Cloud Practitioner Essentials",
  "Relational Database Management System (RDBMS)",
  "Fundamental Course In Web Frameworks",
  "Building Apps Powered by Gemini",
];

export const PUBLICATION = {
  title: "A Design and Implementation of an Online Gram Panchayat Application",
  type: "Published Research",
};

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { language: "Marathi", proficiency: "Native or Bilingual" },
  { language: "English", proficiency: "Professional Working" },
  { language: "Hindi", proficiency: "Professional Working" },
  { language: "German", proficiency: "Limited Working" },
];

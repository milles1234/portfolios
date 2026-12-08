import { cacheLife } from "next/cache";

export type ProjectCategory =
  | "Full-Stack Web"
  | "Full-Stack AI"
  | "AI & Observability";

export interface TechTool {
  name: string;
  icon?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  outcome: string;
  stack: TechTool[];
  repoUrl?: string;
  featured?: boolean;
  pipelineSteps?: {
    step: string;
    latency: string;
    tokens: string;
    status: "Verified" | "Flagged";
  }[];
}

export interface StackGroup {
  area: string;
  description: string;
  tools: TechTool[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface InProgressProject {
  title: string;
  category: string;
  status: string;
  summary: string;
  builtPhases: {
    phase: string;
    state: "Built" | "In progress";
    detail: string;
  }[];
  architectureFlow: {
    node: string;
    role: string;
  }[];
  stack: TechTool[];
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    availability: string;
    headline: string;
    intro: string;
    email: string;
    phone: string;
    phoneHref: string;
    githubUrl: string;
    githubHandle: string;
  };
  disciplines: {
    label: string;
    summary: string;
  }[];
  projects: Project[];
  inProgressProject: InProgressProject;
  stackGroups: StackGroup[];
  experience: ExperienceItem[];
  education: EducationItem;
}

const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Deepanshu Yadav",
    role: "Software & AI Engineer",
    availability: "Open to Software, Full-Stack, and AI Engineer roles",
    headline: "Full-stack web apps, backend APIs, and traced AI systems",
    intro:
      "B.Tech in Computer Science with Artificial Intelligence. I build across React and Next.js frontends, Python FastAPI and Node.js backends, relational and NoSQL databases, Docker deployments, and observable LLM pipelines.",
    email: "dy02082003@gmail.com",
    phone: "829-930-4157",
    phoneHref: "tel:+918299304157",
    githubUrl: "https://github.com/milles1234",
    githubHandle: "github.com/milles1234",
  },
  disciplines: [
    {
      label: "Frontend",
      summary: "React.js, Next.js, TypeScript, Redux, Tailwind CSS, SSR & SEO",
    },
    {
      label: "Backend & APIs",
      summary: "Python, FastAPI, Node.js, Express.js, Pydantic, JWT & Clerk",
    },
    {
      label: "Databases",
      summary: "PostgreSQL, SQL, SQLite, MongoDB, Prisma ORM",
    },
    {
      label: "AI & Cloud",
      summary: "OpenAI & Gemini APIs, YOLO, ONNX Runtime, Docker, AWS, OpenTelemetry",
    },
  ],
  projects: [
    {
      slug: "failure-forensics-ai-pipelines",
      title: "Failure Forensics Tool for AI Pipelines",
      category: "AI & Observability",
      featured: true,
      summary:
        "Built a 4-step LLM document pipeline (intake, extraction, classification, summarization) with Pydantic-typed structured outputs, injected failure cases, and per-step confidence scoring.",
      outcome:
        "Instrumented every step with OpenTelemetry tracing (prompts, inputs, outputs, token counts, latency, errors) indexed as JSON in SQLite, paired with an LLM-as-judge root-cause analyzer.",
      stack: [
        { name: "Python", icon: "python" },
        { name: "OpenAI API", icon: "openai" },
        { name: "OpenTelemetry", icon: "opentelemetry" },
        { name: "Pydantic" },
        { name: "SQLite", icon: "sqlite" },
        { name: "LLM-as-Judge" },
      ],
      pipelineSteps: [
        { step: "1. Intake", latency: "142 ms", tokens: "310 tok", status: "Verified" },
        { step: "2. Extraction", latency: "388 ms", tokens: "840 tok", status: "Verified" },
        { step: "3. Classification", latency: "294 ms", tokens: "420 tok", status: "Flagged" },
        { step: "4. LLM-as-Judge", latency: "510 ms", tokens: "615 tok", status: "Verified" },
      ],
    },
    {
      slug: "rust-detector",
      title: "RustDetector",
      category: "Full-Stack AI",
      summary:
        "Full-stack industrial rust detection platform using YOLO-based ONNX models behind a real-time FastAPI inference backend that returns annotated image results with optimized latency.",
      outcome:
        "Built a modular React frontend with Clerk authentication and containerized the full stack with Docker for consistent deployments.",
      stack: [
        { name: "Python", icon: "python" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "ONNX Runtime" },
        { name: "YOLO" },
        { name: "React", icon: "react" },
        { name: "Clerk", icon: "clerk" },
        { name: "Docker", icon: "docker" },
      ],
      repoUrl: "https://github.com/milles1234/RustDetector",
    },
    {
      slug: "project-manager",
      title: "Project Manager",
      category: "Full-Stack Web",
      summary:
        "Full-stack project management platform with task allocation, scrum dashboards, real-time progress tracking, and secure Node.js and Express.js REST APIs backed by PostgreSQL.",
      outcome:
        "Implemented Redux caching to lower task retrieval latency and used Tailwind CSS with Next.js SSR, reducing task navigation time by 30%.",
      stack: [
        { name: "Next.js", icon: "nextjs" },
        { name: "React", icon: "react" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Redux" },
        { name: "Node.js", icon: "nodejs" },
        { name: "Express.js", icon: "express" },
        { name: "PostgreSQL", icon: "postgres" },
        { name: "Tailwind CSS", icon: "tailwindcss" },
      ],
      repoUrl: "https://github.com/milles1234/Project-Manager",
    },
  ],
  inProgressProject: {
    title: "Agent Orchestration System with Tool Use & Memory",
    category: "Multi-Agent Systems",
    status: "In development",
    summary:
      "A multi-agent orchestration platform where a Supervisor agent decomposes complex tasks into dependency-aware subtasks, delegates to specialized tool-using agents, validates deliverables through a Reviewer layer, and persists context across short-term and semantic memory.",
    builtPhases: [
      {
        phase: "Agent architecture & LangGraph state machine",
        state: "Built",
        detail:
          "Three-layer hierarchy (Supervisor, domain Specialists, and Reviewer nodes), structured task decomposition with subtask dependencies, and a rate-limited Tool Registry logging inputs, outputs, latency, and failures.",
      },
      {
        phase: "Working & semantic memory layer",
        state: "In progress",
        detail:
          "Task-scoped shared working memory in Redis paired with long-term semantic memory extraction and planning retrieval via ChromaDB and PostgreSQL.",
      },
    ],
    architectureFlow: [
      {
        node: "Supervisor",
        role: "Structured plan & dependency routing",
      },
      {
        node: "Specialists + Tool Registry",
        role: "Research, data, writing & code execution",
      },
      {
        node: "Reviewer",
        role: "Validation & retry routing",
      },
      {
        node: "Memory Store",
        role: "Redis working state + ChromaDB recall",
      },
    ],
    stack: [
      { name: "Python 3.11+", icon: "python" },
      { name: "LangGraph" },
      { name: "OpenAI API", icon: "openai" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Redis" },
      { name: "ChromaDB" },
    ],
  },
  stackGroups: [
    {
      area: "Languages & Frontend",
      description:
        "Responsive, SEO-focused web applications with server-side rendering, predictable state caching, and strict TypeScript.",
      tools: [
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Python 3", icon: "python" },
        { name: "React.js", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "Redux" },
        { name: "Tailwind CSS", icon: "tailwindcss" },
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
      ],
    },
    {
      area: "Backend & APIs",
      description:
        "RESTful backends across Python and Node.js ecosystems with typed payload validation and session authentication.",
      tools: [
        { name: "FastAPI", icon: "fastapi" },
        { name: "Node.js", icon: "nodejs" },
        { name: "Express.js", icon: "express" },
        { name: "RESTful APIs" },
        { name: "Pydantic" },
        { name: "JWT Auth" },
        { name: "Clerk", icon: "clerk" },
      ],
    },
    {
      area: "Databases & ORMs",
      description:
        "Relational schema design, SQL indexing, document stores, and type-safe query layers.",
      tools: [
        { name: "PostgreSQL", icon: "postgres" },
        { name: "SQL" },
        { name: "SQLite", icon: "sqlite" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Prisma ORM", icon: "prisma" },
      ],
    },
    {
      area: "AI, LLMs & Computer Vision",
      description:
        "Structured LLM workflows, evaluation harnesses, prompt engineering, and low-latency ONNX vision inference.",
      tools: [
        { name: "OpenAI API", icon: "openai" },
        { name: "Gemini API", icon: "gemini" },
        { name: "Prompt Engineering" },
        { name: "Structured Outputs" },
        { name: "LLM Evaluation" },
        { name: "LLM-as-Judge" },
        { name: "YOLO" },
        { name: "ONNX Runtime" },
      ],
    },
    {
      area: "Cloud, DevOps & Observability",
      description:
        "Containerized delivery, CI/CD pipelines, distributed tracing, structured logging, and debugging.",
      tools: [
        { name: "Docker", icon: "docker" },
        { name: "AWS", icon: "aws" },
        { name: "CI/CD" },
        { name: "Jenkins", icon: "jenkins" },
        { name: "OpenTelemetry", icon: "opentelemetry" },
        { name: "Tracing & Logging" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
      ],
    },
  ],
  experience: [
    {
      role: "Web Developer",
      company: "Geo Go InfoTech",
      period: "Jul 2026 – Sep 2026",
      highlights: [
        "Developed a responsive, SEO-optimized travel web application (Tirupati Travels) using Next.js, React.js, and TypeScript.",
        "Built backend functionality and REST APIs using Node.js, connecting frontend workflows with server-side services.",
        "Built and maintained the admin panel for managing website content and application data across frontend and backend modules.",
      ],
    },
  ],
  education: {
    degree:
      "Bachelor of Technology in Computer Science with Artificial Intelligence",
    institution: "Babu Banarasi Das University",
    period: "2022 – 2026",
    grade: "CGPA 8.3 / 10",
  },
};

export async function getPortfolioData(): Promise<PortfolioData> {
  "use cache";
  cacheLife("hours");
  return PORTFOLIO_DATA;
}

export const profile = {
  name: "Uttam Kumar Mondal",
  role: "Full-Stack AI Engineer",
  location: "Bangladesh",
  availability: "Open to Freelance & Remote Contracts",
  email: "your.email@example.com", // TODO: replace with your real email
  headline: "Building Production-Ready AI Agents, RAG Systems & Intelligent Automation.",
  intro: "I build practical software that connects AI capabilities with real business workflows — from early prototypes to deployable applications.",
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username/" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~your-profile" }
  ]
};

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "Responsive UI", "HTML & CSS"] },
  { group: "Backend & Data", items: ["FastAPI", "REST APIs", "PostgreSQL", "Webhooks"] },
  { group: "AI Engineering", items: ["LLM Applications", "RAG Concepts", "AI Agents", "LangChain", "LangGraph", "Prompt & Tool Design"] },
  { group: "Engineering Tools", items: ["Git & GitHub", "Docker", "n8n", "API Integration"] }
];

export const experience = [
  {
    company: "DataShilpo",
    role: "Full-Stack AI Engineer",
    period: "2026 – Present",
    description: "Working on AI-enabled software and automation solutions. Add verified product, customer, and delivery details before publishing.",
    bullets: ["Contribute to application development and AI integration.", "Work across frontend, backend, APIs, and intelligent workflows.", "Document technical decisions, testing, and deployment work."]
  },
  {
    company: "DataShilpo",
    role: "Data Scientist",
    period: "2023 – 2025",
    description: "Worked with data-focused problem solving and analytical workflows. Expand this entry with concrete projects and measurable outcomes.",
    bullets: ["Prepared and analyzed data for business questions.", "Explored machine learning approaches and model results.", "Translated analytical findings into useful recommendations."]
  }
];

export const education = [
  { institution: "National University, Bangladesh", degree: "Master’s in Management", year: "2015" },
  { institution: "Programming Hero", degree: "Next Level Software Development with AI Engineering — in progress", year: "2026" }
];

export const projects = [
  {
    slug: "shishushiksha-ai", name: "ShishuShiksha AI",
    category: "AI Learning Platform",
    summary: "An early-childhood learning system concept designed for children aged 3–5.",
    status: "Portfolio project — details to be completed",
    stack: ["Python", "FastAPI", "Pydantic", "AI integration"],
    problem: "[Describe the real user problem and who experiences it.]",
    solution: "[Explain the implemented workflow and what the application does.]",
    architecture: "[Add architecture diagram or describe frontend, API, services, data store, and AI components.]",
    contribution: "[List exactly what you personally designed, implemented, and tested.]",
    challenges: "[Document one real technical challenge, root cause, and resolution.]",
    evaluation: "[Add test cases, evaluation method, and observed results. Do not invent metrics.]",
    improvements: ["[Next feature]", "[Reliability or accessibility improvement]"],
    github: "https://github.com/your-username/shishushiksha-ai",
    live: ""
  },
  {
    slug: "knowledgebrain-rag", name: "KnowledgeBrain RAG",
    category: "Retrieval-Augmented Generation",
    summary: "An employee knowledge assistant concept for searching internal documents and answering with source references.",
    status: "Portfolio project — details to be completed",
    stack: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "RAG"],
    problem: "[Describe the knowledge discovery problem.]",
    solution: "[Explain ingestion, chunking, retrieval, and grounded answer flow.]",
    architecture: "[Add architecture diagram and explain each component.]",
    contribution: "[List your own implementation work.]",
    challenges: "[Add a real retrieval, parsing, or citation challenge and fix.]",
    evaluation: "[Add retrieval tests, answer faithfulness checks, latency, and cost if measured.]",
    improvements: ["[Hybrid search / reranking]", "[Access control / evaluation dashboard]"],
    github: "https://github.com/your-username/knowledgebrain-rag",
    live: ""
  },
  {
    slug: "demandpulse-360", name: "DemandPulse 360",
    category: "Forecasting & Analytics",
    summary: "A demand forecasting project exploring machine-learning and statistical approaches.",
    status: "Portfolio project — details to be completed",
    stack: ["Python", "Pandas", "Machine Learning", "Forecasting"],
    problem: "[Describe the forecasting use case, data granularity, and business impact.]",
    solution: "[Explain data preparation, baseline, model, and forecast output.]",
    architecture: "[Describe pipeline from raw data to evaluation and forecast.]",
    contribution: "[List your personal work and decisions.]",
    challenges: "[Describe a real data-quality or modeling challenge.]",
    evaluation: "[Insert verified MAE/RMSE and baseline comparison with dataset and split details.]",
    improvements: ["[Backtesting and confidence intervals]", "[Scheduled retraining and monitoring]"],
    github: "https://github.com/your-username/demandpulse-360",
    live: ""
  }
];

export const uniqueSections = [
  { title: "Engineering Decision Log", eyebrow: "HOW I THINK", text: "A transparent record of architecture choices, alternatives considered, trade-offs, and why a decision was made.", prompt: "Add a dated decision: context → options → decision → trade-offs → follow-up." },
  { title: "Bug Diary — How I Debug", eyebrow: "HOW I SOLVE", text: "Real debugging stories that show investigation, root-cause analysis, experiments, fixes, and lessons learned.", prompt: "Add a real bug: symptom → reproduction → root cause → fix → regression test." },
  { title: "Building in Public", eyebrow: "WHAT I AM BUILDING", text: "A changelog of learning milestones, shipped features, experiments, and honest progress updates.", prompt: "Add date, milestone, proof/link, what changed, and next step." },
  { title: "Explain It in Bangla", eyebrow: "HOW I TEACH", text: "Short, practical explanations of software and AI concepts in Bangla, supported by examples and diagrams.", prompt: "Add a tutorial with concept, simple analogy, code/demo, and source links." },
  { title: "Business-to-Technology Research", eyebrow: "HOW I CONNECT", text: "Explore business workflows, identify bottlenecks, and map them to useful software or AI opportunities.", prompt: "Add business context → current workflow → pain point → proposed solution → risks." },
  { title: "AI Evaluation Lab", eyebrow: "HOW I VALIDATE", text: "A place for measurable experiments on retrieval quality, answer grounding, tool use, latency, cost, and failure handling.", prompt: "Add dataset, test method, metric, result, failure cases, and next experiment." }
];

export const blogIdeas = [
  { title: "From a Business Problem to an AI Workflow", description: "A practical walkthrough of identifying a business bottleneck and designing an AI-enabled workflow.", status: "Draft idea — write from a real case before publishing." },
  { title: "How I Evaluate a RAG Application Beyond a Good Demo", description: "A practical guide to retrieval tests, grounded answers, failure cases, and measurement.", status: "Draft idea — add experiments and evidence before publishing." }
];

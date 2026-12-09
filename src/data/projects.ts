import { ASSETS } from "./assets";
import type { Project, ProjectCategory } from "../types/portfolio";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Fullstack",
];

export const PROJECTS: readonly Project[] = [
  {
    title: "UnitedAir AI",
    blurb:
      "An AI-powered flight-booking assistant built with Java 21, Spring Boot, Spring AI, Azure OpenAI, MariaDB Vector Search, and React that answers policy questions and automates booking workflows.",
    story: `UnitedAir AI is a full-stack flight-booking assistant engineered with Spring Boot, Spring AI, and Azure OpenAI to answer complex airline policy questions grounded across more than 8 knowledge-base documents.

It features a complete Retrieval-Augmented Generation (RAG) pipeline handling document ingestion, vector embeddings, and MariaDB vector search with a configurable 0.50 similarity threshold for accurate policy retrieval and cited answers.

Beyond Q&A, the system integrates 4 autonomous agent tools for live flight search, booking management, check-in status lookups, and support escalation, backed by conversational memory for the last 10 turns, UUID-based sessions, and a 30-minute session timeout.`,
    stack: [
      "Java 21",
      "Spring Boot",
      "Spring AI",
      "Azure OpenAI",
      "RAG",
      "MariaDB",
      "React",
      "REST APIs",
    ],
    year: "2026",
    links: {
      source: "https://github.com/krishnareddy756",
    },
    featured: true,
    image: ASSETS.projects.unitedAirAi,
    categories: ["Fullstack", "Backend"],
  },
  {
    title: "SigmaGPT",
    blurb:
      "A full-stack RAG AI chatbot built with GPT-4, LangChain, FAISS vector search, React, and Express.js for answering questions over web data and uploaded PDF/DOCX documents.",
    story: `SigmaGPT is a full-stack AI assistant combining GPT-4, LangChain, and Retrieval-Augmented Generation (RAG) to deliver accurate, document-grounded answers from both live web data and user-uploaded PDF/DOCX files.

The backend implements automated document parsing, text chunking, vector embeddings, and FAISS vector search to retrieve relevant context before streaming responses. The React frontend and Express.js backend support real-time streaming chat and are deployed across Vercel and Render.

To ensure reliability, the repository is equipped with a GitHub Actions CI pipeline that runs automated dependency installation and build verification checks on every pull request and push to the main branch.`,
    stack: [
      "React",
      "Express.js",
      "Node.js",
      "GPT-4",
      "LangChain",
      "RAG",
      "FAISS",
      "GitHub Actions",
      "Vercel",
      "Render",
    ],
    year: "2026",
    links: {
      source: "https://github.com/krishnareddy756",
    },
    featured: true,
    image: ASSETS.projects.sigmaGpt,
    categories: ["Fullstack", "Backend", "Frontend"],
  },
];

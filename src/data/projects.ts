import { ASSETS } from "./assets";
import type { Project, ProjectCategory } from "../types/portfolio";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Fullstack",
  "Backend",
  "AIML",
  "DevOps",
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
    categories: ["Fullstack", "Backend"],
  },
  {
    title: "Wanderlust",
    blurb:
      "A full-stack property rental and booking platform built with Node.js, Express.js, MongoDB, EJS, Mapbox GL JS, Passport.js authentication, Cloudinary image hosting, and PayPal Checkout.",
    story: `Wanderlust is an end-to-end Airbnb-inspired property listing and booking platform structured with clean MVC separation across Node.js, Express.js, MongoDB, and Mongoose.

It delivers interactive geolocation mapping powered by Mapbox GL JS, multi-strategy authentication via Passport.js, Cloudinary-backed image uploads and optimization, and secure booking payments through the PayPal Checkout SDK.

Packaged with Docker support and hosted on Render with MongoDB Atlas, Wanderlust demonstrates production full-stack architecture from responsive Bootstrap 5 / EJS templates down to cloud persistence.`,
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Bootstrap 5",
      "Mapbox GL JS",
      "Passport.js",
      "Cloudinary",
      "PayPal SDK",
    ],
    year: "2025",
    links: {
      live: "https://airbnb-clone-wonderlust.onrender.com/listings",
      source: "https://github.com/krishnareddy756/Airbnb_Clone-WonderLust-",
    },
    featured: true,
    image: ASSETS.projects.wanderlust,
    categories: ["Fullstack"],
  },
  {
    title: "Agentic RAG PDF Backend",
    blurb:
      "A headless Python autonomous RAG backend that turns dense PDF reports (text and tables) into a queryable knowledge base using LangGraph multi-step reasoning, page citations, and verified calculations.",
    story: `Built for the Cyber Ireland 2022 Report, this production-oriented headless Python backend converts complex static PDFs containing both prose and structured tables into a dynamic, queryable knowledge base.

An ETL pipeline extracts, cleans, and chunks document layouts while preserving exact page metadata, feeding a LangGraph autonomous agent that plans queries, retrieves evidence, runs mathematical verification, and synthesizes cited responses.

Designed for high factual reliability, the backend includes automated query test suites, structured architecture documentation, and reproducible ETL scripts.`,
    stack: [
      "Python",
      "LangGraph",
      "Agentic RAG",
      "PDF ETL",
      "LLMs",
      "Vector Search",
    ],
    year: "2026",
    links: {
      source: "https://github.com/krishnareddy756/agentic-rag-pdf-backend",
    },
    featured: true,
    image: ASSETS.projects.agenticRagPdf,
    categories: ["Backend"],
  },
  {
    title: "LangGraph Agentic Systems",
    blurb:
      "A progressive collection of hands-on LangGraph design patterns covering stateful graph reducers, conditional tool routing, multi-step autonomous workflows, and Human-in-the-Loop systems.",
    story: `This repository organizes practical LangGraph implementations sequentially—from foundational state management and non-destructive state reducers (Annotated, operator.add) to autonomous tool-calling graphs and Human-in-the-Loop checkpoints.

Each notebook isolates a core agentic pattern—including personalized state merging, math-operations tool agents, branching control flows, and memory persistence—making it easy to benchmark and reuse patterns in production AI backends.`,
    stack: [
      "Python",
      "LangGraph",
      "LangChain",
      "Agentic AI",
      "Jupyter Notebook",
      "LLMs",
    ],
    year: "2026",
    links: {
      source: "https://github.com/krishnareddy756/LangGraph",
    },
    image: ASSETS.projects.langGraph,
    categories: ["AIML"],
  },
  {
    title: "Lumbar Spine Classification",
    blurb:
      "A medical imaging deep learning pipeline using EfficientNet transfer learning in TensorFlow/Keras to preprocess and classify lumbar spine MRI scans with full evaluation metrics.",
    story: `Lumbar Spine Classification applies transfer learning with the EfficientNet architecture to automate detection and categorization of lumbar spine conditions from MRI imagery.

Built in Python with TensorFlow/Keras and OpenCV, the pipeline covers MRI preprocessing, dataset preparation, model fine-tuning, and diagnostic evaluation across accuracy, loss curves, and confusion matrices.

The modular training notebook is designed to extend cleanly to additional radiological classification tasks.`,
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "EfficientNet",
      "OpenCV",
      "Scikit-learn",
      "NumPy",
      "Pandas",
    ],
    year: "2025",
    links: {
      source: "https://github.com/krishnareddy756/Lumber_spine_efficientNet",
    },
    image: ASSETS.projects.lumbarSpine,
    categories: ["AIML"],
  },
  {
    title: "Emotion Classification",
    blurb:
      "An NLP machine learning and deep learning project analyzing and classifying human emotions from text data across multiple trained evaluation models.",
    story: `Emotion Classification explores natural language processing techniques for detecting emotional tone from raw text inputs in an interactive Python & Jupyter workflow.

The project implements text cleaning, tokenization, feature extraction, and comparative model evaluation across multiple emotion detection analysis models to measure classification precision and generalization.`,
    stack: [
      "Python",
      "NLP",
      "Scikit-learn",
      "Pandas",
      "Jupyter Notebook",
      "Text Classification",
    ],
    year: "2025",
    links: {
      source: "https://github.com/krishnareddy756/emotion-classification",
    },
    image: ASSETS.projects.emotionClassification,
    categories: ["AIML"],
  },
  {
    title: "Kubernetes Basics",
    blurb:
      "Hands-on Kubernetes declarative manifests configuring NGINX deployments, pod replicas, services, and cluster networking setups.",
    story: `Kubernetes Basics provides clean, declarative YAML manifests for orchestrating containerized workloads on Kubernetes clusters.

It includes structured NGINX Deployment specifications, Service exposure configurations, and reusable cluster configuration files under k8sconfigs/ for practicing scaling, rolling updates, and service discovery.`,
    stack: ["Kubernetes", "YAML", "NGINX", "Deployments", "Services", "Containers"],
    year: "2025",
    links: {
      source: "https://github.com/krishnareddy756/Kubernetes_basics",
    },
    image: ASSETS.projects.kubernetesBasics,
    categories: ["DevOps"],
  },
  {
    title: "CI/CD Pipeline Demo",
    blurb:
      "An automated GitHub Actions CI/CD workflow demonstrating continuous build verification, automated testing, and streamlined deployment triggers.",
    story: `CI/CD Pipeline Demo showcases continuous integration and delivery automation built around GitHub Actions workflows.

It models automated dependency installation, build checks, test execution, and deployment stages triggered on pull requests and main-branch pushes to catch regressions early and keep releases repeatable.`,
    stack: ["GitHub Actions", "CI/CD", "Automation", "YAML", "DevOps"],
    year: "2025",
    links: {
      source: "https://github.com/krishnareddy756/CI-CD_Demo",
    },
    image: ASSETS.projects.cicdDemo,
    categories: ["DevOps"],
  },
  {
    title: "Jenkins Spring Boot Demo",
    blurb:
      "A Java Spring Boot & Maven service configured to demonstrate automated Jenkins CI builds, JAR packaging, and repeatable deployment workflows.",
    story: `Jenkins Spring Boot Demo pairs a lightweight Java Spring Boot application and Maven build lifecycle (pom.xml) with Jenkins CI automation.

It demonstrates checking out source code, running clean Maven builds (mvn clean install), packaging executable JAR artifacts, and verifying service startup on port 8080 inside an automated pipeline.`,
    stack: ["Jenkins", "Java", "Spring Boot", "Maven", "CI/CD", "DevOps"],
    year: "2025",
    links: {
      source: "https://github.com/krishnareddy756/jenkins_demo",
    },
    image: ASSETS.projects.jenkinsDemo,
    categories: ["DevOps"],
  },
];

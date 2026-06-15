# İsmail Yahya

Turkey | +90 539 916 1900 | ismailyahyayos@gmail.com  
LinkedIn: ismail-yahya • GitHub: ismail-yahya

---

## Professional Summary

### Full Stack Developer Summary

Full Stack Developer with hands-on experience building production-grade web applications across freelance, volunteer, and internship engagements. Specialized in React, Next.js, and TypeScript on the front end, with solid back-end experience using Node.js, NestJS, and PostgreSQL. Track record of delivering complete systems from multi-tenant SaaS platforms and real-time booking engines to role-based LMS platforms and government CMS APIs, with a consistent focus on type safety, performance, and maintainable architecture. Background in AI/ML informs integration of AI-powered features into full-stack products.

### AI Engineer Summary

AI Engineer and Computer Engineering graduate with hands-on experience building production-ready machine learning systems, computer vision pipelines, and LLM-powered applications. Delivered a real-time sign language recognition system achieving 90% accuracy across 226 gestures, a production RAG system with async document ingestion and semantic vector search, and an AI-powered language learning platform integrating live pronunciation evaluation. Combines strong ML fundamentals with practical engineering skills, including FastAPI, Docker, and vector databases, to take AI systems from prototype to deployment.

---

## Experience

### Full Stack Developer Intern | Entegre Yazılım

January 2026 – June 2026 | Konya, Turkey (Hybrid)

- Developed a production REST API for the Seydişehir Chamber of Commerce, migrating a legacy PHP system to a modern Node.js and TypeScript stack while fully preserving the existing MySQL schema
- Architected a Repository Pattern abstraction layer that translated legacy SQL logic into type-safe Knex.js queries, improving maintainability and eliminating direct SQL exposure across the codebase
- Built an async audit middleware logging all CRUD operations automatically with zero impact on API response time

---

### Freelance Full Stack Developer

August 2025 – October 2025 | Remote

- Delivered Khottwa Academy, a full-featured multi-role LMS platform in collaboration with a client over approximately two months
- Architected role-based route segmentation for Student, Teacher, and Admin roles using Next.js Route Groups and nested layouts, reducing bundle size and eliminating unnecessary cross-role re-renders
- Built a custom localStorage abstraction layer for exam state persistence, ensuring user progress survived connectivity loss without data corruption

---

### Volunteer Front-End Developer | Tech Initiatives for Volunteer Teams

April 2026 – Present | Remote

- Contributing as part of a small tech team building and maintaining digital platforms supporting volunteer organizations, including public-facing websites, admin dashboards, and supporting backends
- Built and maintained the admin CMS dashboard using Next.js, TanStack Query, and Zod, with full CRUD functionality and type-safe form validation via React Hook Form

---

## Projects

### Salon | Multi-Tenant SaaS Booking Platform

Next.js 16, TypeScript, Tailwind CSS v4, NestJS, PostgreSQL, Turborepo, Socket.io

- Structured a Turborepo monorepo with shared Zod schemas, enforcing end-to-end type safety between client and server and eliminating API contract mismatches across the workspace
- Built real-time barber availability sync using Socket.io and TanStack Query, replacing polling with event-driven updates and ensuring instant UI consistency across all connected clients
- Implemented OTP authentication with httpOnly refresh tokens and a centralized Axios interceptor for silent JWT renewal, preventing session loss in SSR contexts

---

### AI English Learning Platform | Full-Stack AI Application

React 19, TypeScript, Tailwind CSS v4, Node.js, PostgreSQL, Supabase, Google Gemini API, AssemblyAI

- Integrated Google Gemini API to dynamically render structured JSON educational content and AssemblyAI for real-time pronunciation evaluation within the React interface
- Managed UI state with Zustand and applied optimistic updates to mask AI API latency, delivering seamless user experience despite variable inference response times
- Enforced data isolation via Row Level Security (RLS) in Supabase, ensuring zero unauthorized cross-user data access at the database level

---

### TID Sign Language Recognition | Graduation Project

Python, TensorFlow, MediaPipe, OpenCV

- Engineered a real-time Transformer-based pipeline processing 85 landmarks per frame with EMA smoothing, achieving 90% accuracy across 226 Turkish Sign Language gestures
- Designed a Voting Consensus System to eliminate flickering predictions, paired with a non-blocking TTS queue maintaining under 50ms inference latency

---

### Production RAG System | Personal Project

Python, FastAPI, Docker, PostgreSQL, PGVector, Qdrant, Celery, Ollama, SQLAlchemy

- Built a scalable RAG system processing uploaded documents and delivering context-aware answers via local LLMs, with async Celery pipelines for non-blocking ingestion
- Implemented dual vector backend architecture (Qdrant + PGVector) for semantic retrieval
- Containerized the full system using Docker Compose and managed schema migrations with SQLAlchemy and Alembic, including migration from MongoDB to PostgreSQL

---

### IoT Face Recognition System | ArcFace + ESP32

Python, Flask, DeepFace, ArcFace, ESP32-CAM, Google Sheets API

- Built a real-time biometric attendance system using ESP32-CAM for edge capture and ArcFace embeddings via DeepFace for server-side identity verification
- Implemented automated Google Sheets logging and a live monitoring dashboard

---

### IMDB Sentiment Analysis | NLP

Python, TensorFlow, Keras

- Built a Bidirectional LSTM classifier with a full NLP pipeline (tokenization, padding, embeddings) achieving 89.9% accuracy on IMDB dataset

---

### Credit Card Fraud Detection | Imbalanced Classification

Python, XGBoost, Scikit-learn, Pandas

- Addressed extreme class imbalance (0.17% fraud rate) through feature engineering and threshold tuning
- Achieved 96.6% AUC and 90% precision on minority class

---

### Cats vs Dogs Classification | CNN

Python, TensorFlow, Keras

- Designed a custom 4-block CNN with data augmentation and batch normalization
- Achieved 95.06% accuracy and 0.95 F1-score

---

## Technical Skills

### Languages

TypeScript, JavaScript, Python, SQL

### Front-End

React, Next.js (App Router), Tailwind CSS v4, Framer Motion, Radix UI, shadcn/ui

### State & Data

Zustand, TanStack Query, Axios, React Hook Form, Zod

### Back-End

Node.js, Express.js, NestJS, Knex.js, FastAPI

### Databases

PostgreSQL, MySQL, MongoDB, Supabase

### ML & AI

TensorFlow, Keras, PyTorch, Scikit-learn, XGBoost, OpenCV, MediaPipe  
Google Gemini API, AssemblyAI

### LLM & RAG Stack

FastAPI, Qdrant, PGVector, Ollama, LangChain, Celery, SQLAlchemy

### Tools & Workflow

Git, GitHub, Docker, Vite, Turborepo

---

## Education

**B.Sc. in Computer Engineering | With Honors**  
Necmettin Erbakan University, Turkey  
Graduated 2026 | GPA: 3.18 / 4.0

---

## Certifications

- Machine Learning Specialization | DeepLearning.AI, Coursera
- Neural Networks and Deep Learning | DeepLearning.AI, Coursera
- Technical Support Fundamentals | Google, Coursera
- SQL Server Fundamentals | BTK Akademi

---

## Achievements

**TEKNOFEST 2025 | Hepsiburada Address Resolution Hackathon (Kaggle)**  
Ranked 35th out of 255 teams, developing an NLP address normalization model achieving F1 Score of 0.64587

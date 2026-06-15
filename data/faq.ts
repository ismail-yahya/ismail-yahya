import { type FaqItem } from '@/types';

export const faq: FaqItem[] = [
  {
    question: 'What is your primary area of expertise?',
    answer:
      'I specialize in building production-grade web applications using React, Next.js, and TypeScript on the front end, combined with Node.js, NestJS, and PostgreSQL on the back end. I also design and deploy AI/ML systems, including computer vision pipelines and RAG (Retrieval-Augmented Generation) applications using FastAPI and vector databases.',
    order: 1,
  },
  {
    question: 'Are you available for remote work or global opportunities?',
    answer:
      'Yes! I am based in Turkey and actively looking for remote, full-time engineering roles globally. I am also available for freelance consultations and contract projects.',
    order: 2,
  },
  {
    question: 'How do you ensure code quality and maintainability in your projects?',
    answer:
      'I write strictly typed TypeScript code, adhere to test-driven development (TDD) methodologies, and write modular, reusable components. I enforce strict linting and formatting rules via ESLint and Prettier, run type check validation before commits, and design APIs with clear contract abstractions (like the Repository Pattern).',
    order: 3,
  },
  {
    question: 'What machine learning tools and frameworks do you use?',
    answer:
      'I have hands-on experience with TensorFlow, Keras, PyTorch, Scikit-learn, and OpenCV for model training and computer vision tasks. For production AI pipelines, I use FastAPI, Qdrant, PGVector, Celery, and Ollama/Gemini APIs to build semantic search engines and vector retrieval solutions.',
    order: 4,
  },
];

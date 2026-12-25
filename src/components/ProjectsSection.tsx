import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  // ===== 5 AI / GENAI PROJECTS =====
  {
    number: '01',
    title: 'AI Code Review & Refactoring Assistant',
    category: 'AI / DEVELOPER TOOLS',
    description:
      'LLM-powered code analysis platform that reviews Java, Python, and TypeScript pull requests, detects anti-patterns, and generates automated JUnit/Jest test suites with refactoring suggestions.',
    githubUrl: 'https://github.com/All-Hands-AI/OpenHands',
    tech: ['Python', 'OpenAI / Claude API', 'React.js', 'TypeScript', 'Spring Boot', 'Docker'],
    metrics: [
      { label: 'ENGINE', value: 'LLM + AST' },
      { label: 'COVERAGE', value: 'Auto Unit Tests' },
      { label: 'WORKFLOW', value: 'GitHub PR Bot' },
    ],
  },
  {
    number: '02',
    title: 'Enterprise RAG Knowledge Assistant',
    category: 'GENERATIVE AI / RAG',
    description:
      'Retrieval-Augmented Generation (RAG) chatbot for corporate training and technical documentation, enabling instant semantic search, citation-backed answers, and multi-document Q&A.',
    githubUrl: 'https://github.com/infiniflow/ragflow',
    tech: ['Python', 'LangChain', 'Vector DB', 'React.js', 'FastAPI', 'AWS S3'],
    metrics: [
      { label: 'PIPELINE', value: 'Semantic RAG' },
      { label: 'ACCURACY', value: 'Cited Answers' },
      { label: 'STORAGE', value: 'AWS S3 + Vector' },
    ],
  },
  {
    number: '03',
    title: 'AI-Powered Resume & Interview Coach',
    category: 'AI / EDTECH PLATFORM',
    description:
      'Interactive placement readiness platform that evaluates resumes against job descriptions, conducts adaptive technical mock interviews, and provides real-time feedback on DSA and system design.',
    githubUrl: 'https://github.com/vercel/chatbot',
    tech: ['React.js', 'TypeScript', 'Node.js', 'LLM APIs', 'MongoDB', 'Tailwind CSS'],
    metrics: [
      { label: 'MODES', value: 'Mock Interviews' },
      { label: 'SCORING', value: 'ATS & Skill Match' },
      { label: 'USERS', value: 'Placement Prep' },
    ],
  },
  {
    number: '04',
    title: 'Predictive Customer Churn & Analytics',
    category: 'DATA SCIENCE / ML',
    description:
      'End-to-end machine learning pipeline with exploratory data analysis, feature engineering, and a classification model deployed via REST API to predict customer churn and visualize risk segments.',
    githubUrl: 'https://github.com/microsoft/generative-ai-for-beginners',
    tech: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'FastAPI', 'React.js'],
    metrics: [
      { label: 'MODEL', value: 'Random Forest / XGB' },
      { label: 'PIPELINE', value: 'EDA + Preprocessing' },
      { label: 'API', value: 'Real-Time Scoring' },
    ],
  },
  {
    number: '05',
    title: 'Prompt Engineering & Evaluation Studio',
    category: 'GENAI / LLMOps',
    description:
      'Workbench for testing, versioning, and benchmarking developer prompts across multiple LLMs with latency tracking, token cost analytics, and automated output validation.',
    githubUrl: 'https://github.com/langflow-ai/langflow',
    tech: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'LLM APIs', 'Docker'],
    metrics: [
      { label: 'BENCHMARK', value: 'Multi-Model' },
      { label: 'METRICS', value: 'Latency & Cost' },
      { label: 'TESTING', value: 'Prompt Eval' },
    ],
  },

  // ===== 5 FULL STACK PROJECTS =====
  {
    number: '06',
    title: 'Smart Inventory Management System',
    category: 'FULL STACK / CLOUD',
    description:
      'Full-stack inventory solution with real-time stock tracking, supplier management, low-stock alerts, REST APIs, JWT authentication, MongoDB integration, and AWS deployment.',
    githubUrl: 'https://github.com/purshink/ReactJS-Spring-Boot-Full-Stack-App',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS', 'REST APIs'],
    metrics: [
      { label: 'TRACKING', value: 'Real-Time Stock' },
      { label: 'SECURITY', value: 'JWT Auth' },
      { label: 'CLOUD', value: 'AWS Deployment' },
    ],
  },
  {
    number: '07',
    title: 'Online Learning & Course Management (LMS)',
    category: 'ENTERPRISE / MICROSERVICES',
    description:
      'LMS for certification-based courses with enrollment, learner progress tracking, quizzes, assessments, REST APIs, Google authentication, MySQL, and containerized deployment.',
    githubUrl: 'https://github.com/topics/spring-boot-react',
    tech: ['Angular', 'Spring Boot', 'MySQL', 'OAuth2', 'Docker', 'Kubernetes', 'REST APIs'],
    metrics: [
      { label: 'AUTH', value: 'Google OAuth2' },
      { label: 'BACKEND', value: 'Spring Boot' },
      { label: 'DEVOPS', value: 'Docker & K8s' },
    ],
  },
  {
    number: '08',
    title: 'Microservices E-Commerce Platform',
    category: 'JAVA / SPRING CLOUD',
    description:
      'Distributed e-commerce architecture built with Spring Boot microservices, API Gateway, Eureka Service Discovery, JWT security, and React.js storefront with CI/CD via GitHub Actions.',
    githubUrl: 'https://github.com/topics/react-springboot',
    tech: ['Java', 'Spring Boot', 'Microservices', 'API Gateway', 'React.js', 'Docker', 'AWS'],
    metrics: [
      { label: 'ARCHITECTURE', value: 'Microservices' },
      { label: 'SECURITY', value: 'JWT + Gateway' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
  },
  {
    number: '09',
    title: 'Chit Fund Management System',
    category: 'ENTERPRISE JAVA / FINTECH',
    description:
      'Customized Chit Fund modules, subscriber contribution and auction transactions, monthly payment tracking, Daybook Entry Report, testing, debugging, and maintenance.',
    githubUrl: 'https://github.com/bezkoder',
    tech: ['Core Java', 'JSP', 'jQuery', 'Oracle 9i', 'Jasper Reports'],
    metrics: [
      { label: 'REPORTING', value: 'Jasper Reports' },
      { label: 'BACKEND', value: 'Core Java & JSP' },
      { label: 'DATABASE', value: 'Oracle 9i' },
    ],
  },
  {
    number: '10',
    title: 'B2B E-Service Using Fuzzy Preference',
    category: 'B2B E-SERVICE & PRODUCT DEV',
    description:
      'Customer-focused online product development solution for SMEs, considering product diversity, brand portfolio, innovation capability, and product-development experience.',
    githubUrl: 'https://github.com/erweixin/Go-GenAI-Stack',
    tech: ['B2B E-Service', 'Fuzzy Preference', 'Product Development', 'SME Solutions'],
    metrics: [
      { label: 'DOMAIN', value: 'B2B SME' },
      { label: 'METHOD', value: 'Fuzzy Preference' },
      { label: 'FOCUS', value: 'Product Portfolio' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* React Bits Stacking Deck */}
        {/* React Bits Stacking Deck */}
<ScrollStack
  itemDistance={20}
  itemScale={0.035}
  itemStackDistance={28}
  stackPosition="15%"
  scaleEndPosition="6%"
  baseScale={0.88}
  useWindowScroll={true}
>
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;
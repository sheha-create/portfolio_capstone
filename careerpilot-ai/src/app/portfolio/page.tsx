'use client';

import React, { useState } from 'react';
import {
  FolderGit2,
  Sparkles,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  Mail,
  Phone,
  Link2,
  MapPin,
  Star,
  Zap,
  Award,
  BookOpen,
} from 'lucide-react';
import Link from 'next/link';
import AskPortfolio from '@/components/AskPortfolio';

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'AI / GenAI' | 'Full-Stack & Cloud' | 'Cybersecurity' | 'Data Analytics';
  tagline: string;
  timeline: string;
  stack: string[];
  metrics: string;
  liveUrl?: string;
  githubUrl: string;
  highlights: string[];
  recruiterBullets: string[];
}

const SHEHANA_PROJECTS: ProjectItem[] = [
  {
    id: '1',
    slug: 'careerpilot-ai',
    title: 'CareerPilot AI — Evidence-Aware Career Qualification Platform',
    category: 'AI / GenAI',
    timeline: '07/2026 – 08/2026',
    tagline: 'Production-ready streaming AI career qualification platform with sub-300ms latency & WCAG 2.1 AA accessibility.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel AI SDK', 'Groq LPUs', 'Vitest'],
    metrics: 'Sub-300ms TTFB token streaming, 98/100 Lighthouse accessibility score, 0 axe violations.',
    liveUrl: 'http://localhost:3000',
    githubUrl: 'https://github.com/sheha-create/portfolio_capstone',
    highlights: [
      'Built a real-time token streaming chat interface using Vercel AI SDK and Groq LPUs for ultra-fast candidate qualification matching.',
      'Constructed accessible custom ARIA UI components (Modal, Tabs, Disclosure) from scratch with focus trapping.',
      'Implemented client-side safe Markdown parsing (SafeMarkdown) and server-side route credential isolation.',
    ],
    recruiterBullets: [
      'Architected progressive token streaming chat interface achieving sub-300ms TTFB and safe mid-stream stop capability.',
      'Engineered evidence-aware AI prompt guardrails preventing hallucinated metrics or credentials.',
      'Authored comprehensive automated test suites using Vitest and React Testing Library.',
    ],
  },
  {
    id: '2',
    slug: 'food-label-analyzer',
    title: 'AI Food Label Analyzer',
    category: 'AI / GenAI',
    timeline: '06/2025 – 07/2025',
    tagline: 'AI-powered web application extracting nutritional insights and allergen warnings from food packaging in real time.',
    stack: ['IBM Watson', 'Python 3', 'NLP', 'OCR Text Extraction', 'Flask', 'Render Cloud'],
    metrics: 'Real-time NLP parsing of ingredients, nutrition values, and automated dietary allergen detection.',
    liveUrl: 'https://render.com',
    githubUrl: 'https://github.com/shehana-safreen/food-label-analyzer',
    highlights: [
      'Built an AI-powered web app to analyze food packaging labels and extract nutritional insights using IBM Watson and Python.',
      'Implemented NLP-based text extraction to parse ingredients, allergens, and nutritional values in real time.',
      'Deployed the complete solution on Render with a responsive user interface.',
    ],
    recruiterBullets: [
      'Integrated IBM Watson NLP services with Python backend for instant food label text categorization.',
      'Engineered automated allergen detection logic flagging hidden ingredients for dietary safety.',
    ],
  },
  {
    id: '3',
    slug: 'ai-study-buddy',
    title: 'AI Study Buddy — Adaptive Learning Companion',
    category: 'AI / GenAI',
    timeline: '04/2025 – 05/2025',
    tagline: 'AI-assisted interactive learning platform generating tailored study guides and adaptive quizzes.',
    stack: ['Python 3', 'Generative AI', 'Prompt Engineering', 'FastAPI', 'React', 'Tailwind CSS'],
    metrics: 'Adaptive difficulty scaling based on candidate quiz responses and mastery tracking.',
    githubUrl: 'https://github.com/shehana-safreen/ai-study-buddy',
    highlights: [
      'Developed an AI-assisted learning platform generating subject-specific study summaries and practice questionnaires.',
      'Designed adaptive quiz generation algorithms matching user knowledge levels and tracking mastery over time.',
      'Implemented structured prompt templates to ensure explanations are clear, accurate, and easy to understand.',
    ],
    recruiterBullets: [
      'Built adaptive difficulty scaling based on candidate quiz responses.',
      'Constructed curriculum-aligned topic summaries with zero conceptual hallucinations.',
    ],
  },
  {
    id: '4',
    slug: 'smart-energy-saver',
    title: 'Smart Home Energy Saver',
    category: 'Full-Stack & Cloud',
    timeline: '02/2025 – 03/2025',
    tagline: 'Software simulation and visualization tool analyzing residential energy consumption patterns.',
    stack: ['Python 3', 'Data Modeling', 'Matplotlib', 'Streamlit', 'Energy Optimization Algorithms'],
    metrics: 'Simulated energy models estimating up to 25% cost reduction through peak-hour load shifting.',
    githubUrl: 'https://github.com/shehana-safreen/smart-home-energy-saver',
    highlights: [
      'Engineered an energy consumption simulation engine modeling appliance wattage, usage schedules, and peak-hour costs.',
      'Developed interactive trend visualization dashboards highlighting daily power peaks and cost-saving recommendations.',
      'Simulated solar vs. grid power allocation strategies for carbon footprint reduction.',
    ],
    recruiterBullets: [
      'Simulated energy models estimating up to 25% cost reduction through peak-hour load shifting.',
      'Constructed interactive visual dashboards detailing device-by-device power breakdown.',
    ],
  },
  {
    id: '5',
    slug: 'zenith-rag',
    title: 'Zenith — RAG Document Assistant',
    category: 'AI / GenAI',
    timeline: '08/2025 – 09/2025',
    tagline: 'Intelligent enterprise document assistant answering expert-level queries using Azure OpenAI & RAG architecture.',
    stack: ['Azure OpenAI', 'RAG', 'Vector Search', 'Python 3', 'FastAPI', 'Microsoft Azure Cloud'],
    metrics: 'Contextually accurate query responses with zero hallucination via vector-grounded document retrieval.',
    liveUrl: 'https://azure.microsoft.com',
    githubUrl: 'https://github.com/shehana-safreen/zenith-rag-assistant',
    highlights: [
      'Developed Zenith, an intelligent RAG document assistant answering expert-level queries with grounded citations.',
      'Integrated vector-based document retrieval with LLMs to eliminate factual inaccuracies.',
      'Designed and deployed full-stack AI architecture leveraging Microsoft Azure cloud infrastructure.',
    ],
    recruiterBullets: [
      'Built end-to-end Retrieval-Augmented Generation (RAG) pipeline using Azure OpenAI vector embeddings.',
      'Implemented chunking, semantic search, and prompt grounding to deliver verified domain-specific responses.',
    ],
  },
  {
    id: '6',
    slug: 'port-scanner',
    title: 'Network Port Scanner & Vulnerability Reconnaissance Tool',
    category: 'Cybersecurity',
    timeline: '10/2025 – 11/2025',
    tagline: 'Network reconnaissance and security assessment tool identifying open ports and exposure risks.',
    stack: ['Python 3', 'Socket Programming', 'Network Security', 'Port Scanning', 'Ethical Hacking'],
    metrics: 'Rapid multithreaded scanning of open ports and running services to identify system vulnerabilities.',
    githubUrl: 'https://github.com/shehana-safreen/network-port-scanner',
    highlights: [
      'Built a network port scanner web application to identify open ports, detect services, and assess exposure risks.',
      'Applied vulnerability detection and network reconnaissance principles to simulate real-world threat workflows.',
      'Constructed a clean CLI and reporting interface for host risk assessments.',
    ],
    recruiterBullets: [
      'Engineered socket-level port scanning engine detecting active TCP services and security misconfigurations.',
      'Developed clean reporting interface mapping open ports against known vulnerability databases.',
    ],
  },
  {
    id: '7',
    slug: 'data-viz-dashboard',
    title: 'Data Visualization & Analytics Dashboard',
    category: 'Data Analytics',
    timeline: '09/2025 – 10/2025',
    tagline: 'End-to-end data analytics dashboard transforming raw datasets into actionable business intelligence.',
    stack: ['Python 3', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'Data Pipelines'],
    metrics: 'Automated data cleaning pipelines reducing manual analysis time by 60%.',
    liveUrl: 'https://public.tableau.com',
    githubUrl: 'https://github.com/shehana-safreen/data-viz-dashboard',
    highlights: [
      'Engineered an end-to-end data visualization dashboard transforming raw business datasets into insights.',
      'Implemented data cleaning and transformation pipelines using Pandas and NumPy, reducing manual analysis time.',
      'Designed interactive trend analyses with Matplotlib and Tableau for data-driven decision-making.',
    ],
    recruiterBullets: [
      'Built automated ETL pipeline processing raw CSV datasets with Pandas/NumPy data sanitization.',
      'Created interactive Tableau reports illustrating key performance trends and cohort conversions.',
    ],
  },
];

const CERTIFICATIONS = [
  { category: 'AI & Machine Learning', title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle' },
  { category: 'AI & Machine Learning', title: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild' },
  { category: 'AI & Machine Learning', title: 'AI Upskilling: Technical Foundation', issuer: 'Qualcomm Academy' },
  { category: 'AI & Machine Learning', title: 'Generative AI Literacy', issuer: 'FutureSkills Prime / NASSCOM' },
  { category: 'AI & Machine Learning', title: 'SOAR: AI to be Aware', issuer: 'HCL / NCVET / Skill India' },
  { category: 'AI & Machine Learning', title: 'Startup School: Prompt to Prototype', issuer: 'Google for Startups' },
  { category: 'Cloud & Development', title: 'AWS Solutions Architecture Simulation', issuer: 'Forage / AWS' },
  { category: 'Cloud & Development', title: 'Programming with Python 3.X', issuer: 'Simplilearn SkillUp' },
  { category: 'Data & Analytics', title: 'Deloitte Australia Data Analytics Simulation', issuer: 'Deloitte / Forage' },
  { category: 'Data & Analytics', title: 'Tata Data Visualisation: Empowering Business with Insights', issuer: 'Tata / Forage' },
  { category: 'Data & Analytics', title: 'Tata GenAI Powered Data Analytics', issuer: 'Tata / Forage' },
  { category: 'Cybersecurity & Professional', title: 'Tata Cybersecurity Analyst Job Simulation', issuer: 'Tata / Forage' },
  { category: 'Cybersecurity & Professional', title: 'Accenture Nordics Software Engineering Simulation', issuer: 'Accenture / Forage' },
  { category: 'Cybersecurity & Professional', title: 'Electronic Arts Software Engineering Simulation', issuer: 'EA / Forage' },
  { category: 'Cybersecurity & Professional', title: 'Career Edge — Young Professional', issuer: 'TCS iON' },
];

const ACHIEVEMENTS = [
  {
    icon: Star,
    title: '3LC Data-Centric AI Challenge (Kaggle)',
    desc: 'Participated in a data-centric AI Kaggle challenge focused on improving data quality and enhancing model performance using iterative labeling strategies.',
  },
  {
    icon: Zap,
    title: 'DATA SPRINT 2026 — Quiz Round',
    desc: 'Represented K.L.N. College of Engineering in a competitive technical quiz on data science concepts and applied ML algorithms.',
  },
];

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'AI / GenAI' | 'Full-Stack & Cloud' | 'Cybersecurity' | 'Data Analytics'>('All');

  const filteredProjects =
    selectedFilter === 'All'
      ? SHEHANA_PROJECTS
      : SHEHANA_PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* ── Candidate Profile Bio Banner ───────────────────────────────────────── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                M. SHEHANA SAFREEN
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                CGPA 8.66 · CSE @ K.L.N. College of Engineering
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              Aspiring AI & Software Developer
            </h1>

            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Aspiring AI and Software Developer with a strong computer science background and hands-on experience in <strong>Python 3, RAG architectures, Azure OpenAI, IBM Watson, data analytics, and cloud infrastructure</strong>. Passionate about building evidence-based AI systems and accessible, high-performance web applications.
            </p>
          </div>

          {/* Contact Details Card */}
          <div id="contact" className="bg-slate-950/80 border border-slate-800/90 p-4 rounded-2xl space-y-2.5 text-xs text-slate-300 min-w-[280px]">
            <div className="flex items-center gap-2 text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Madurai, India 625007</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <a href="mailto:shehana201206@gmail.com" className="hover:text-emerald-300 transition-colors">
                shehana201206@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+91 7200702012</span>
            </div>
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-emerald-400" />
              <a
                href="https://linkedin.com/in/shehana-safreen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                linkedin.com/in/shehana-safreen
              </a>
            </div>
          </div>
        </div>

        {/* Core Skills Chips */}
        <div className="pt-4 border-t border-slate-800/80">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            Core Technical Proficiencies
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Python 3',
              'RAG Architectures',
              'Azure OpenAI',
              'IBM Watson',
              'Prompt Engineering',
              'NLP',
              'Pandas & NumPy',
              'Tableau',
              'AWS Core Infrastructure',
              'Azure Cloud',
              'Oracle Cloud (OCI)',
              'Network Security',
              'Port Scanning',
              'TypeScript',
              'Next.js 16',
              'React 19',
              'Tailwind CSS',
              'Agile Sprints',
            ].map((skill, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Ask My Portfolio AI Agent Section ───────────────────────────────────── */}
      <section className="space-y-4">
        <AskPortfolio />
      </section>

      {/* ── Featured Projects Section ──────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <FolderGit2 className="w-4 h-4" />
              Featured Technical Projects
            </div>
            <h2 className="text-2xl font-bold text-white mt-1">
              Engineering Deliverables & Capstones
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1">
            {(['All', 'AI / GenAI', 'Full-Stack & Cloud', 'Cybersecurity', 'Data Analytics'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter as any)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
                  selectedFilter === filter
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              id={proj.slug}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all space-y-5 shadow-xl flex flex-col justify-between scroll-mt-24"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1 text-[11px] font-bold uppercase">
                      <span className="text-emerald-400">{proj.category}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">{proj.timeline}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {proj.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      title="GitHub Repository"
                    >
                      <GitBranch className="w-4 h-4" />
                    </a>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 transition-colors"
                        title="Live Deployment"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {proj.tagline}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((st, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300"
                    >
                      {st}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 text-xs text-slate-300">
                  {proj.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Metrics Box */}
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-300 leading-relaxed flex items-start gap-2">
                  <Award className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Impact:</strong> {proj.metrics}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href="/chat"
                  className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  Analyze in Career AI <Sparkles className="w-3 h-3" />
                </Link>
                <span className="text-[10px] text-slate-500 font-mono">Verified Deliverable</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Education & Experience Grid ────────────────────────────────────────── */}
      <section className="grid lg:grid-cols-12 gap-8">
        {/* Education Column */}
        <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Education</h2>
              <p className="text-xs text-slate-400">Academic qualifications & GPA credentials</p>
            </div>
          </div>

          <div className="space-y-5 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">B.E. Computer Science & Engineering</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 font-bold border border-emerald-800/50">
                  CGPA: 8.66
                </span>
              </div>
              <p className="text-emerald-400 font-medium">K.L.N. College of Engineering · Madurai, India</p>
              <p className="text-slate-500">08/2024 – 05/2028</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">High School Diploma — Computer Science</span>
                <span className="text-slate-400">03/2020 – 05/2024</span>
              </div>
              <p className="text-slate-300">E.B.G. Matric. Hr. Sec. School · Madurai, India</p>
            </div>
          </div>
        </div>

        {/* Experience & Simulations Column */}
        <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Virtual Job Simulations & Experience</h2>
              <p className="text-xs text-slate-400">Practical enterprise simulations (Forage / Industry Leaders)</p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">Accenture Nordics — Software Engineering</p>
              <p className="text-slate-400">Developed modular architecture components, optimized execution speed, and applied agile sprint methodologies.</p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">EA (Electronic Arts) — Software Engineering</p>
              <p className="text-slate-400">Engineered problem-solving frameworks and executed structured testing protocols to enhance release quality.</p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">AWS Solutions Architecture & Cloud Engineering</p>
              <p className="text-slate-400">Designed scalable, highly available cloud infrastructures leveraging core AWS compute and storage services.</p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">Tata Cybersecurity & Threat Assessment</p>
              <p className="text-slate-400">Identified network vulnerabilities, evaluated threat vectors, and implemented defensive countermeasures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Key Achievements & Certifications ──────────────────────────────────── */}
      <section className="grid lg:grid-cols-12 gap-8">
        {/* Key Achievements */}
        <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-5">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Key Achievements</h2>
              <p className="text-xs text-slate-400">Competitive hackathons & technical challenges</p>
            </div>
          </div>

          <div className="space-y-4">
            {ACHIEVEMENTS.map((ach, idx) => {
              const Icon = ach.icon;
              return (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                    <Icon className="w-4 h-4" />
                    <span>{ach.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications Bank */}
        <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Verified Certifications</h2>
                <p className="text-xs text-slate-400">14 credentials across AI, Cloud, Python & Security</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 flex flex-col justify-between text-xs space-y-1.5"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    {cert.issuer}
                  </span>
                  <p className="font-semibold text-white leading-tight">{cert.title}</p>
                </div>
                <span className="text-[10px] text-slate-500">{cert.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

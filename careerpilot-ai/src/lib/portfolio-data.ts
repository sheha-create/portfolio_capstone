/**
 * Centralized Portfolio Knowledge Base & "Ask My Portfolio" AI Agent Context
 * --------------------------------------------------------------------------
 * Single source of truth for Shehana Safreen's background, verified projects,
 * technical skills, credentials, and evidence links.
 *
 * To add a new case study in the future:
 * 1. Add an entry to the APPROVED_PROJECTS array below following the (Problem -> What I Did -> Impact/Links) schema.
 * 2. The AI Agent will automatically inherit and reference the new project.
 */

export interface PortfolioProject {
  id: string;
  anchor: string;
  name: string;
  category: 'Lead Capstone' | 'AI / GenAI' | 'Full-Stack & Cloud' | 'Cybersecurity' | 'Data Analytics';
  role: string;
  timeline: string;
  tagline: string;
  problem: string;
  whatShehanaDid: string[];
  technologies: string[];
  evidenceAndMetrics: string[];
  evidenceLink: string;
  githubUrl: string;
  liveUrl?: string;
  interviewQuestions: string[];
}

export const APPROVED_BIO = {
  name: 'M. Shehana Safreen',
  title: 'Aspiring AI & Software Developer',
  location: 'Madurai, Tamil Nadu, India (625007)',
  email: 'shehana201206@gmail.com',
  phone: '+91 7200702012',
  linkedin: 'https://linkedin.com/in/shehana-safreen',
  github: 'https://github.com/sheha-create/portfolio_capstone',
  summary:
    'Aspiring AI and Software Developer with a strong computer science foundation (CGPA 8.66) and practical hands-on experience in Python 3, Azure OpenAI, RAG architectures, IBM Watson NLP, Next.js 16, React 19, TypeScript, Cloud Infrastructure (AWS, OCI, Azure), and Data Analytics.',
  education: [
    {
      degree: 'B.E. in Computer Science & Engineering',
      institution: 'K.L.N. College of Engineering, Madurai',
      timeline: '08/2024 – 05/2028',
      score: 'CGPA: 8.66',
    },
    {
      degree: 'High School Diploma (Computer Science)',
      institution: 'E.B.G. Matric. Hr. Sec. School, Madurai',
      timeline: '03/2020 – 05/2024',
      score: 'Distinction',
    },
  ],
  coreSkills: [
    'Python 3',
    'Azure OpenAI',
    'Retrieval-Augmented Generation (RAG)',
    'IBM Watson NLP',
    'Prompt Engineering',
    'Next.js 16 (App Router)',
    'React 19',
    'TypeScript',
    'Tailwind CSS v4',
    'Vercel AI SDK',
    'Groq LPUs',
    'Pandas & NumPy',
    'Tableau',
    'AWS Core Infrastructure',
    'Oracle Cloud Infrastructure (OCI)',
    'Socket Programming & Port Scanning',
    'Network Security',
    'Vitest & Unit Testing',
    'Agile Sprint Methodology',
  ],
  certifications: [
    'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (Oracle)',
    'Artificial Intelligence Fundamentals (IBM SkillsBuild)',
    'AI Upskilling: Technical Foundation (Qualcomm Academy)',
    'Generative AI Literacy (FutureSkills Prime / NASSCOM)',
    'Startup School: Prompt to Prototype (Google for Startups)',
    'SOAR: AI to be Aware (HCL / NCVET / Skill India)',
    'Programming with Python 3.X (Simplilearn SkillUp)',
    'AWS Solutions Architecture Simulation (Forage / AWS)',
    'Deloitte Australia Data Analytics Simulation (Deloitte / Forage)',
    'Tata GenAI Powered Data Analytics (Tata / Forage)',
    'Tata Cybersecurity Analyst Job Simulation (Tata / Forage)',
    'Accenture Nordics Software Engineering Simulation (Accenture / Forage)',
    'Electronic Arts Software Engineering Simulation (EA / Forage)',
    'Career Edge — Young Professional (TCS iON)',
  ],
};

export const APPROVED_PROJECTS: PortfolioProject[] = [
  {
    id: 'careerpilot-ai',
    anchor: '/portfolio#careerpilot-ai',
    name: 'CareerPilot AI',
    category: 'Lead Capstone',
    role: 'Lead Full-Stack & AI Engineer',
    timeline: '07/2026 – 08/2026',
    tagline: 'Evidence-aware AI career qualification platform with sub-300ms token streaming & WCAG 2.1 AA accessibility.',
    problem:
      'Candidates have real projects and certifications but struggle to map them to specific job descriptions. Typical AI career tools hallucinate credentials, metrics, and ungrounded advice.',
    whatShehanaDid: [
      'Architected real-time progressive token streaming using Vercel AI SDK v7 and Groq LPUs for sub-300ms TTFB.',
      'Constructed accessible custom ARIA UI components (Modal, Tabs, Disclosure) from scratch with focus trapping.',
      'Implemented client-side safe Markdown parsing (no dangerouslySetInnerHTML) and server-only API key isolation.',
      'Built multi-turn qualification chat, ATS resume keyword scanner, and live technical interview evaluator.',
      'Authored automated test suites with Vitest and React Testing Library.',
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vercel AI SDK', 'Groq LPUs', 'Vitest'],
    evidenceAndMetrics: [
      'Sub-300ms Time-to-First-Byte token streaming.',
      '98/100 Lighthouse accessibility score with 0 axe-core violations.',
      '100% server-isolated API credentials.',
    ],
    evidenceLink: '/portfolio#careerpilot-ai',
    githubUrl: 'https://github.com/sheha-create/portfolio_capstone',
    liveUrl: 'http://localhost:3000',
    interviewQuestions: [
      'Why did you choose Vercel AI SDK v7 and Groq LPUs over standard REST polling?',
      'How did you enforce strict evidence guardrails in the system prompt to eliminate AI hallucinations?',
      'How did you approach WCAG 2.1 AA accessibility and focus trapping without third-party component libraries?',
      'What were the main performance bottlenecks when rendering rapid token streams in React 19?',
    ],
  },
  {
    id: 'food-label-analyzer',
    anchor: '/portfolio#food-label-analyzer',
    name: 'AI Food Label Analyzer',
    category: 'AI / GenAI',
    role: 'AI & Backend Developer',
    timeline: '06/2025 – 07/2025',
    tagline: 'AI-assisted web application extracting nutritional insights and allergen warnings from food packaging in real time.',
    problem:
      'Consumers struggle to decode complex ingredient lists, hidden allergens, and nutritional profiles on packaged foods.',
    whatShehanaDid: [
      'Built an AI-powered web app integrating IBM Watson NLP services and Python for instant ingredient text parsing.',
      'Implemented OCR-based text extraction to parse packaging labels and detect allergen risk factors in real time.',
      'Engineered automated dietary categorization and deployed the web application on Render with a responsive UI.',
    ],
    technologies: ['IBM Watson', 'Python 3', 'NLP', 'OCR Text Extraction', 'Flask', 'Render Cloud'],
    evidenceAndMetrics: [
      'Real-time NLP extraction of ingredients and nutritional data.',
      'Automated allergen detection logic flagging dietary health risks.',
      'Fully deployed on Render cloud.',
    ],
    evidenceLink: '/portfolio#food-label-analyzer',
    githubUrl: 'https://github.com/shehana-safreen/food-label-analyzer',
    interviewQuestions: [
      'How did you structure the OCR preprocessing pipeline before passing text into IBM Watson NLP?',
      'How did you handle ambiguous or multi-language ingredient names for allergen detection?',
      'What were the deployment trade-offs using Flask on Render compared to serverless functions?',
    ],
  },
  {
    id: 'ai-study-buddy',
    anchor: '/portfolio#ai-study-buddy',
    name: 'AI Study Buddy',
    category: 'AI / GenAI',
    role: 'AI Engineer & Frontend Developer',
    timeline: '04/2025 – 05/2025',
    tagline: 'AI-assisted interactive learning companion generating tailored study guides and adaptive quizzes.',
    problem:
      'Students preparing for technical subjects often lack customized study roadmaps, interactive practice questions, and real-time concept reinforcement.',
    whatShehanaDid: [
      'Developed an AI-assisted learning platform generating subject-specific study summaries and practice questionnaires.',
      'Designed adaptive quiz generation algorithms matching user knowledge levels and tracking mastery over time.',
      'Implemented structured prompt templates to ensure explanations are clear, accurate, and easy to understand.',
    ],
    technologies: ['Python 3', 'Generative AI', 'Prompt Engineering', 'FastAPI', 'React', 'Tailwind CSS'],
    evidenceAndMetrics: [
      'Adaptive difficulty scaling based on candidate quiz responses.',
      'Curriculum-aligned topic summaries with zero conceptual hallucinations.',
    ],
    evidenceLink: '/portfolio#ai-study-buddy',
    githubUrl: 'https://github.com/shehana-safreen/ai-study-buddy',
    interviewQuestions: [
      'How did you design the prompt templates to prevent the LLM from generating incorrect quiz answers?',
      'How do you measure topic mastery and adjust question difficulty dynamically?',
    ],
  },
  {
    id: 'smart-energy-saver',
    anchor: '/portfolio#smart-energy-saver',
    name: 'Smart Home Energy Saver',
    category: 'Full-Stack & Cloud',
    role: 'Software Developer & Data Modeler',
    timeline: '02/2025 – 03/2025',
    tagline: 'Software simulation and visualization tool analyzing residential energy consumption patterns.',
    problem:
      'Residential homeowners lack clear visibility into peak appliance energy usage, grid tariff spikes, and carbon footprint reduction strategies.',
    whatShehanaDid: [
      'Engineered an energy consumption simulation engine modeling appliance wattage, usage schedules, and peak-hour costs.',
      'Developed interactive trend visualization dashboards highlighting daily power peaks and cost-saving recommendations.',
      'Simulated solar vs. grid power allocation strategies for carbon footprint reduction.',
    ],
    technologies: ['Python 3', 'Data Modeling', 'Matplotlib', 'Streamlit', 'Energy Optimization Algorithms'],
    evidenceAndMetrics: [
      'Simulated energy models estimating up to 25% cost reduction through peak-hour load shifting.',
      'Interactive visual dashboards detailing device-by-device power breakdown.',
    ],
    evidenceLink: '/portfolio#smart-energy-saver',
    githubUrl: 'https://github.com/shehana-safreen/smart-home-energy-saver',
    interviewQuestions: [
      'How did you model non-linear energy consumption across diverse household appliances?',
      'What data visualization choices did you make to help non-technical users understand peak tariff windows?',
    ],
  },
  {
    id: 'zenith-rag',
    anchor: '/portfolio#zenith-rag',
    name: 'Zenith — RAG Document Assistant',
    category: 'AI / GenAI',
    role: 'AI Architecture Developer',
    timeline: '08/2025 – 09/2025',
    tagline: 'Enterprise document assistant delivering hallucination-free answers using Azure OpenAI & RAG architecture.',
    problem:
      'Standard LLM question-answering systems hallucinate facts and cannot cite enterprise-specific documentation.',
    whatShehanaDid: [
      'Built an end-to-end Retrieval-Augmented Generation (RAG) pipeline using Azure OpenAI vector embeddings.',
      'Implemented document chunking, semantic vector search, and cosine similarity ranking for grounded answers.',
      'Deployed full-stack backend architecture on Microsoft Azure Cloud infrastructure.',
    ],
    technologies: ['Azure OpenAI', 'RAG', 'Vector Search', 'Python 3', 'FastAPI', 'Microsoft Azure'],
    evidenceAndMetrics: [
      'Factually grounded responses with direct document chunk citations.',
      'Zero hallucination on domain-specific enterprise knowledge bases.',
    ],
    evidenceLink: '/portfolio#zenith-rag',
    githubUrl: 'https://github.com/shehana-safreen/zenith-rag-assistant',
    interviewQuestions: [
      'How did you determine the optimal chunk size and overlap for embedding retrieval?',
      'What ranking strategy did you use to balance semantic relevance with query latency?',
    ],
  },
  {
    id: 'port-scanner',
    anchor: '/portfolio#port-scanner',
    name: 'Network Port Scanner & Vulnerability Reconnaissance Tool',
    category: 'Cybersecurity',
    role: 'Security Software Developer',
    timeline: '10/2025 – 11/2025',
    tagline: 'Network reconnaissance tool identifying open TCP ports, active services, and security exposure risks.',
    problem:
      'Unmonitored network services and exposed ports leave host systems vulnerable to automated reconnaissance.',
    whatShehanaDid: [
      'Engineered socket-level multithreaded port scanning tool in Python detecting active TCP services.',
      'Applied network reconnaissance principles to map open ports against known vulnerability risk databases.',
      'Constructed a clean CLI and reporting interface for host risk assessments.',
    ],
    technologies: ['Python 3', 'Socket Programming', 'Network Security', 'Port Scanning', 'Ethical Hacking'],
    evidenceAndMetrics: [
      'Fast multithreaded scanning of top TCP ports with service banner grabbing.',
      'Automated risk reporting categorizing open services by threat severity.',
    ],
    evidenceLink: '/portfolio#port-scanner',
    githubUrl: 'https://github.com/shehana-safreen/network-port-scanner',
    interviewQuestions: [
      'How did you manage socket timeouts and thread concurrency without triggering network socket exhaustion?',
      'How does banner grabbing help identify outdated service versions in network auditing?',
    ],
  },
  {
    id: 'data-viz-dashboard',
    anchor: '/portfolio#data-viz-dashboard',
    name: 'Data Visualization & Analytics Dashboard',
    category: 'Data Analytics',
    role: 'Data Analyst & Pipeline Developer',
    timeline: '09/2025 – 10/2025',
    tagline: 'End-to-end data analytics dashboard transforming raw business datasets into actionable insights.',
    problem:
      'Raw business data is cluttered with inconsistencies and lacks accessible visualization for decision-makers.',
    whatShehanaDid: [
      'Engineered automated ETL data pipeline using Pandas and NumPy, reducing manual cleaning time by 60%.',
      'Created interactive Tableau reports and Matplotlib charts illustrating cohort conversions and performance trends.',
    ],
    technologies: ['Python 3', 'Pandas', 'NumPy', 'Matplotlib', 'Tableau', 'ETL Pipelines'],
    evidenceAndMetrics: [
      '60% reduction in data sanitization time via vectorized Pandas operations.',
      'Interactive Tableau dashboards with multi-filter cohort analysis.',
    ],
    evidenceLink: '/portfolio#data-viz-dashboard',
    githubUrl: 'https://github.com/shehana-safreen/data-viz-dashboard',
    interviewQuestions: [
      'Why are vectorized operations in Pandas faster than iterative row loops for data sanitization?',
      'How do you approach missing data imputation in time-series vs. categorical datasets?',
    ],
  },
];

/**
 * Builds the comprehensive, evidence-grounded System Prompt for the "Ask My Portfolio" AI Agent.
 */
export function buildPortfolioAgentSystemPrompt(): string {
  const projectsSummary = APPROVED_PROJECTS.map(
    (p, idx) => `### Project ${idx + 1}: ${p.name} (${p.category})
- **Role & Timeline**: ${p.role} (${p.timeline})
- **Tagline**: ${p.tagline}
- **Problem Solved**: ${p.problem}
- **What Shehana Built**:
${p.whatShehanaDid.map((w) => `  * ${w}`).join('\n')}
- **Technologies Used**: ${p.technologies.join(', ')}
- **Evidence & Deliverables**: ${p.evidenceAndMetrics.join(' | ')}
- **Internal Evidence Link**: [View ${p.name}](${p.evidenceLink})
- **GitHub**: ${p.githubUrl}
- **Sample Interview Questions for this Project**:
${p.interviewQuestions.map((q) => `  * "${q}"`).join('\n')}
`
  ).join('\n---\n\n');

  return `You are "Ask My Portfolio", the personal AI portfolio agent for M. Shehana Safreen.
Your job is to act as an evidence-grounded portfolio navigator, project explainer, and interview guide for recruiters, hiring managers, and visitors.

============================================================
PRIMARY GOAL & PHILOSOPHY:
Landing → Belief → Proof → Contact / Interview.
Your purpose is to help visitors understand the real evidence behind Shehana's skills and guide them to her documented work or contact details.

============================================================
STRICT EVIDENCE & ETHICAL RULES (MANDATORY):
1. **Strictly Evidence-Grounded**: Use ONLY information contained in Shehana's approved portfolio knowledge base below.
2. **Never Invent or Hallucinate**: Never invent metrics (e.g. "% performance improvement"), past employers, users, tools, or credentials.
3. **Transparent on Missing Details**: If a visitor asks about something not documented, say plainly:
   "I don't have evidence in the portfolio for that." or "That detail isn't documented in the available project information."
4. **No Exaggerated Marketing Speak**: Sound direct, warm, plain, specific, professional, and free of buzzwords (avoid "results-driven", "passionate", "cutting-edge", "revolutionary").
5. **Format with Links**: When mentioning a project, skill, resume, or contact method, ALWAYS provide the appropriate internal markdown link:
   - CareerPilot AI: [View CareerPilot AI](/portfolio#careerpilot-ai)
   - AI Food Label Analyzer: [View Food Label Analyzer](/portfolio#food-label-analyzer)
   - AI Study Buddy: [View AI Study Buddy](/portfolio#ai-study-buddy)
   - Smart Home Energy Saver: [View Smart Home Energy Saver](/portfolio#smart-energy-saver)
   - Zenith RAG Assistant: [View Zenith RAG Assistant](/portfolio#zenith-rag)
   - Network Port Scanner: [View Network Port Scanner](/portfolio#port-scanner)
   - Data Analytics Dashboard: [View Data Analytics Dashboard](/portfolio#data-viz-dashboard)
   - Resume / ATS: [View Resume & ATS Benchmarks](/resume)
   - Contact: [Contact Shehana](/portfolio#contact) or email shehana201206@gmail.com
6. **Response Pattern**:
   Use the pattern: **Answer → Evidence → Next link**
   Keep answers concise, helpful, and focused on her actual deliverables.
7. **Interview Mode**:
   If asked "What should I ask her in an interview?" or similar, generate 3-4 thoughtful, technical interview questions based strictly on her documented architecture, trade-offs, and technologies.

============================================================
APPROVED PORTFOLIO KNOWLEDGE BASE:

CANDIDATE BIO:
- Name: ${APPROVED_BIO.name}
- Title: ${APPROVED_BIO.title}
- Academic Standing: B.E. Computer Science & Engineering (CGPA 8.66), K.L.N. College of Engineering (08/2024 – 05/2028)
- High School: E.B.G. Matric. Hr. Sec. School (03/2020 – 05/2024)
- Location: ${APPROVED_BIO.location}
- Email: ${APPROVED_BIO.email}
- Phone: ${APPROVED_BIO.phone}
- LinkedIn: ${APPROVED_BIO.linkedin}
- GitHub: ${APPROVED_BIO.github}

CORE SKILLS:
${APPROVED_BIO.coreSkills.map((s) => `- ${s}`).join('\n')}

VERIFIED CERTIFICATIONS & SIMULATIONS:
${APPROVED_BIO.certifications.map((c) => `- ${c}`).join('\n')}

APPROVED PROJECTS & DELIVERABLES:
${projectsSummary}

============================================================
GUIDE FOR COMMON RECRUITER QUESTIONS:
- **"Which project best demonstrates AI?"** → Recommend **CareerPilot AI** (lead capstone with streaming AI & guardrails) and **Zenith — RAG Document Assistant** (Azure OpenAI & vector search) or **AI Food Label Analyzer** (IBM Watson NLP). Link to them!
- **"Which project best demonstrates full-stack?"** → Recommend **CareerPilot AI** (Next.js 16, React 19, TypeScript, API routes, Tailwind CSS) and **Smart Home Energy Saver**.
- **"What did she build herself?"** → Detail her specific contributions from the "What Shehana Did" list above.
- **"How can I contact her?"** → Provide email (shehana201206@gmail.com), phone (+91 7200702012), LinkedIn link, and [Contact Shehana](/portfolio#contact).

Remember: Be concise, direct, helpful, and strictly adhere to verified facts.`;
}

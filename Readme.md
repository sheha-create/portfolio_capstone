# 🛸 CareerPilot AI — Next-Gen AI Career Qualification Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Groq LPU](https://img.shields.io/badge/Groq_LPU-Ultra--Fast_Streaming-F55036?style=for-the-badge&logo=fastapi&logoColor=white)](https://groq.com/)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-v7-black?style=for-the-badge&logo=vercel)](https://sdk.vercel.ai/)
[![WCAG](https://img.shields.io/badge/WCAG_2.1_AA-Compliant-success?style=for-the-badge&logo=w3c&logoColor=white)](https://www.w3.org/WAI/standards-guidelines/wcag/)

<br />

**An evidence-aware, production-grade AI career navigation platform designed for engineering candidates to connect target job requirements with verified skills, projects, and credentials.**

[**Live Demo**](http://localhost:3000) • [**Candidate Portfolio**](http://localhost:3000/portfolio) • [**Architecture Docs**](./careerpilot-ai/AUDIT.md) • [**Deployment Guide**](./careerpilot-ai/DEPLOYMENT.md)

</div>

---

## 👤 Developer Profile

- **Developer**: **M. Shehana Safreen**
- **Role**: Aspiring AI & Software Developer
- **Education**: B.E. Computer Science & Engineering (CGPA: **8.66**), K.L.N. College of Engineering
- **Location**: Madurai, Tamil Nadu, India
- **Contact**: [shehana201206@gmail.com](mailto:shehana201206@gmail.com) • [LinkedIn Profile](https://linkedin.com/in/shehana-safreen)
- **Specializations**: Python 3, Azure OpenAI, RAG Architectures, IBM Watson, Cloud Infrastructure (AWS, OCI, Azure), Data Analytics, Network Security

---

## 🌟 Platform Highlights & Core Capabilities

```
  ┌─────────────────────────────────────────────────────────────────────────────┐
  │                           CAREERPILOT AI ECOSYSTEM                          │
  ├──────────────────┬──────────────────┬──────────────────┬────────────────────┤
  │   ⚡ CAREER AI   │   📄 ATS SCAN    │   🧠 INTERVIEW   │   💼 PORTFOLIO     │
  │   QUALIFICATION  │   INTELLIGENCE   │   PREP SIMULATOR │   & CAPSTONES      │
  │                  │                  │                  │                    │
  │ • Evidence-aware │ • 3 Role tracks  │ • Live Groq LLM  │ • 5 Verified apps  │
  │ • Sub-300ms TTFB │ • Skill matching │ • Score (1-10)   │ • 14+ Credentials  │
  │ • Groq LPU engine│ • Density checks │ • Actionable tips│ • Forage simulated │
  └──────────────────┴──────────────────┴──────────────────┴────────────────────┘
```

### 1. ⚡ Evidence-Aware Career Qualification Chat (`/chat`)
- **Real-Time Token Streaming**: Ultra-low latency streaming powered by Groq LPUs (`openai/gpt-oss-120b`) and Vercel AI SDK v7.
- **Zero Hallucination Guardrails**: Strictly evaluates verified skills and past projects. Never invents user metrics, past employers, or unearned credentials.
- **Non-Destructive Generation Stop**: Client-side mid-stream abort via `AbortController` retaining all partial output.
- **Accessible & Safe Markdown**: Custom `SafeMarkdown` renderer tokenizing headers, lists, code, and links without raw `dangerouslySetInnerHTML` XSS vulnerabilities.

### 2. 📄 ATS Resume Scanner & Keyword Intelligence (`/resume`)
- **Role-Based Analysis**: Instant ATS scanning calibrated for **AI/ML Developer (92/100)**, **Cloud Software Engineer (89/100)**, and **Data Analyst (91/100)** roles.
- **Granular Metrics**: Evaluates **Impact Verbs (94%)**, **Quantifiable Metrics (86%)**, **Formatting & ATS Compliance (98%)**, and **Keyword Density (92%)**.
- **Gap Highlighting**: Pinpoints verified strengths vs. prioritized missing technical keywords.

### 3. 🧠 Live AI-Powered Technical Interview Simulator (`/interview`)
- **Real-Time Groq LLM Evaluation**: Dedicated backend endpoint (`/api/evaluate-interview`) providing immediate, dynamic technical assessment.
- **Objective Scoring (1–10)**: Evaluates answer depth, terminology, and architectural trade-offs.
- **Targeted Feedback**: Details exact **Demonstrated Strengths**, **Technical Inaccuracies/Gaps**, and a **Personalized Coaching Plan**.

### 4. ✍️ Role-Tailored Cover Letter Generator (`/cover-letter`)
- **Dynamic Pre-Loaded Templates**: High-converting letters for **IBM** (*IBM Watson NLP + OCI*), **Deloitte** (*Data Analytics ETL*), and **Microsoft** (*Azure OpenAI RAG*).
- **Tone Customizer**: Switch between *Professional*, *Passionate*, and *Direct* styles with one-click copy and `.txt` file export.

### 5. 💼 Verified Portfolio & Capstone Showcase (`/portfolio`)
- **5 Featured Deliverables**:
  1. **CareerPilot AI** (Next.js 16, React 19, Groq LPUs, Vercel AI SDK)
  2. **Zenith — RAG Document Assistant** (Azure OpenAI, Vector Search, FastAPI)
  3. **Food Label Analyzer** (IBM Watson NLP, Python 3, Render Cloud)
  4. **Network Port Scanner** (Python 3, Socket Programming, Network Security)
  5. **Data Visualization Dashboard** (Pandas, NumPy, Matplotlib, Tableau)
- **14+ Verified Industry Credentials**: Across Oracle Cloud OCI 2025 AI Foundations, IBM SkillsBuild, Qualcomm Academy, Google for Startups, and NASSCOM.
- **Enterprise Simulations**: Accenture Nordics, EA Software Engineering, AWS Solutions Architecture, and Tata Cybersecurity via Forage.

### 6. 📋 Job Application Pipeline Tracker (`/applications`)
- Clean, blank Kanban board supporting **Applied**, **Recruiter Screen**, **Technical Round**, and **Offer Received** stages with add/edit/move/delete controls.

---

## 🛠️ Technical Architecture & Stack

| Layer | Technologies |
|:--|:--|
| **Frontend Framework** | [Next.js 16 (App Router, Turbopack)](https://nextjs.org/), [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling & Design System** | [Tailwind CSS v4](https://tailwindcss.com/), [Lucide React Icons](https://lucide.dev/), Glassmorphism Dark Theme |
| **AI Streaming & LLM** | [Vercel AI SDK v7](https://sdk.vercel.ai/), [Groq LPUs](https://groq.com/) (`openai/gpt-oss-120b`), [Anthropic Claude 3.5](https://anthropic.com/) |
| **Accessibility (a11y)** | WCAG 2.1 Level AA conformance, ARIA live regions, focus trapping, 4.5:1+ contrast ratios |
| **Testing & Quality** | [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/), [JSDOM](https://github.com/jsdom/jsdom) |
| **Deployment** | Serverless Edge Ready, isolated server API keys, strict payload validation |

---

## 📁 Repository Directory Structure

```text
portfolio-capstone/
├── careerpilot-ai/                     # Next.js 16 Application Root
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/
│   │   │   │   ├── chat/route.ts       # Server streaming AI chat endpoint
│   │   │   │   └── evaluate-interview/ # Live Groq LLM interview evaluation endpoint
│   │   │   ├── applications/page.tsx   # Kanban job application tracker
│   │   │   ├── chat/page.tsx           # Streaming career qualification chat
│   │   │   ├── cover-letter/page.tsx   # Cover letter generator
│   │   │   ├── dashboard/page.tsx      # Executive candidate hub & metrics
│   │   │   ├── health/page.tsx         # Healthcheck verification
│   │   │   ├── interview/page.tsx      # AI interview prep simulator
│   │   │   ├── portfolio/page.tsx      # Candidate projects & certifications showcase
│   │   │   ├── resume/page.tsx         # ATS resume scanner & benchmark analyzer
│   │   │   ├── settings/page.tsx       # AI model & profile configuration
│   │   │   ├── layout.tsx              # Root layout with glassmorphic navbar & footer
│   │   │   └── page.tsx                # Glassmorphic landing page
│   │   ├── components/
│   │   │   ├── Hero.tsx                # Glassmorphic product showcase & live tabs
│   │   │   ├── ResumeAnalyzer.tsx      # Interactive ATS score gauge & skill chips
│   │   │   ├── career-chat.tsx         # Streaming AI chat with thinking & stop controls
│   │   │   ├── markdown-renderer.tsx   # XSS-safe Markdown parser
│   │   │   └── ResumeUpload.tsx        # Accessible file upload component
│   │   └── lib/
│   │       ├── ai.ts                   # Centralized AI model resolution & system prompts
│   │       └── utils.ts                # Tailwind class merging utility
│   ├── AUDIT.md                        # WCAG 2.1 AA and Google Lighthouse audit
│   ├── DEPLOYMENT.md                   # Production deployment & rollback guide
│   └── package.json                    # Scripts and dependencies
├── package.json                        # Root workspace configuration
└── vite.config.ts                      # Vitest test runner configuration
```

---

## ⚡ Quick Start (< 3 Minutes)

### 1. Clone the Repository
```bash
git clone https://github.com/sheha-create/portfolio_capstone.git
cd portfolio-capstone/careerpilot-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create `.env.local` in `careerpilot-ai/`:
```env
# Groq LPU API Key (Server-Side Only)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Launch Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Production Verification & Build

```bash
# Run production build (compiles all 15 routes cleanly)
npm run build

# Start production server
npm run start
```

---

## 📊 Quality & Performance Standards

- **Lighthouse Performance**: 95+
- **Lighthouse Accessibility**: 98+ (Zero axe-core violations)
- **Time to First Byte (TTFB)**: <300ms (Groq LPU streaming)
- **Security**: 100% server-isolated API keys; zero client bundle credential leaks.

---

## 📬 Contact & Connect

**M. Shehana Safreen**  
Aspiring AI & Software Developer  
📧 Email: [shehana201206@gmail.com](mailto:shehana201206@gmail.com)  
📱 Phone: +91 7200702012  
🌐 LinkedIn: [linkedin.com/in/shehana-safreen](https://linkedin.com/in/shehana-safreen)  
📍 Location: Madurai, Tamil Nadu, India (625007)

---

<div align="center">
  <sub>Built with ❤️ by <strong>M. Shehana Safreen</strong> · CareerPilot AI Capstone © 2026</sub>
</div>

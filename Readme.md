# 🛸 CareerPilot AI — Evidence-Aware Career Qualification Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Groq LPU](https://img.shields.io/badge/Groq_LPU-Ultra--Fast_Streaming-F55036?style=for-the-badge&logo=fastapi&logoColor=white)](https://groq.com/)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-v7-black?style=for-the-badge&logo=vercel)](https://sdk.vercel.ai/)
[![WCAG](https://img.shields.io/badge/WCAG_2.1_AA-Compliant-success?style=for-the-badge&logo=w3c&logoColor=white)](https://www.w3.org/WAI/standards-guidelines/wcag/)

<br />

**A production-ready, evidence-grounded AI career acceleration platform engineered for students and early-career developers to bridge the gap between candidate qualifications and technical job requirements.**

[**Live Demo**](http://localhost:3000) • [**Candidate Portfolio**](http://localhost:3000/portfolio) • [**Architecture Audit**](./careerpilot-ai/AUDIT.md) • [**Deployment Guide**](./careerpilot-ai/DEPLOYMENT.md)

</div>

---

## 👤 Developer & Portfolio Overview

- **Developer**: **M. Shehana Safreen**
- **Role**: Aspiring AI & Software Developer
- **Education**: B.E. Computer Science & Engineering (**CGPA: 8.66**), K.L.N. College of Engineering
- **Location**: Madurai, Tamil Nadu, India (625007)
- **Contact**: [shehana201206@gmail.com](mailto:shehana201206@gmail.com) • +91 7200702012 • [LinkedIn Profile](https://linkedin.com/in/shehana-safreen)
- **Core Stack**: Python 3, Azure OpenAI, RAG Architectures, IBM Watson NLP, Next.js 16, React 19, TypeScript, Cloud Infrastructure (AWS, OCI, Azure), Network Security

---

## 1. Project Overview

**CareerPilot AI** is a production-grade, full-stack AI career platform designed to help students, new graduates, and early-career software engineers qualify for technical roles with evidence-aware precision. 

The platform turns vague career-fit questions into verifiable strengths, concrete evidence gaps, and actionable interview preparation. Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and the **Vercel AI SDK v7**, it delivers sub-300ms token streaming powered by **Groq LPUs** (`openai/gpt-oss-120b`) with an **Anthropic Claude 3.5 Sonnet** fallback.

---

## 2. Problem Being Solved

| The Traditional Challenge | How CareerPilot AI Solves It |
|:--|:--|
| **Hallucinated / Generic Career Advice**: Standard LLMs invent credentials, metrics, and past companies when asked for career fit. | **Strict Evidence Grounding**: The system prompt strictly prohibits invented metrics or credentials; only candidate-supplied deliverables are evaluated. |
| **Opaque ATS Rejections**: Candidates do not know why resumes fail automated applicant tracking systems. | **Role-Calibrated ATS Scanner**: Instant breakdown across impact verbs, quantifiable metrics, formatting, and keyword density. |
| **Generic Interview Practice**: Static flashcard questions lack real-time scoring and architectural depth. | **Live Groq LLM Technical Evaluator**: Evaluates answers on a 1–10 scale, highlighting demonstrated strengths, technical gaps, and model answers. |
| **Disconnected Application Workflow**: Tracking jobs across spreadsheets and note apps leads to missed deadlines. | **Integrated Kanban Pipeline**: Blank-by-default application board tracking Applied, Screening, Interview, and Offer stages. |

---

## 3. Features

### ⚡ Evidence-Aware Career Qualification Chat (`/chat`)
- **Progressive Token Streaming**: Sub-300ms Time-to-First-Byte (TTFB) token streaming using HTTP chunked transfer encoding via Groq LPUs.
- **Thinking State & Stop Generation**: Animated loading indicator before first token arrival, with non-destructive mid-stream abort via `AbortController`.
- **Multi-Turn Context**: Maintains conversational history across turns for iterative gap analysis.
- **Safe Markdown Rendering**: Custom `SafeMarkdown` parser tokenizing headers, lists, code, and bold text without `dangerouslySetInnerHTML` XSS risks.

### 📄 ATS Resume Scanner & Gap Analysis (`/resume`)
- **Multi-Role Calibrated Scans**: Tailored benchmarks for **AI/ML Developer (92/100)**, **Cloud Engineer (89/100)**, and **Data Analyst (91/100)**.
- **4-Metric Progress Bars**: Evaluates Impact Verbs (94%), Quantifiable Metrics (86%), ATS Compliance (98%), and Keyword Density (92%).
- **Keyword Gap Highlighting**: Explicitly identifies verified skills vs. missing high-impact technical keywords.

### 🧠 Live AI-Powered Technical Interview Simulator (`/interview`)
- **Dedicated Backend Route (`/api/evaluate-interview`)**: Evaluates candidate technical responses in real time using Groq LLM with structured JSON parsing.
- **Objective Scoring (1–10)**: Analyzes depth, accuracy, and trade-off awareness.
- **Actionable Breakdown**: Separates *Demonstrated Strengths*, *Technical Gaps & Inaccuracies*, and *Personalized Coaching Feedback*.

### ✍️ Role-Tailored Cover Letter Generator (`/cover-letter`)
- **Pre-Configured Templates**: Tailored for **IBM** (*IBM Watson NLP + OCI*), **Deloitte** (*Data Analytics ETL*), and **Microsoft** (*Azure OpenAI RAG*).
- **Tone Customization**: Select between *Professional*, *Passionate*, and *Direct* tones with instant clipboard copy and `.txt` file download.

### 📊 Executive Candidate Hub (`/dashboard`)
- **Profile Overview**: Displays candidate CGPA (8.66), university, and active qualification status.
- **4 Key Qualification Tiles**: ATS Score (92/100), Verified Certifications (14+), Portfolio Projects (5), and Academic Standing.
- **6 Workspace Navigation Cards**: Direct access to all core platform modules.

### 💼 Verified Projects Showcase (`/portfolio`)
- **5 Featured Deliverables**:
  1. **CareerPilot AI** (Next.js 16, React 19, TypeScript, Groq LPUs, Vercel AI SDK)
  2. **Zenith — RAG Document Assistant** (Azure OpenAI, Vector Search, FastAPI, Microsoft Azure)
  3. **Food Label Analyzer** (IBM Watson NLP, Python 3, Flask, Render Cloud)
  4. **Network Port Scanner** (Python 3, Socket Programming, Network Security)
  5. **Data Visualization Dashboard** (Pandas, NumPy, Matplotlib, Tableau)
- **14+ Verified Credentials**: Oracle Cloud OCI 2025 AI Foundations, IBM SkillsBuild, Qualcomm Academy, Google for Startups, NASSCOM.
- **Forage Enterprise Simulations**: Accenture Nordics, EA Software Engineering, AWS Solutions Architecture, Tata Cybersecurity.

### 📋 Job Application Pipeline Tracker (`/applications`)
- **Clean Kanban Board**: Starts blank for real data entry with status filters, search bar, and stage transitions (Applied → Screening → Interview → Offer).

---

## 4. Technology Stack

| Layer | Technology | Purpose |
|:--|:--|:--|
| **Frontend Framework** | Next.js 16.2 (App Router, Turbopack) | Server Components, fast route compilation, optimized static generation |
| **UI Library** | React 19.2 | Modern concurrent rendering, hooks, and client state |
| **Language** | TypeScript 5 | End-to-end type safety and strict schema interfaces |
| **Styling** | Tailwind CSS v4 + Lucide Icons | Glassmorphic dark UI, responsive grids, sleek micro-interactions |
| **AI Integration** | Vercel AI SDK v7 (`ai`, `@ai-sdk/groq`) | Progressive streaming, UI message conversions, and abort handling |
| **Primary LLM Engine** | Groq LPUs (`openai/gpt-oss-120b`) | Ultra-fast token streaming (~300 tok/s) and sub-300ms TTFB |
| **Fallback LLM Engine** | Anthropic Claude (`claude-3-5-sonnet-20241022`) | Reliable fallback for complex reasoning tasks |
| **Testing Suite** | Vitest + React Testing Library + JSDOM | Unit, integration, and accessibility test suites |

---

## 5. Installation Instructions

Ensure you have **Node.js v20+** installed on your system.

```bash
# 1. Clone the repository
git clone https://github.com/sheha-create/portfolio_capstone.git

# 2. Navigate to the Next.js application directory
cd portfolio-capstone/careerpilot-ai

# 3. Install dependencies
npm install
```

---

## 6. Environment Variable Setup

Create a `.env.local` file inside the `careerpilot-ai/` directory:

```bash
cp .env.example .env.local
```

Populate the following variables:

```env
# Groq LPU API Key (Server-side only — never expose to client)
GROQ_API_KEY=gsk_your_groq_api_key_here

# Active Groq Model
GROQ_MODEL=openai/gpt-oss-120b

# Optional: Anthropic Fallback API Key
# ANTHROPIC_API_KEY=sk-ant-your_anthropic_key_here

# Application Base URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
```

> **Security Note**: All API keys are accessed strictly server-side in API route handlers (`/api/chat`, `/api/evaluate-interview`). They are never prefixed with `NEXT_PUBLIC_` and never included in browser client bundles.

---

## 7. How to Run Locally

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run Production Build & Serve
```bash
# Build optimized production bundle
npm run build

# Start production server
npm run start
```

---

## 8. Architecture Overview

### System Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT BROWSER                                 │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────────────────┐  │
│  │   Career AI Chat │  │   ATS Scanner    │  │  Interview Simulator      │  │
│  │  (useChat Hook)  │  │  (Score Engine)  │  │ (Dynamic Evaluation Form) │  │
│  └─────────┬────────┘  └────────┬─────────┘  └─────────────┬─────────────┘  │
└────────────┼────────────────────┼──────────────────────────┼────────────────┘
             │                    │                          │
      HTTP POST /api/chat         │                   HTTP POST /api/evaluate-interview
      (ReadableStream SSE)        │                   (JSON Structured Output)
             │                    │                          │
┌────────────▼────────────────────▼──────────────────────────▼────────────────┐
│                         NEXT.JS SERVER (APP ROUTER)                         │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │  src/lib/ai.ts (Centralized AI Gateway & Evidence Prompt Guardrails)  │  │
│  └──────────────────────────────────┬────────────────────────────────────┘  │
└─────────────────────────────────────┼───────────────────────────────────────┘
                                      │
                 ┌────────────────────┴────────────────────┐
                 │                                         │
                 ▼                                         ▼
   ┌───────────────────────────┐             ┌───────────────────────────┐
   │    Primary: Groq LPUs     │             │    Fallback: Anthropic    │
   │  (`openai/gpt-oss-120b`)  │             │   (`claude-3-5-sonnet`)   │
   │  Sub-300ms Token Stream   │             │   Deep Reasoning Engine   │
   └───────────────────────────┘             └───────────────────────────┘
```

### Key Directory Structure

```text
careerpilot-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts                # Server streaming chat route handler
│   │   │   └── evaluate-interview/route.ts  # Live Groq interview evaluation route
│   │   ├── applications/page.tsx            # Kanban pipeline board
│   │   ├── chat/page.tsx                    # Career qualification chat view
│   │   ├── cover-letter/page.tsx            # Role-tailored cover letter generator
│   │   ├── dashboard/page.tsx               # Candidate hub & qualification metrics
│   │   ├── health/page.tsx                  # Server healthcheck endpoint
│   │   ├── interview/page.tsx               # Technical interview simulator
│   │   ├── portfolio/page.tsx               # Projects & certifications showcase
│   │   ├── resume/page.tsx                  # ATS resume scanner & benchmark analyzer
│   │   ├── settings/page.tsx                # Model & profile preferences
│   │   ├── layout.tsx                       # Glassmorphic root layout & navigation
│   │   └── page.tsx                         # Glassmorphic landing page
│   ├── components/
│   │   ├── Hero.tsx                         # Glassmorphic product showcase & live tabs
│   │   ├── ResumeAnalyzer.tsx               # Interactive ATS score gauge & skill chips
│   │   ├── career-chat.tsx                  # Streaming AI chat with stop/thinking UI
│   │   ├── markdown-renderer.tsx            # Safe Markdown parser
│   │   └── ResumeUpload.tsx                 # Drag-and-drop resume upload component
│   └── lib/
│       ├── ai.ts                            # AI gateway, system prompts, evaluation logic
│       └── utils.ts                         # Tailwind class merging utility
├── AUDIT.md                                 # WCAG 2.1 AA and Lighthouse audit report
├── DEPLOYMENT.md                            # Production deployment & rollback guide
└── package.json                             # Dependencies & scripts
```

---

## 9. AI Integration Explanation

### 1. Evidence-Aware Prompt Guardrails
The system prompt in `src/lib/ai.ts` enforces four rules:
1. **Strict Evidence Boundary**: Only evaluates skills, tools, and projects explicitly supplied by the candidate.
2. **Zero Hallucination**: Prohibits inventing metrics (e.g., "boosted conversions by 40%"), credentials, or employers.
3. **Transparent Uncertainty**: Identifies missing evidence rather than guessing candidate qualifications.
4. **No Unrealistic Guarantees**: Never promises guaranteed hiring outcomes.

### 2. Streaming Response Mechanics
- Uses `streamText` from Vercel AI SDK v7 coupled with `@ai-sdk/groq`.
- Converted via `.toUIMessageStreamResponse()` to stream tokens via Server-Sent Events (SSE).
- Client hooks into `useChat` with message parts parsing (`part.type === 'text'`), achieving sub-300ms Time-to-First-Byte (TTFB).

### 3. Live Interview Evaluation Engine
- The `/api/evaluate-interview` route uses structured JSON mode (`response_format: { type: 'json_object' }`).
- Compares candidate responses against focus areas and model answers.
- Returns verified JSON: `{ score: number, strengths: string[], gaps: string[], feedback: string }`.

---

## 10. Testing Instructions

The automated test suite verifies component rendering, accessibility, streaming controls, and prompt constraints using **Vitest** and **React Testing Library**:

```bash
# Run test suite once
npm test

# Run test suite in watch mode
npm run test:watch
```

### Test Coverage Highlights:
- **`career-chat.test.tsx`**: Tests empty input prevention, character limit validation, thinking state indicators, stop generation handling, and safe markdown rendering.
- **`markdown-renderer.test.tsx`**: Verifies XSS prevention, heading hierarchy, code block styling, and lists.
- **`ResumeUpload.test.tsx`**: Tests drag-and-drop file upload, keyboard accessibility, PDF validation, and live region announcements.
- **`PlaygroundComponents.test.tsx`**: Validates focus trapping in modal dialogs, Escape key closing, and tab keyboard cycling.
- **`ai.test.ts`**: Verifies evidence prompt constraints and provider fallback resolution.

---

## 11. Accessibility (a11y)

- **Conformance Level**: **WCAG 2.1 Level AA** Compliant.
- **Zero Violations**: Tested with `axe-core` and WAVE browser extensions.
- **ARIA Live Regions**: `role="log"` and `aria-live="polite"` applied to streaming chat logs.
- **Keyboard Navigation**: Full keyboard operability (Tab cycling, Shift+Tab reverse, Enter to submit, Shift+Enter for newlines, Escape to close modals).
- **Focus Trapping**: Custom modal dialogs constrain focus within the active container while open.
- **Color Contrast**: All text elements exceed the 4.5:1 contrast ratio against dark backgrounds.
- Detailed audit documentation: [`AUDIT.md`](./careerpilot-ai/AUDIT.md).

---

## 12. Deployment

### Production Build Verification
The application builds cleanly with 0 TypeScript or SSR compilation errors across all 15 routes:

```bash
npm run build
```

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ƒ /api/chat
├ ƒ /api/evaluate-interview
├ ○ /applications
├ ○ /chat
├ ○ /cover-letter
├ ○ /dashboard
├ ƒ /health
├ ○ /interview
├ ○ /playground
├ ○ /portfolio
├ ○ /resume
└ ○ /settings

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

### Vercel Deployment Steps
1. Push repository to GitHub.
2. Import repository into [Vercel](https://vercel.com).
3. Set Root Directory to `careerpilot-ai`.
4. Configure Environment Variables (`GROQ_API_KEY`, `GROQ_MODEL`).
5. Click **Deploy**.

For detailed release checklists and rollback strategies, see [`DEPLOYMENT.md`](./careerpilot-ai/DEPLOYMENT.md).

---

## 13. Known Limitations

1. **PDF Text Extraction**: The current resume analyzer performs client-side text parsing; scanned image PDFs without selectable text layers require manual copy-paste.
2. **Upstream API Rate Limits**: High-frequency interview evaluation requests are subject to Groq API rate limits (mitigated by Anthropic fallback).
3. **Client-Side Kanban State**: Application tracker entries are persisted in browser memory during session; full cloud persistence requires database connection.

---

## 14. Future Improvements

- [ ] **OCR Resume Parsing**: Integrate Tesseract / AWS Textract for scanned image-based resume parsing.
- [ ] **Voice Mock Interviews**: Add real-time audio conversation using Whisper Large v3 speech-to-text and ElevenLabs voice synthesis.
- [ ] **Direct OAuth Integrations**: One-click GitHub repository import and LinkedIn profile synchronization.
- [ ] **Persistent Database Sync**: Multi-device cloud sync using MongoDB Atlas and NextAuth authentication.
- [ ] **Export to PDF**: One-click generation of tailored, ATS-compliant PDF resumes and cover letters.

---

## 📄 License

Created by **M. Shehana Safreen** for the **8-Week AI-Enhanced Frontend Capstone Project** (2026).  
Licensed under the [MIT License](LICENSE).

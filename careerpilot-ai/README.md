# 🚀 CareerPilot AI — Portfolio Capstone Platform

> **Evidence-Aware AI Career Qualification Platform**  
> A production-ready Next.js 16 application designed for students and early-career candidates to connect target job requirements with their actual skills, projects, and verifiable evidence.

---

## 🎯 PRD Goals & Core Experience

CareerPilot AI addresses a central challenge for students and early-career candidates: **moving from vague career-fit questions to concrete, evidence-backed strengths, skill gaps, and next steps.**

Unlike generic chatbots that hallucinate metrics or invent qualifications, CareerPilot AI is strictly evidence-aware:
- **Evidence-Grounded**: Analyzes *only* the skills, projects, and credentials provided by the candidate.
- **Uncertainty Transparency**: Clearly states when crucial evidence is missing rather than guessing.
- **Actionable Structure**: Outputs concrete categories: `🎯 Role Match & Strengths`, `⚠️ Evidence & Skill Gaps`, and `📋 Concrete Next Steps`.
- **No False Guarantees**: Focuses on actionable preparation without making unrealistic hiring promises.

---

## ✨ Features & PRD Requirements Matrix

| ID | Requirement | Priority | Implementation & Capabilities |
| :--- | :--- | :---: | :--- |
| **FR-01** | Career chat input | **P0** | Character limit counter (max 2000), whitespace prevention, starter templates. |
| **FR-02** | Server AI call | **P0** | Server-side execution via Vercel AI SDK v7 (`/api/chat`). Zero client key leakage. |
| **FR-03** | Progressive Streaming | **P0** | Real-time token-by-token response rendering via Groq LPUs / Claude 3.5 Sonnet. |
| **FR-04** | Thinking state | **P0** | Visual pulsing indicator displayed during pre-token processing, auto-clearing on first token. |
| **FR-05** | Stop generation | **P0** | Mid-stream generation interruption retaining all streamed content and restoring active controls. |
| **FR-06** | Multi-turn context | **P0** | Preserves 3+ turns of conversation context for iterative career qualification analysis. |
| **FR-07** | Recoverable errors | **P0** | Non-blocking error banners with one-click retry and graceful failure handling. |
| **FR-08** | Responsive design | **P0** | Mobile-first layout fully tested from 375px mobile viewports up to 4K displays. |
| **FR-09** | Accessibility (WCAG AA) | **P0** | `role="log"`, `aria-live="polite"`, full keyboard navigation (Enter/Shift+Enter), contrast > 4.5:1. |
| **FR-10** | Safe rendering | **P0** | Custom `SafeMarkdown` parser tokenizing headers, lists, code, and bold text without raw HTML/XSS. |
| **FR-11** | Evidence-aware AI | **P1** | System prompt guardrails strictly prohibiting invented credentials or metrics. |
| **FR-12** | Structured guidance | **P1** | Markdown headers for Strengths, Evidence Gaps, and Concrete Action Steps. |

---

## 🛠️ Tech Stack

- **Frontend Framework**: [Next.js 16 (App Router)](https://nextjs.org/) + [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Lucide Icons](https://lucide.dev/)
- **AI SDK**: [Vercel AI SDK v7](https://sdk.vercel.ai/) (`ai`, `@ai-sdk/react`, `@ai-sdk/groq`, `@ai-sdk/anthropic`)
- **LLM Engine**: Groq LPUs (`llama-3.3-70b-versatile` ~300 tok/s) / Anthropic (`claude-3-5-sonnet-20241022`)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/) + [JSDOM](https://github.com/jsdom/jsdom)
- **Language**: TypeScript 5 with strict mode

---

## 📁 Repository Structure

```text
careerpilot-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts             # Server-only streaming route handler with input validation
│   │   ├── chat/
│   │   │   └── page.tsx                 # Career Qualification Chat main page (/chat)
│   │   ├── playground/                  # Accessibility Playground (Modal, Tabs, Disclosure from scratch)
│   │   ├── resume/                      # ATS Resume Upload & Analysis module
│   │   ├── cover-letter/                # AI Cover Letter Generator module
│   │   ├── dashboard/                   # Candidate application overview
│   │   ├── health/                      # System health check & Server Component verification
│   │   ├── layout.tsx                   # Accessible root layout with skip links & responsive nav
│   │   └── page.tsx                     # Landing page featuring Hero and Career AI Chat entrypoints
│   ├── components/
│   │   ├── career-chat.tsx              # Streaming AI chat with thinking, stop, copy, and ARIA log
│   │   ├── markdown-renderer.tsx        # Safe markdown parser preventing XSS
│   │   ├── Hero.tsx                     # Interactive landing hero with mock ATS dashboard
│   │   ├── FeatureCard.tsx              # Accessible feature summary cards
│   │   └── ResumeUpload.tsx             # ARIA-compliant drag-and-drop file upload with live regions
│   └── lib/
│       ├── ai.ts                        # Centralized AI model configuration & evidence-aware system prompt
│       └── utils.ts                     # Tailwind class merging utility (clsx + twMerge)
├── AUDIT.md                             # WCAG 2.1 AA and Google Lighthouse audit documentation
├── DEPLOYMENT.md                        # Production deployment checklist and instant rollback plan
├── NOTES.md                             # Accessibility implementation notes and comparison with shadcn/Radix
├── .env.example                         # Template for server-side environment variables
└── package.json                         # Scripts and dependencies
```

---

## ⏱️ 5-Minute Developer Quick Start

### 1. Clone & Install
```bash
# Clone repository
git clone https://github.com/sheha-create/portfolio_capstone.git
cd portfolio-capstone/careerpilot-ai

# Install dependencies
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Add your AI provider key to `.env.local`:
```env
# Groq LPU API Key (Recommended for ultra-fast streaming)
GROQ_API_KEY=your_groq_api_key_here

# Alternatively, Anthropic Claude API Key:
# ANTHROPIC_API_KEY=your_anthropic_api_key_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000/chat](http://localhost:3000/chat) to interact with the streaming AI chat.

---

## 🧪 Running Automated Tests

The test suite covers unit, integration, and accessibility checks across all primary components:

```bash
# Run all tests once with Vitest
npm test

# Run tests in watch mode
npm run test:watch
```

**Test Coverage Highlights**:
- `career-chat.test.tsx`: Empty input prevention, character limit feedback, thinking state, streaming stop controls, multi-turn history, safe rendering, and error recovery.
- `markdown-renderer.test.tsx`: Headings, lists, bold formatting, code blocks, and XSS sanitization.
- `ResumeUpload.test.tsx`: Drag-and-drop events, keyboard file selection, PDF validation, progress bar, error alerts, and live region announcements.
- `PlaygroundComponents.test.tsx`: Focus trapping, Escape key closing, Tab keyboard cycling, and ARIA expanded attributes.
- `ai.test.ts`: Evidence prompt constraints and model resolution.

---

## 🛡️ Security Best Practices

1. **Server-Side API Isolation**: `GROQ_API_KEY` and `ANTHROPIC_API_KEY` are only ever accessed in server route handlers (`/api/chat`). They are never prefixed with `NEXT_PUBLIC_` and never bundled into client JavaScript.
2. **Payload Validation**: The `/api/chat` route validates array formats and enforces a strict 4000-character payload bound to prevent denial-of-service or token explosion attacks.
3. **Safe Rendering**: All untrusted LLM markdown is rendered via `SafeMarkdown` which parses elements as pure React virtual DOM nodes without using `dangerouslySetInnerHTML`.
4. **Abort Signal Forwarding**: Client disconnections or clicks on the "Stop" button immediately propagate an abort signal to the LLM backend to prevent wasted tokens.

---

## 📊 Audits & Production Readiness

- **Accessibility**: Full WCAG 2.1 AA compliance with 0 axe/WAVE violations. See [`AUDIT.md`](./AUDIT.md).
- **Performance**: Lighthouse score 94+ Performance, 98+ Accessibility, 100 SEO.
- **Deployment & Rollback**: See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for step-by-step release checklist and one-click rollback procedures.

---

## 📄 License

Created for the 8-Week AI-Enhanced Frontend Capstone Project by Shehana Safreen M.


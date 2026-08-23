# 🛸 CareerPilot AI — Capstone Platform

> **Evidence-Aware AI Career Qualification & Portfolio Platform**  
> An AI-enhanced frontend capstone application built with Next.js 16, React 19, Tailwind CSS v4, and Vercel AI SDK v7.

---

## 🌟 Highlights & Features

- **⚡ Real-Time Progressive Token Streaming**: Instantaneous token-by-token response streaming powered by Groq LPUs (`llama-3.3-70b-versatile`) and Claude 3.5 Sonnet.
- **🧠 Thinking State & Stop Generation**: Visual pre-token loading state and non-destructive mid-stream stop capability retaining partial text (FR-04, FR-05).
- **🛡️ Evidence-Aware AI Advisor**: Strictly evaluates actual candidate skills and projects; never hallucinates credentials, companies, or metrics (FR-11, FR-12).
- **💬 Multi-Turn Conversation Memory**: Preserves context across multiple turns for deep gap analysis.
- **🔒 Server-Side Security**: API keys are isolated on the server side (`/api/chat`) with zero client bundle exposure.
- **♿ WCAG 2.1 AA Accessibility & Keyboard First**: Tested with zero axe violations, visible focus states, ARIA live logs, and responsive layout from 375px mobile to desktop.
- **🧪 Comprehensive Test Suite**: Vitest unit, integration, and accessibility tests with >50% component coverage.

---

## 📂 Repository Structure

- **[`careerpilot-ai/`](./careerpilot-ai)**: Main Next.js 16 application.
  - **[`src/app/api/chat/route.ts`](./careerpilot-ai/src/app/api/chat/route.ts)**: Server streaming route handler.
  - **[`src/components/career-chat.tsx`](./careerpilot-ai/src/components/career-chat.tsx)**: Streaming AI chat component.
  - **[`src/components/markdown-renderer.tsx`](./careerpilot-ai/src/components/markdown-renderer.tsx)**: Safe markdown parser.
  - **[`src/lib/ai.ts`](./careerpilot-ai/src/lib/ai.ts)**: Centralized AI config & evidence-aware system prompt.
  - **[`AUDIT.md`](./careerpilot-ai/AUDIT.md)**: WCAG 2.1 AA and Google Lighthouse audit documentation.
  - **[`DEPLOYMENT.md`](./careerpilot-ai/DEPLOYMENT.md)**: Production deployment checklist & rollback plan.
  - **[`NOTES.md`](./careerpilot-ai/NOTES.md)**: Accessibility playground notes.

---

## 🚀 Quick Start (< 5 minutes)

```bash
# Navigate to the careerpilot-ai directory
cd careerpilot-ai

# Install dependencies
npm install

# Copy environment variables and insert your API key
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000/chat](http://localhost:3000/chat) to interact with the Career Qualification Chat.

---

## 🧪 Running Tests

```bash
# Run tests
npm test
```


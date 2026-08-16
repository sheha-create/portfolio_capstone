# 🛸 CareerPilot AI — Portfolio Capstone

> **AI-Powered Career Qualification & Resume Optimization Platform**  
> A Next.js 16 platform featuring a real-time streaming AI Career Qualification Advisor powered by Groq Llama 3.3 70B & Vercel AI SDK v7.


---

## 🌟 Highlights & Features

- **⚡ Real-Time Progressive Token Streaming**: Live token-by-token response streaming using Claude 3.5 Sonnet.
- **🧠 Thinking Indicator & Stop Generation**: Visual loading state before first token and safe mid-stream stop capability retaining partial text.
- **📜 Smart Auto-Scroll**: Intelligent viewport tracking that respects manual scroll-up and resumes on scroll-down.
- **💬 Multi-Turn Conversation Context**: Remembers candidate context across turns for deep suitability and gap analysis.
- **🛡️ Server-Side API Security**: Isolated `ANTHROPIC_API_KEY` handling with zero client bundle leakage.
- **📱 Mobile Responsive (375px+)**: Fully adapted for phone and desktop viewports.

---

## 📂 Project Structure

- **[`careerpilot-ai/`](./careerpilot-ai)**: Main Next.js 16 application containing the AI streaming chat, API routes, layout, and components.
  - **[`src/app/api/chat/route.ts`](./careerpilot-ai/src/app/api/chat/route.ts)**: Server streaming route handler.
  - **[`src/components/career-chat.tsx`](./career-chat.tsx)**: Interactive client chat component.
  - **[`src/lib/ai.ts`](./careerpilot-ai/src/lib/ai.ts)**: Centralized AI model & system prompt module.

---

## 🚀 Quick Start

```bash
# Navigate to the careerpilot-ai directory
cd careerpilot-ai

# Install dependencies
npm install

# Start local dev server
npm run dev
```

Open [http://localhost:3000/chat](http://localhost:3000/chat) to interact with the Career Qualification Chat.

---

## 📜 Commit History

Feature commit: `b19973f7220f2bd72f9e19251788090c3968fa07`  
`feat(ai): implement streaming Career Qualification Chat with Claude 3.5 Sonnet`

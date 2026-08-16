# 🚀 CareerPilot AI — Capstone Platform

> **Navigate Your Career Path with AI Precision**  
> An AI-powered platform for students, career transitioners, and tech professionals to evaluate target role suitability, analyze skill gaps, generate ATS-optimized resumes, and stream real-time career guidance via Groq Llama 3.3 70B.


---

## ✨ Features

### 🤖 1. Career Qualification Chat (Streaming AI Interface)
- **Real-Time Token Streaming**: Powered by **Claude 3.5 Sonnet** and **Vercel AI SDK v7**, streaming response tokens progressively to the client.
- **Thinking State**: Visual pulsing indicator ("CareerPilot AI is thinking...") displayed while waiting for initial tokens.
- **Stop Generation Controls**: Safe mid-stream generation halting that preserves already streamed response content and keeps state ready for subsequent turns.
- **Smart Auto-Scroll**: Intelligently follows incoming stream when near the bottom, pauses auto-scroll when user manually scrolls up, and resumes upon returning to bottom.
- **Multi-Turn Context**: Preserves complete conversation history across 3+ turns for personalized advice on job suitability, missing skills, and capstone project framing.
- **Server-Side Security**: Credentials (`ANTHROPIC_API_KEY`) remain strictly server-side inside `process.env`, never exposed to client bundles or GitHub.

### 💼 2. Career Platform Suite
- **ATS Resume Builder**: Tailor technical resumes for target roles with keyword alignment.
- **Cover Letter Generator**: Create compelling cover letters matched to job descriptions.
- **Application Tracker**: Organize job applications and interview status.
- **Accessibility Playground**: ARIA-compliant Modals, Tabs, and Disclosures built from scratch.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Lucide Icons](https://lucide.dev/)
- **AI Engine**: [Vercel AI SDK v7](https://sdk.vercel.ai/), [`@ai-sdk/groq`](https://sdk.vercel.ai/providers/ai-sdk-providers/groq)
- **Model**: `llama-3.3-70b-versatile` (Groq LPUs)
- **Language**: TypeScript 5

---

## 📁 Repository Structure

```text
careerpilot-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts         # Server streaming route handler (Claude + toUIMessageStreamResponse)
│   │   ├── chat/
│   │   │   └── page.tsx             # Career Qualification Chat page (/chat)
│   │   ├── dashboard/               # Main candidate dashboard
│   │   ├── resume/                  # ATS resume module
│   │   ├── cover-letter/            # AI cover letter generator
│   │   ├── layout.tsx               # Root layout with header & mobile navigation
│   │   └── globals.css              # Custom Tailwind theme tokens & dark mode
│   ├── components/
│   │   ├── career-chat.tsx          # Real-time streaming chat component with auto-scroll & stop controls
│   │   ├── Hero.tsx                 # Home landing page hero section
│   │   └── ResumeUpload.tsx         # Resume processing component
│   └── lib/
│       ├── ai.ts                    # Centralized AI config & CareerPilot System Prompt
│       └── utils.ts                 # Classname utility helpers
├── .env.example                     # Environment variable template
└── .env.local                       # Local development environment secrets (git-ignored)
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.x or 20.x+
- npm or yarn

### 2. Installation & Setup

```bash
# Navigate to the careerpilot-ai directory
cd careerpilot-ai

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env.local` file inside the `careerpilot-ai` directory:

```env
# Server-side API key (never prefix with NEXT_PUBLIC_)
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# App URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000/chat](http://localhost:3000/chat) in your browser to experience the Career Qualification Chat.

---

## 🔒 Security Best Practices

- `ANTHROPIC_API_KEY` is loaded strictly on the server in `src/app/api/chat/route.ts`.
- `.env.local` is listed in `.gitignore` to prevent secret exposure on GitHub.
- Request cancellation (`req.signal`) prevents API rate-limit waste on aborted streams.

---

## 🧪 Production Build & Type Checking

To compile and verify production readiness:

```bash
npm run build
```

---

## 📄 License

This project is created as a Portfolio Capstone Assignment.

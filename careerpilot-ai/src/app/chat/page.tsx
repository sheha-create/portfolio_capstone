import type { Metadata } from 'next';
import { CareerChat } from '@/components/career-chat';
import { Sparkles, ShieldCheck, Zap, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Career Qualification Chat | CareerPilot AI',
  description: 'Interactive streaming AI assistant for job suitability evaluation, skill gap assessment, and capstone project framing.',
};

export default function CareerChatPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Live Streaming AI
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Server-Side API Security
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 tracking-tight">
            Career Qualification Chat
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Get instant, streaming feedback on job readiness, target role requirements, skill gaps, and project positioning powered by Groq Llama 3.3 70B.
          </p>
        </div>

        {/* Info badges */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>Progressive Token Stream</span>
          </div>
          <span className="text-slate-700">•</span>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-teal-400" />
            <span>Multi-Turn Context</span>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <section>
        <CareerChat />
      </section>
    </main>
  );
}

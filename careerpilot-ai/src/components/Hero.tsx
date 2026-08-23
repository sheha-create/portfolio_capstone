'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  FileText,
  TrendingUp,
  Brain,
  CheckCircle2,
  Cpu,
  MessageSquare,
} from 'lucide-react';
import AskPortfolio from './AskPortfolio';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'chat' | 'resume' | 'interview'>('chat');

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:pt-20 lg:pb-32 space-y-20">
        
        {/* Top Grid: Headline + Live Product Showcase */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            
            {/* Live Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-800/50 backdrop-blur-md text-emerald-400 text-xs font-semibold shadow-lg shadow-emerald-950/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Next-Gen AI Career Qualification Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Accelerate Your Career with{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                AI Precision
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Connect your verified skills, projects, and credentials with real job requirements. Get instant ATS intelligence, evidence-aware chat, and real-time technical interview evaluation.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link 
                href="/chat"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-emerald-950/60 hover:shadow-emerald-950/80 transition-all duration-200 active:scale-95 border border-emerald-400/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch Career AI Chat</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link 
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-slate-600 font-semibold text-sm backdrop-blur-md transition-all duration-200 shadow-md"
              >
                <span>Candidate Dashboard</span>
              </Link>
            </div>

            {/* Proof Metrics */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">&lt;300ms</p>
                <p className="text-xs text-slate-400 mt-1">Streaming Latency</p>
              </div>
              <div className="border-x border-slate-800 px-4">
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight">100%</p>
                <p className="text-xs text-slate-400 mt-1">Evidence Grounded</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400 tracking-tight">92/100</p>
                <p className="text-xs text-slate-400 mt-1">ATS Benchmark</p>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphism Live Product Showcase */}
          <div className="lg:col-span-6 relative">
            {/* Ambient Back Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/30 via-teal-600/20 to-indigo-600/30 rounded-3xl blur-xl opacity-70" />
            
            {/* Glass Container */}
            <div className="relative rounded-3xl bg-slate-900/70 border border-slate-700/70 backdrop-blur-2xl shadow-2xl overflow-hidden ring-1 ring-white/10">
              
              {/* Window Chrome Header */}
              <div className="px-5 py-3.5 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Groq LPU Engine · Active</span>
                </div>
              </div>

              {/* Glass Tabs Selector */}
              <div className="flex border-b border-slate-800/80 bg-slate-950/30 p-2 gap-1.5" role="tablist">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    activeTab === 'chat'
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Career AI Chat</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('resume')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    activeTab === 'resume'
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>ATS Scanner</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('interview')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    activeTab === 'interview'
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Brain className="w-3.5 h-3.5" />
                  <span>Interview Prep</span>
                </button>
              </div>

              {/* Tab Content Panes */}
              <div className="p-6 min-h-[380px] flex flex-col justify-between">
                
                {/* ── TAB 1: Chat Stream Preview ─────────────────────────────── */}
                {activeTab === 'chat' && (
                  <div className="space-y-4 text-xs">
                    {/* User Prompt */}
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                      <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-[10px] flex-shrink-0">
                        ME
                      </div>
                      <div>
                        <p className="font-semibold text-slate-200">How do my Zenith RAG & Food Label Analyzer projects match IBM AI roles?</p>
                      </div>
                    </div>

                    {/* AI Response Stream */}
                    <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-3">
                      <div className="flex items-center justify-between text-emerald-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" /> CareerPilot AI Evaluation
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-900/60 border border-emerald-700/60 font-mono">
                          Live Stream
                        </span>
                      </div>

                      <div className="space-y-2 text-slate-300 leading-relaxed">
                        <p>
                          <strong className="text-white">🎯 Role Match & Strengths:</strong> Your <strong>Zenith RAG Assistant</strong> (Azure OpenAI + Vector Search) and <strong>Food Label Analyzer</strong> (IBM Watson NLP) directly verify candidate capability in enterprise document indexing and NLP extraction.
                        </p>
                        <p>
                          <strong className="text-amber-300">⚠️ Evidence Gap:</strong> Explicitly mention chunking strategy (e.g. 512-token overlap) and vector retrieval latency metrics.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                      <span>Model: Groq LPU (openai/gpt-oss-120b)</span>
                      <Link href="/chat" className="text-emerald-400 font-bold hover:underline">
                        Open Full Chat →
                      </Link>
                    </div>
                  </div>
                )}

                {/* ── TAB 2: ATS Scanner Preview ─────────────────────────────── */}
                {activeTab === 'resume' && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">ATS Resume Intelligence</h4>
                        <p className="text-xs text-slate-400">Scan against AI & Machine Learning roles</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" /> 92% Match
                      </span>
                    </div>

                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                        <p className="text-3xl font-extrabold text-white">92<span className="text-xs text-slate-500 font-normal">/100</span></p>
                        <p className="text-[10px] text-emerald-400 font-medium mt-1">High ATS Pass Rate</p>
                      </div>

                      <div className="col-span-7 space-y-2 text-xs">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-slate-400">Technical Verbs</span>
                            <span className="text-emerald-400 font-bold">94%</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full rounded-full w-[94%]" />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-slate-400">Keyword Density</span>
                            <span className="text-teal-400 font-bold">92%</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-teal-500 h-full rounded-full w-[92%]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>Verified skills detected: <strong>Python 3, Azure OpenAI, IBM Watson, RAG, Pandas, Tableau</strong>.</span>
                    </div>

                    <div className="flex justify-end pt-1">
                      <Link href="/resume" className="text-xs text-emerald-400 font-bold hover:underline">
                        Launch Full ATS Scanner →
                      </Link>
                    </div>
                  </div>
                )}

                {/* ── TAB 3: Interview Prep Preview ──────────────────────────── */}
                {activeTab === 'interview' && (
                  <div className="space-y-4 text-xs">
                    <div className="space-y-1 pb-2 border-b border-slate-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        Technical Question · AI & RAG
                      </span>
                      <h4 className="text-xs font-bold text-white">
                        How does RAG reduce hallucinations in LLMs using vector similarity?
                      </h4>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 leading-relaxed">
                      <p className="text-[11px] text-slate-400 font-semibold mb-1">Live Evaluation Result:</p>
                      <p className="font-bold text-emerald-400 mb-1">Score: 8.8 / 10 · High Architectural Competence</p>
                      <p className="text-slate-300">
                        Demonstrated accurate knowledge of embedding models, chunking, and cosine similarity ranking. Recommended mentioning top-k retrieval latency trade-offs.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-slate-500">Live AI Scoring Active</span>
                      <Link href="/interview" className="text-emerald-400 font-bold hover:underline">
                        Practice Questions →
                      </Link>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>

        {/* ── Ask My Portfolio Section ────────────────────────────────────────── */}
        <div className="pt-6">
          <AskPortfolio />
        </div>

        {/* ── Core Platform Modules Bento Grid ────────────────────────────────── */}
        <div className="space-y-8 pt-8 border-t border-slate-800/80">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Production-Grade Career Modules
            </h2>
            <p className="text-sm text-slate-400">
              Built specifically for modern engineering candidates, capstone reviewers, and technical recruiters.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-7 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md space-y-4 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-800/40 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Evidence-Aware Qualification</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Prevents generic advice by cross-referencing candidate project deliverables with exact job description requirements.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-7 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md space-y-4 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-800/40 flex items-center justify-center text-teal-400">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">ATS Keyword Scanner</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Scores resume readability, keyword density, and impact metrics with role-based benchmarks for AI, Cloud, and Data tracks.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-7 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-md space-y-4 shadow-sm hover:shadow-lg">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-800/40 flex items-center justify-center text-indigo-400">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">Live Interview Simulator</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Evaluates candidate technical answers in real time with Groq LLM scoring (1-10), strengths, and tailored coaching tips.
              </p>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

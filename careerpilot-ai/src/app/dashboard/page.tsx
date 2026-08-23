'use client';

import React from 'react';
import {
  Sparkles,
  TrendingUp,
  FileCheck,
  FolderGit2,
  GraduationCap,
  ArrowRight,
  MessageSquare,
  FileText,
  BookOpen,
  Mail,
  Briefcase,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">

      {/* ── Executive Candidate Banner ────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 p-8 sm:p-12 shadow-2xl backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/90 text-emerald-400 border border-emerald-800/60 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Career Qualification Active
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                B.E. CSE (CGPA 8.66) · K.L.N. College of Engineering
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              M. Shehana Safreen
            </h1>

            <p className="text-base text-slate-300 leading-relaxed font-normal">
              Aspiring AI & Software Developer specializing in <strong>Python, Azure OpenAI, IBM Watson, RAG architectures, and Cloud Solutions</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 flex-shrink-0">
            <Link
              href="/chat"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 text-white text-sm font-bold shadow-lg shadow-emerald-950/60 transition-all duration-200 active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              Launch Career AI
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 hover:text-white border border-slate-700 text-sm font-semibold transition-all duration-200"
            >
              <FileText className="w-4 h-4 text-slate-400" />
              Scan Resume
            </Link>
          </div>
        </div>
      </section>

      {/* ── Key Metrics Section ──────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Qualification Overview
          </h2>
          <span className="text-xs text-slate-500">Live Benchmarks</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>ATS Score</span>
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">
              92<span className="text-sm text-slate-500 font-normal">/100</span>
            </p>
            <p className="text-xs text-emerald-400 font-medium">AI & ML Developer Track</p>
          </div>

          <div className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Verified Certifications</span>
              <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                <FileCheck className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">14+</p>
            <p className="text-xs text-sky-400 font-medium">IBM, Oracle OCI, AWS, Google</p>
          </div>

          <div className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Portfolio Projects</span>
              <span className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
                <FolderGit2 className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">5</p>
            <p className="text-xs text-teal-400 font-medium">Zenith RAG, Food Analyzer, Port Scanner</p>
          </div>

          <div className="p-6 bg-slate-900/60 border border-slate-800/80 rounded-2xl space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>Academic CGPA</span>
              <span className="p-2 rounded-xl bg-fuchsia-500/10 text-fuchsia-400">
                <GraduationCap className="w-4 h-4" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-white tracking-tight">8.66</p>
            <p className="text-xs text-fuchsia-400 font-medium">Computer Science & Engineering</p>
          </div>
        </div>
      </section>

      {/* ── Primary Tools & Actions Grid ──────────────────────────────────────── */}
      <section className="space-y-6">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Core Career Workspaces
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Navigate directly to each tool in your career preparation pipeline.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Chat */}
          <Link
            href="/chat"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-800/40 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                Career Qualification Chat
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Connect target job requirements with your verified skills and projects using evidence-aware AI streaming.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 pt-2">
              Start Session <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Resume */}
          <Link
            href="/resume"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-800/40 flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                ATS Resume Scanner
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Instant ATS parsing, keyword density benchmarks, impact verb scoring, and actionable resume optimization tips.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 pt-2">
              Scan & Optimize <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Interview */}
          <Link
            href="/interview"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-800/40 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                Interview Simulator
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Practice technical questions on AI, RAG, Python, and Next.js with real-time AI scoring and personalized feedback.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 pt-2">
              Practice Interview <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 4: Cover Letter */}
          <Link
            href="/cover-letter"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-fuchsia-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-800/40 flex items-center justify-center text-fuchsia-400 group-hover:scale-105 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors">
                Cover Letter Generator
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Craft tailored, role-specific cover letters highlighting your IBM Watson, Azure, and Python engineering deliverables.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-fuchsia-400 pt-2">
              Generate Letter <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 5: Portfolio */}
          <Link
            href="/portfolio"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-teal-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-800/40 flex items-center justify-center text-teal-400 group-hover:scale-105 transition-transform">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                Portfolio Showcase
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Review your 5 featured projects, 14 verified certifications, and enterprise simulation credentials.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 pt-2">
              View Showcase <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 6: Applications */}
          <Link
            href="/applications"
            className="group relative p-7 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/60 transition-all duration-200 hover:bg-slate-900 space-y-4 shadow-sm hover:shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-800/40 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                Application Pipeline
              </h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Manage your active job and internship applications across Applied, Screening, Interview, and Offer stages.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 pt-2">
              Manage Pipeline <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* ── Actionable Next Steps ────────────────────────────────────────────── */}
      <section className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800/80 space-y-6">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-bold text-white">Recommended Next Actions</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-bold text-white text-sm">Practice RAG & AI Interview Questions</p>
              <p className="text-slate-400 leading-relaxed">
                Submit an answer in the Interview Simulator to receive technical evaluation and scoring from Groq LLM.
              </p>
            </div>
            <Link
              href="/interview"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold flex-shrink-0 transition-colors"
            >
              Practice →
            </Link>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-bold text-white text-sm">Generate Custom Cover Letter</p>
              <p className="text-slate-400 leading-relaxed">
                Draft a targeted cover letter for IBM or Microsoft referencing your Zenith RAG and Food Label Analyzer projects.
              </p>
            </div>
            <Link
              href="/cover-letter"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold flex-shrink-0 transition-colors"
            >
              Draft →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

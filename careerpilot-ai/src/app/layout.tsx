import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import './globals.css';
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: 'CareerPilot AI — Evidence-Aware Career Qualification Platform',
  description: 'Production-ready AI career navigation platform for candidates to match qualifications with job requirements, build ATS resumes, and accelerate hiring.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", "font-sans")}>
      <body className="bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
        {/* Top Navbar */}
        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-bold tracking-tight font-heading text-white">
                  CareerPilot
                </span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded-md bg-emerald-950 border border-emerald-800/60 text-emerald-400">
                  AI
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
              <Link href="/" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Home
              </Link>
              <Link href="/dashboard" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Dashboard
              </Link>
              <Link href="/portfolio" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Portfolio
              </Link>
              <Link href="/resume" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Resume Analyzer
              </Link>
              <Link href="/cover-letter" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Cover Letter
              </Link>
              <Link href="/applications" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Applications
              </Link>
              <Link href="/interview" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Interview Prep
              </Link>
              <Link href="/settings" className="text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-900 transition-colors">
                Settings
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/chat"
                className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-400 shadow-md shadow-emerald-950/60 hover:shadow-lg transition-all duration-200 active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Launch AI Chat</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-80" />
              </Link>
            </div>
          </div>

          {/* Mobile navigation links sub-bar */}
          <nav className="lg:hidden flex items-center gap-3 px-4 py-2.5 border-t border-slate-900/90 overflow-x-auto text-xs whitespace-nowrap bg-slate-950/95 scrollbar-none" aria-label="Mobile Navigation">
            <Link href="/" className="text-slate-400 hover:text-white px-2 py-1">Home</Link>
            <Link href="/chat" className="text-emerald-400 font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/60">
              <Sparkles className="w-3 h-3" /> Career AI
            </Link>
            <Link href="/dashboard" className="text-slate-400 hover:text-white px-2 py-1">Dashboard</Link>
            <Link href="/portfolio" className="text-slate-400 hover:text-white px-2 py-1">Portfolio</Link>
            <Link href="/resume" className="text-slate-400 hover:text-white px-2 py-1">Resume</Link>
            <Link href="/cover-letter" className="text-slate-400 hover:text-white px-2 py-1">Cover Letter</Link>
            <Link href="/applications" className="text-slate-400 hover:text-white px-2 py-1">Applications</Link>
            <Link href="/interview" className="text-slate-400 hover:text-white px-2 py-1">Interview</Link>
            <Link href="/settings" className="text-slate-400 hover:text-white px-2 py-1">Settings</Link>
          </nav>
        </header>

        <div className="flex-1">
          {children}
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-900 bg-slate-950/90 py-10 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-emerald-600/80 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold text-slate-300">CareerPilot AI</span>
              <span className="text-slate-600">·</span>
              <span>Intelligent Career Qualification & Evidence Matching</span>
            </div>
            <div className="flex items-center gap-6 text-slate-400">
              <Link href="/portfolio" className="hover:text-emerald-400 transition-colors">Candidate Portfolio</Link>
              <Link href="/resume" className="hover:text-emerald-400 transition-colors">ATS Scanner</Link>
              <Link href="/chat" className="hover:text-emerald-400 transition-colors">Career Chat</Link>
              <Link href="/settings" className="hover:text-emerald-400 transition-colors">Settings</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}


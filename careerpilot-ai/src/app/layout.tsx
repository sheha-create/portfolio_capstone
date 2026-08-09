import type { Metadata } from 'next';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Inter, Space_Grotesk, Geist } from 'next/font/google';
import './globals.css';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  title: 'CareerPilot AI - Navigate Your Career Path with AI Precision',
  description: 'AI-powered career platform for students and fresh graduates to build ATS resumes, write cover letters, and track applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", inter.variable, spaceGrotesk.variable, "font-sans", geist.variable)}>
      <body className="bg-near-black text-near-white min-h-screen flex flex-col antialiased font-sans">
        <header className="sticky top-0 z-50 border-b border-gray-800 bg-near-black/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-deep-emerald flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-near-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold tracking-tight font-heading text-near-white">
                CareerPilot <span className="text-deep-emerald">AI</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
              <Link href="/" className="text-sm text-gray-400 hover:text-near-white transition-colors">Home</Link>
              <Link href="/dashboard" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Dashboard</Link>
              <Link href="/portfolio" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Portfolio</Link>
              <Link href="/resume" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Resume</Link>
              <Link href="/cover-letter" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Cover Letter</Link>
              <Link href="/applications" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Applications</Link>
              <Link href="/interview" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Interview</Link>
              <Link href="/settings" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">Settings</Link>
              <Link href="/health" className="text-sm text-slate-400 hover:text-slate-100 transition-colors flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Health
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="relative group overflow-hidden text-sm font-semibold text-white px-4 py-2 rounded-lg bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-brand-900/30 hover:shadow-brand-500/20"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Launch App <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>

          {/* Mobile navigation links sub-bar */}
          <nav className="lg:hidden flex items-center gap-4 px-4 py-2 border-t border-slate-900 overflow-x-auto text-xs whitespace-nowrap bg-slate-950/90" aria-label="Mobile Navigation">
            <Link href="/" className="text-slate-400 hover:text-slate-100">Home</Link>
            <Link href="/dashboard" className="text-slate-400 hover:text-slate-100">Dashboard</Link>
            <Link href="/portfolio" className="text-slate-400 hover:text-slate-100">Portfolio</Link>
            <Link href="/resume" className="text-slate-400 hover:text-slate-100">Resume</Link>
            <Link href="/cover-letter" className="text-slate-400 hover:text-slate-100">Cover Letter</Link>
            <Link href="/applications" className="text-slate-400 hover:text-slate-100">Applications</Link>
            <Link href="/interview" className="text-slate-400 hover:text-slate-100">Interview</Link>
            <Link href="/settings" className="text-slate-400 hover:text-slate-100">Settings</Link>
            <Link href="/health" className="text-slate-400 hover:text-slate-100">Health</Link>
          </nav>
        </header>

        <div className="flex-1">
          {children}
        </div>

        <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4">
            <p>CareerPilot AI — Capstone Assignment Scaffold</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

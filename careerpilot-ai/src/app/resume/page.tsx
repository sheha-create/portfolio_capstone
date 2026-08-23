import { FileCheck2, Sparkles, ShieldCheck } from 'lucide-react';
import { ResumeAnalyzer } from '@/components/ResumeAnalyzer';

export default function ResumePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              ATS Parser & Matcher
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Client Privacy Preserved
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 tracking-tight">
            AI Resume Analyzer & ATS Scanner
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Upload your technical resume to benchmark against top software engineering and tech job descriptions with keyword gap scoring.
          </p>
        </div>
      </div>

      <ResumeAnalyzer />
    </main>
  );
}


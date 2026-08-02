import { Sparkles } from 'lucide-react';

export default function CoverLetterPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-fuchsia-500/10 rounded-xl text-fuchsia-400 border border-fuchsia-500/20">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">AI Cover Letter Generator</h1>
          <p className="text-sm text-slate-400">Generate personalized cover letters tailored to company names and roles</p>
        </div>
      </div>
      <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 text-sm">
        AI Cover letter generator workspace module.
      </div>
    </main>
  );
}

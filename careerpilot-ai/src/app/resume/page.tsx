import { FileCheck2 } from 'lucide-react';
import ResumeUpload from '@/components/ResumeUpload';

export default function ResumePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400 border border-brand-500/20">
          <FileCheck2 className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">AI Resume Analyzer</h1>
          <p className="text-sm text-slate-400">Scan your resume against target ATS systems and job descriptions</p>
        </div>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl">
        <ResumeUpload />
      </div>
    </main>
  );
}

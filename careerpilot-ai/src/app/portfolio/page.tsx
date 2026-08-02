import { FolderGit2 } from 'lucide-react';

export default function PortfolioPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400 border border-brand-500/20">
          <FolderGit2 className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio Builder</h1>
          <p className="text-sm text-slate-400">Manage your projects, skills, certificates, and work experience</p>
        </div>
      </div>
      <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 text-sm">
        Portfolio items and project descriptions generator module.
      </div>
    </main>
  );
}

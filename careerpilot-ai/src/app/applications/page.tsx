import { Briefcase } from 'lucide-react';

export default function ApplicationsPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20">
          <Briefcase className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Internship Tracker</h1>
          <p className="text-sm text-slate-400">Track application statuses: Applied, Interview Scheduled, Offer Received</p>
        </div>
      </div>
      <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 text-sm">
        Internship application tracker Kanban pipeline.
      </div>
    </main>
  );
}

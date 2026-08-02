import { LayoutDashboard, FileText, Briefcase, Calendar } from 'lucide-react';

export default function DashboardPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-brand-500/10 rounded-xl text-brand-400 border border-brand-500/20">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-slate-400">Overview of your applications, resume score, and upcoming interviews</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
          <p className="text-xs text-slate-400 font-medium">Applications Sent</p>
          <p className="text-3xl font-bold text-white mt-2">12</p>
        </div>
        <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
          <p className="text-xs text-slate-400 font-medium">ATS Resume Score</p>
          <p className="text-3xl font-bold text-brand-400 mt-2">88/100</p>
        </div>
        <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
          <p className="text-xs text-slate-400 font-medium">Active Portfolios</p>
          <p className="text-3xl font-bold text-indigo-400 mt-2">3</p>
        </div>
        <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
          <p className="text-xs text-slate-400 font-medium">Upcoming Interviews</p>
          <p className="text-3xl font-bold text-emerald-400 mt-2">2</p>
        </div>
      </div>
    </main>
  );
}

import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-slate-800 rounded-xl text-slate-300 border border-slate-700">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-slate-400">Manage account preferences, API keys, and notification settings</p>
        </div>
      </div>
      <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 text-sm">
        Account preferences and configuration options.
      </div>
    </main>
  );
}

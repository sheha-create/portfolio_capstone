'use client';

import React, { useState } from 'react';
import {
  Settings,
  Cpu,
  ShieldCheck,
  User,
  Sliders,
  Check,
  Sparkles,
} from 'lucide-react';

export default function SettingsPage() {
  const [provider, setProvider] = useState<'groq' | 'anthropic'>('groq');
  const [targetRole, setTargetRole] = useState('AI & Machine Learning Developer (Python / Azure / IBM Watson)');
  const [careerStage, setCareerStage] = useState('Student / Recent Graduate');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5 text-emerald-400" />
              System & AI Preferences
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 tracking-tight">
            Platform Settings & AI Configuration
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Configure your AI streaming providers, target career benchmarks, and qualification preferences.
          </p>
        </div>

        {saved && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60 text-xs font-semibold animate-fadeIn">
            <Check className="w-3.5 h-3.5" /> Preferences Saved!
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="grid lg:grid-cols-12 gap-8 items-start">
        {/* AI Provider Settings */}
        <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">AI Provider & Inference Engine</h2>
              <p className="text-xs text-slate-400">Select which server model powers your streaming responses</p>
            </div>
          </div>

          <div className="space-y-3">
            <label
              onClick={() => setProvider('groq')}
              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                provider === 'groq'
                  ? 'bg-emerald-950/30 border-emerald-500/80'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <input
                type="radio"
                name="ai-provider"
                checked={provider === 'groq'}
                onChange={() => setProvider('groq')}
                className="mt-1 text-emerald-500"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">Groq LPUs — Llama 3.3 70B</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                    Recommended (Fastest ~300 tok/s)
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Ultra-low latency progressive streaming. Uses <code className="text-emerald-300">GROQ_API_KEY</code> loaded strictly server-side.
                </p>
              </div>
            </label>

            <label
              onClick={() => setProvider('anthropic')}
              className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                provider === 'anthropic'
                  ? 'bg-emerald-950/30 border-emerald-500/80'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <input
                type="radio"
                name="ai-provider"
                checked={provider === 'anthropic'}
                onChange={() => setProvider('anthropic')}
                className="mt-1 text-emerald-500"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">Anthropic Claude 3.5 Sonnet</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    Deep Reasoning
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Advanced technical evaluation. Uses <code className="text-emerald-300">ANTHROPIC_API_KEY</code> loaded strictly server-side.
                </p>
              </div>
            </label>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>API credentials remain isolated in <code className="text-slate-200">.env.local</code> and never reach client code.</span>
          </div>
        </div>

        {/* Candidate Profile Preferences */}
        <div className="lg:col-span-6 bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Candidate Qualification Profile</h2>
              <p className="text-xs text-slate-400">Personalize AI advice according to your target role and stage</p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label htmlFor="target-role" className="block text-slate-400 font-medium mb-1.5">
                Primary Target Career Path
              </label>
              <input
                id="target-role"
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="career-stage" className="block text-slate-400 font-medium mb-1.5">
                Experience Level / Academic Stage
              </label>
              <select
                id="career-stage"
                value={careerStage}
                onChange={(e) => setCareerStage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-indigo-500"
              >
                <option value="Student / Recent Graduate">Student / Recent Graduate</option>
                <option value="Career Transitioner (0-1 YOE)">Career Transitioner (0-1 YOE)</option>
                <option value="Junior Engineer (1-3 YOE)">Junior Engineer (1-3 YOE)</option>
                <option value="Self-Taught Developer">Self-Taught Developer</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" /> Save Settings
              </button>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}

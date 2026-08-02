"use client";

import { useState } from 'react';
import Link from 'next/link';
import FeatureCard from './FeatureCard';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  FileText, 
  TrendingUp, 
  Briefcase, 
  UserCheck, 
  BarChart3,
  Calendar,
  Layers
} from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'resume' | 'tracker' | 'cover'>('resume');
  const [resumeScore, setResumeScore] = useState(88);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-fuchsia-600/5 rounded-full blur-[100px] pointer-events-none" />

      <main id="content" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 lg:pt-16 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold tracking-wide hover:bg-brand-500/15 transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
              ✨ New: AI Interview Prep Simulator
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Land Your Dream Job with{' '}
              <span className="block mt-2 bg-gradient-to-r from-brand-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent leading-none">
                AI Career Coaching
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              CareerPilot AI is the all-in-one platform for students and fresh graduates. Build ATS-ready resumes, generate tailored cover letters, and track job applications—powered by advanced AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link 
                href="/resume"
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-base font-semibold text-slate-950 bg-slate-100 hover:bg-white px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-white/5 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand-500"
                aria-label="Start analyzing your resume for free"
              >
                Analyze Resume Free <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link 
                href="#demo"
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-base font-semibold text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 px-8 py-3.5 rounded-xl transition-all duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <Play className="w-4 h-4 fill-slate-300 group-hover:fill-white text-slate-300" /> Watch Demo
              </Link>
            </div>

            <div className="pt-6 border-t border-slate-900/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">85%</p>
                <p className="text-xs sm:text-sm text-slate-500">More Interviews</p>
              </div>
              <div className="border-x border-slate-900 px-4">
                <p className="text-2xl sm:text-3xl font-bold text-brand-400 tracking-tight">10k+</p>
                <p className="text-xs sm:text-sm text-slate-500">Active Students</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-indigo-400 tracking-tight">35%</p>
                <p className="text-xs sm:text-sm text-slate-500">Higher ATS Score</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative" id="demo">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-600 to-indigo-600 rounded-2xl blur-lg opacity-20" />
            
            <div className="relative border border-slate-800 bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden animate-float">
              
              <div className="flex border-b border-slate-800 bg-slate-950/40 p-2 gap-1" role="tablist" aria-label="Interactive Features Demo">
                <button
                  role="tab"
                  aria-selected={activeTab === 'resume'}
                  aria-controls="panel-resume"
                  id="tab-resume"
                  onClick={() => setActiveTab('resume')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                    activeTab === 'resume' 
                      ? 'bg-slate-800 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                  }`}
                >
                  <FileText className="w-4 h-4 text-brand-400" />
                  Resume Analyzer
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'tracker'}
                  aria-controls="panel-tracker"
                  id="tab-tracker"
                  onClick={() => setActiveTab('tracker')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                    activeTab === 'tracker' 
                      ? 'bg-slate-800 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                  }`}
                >
                  <Layers className="w-4 h-4 text-indigo-400" />
                  Internship Tracker
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'cover'}
                  aria-controls="panel-cover"
                  id="tab-cover"
                  onClick={() => setActiveTab('cover')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
                    activeTab === 'cover' 
                      ? 'bg-slate-800 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                  }`}
                >
                  <UserCheck className="w-4 h-4 text-fuchsia-400" />
                  Cover Letter
                </button>
              </div>

              <div className="p-6 min-h-[340px]">
                {activeTab === 'resume' && (
                  <div id="panel-resume" role="tabpanel" aria-labelledby="tab-resume" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-white">AI Resume Analysis</h3>
                        <p className="text-xs text-slate-400">Real-time scan against Top SWE Roles</p>
                      </div>
                      <span className="text-xs font-semibold text-emerald-400 px-2 py-1 rounded bg-emerald-500/10 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" /> High Match
                      </span>
                    </div>

                    <div className="grid grid-cols-12 gap-6 items-center">
                      <div className="col-span-5 flex flex-col items-center justify-center bg-slate-950/55 p-4 rounded-xl border border-slate-800">
                        <div className="relative w-24 h-24 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                            <path
                              className="text-slate-800"
                              strokeWidth="3.5"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path
                              className="text-brand-500 transition-all duration-1000 ease-out"
                              strokeDasharray={`${resumeScore}, 100`}
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              stroke="currentColor"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-xl font-bold text-white">{resumeScore}</span>
                            <span className="text-[10px] text-slate-500">ATS Score</span>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <button 
                            type="button"
                            onClick={() => setResumeScore(Math.min(resumeScore + 2, 98))}
                            className="text-[10px] bg-slate-800 hover:bg-slate-700 text-white font-medium py-1 px-2 rounded-md transition-colors"
                          >
                            Optimize
                          </button>
                          <button 
                            type="button"
                            onClick={() => setResumeScore(85)}
                            className="text-[10px] bg-slate-900 text-slate-400 hover:text-white py-1 px-2 rounded-md transition-colors"
                          >
                            Reset
                          </button>
                        </div>
                      </div>

                      <div className="col-span-7 space-y-3">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Impact Verbs</span>
                            <span className="text-brand-300 font-semibold">Excellent</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-brand-500 h-full rounded-full" style={{ width: '92%' }} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Quantifiable Metrics</span>
                            <span className="text-amber-400 font-semibold">Needs Work (+12%)</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full rounded-full" style={{ width: '68%' }} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-400">Formatting & ATS Check</span>
                            <span className="text-indigo-300 font-semibold">Ready</span>
                          </div>
                          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: '95%' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950/45 p-3 rounded-lg border border-slate-800/80 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-300 leading-normal">
                        <strong>AI Suggestion:</strong> Add metric output to your React Project section. e.g., "Optimized bundle size by 35% resulting in faster response times."
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'tracker' && (
                  <div id="panel-tracker" role="tabpanel" aria-labelledby="tab-tracker" className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-white">Application Pipeline</h3>
                        <p className="text-xs text-slate-400">Keep track of your internship applications</p>
                      </div>
                      <span className="text-xs text-slate-400 flex items-center gap-1 bg-slate-950/60 px-2 py-1 rounded">
                        <Calendar className="w-3.5 h-3.5" /> Next: Aug 5
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/50 space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5 mb-2">
                          <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Applied</span>
                          <span className="text-[9px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-bold">2</span>
                        </div>
                        
                        <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-left space-y-1">
                          <p className="text-xs font-semibold text-white truncate">Google</p>
                          <p className="text-[9px] text-slate-400">SWE Intern</p>
                        </div>
                        <div className="bg-slate-900/90 p-2 rounded-lg border border-slate-800 text-left space-y-1">
                          <p className="text-xs font-semibold text-white truncate">Stripe</p>
                          <p className="text-[9px] text-slate-400">Frontend Intern</p>
                        </div>
                      </div>

                      <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/50 space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5 mb-2">
                          <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">Interview</span>
                          <span className="text-[9px] bg-indigo-500/10 text-indigo-300 px-1.5 py-0.5 rounded-full font-bold">1</span>
                        </div>
                        
                        <div className="bg-gradient-to-tr from-slate-900 to-indigo-950/30 p-2 rounded-lg border border-indigo-900/50 text-left space-y-1 relative overflow-hidden group cursor-pointer">
                          <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-indigo-500 rounded-bl-md" />
                          <p className="text-xs font-semibold text-white truncate">Vercel</p>
                          <p className="text-[9px] text-indigo-300 font-medium">Technical Screen</p>
                        </div>
                      </div>

                      <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/50 space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5 mb-2">
                          <span className="text-[10px] font-bold tracking-wider text-emerald-400 uppercase">Offers</span>
                          <span className="text-[9px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded-full font-bold">1</span>
                        </div>
                        
                        <div className="bg-gradient-to-tr from-slate-900 to-emerald-950/30 p-2 rounded-lg border border-emerald-900/50 text-left space-y-1 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-emerald-500 rounded-bl-md" />
                          <p className="text-xs font-semibold text-white truncate">Linear</p>
                          <p className="text-[9px] text-emerald-300 font-semibold">Offer Received 🎉</p>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {activeTab === 'cover' && (
                  <div id="panel-cover" role="tabpanel" aria-labelledby="tab-cover" className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold text-white">AI Cover Letter Customizer</h3>
                      <p className="text-xs text-slate-400">Tailoring for company core values & job requirements</p>
                    </div>

                    <div className="bg-slate-950/65 rounded-xl border border-slate-800/85 p-4 text-left font-mono text-[11px] text-slate-300 space-y-3 leading-relaxed relative max-h-[220px] overflow-y-auto">
                      <p>Dear Hiring Team at <span className="text-fuchsia-400 font-bold font-mono">Vercel</span>,</p>
                      <p>
                        I am excited to apply for the <span className="text-indigo-400 font-bold font-mono">Frontend Engineer Intern</span> role. With my background building performant applications in React and TypeScript...
                      </p>
                      <p>
                        I was particularly inspired by Vercel's focus on developer experience and rendering speeds, which align with my capstone optimization projects reducing bundle size by 35%...
                      </p>
                      <div className="absolute bottom-2 right-2">
                        <span className="text-[9px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                          Tailored 98% Match
                        </span>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-slate-900/90 border border-slate-800 py-2.5 px-4 rounded-xl flex items-center gap-2.5 shadow-xl backdrop-blur-md">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div className="text-xs">
                <p className="font-semibold text-white leading-none">ATS Scanner</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Checked 2 mins ago</p>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-slate-900/90 border border-slate-800 py-2.5 px-4 rounded-xl flex items-center gap-2.5 shadow-xl backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <div className="text-xs">
                <p className="font-semibold text-white leading-none">AI Cover Letter</p>
                <p className="text-[9px] text-slate-500 mt-0.5">Ready for export</p>
              </div>
            </div>

          </div>
        </div>
      </main>

      <section className="relative z-10 border-t border-slate-900/60 bg-slate-950/45 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Briefcase}
              title="Targeted Match System"
              description="Cross-analyzes resume bullet points directly with exact recruiters' JD keywords."
            />
            <FeatureCard
              icon={FileText}
              title="Structured Output Exports"
              description="Generates clean PDF and JSON resume revisions compliant with common ATS crawlers."
            />
            <FeatureCard
              icon={BarChart3}
              title="Pipeline Analytics"
              description="Visualize response rates, conversion times, and upcoming technical rounds automatically."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

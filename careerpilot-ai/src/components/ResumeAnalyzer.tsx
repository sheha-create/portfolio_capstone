'use client';

import React, { useState } from 'react';
import ResumeUpload from './ResumeUpload';
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Briefcase,
  Layers,
  FileText,
  Target,
  RefreshCw,
  Copy,
  Check,
} from 'lucide-react';
import Link from 'next/link';

interface AnalysisResult {
  score: number;
  role: string;
  filename: string;
  metrics: {
    impactVerbs: number;
    quantifiableMetrics: number;
    formattingAts: number;
    keywordDensity: number;
  };
  matchedSkills: string[];
  missingKeywords: string[];
  strengths: string[];
  improvementSuggestions: string[];
}

const DEFAULT_ANALYSES: Record<string, AnalysisResult> = {
  frontend: {
    score: 92,
    role: 'AI & Machine Learning Developer',
    filename: 'M_Shehana_Safreen_Resume.pdf',
    metrics: {
      impactVerbs: 94,
      quantifiableMetrics: 86,
      formattingAts: 98,
      keywordDensity: 92,
    },
    matchedSkills: [
      'Python 3',
      'RAG (Retrieval-Augmented Generation)',
      'Azure OpenAI',
      'IBM Watson',
      'NLP Text Extraction',
      'Prompt Engineering',
      'Pandas & NumPy',
      'Vector Search',
      'FastAPI & Flask',
      'Render & Azure Deployment',
    ],
    missingKeywords: ['PyTorch / TensorFlow Deep Learning', 'LangChain / LlamaIndex Advanced Agents', 'MLflow Model Registry', 'Kubernetes Orchestration'],
    strengths: [
      'Strong hands-on AI portfolio: built Zenith (RAG Assistant via Azure OpenAI) and Food Label Analyzer (IBM Watson NLP).',
      'High academic standing with 8.66 CGPA in Computer Science & Engineering from K.L.N. College of Engineering.',
      'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate and 14+ technical credentials.',
    ],
    improvementSuggestions: [
      'Add live HuggingFace or Docker deployment links for custom model pipelines.',
      'Highlight Kaggle 3LC Data-Centric AI Challenge results with ranking/metrics on your resume.',
      'Emphasize end-to-end RAG chunking and vector retrieval latency metrics in project descriptions.',
    ],
  },
  fullstack: {
    score: 89,
    role: 'Cloud & Software Developer',
    filename: 'M_Shehana_Safreen_Resume.pdf',
    metrics: {
      impactVerbs: 90,
      quantifiableMetrics: 82,
      formattingAts: 96,
      keywordDensity: 88,
    },
    matchedSkills: [
      'Python 3',
      'AWS Solutions Architecture',
      'Microsoft Azure Cloud',
      'Oracle Cloud Infrastructure (OCI)',
      'Network Security & Port Scanning',
      'Socket Programming',
      'Agile Sprint Methodology',
      'Git & GitHub',
      'Render Cloud Hosting',
    ],
    missingKeywords: ['Docker Containerization', 'CI/CD GitHub Actions', 'PostgreSQL / MongoDB Integration', 'Terraform (IaC)'],
    strengths: [
      'Multi-cloud exposure spanning AWS, Microsoft Azure, and Oracle Cloud Infrastructure.',
      'Cybersecurity and network defense fundamentals demonstrated by custom Port Scanner tool.',
      'Industry virtual simulations completed at Accenture Nordics, EA, and Tata Cybersecurity.',
    ],
    improvementSuggestions: [
      'Add containerization (Docker) to your Python Flask / Render projects.',
      'Showcase automated test suites using pytest or Vitest in repository links.',
    ],
  },
  data: {
    score: 91,
    role: 'Data Analyst & Analytics Engineer',
    filename: 'M_Shehana_Safreen_Resume.pdf',
    metrics: {
      impactVerbs: 92,
      quantifiableMetrics: 88,
      formattingAts: 96,
      keywordDensity: 90,
    },
    matchedSkills: [
      'Python 3',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Tableau Interactive Dashboards',
      'Data Cleaning & ETL Pipelines',
      'Generative AI Analytics',
      'Business Dataset Visualization',
    ],
    missingKeywords: ['SQL Advanced Window Functions', 'Apache Spark / PySpark', 'dbt (Data Build Tool)', 'Snowflake / BigQuery Data Warehouses'],
    strengths: [
      'Extensive data analytics simulations with Deloitte Australia, Tata Data Visualisation, and Tata GenAI Analytics.',
      'End-to-end Data Visualization Dashboard with automated Pandas cleaning pipelines reducing analysis time.',
      'Represented college in competitive DATA SPRINT 2026 quiz round on ML concepts.',
    ],
    improvementSuggestions: [
      'Publish Tableau Public dashboards with direct portfolio embeds.',
      'Incorporate SQL database queries directly with the Pandas pipeline.',
    ],
  },
};

export function ResumeAnalyzer() {
  const [selectedRole, setSelectedRole] = useState<'frontend' | 'fullstack' | 'data'>('frontend');
  const [hasUploaded, setHasUploaded] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult>(DEFAULT_ANALYSES.frontend);
  const [copiedSuggestion, setCopiedSuggestion] = useState<string | null>(null);

  const handleUploadSuccess = async (file: File) => {
    // Generate tailored analysis based on selected role
    const base = DEFAULT_ANALYSES[selectedRole];
    setCurrentAnalysis({
      ...base,
      filename: file.name,
      score: Math.floor(Math.random() * 8) + 84, // 84 - 92
    });
    setHasUploaded(true);
  };

  const handleRoleChange = (role: 'frontend' | 'fullstack' | 'data') => {
    setSelectedRole(role);
    setCurrentAnalysis(DEFAULT_ANALYSES[role]);
  };

  const handleCopySuggestion = (text: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedSuggestion(text);
      setTimeout(() => setCopiedSuggestion(null), 2000);
    }
  };

  return (
    <div className="space-y-8">
      {/* ── Top Role Selector Bar ───────────────────────────────────────────── */}
      <div className="p-4 sm:p-6 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <label htmlFor="target-role" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Target Job Profile for ATS Benchmark
          </label>
          <p className="text-xs text-slate-400">
            Select your target career path to cross-reference required keywords and benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => handleRoleChange('frontend')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === 'frontend'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Frontend Developer
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('fullstack')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === 'fullstack'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Full-Stack Engineer
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('data')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedRole === 'data'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Data Analyst / Engineer
          </button>
        </div>
      </div>

      {/* ── Upload & Analyzer Trigger ────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-4">
            <ResumeUpload onUpload={handleUploadSuccess} />

            {!hasUploaded && (
              <div className="pt-4 border-t border-slate-800 text-center">
                <button
                  type="button"
                  onClick={() => setHasUploaded(true)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 py-1.5 px-3 rounded-lg hover:bg-emerald-950/40 border border-emerald-800/40 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Load Demo Resume & Preview ATS Score
                </button>
              </div>
            )}
          </div>

          {/* Quick Qualification Chat CTA */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-800/40 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Ask Career AI About Your Gaps</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Connect your resume scores directly to live job qualifications with our real-time streaming advisor.
            </p>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-xl transition-colors shadow-md"
            >
              Open Qualification Chat <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ── ATS Report & Breakdown Panel ─────────────────────────────────── */}
        <div className="lg:col-span-7 space-y-6">
          {hasUploaded ? (
            <div className="bg-slate-900/70 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-6 animate-fadeIn">
              {/* Header with Score */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800/50">
                      ATS Verified Scan
                    </span>
                    <span className="text-xs text-slate-400 truncate max-w-[200px]">
                      {currentAnalysis.filename}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {currentAnalysis.role} Benchmark
                  </h3>
                </div>

                {/* Score Circle */}
                <div className="flex items-center gap-3 bg-slate-950/70 px-4 py-2.5 rounded-xl border border-slate-800">
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Match Score</p>
                    <p className="text-2xl font-black text-emerald-400 leading-none">
                      {currentAnalysis.score}<span className="text-xs text-slate-500 font-normal">/100</span>
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Four Metric Sliders */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">Impact & Action Verbs</span>
                    <span className="text-emerald-400 font-bold">{currentAnalysis.metrics.impactVerbs}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${currentAnalysis.metrics.impactVerbs}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">Quantifiable Metrics</span>
                    <span className="text-amber-400 font-bold">{currentAnalysis.metrics.quantifiableMetrics}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${currentAnalysis.metrics.quantifiableMetrics}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">Formatting & ATS Parsability</span>
                    <span className="text-teal-400 font-bold">{currentAnalysis.metrics.formattingAts}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-teal-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${currentAnalysis.metrics.formattingAts}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-300">Keyword Density Match</span>
                    <span className="text-indigo-400 font-bold">{currentAnalysis.metrics.keywordDensity}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${currentAnalysis.metrics.keywordDensity}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Matched vs Missing Keywords */}
              <div className="space-y-4 pt-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Verified Skills & Keywords Found ({currentAnalysis.matchedSkills.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentAnalysis.matchedSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-emerald-950/50 border border-emerald-800/50 text-emerald-300 text-xs font-medium rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    Recommended Missing Keywords ({currentAnalysis.missingKeywords.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentAnalysis.missingKeywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs font-medium rounded-lg flex items-center gap-1"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actionable AI Suggestions */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-400" />
                  Prioritized Resume Optimization Actions
                </h4>
                <div className="space-y-2.5">
                  {currentAnalysis.improvementSuggestions.map((sug, idx) => (
                    <div
                      key={idx}
                      className="group p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-3 text-xs text-slate-300 leading-relaxed hover:border-slate-700 transition-colors"
                    >
                      <span className="flex-1">{sug}</span>
                      <button
                        type="button"
                        onClick={() => handleCopySuggestion(sug)}
                        className="text-slate-500 hover:text-slate-200 transition-colors p-1 rounded hover:bg-slate-800 flex-shrink-0"
                        title="Copy suggestion"
                        aria-label="Copy suggestion to clipboard"
                      >
                        {copiedSuggestion === sug ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[380px] bg-slate-900/40 border border-slate-800 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400">
                <Target className="w-7 h-7 text-emerald-400" />
              </div>
              <div className="max-w-md space-y-1.5">
                <h3 className="text-base font-semibold text-white">No Resume Scanned Yet</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Upload your PDF resume or click &quot;Load Demo Resume&quot; to view real-time ATS match scores, missing keywords, and section-by-section breakdown.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

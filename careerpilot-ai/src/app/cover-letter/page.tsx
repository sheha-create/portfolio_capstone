'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Download,
  Building,
  Briefcase,
  User,
  Wand2,
  FileCheck,
} from 'lucide-react';

const SAMPLE_TEMPLATES = [
  {
    name: 'AI Developer @ IBM',
    company: 'IBM',
    role: 'AI Developer (IBM Watson & Cloud)',
    candidateName: 'M. Shehana Safreen',
    skills: 'IBM Watson NLP, Python 3, Azure OpenAI RAG architecture, Flask deployment on Render, Oracle Cloud OCI AI Foundations certified',
    tone: 'Passionate',
  },
  {
    name: 'Data Analyst @ Deloitte',
    company: 'Deloitte',
    role: 'Junior Data Analyst (New Grad)',
    candidateName: 'M. Shehana Safreen',
    skills: 'Python, Pandas, NumPy, Matplotlib, Tableau, ETL pipelines, Deloitte Australia Data Analytics simulation',
    tone: 'Professional',
  },
  {
    name: 'AI Intern @ Microsoft',
    company: 'Microsoft',
    role: 'AI/ML Engineering Intern',
    candidateName: 'M. Shehana Safreen',
    skills: 'Azure OpenAI, RAG (Zenith document assistant), vector search, Python, Prompt Engineering, Azure Cloud deployment',
    tone: 'Passionate',
  },
];

export default function CoverLetterPage() {
  const [candidateName, setCandidateName] = useState('M. Shehana Safreen');
  const [company, setCompany] = useState('IBM');
  const [role, setRole] = useState('AI Developer (IBM Watson & Cloud)');
  const [skills, setSkills] = useState('IBM Watson NLP for food label analysis, Azure OpenAI RAG architecture (Zenith document assistant), Python 3 with Flask on Render, Oracle Cloud OCI AI Foundations 2025 certified, Forage AI simulations');
  const [tone, setTone] = useState<'Professional' | 'Passionate' | 'Direct'>('Passionate');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const [generatedLetter, setGeneratedLetter] = useState(
    `Dear Hiring Team at IBM,\n\nI am writing to express my sincere enthusiasm for the AI Developer role at IBM. As a Computer Science student at K.L.N. College of Engineering (CGPA: 8.66) and IBM SkillsBuild Artificial Intelligence Fundamentals certified, I have long admired IBM's leadership in enterprise AI, cloud infrastructure, and developer education.\n\nMy hands-on project experience directly aligns with IBM's AI-powered offerings. I built a Food Label Analyzer web application using IBM Watson NLP and Python 3, implementing real-time text extraction to parse ingredients, allergens, and nutritional values from product packaging—deployed end-to-end on Render. Additionally, I developed Zenith, an intelligent Retrieval-Augmented Generation (RAG) document assistant using Azure OpenAI services, integrating vector-based document retrieval with an LLM for contextually accurate, hallucination-free responses.\n\nBeyond these projects, I hold an Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate credential and have completed enterprise simulations across Accenture, EA Software Engineering, AWS Architecture, and Tata Cybersecurity through the Forage platform. My background spanning AI development, cloud deployment, data analytics, and network security positions me as a versatile engineering contributor.\n\nI would welcome the opportunity to bring my applied AI skills, IBM Watson experience, and strong academic foundation to your team.\n\nThank you for your consideration.\n\nWarm regards,\nM. Shehana Safreen\nshehana201206@gmail.com · +91 7200702012 · linkedin.com/in/shehana-safreen`
  );

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      let letter = '';
      if (tone === 'Direct') {
        letter = `Dear Hiring Manager at ${company},\n\nI am applying for the ${role} position. My background is in modern frontend software development with core expertise in ${skills}.\n\nIn my recent projects, I developed production-ready web applications using TypeScript and Next.js, emphasizing measurable UI performance, strict type safety, and automated test coverage. I focus on writing maintainable, accessible code and solving concrete user problems efficiently.\n\nI am eager to contribute immediately to ${company}'s engineering objectives and would welcome a conversation regarding how my technical background fits your team's needs.\n\nBest regards,\n${candidateName}`;
      } else if (tone === 'Passionate') {
        letter = `Dear Hiring Team at ${company},\n\nI was thrilled to see the opening for the ${role} position at ${company}. As a software developer specializing in ${skills}, I have long admired your team's innovative engineering culture and technical leadership.\n\nMy recent work includes architecting responsive web applications with real-time AI capabilities, robust component architectures, and strict accessibility standards. I take pride in crafting intuitive digital experiences and thrive in collaborative, fast-paced environments where code quality and user empathy are paramount.\n\nI am excited about the prospect of bringing my skills and enthusiasm to ${company} and contributing to your upcoming milestones.\n\nWarm regards,\n${candidateName}`;
      } else {
        letter = `Dear Hiring Manager,\n\nI am writing to formally submit my application for the ${role} role at ${company}. With a solid technical foundation in ${skills}, I am prepared to contribute effectively to your development initiatives.\n\nThroughout my capstone and coursework projects, I have demonstrated proficiency in building scalable frontend interfaces, designing robust component patterns, and integrating complex APIs. I prioritize maintainability, cross-browser compatibility, and rigorous testing across all my deliverables.\n\nThank you for considering my application. I look forward to the possibility of discussing how my technical background aligns with the goals of ${company}.\n\nSincerely,\n${candidateName}`;
      }

      setGeneratedLetter(letter);
      setIsGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(generatedLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedLetter], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${company.replace(/\s+/g, '_')}_Cover_Letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const applyTemplate = (tmpl: typeof SAMPLE_TEMPLATES[0]) => {
    setCompany(tmpl.company);
    setRole(tmpl.role);
    setCandidateName(tmpl.candidateName);
    setSkills(tmpl.skills);
    setTone(tmpl.tone as any);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-fuchsia-950/80 text-fuchsia-400 border border-fuchsia-800/60 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Tailored Outreach
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 tracking-tight">
            AI Cover Letter Customizer
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Generate role-specific, evidence-aware cover letters that connect your actual projects and skills to the company&apos;s mission.
          </p>
        </div>

        {/* Quick sample chips */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-500 font-semibold uppercase">Try Sample:</span>
          {SAMPLE_TEMPLATES.map((tmpl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyTemplate(tmpl)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              {tmpl.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls */}
        <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 p-6 rounded-2xl space-y-5">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-fuchsia-400" />
            Cover Letter Parameters
          </h2>

          <div className="space-y-4 text-sm">
            <div>
              <label htmlFor="name-input" className="block text-xs font-medium text-slate-400 mb-1">
                Your Full Name
              </label>
              <div className="relative">
                <input
                  id="name-input"
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-fuchsia-500"
                  placeholder="e.g. Shehana Safreen"
                />
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="company-input" className="block text-xs font-medium text-slate-400 mb-1">
                  Target Company
                </label>
                <div className="relative">
                  <input
                    id="company-input"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-fuchsia-500"
                    placeholder="e.g. Vercel"
                  />
                  <Building className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label htmlFor="role-input" className="block text-xs font-medium text-slate-400 mb-1">
                  Target Role
                </label>
                <div className="relative">
                  <input
                    id="role-input"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-fuchsia-500"
                    placeholder="e.g. SWE Intern"
                  />
                  <Briefcase className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="skills-input" className="block text-xs font-medium text-slate-400 mb-1">
                Key Projects & Skills to Emphasize
              </label>
              <textarea
                id="skills-input"
                rows={3}
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-fuchsia-500 resize-none text-xs leading-relaxed"
                placeholder="Mention capstone projects, frameworks, metrics..."
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">
                Writing Tone
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Passionate', 'Professional', 'Direct'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                      tone === t
                        ? 'bg-fuchsia-600 text-white shadow-md'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !company.trim() || !role.trim()}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-fuchsia-950/40 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" /> Generating Cover Letter…
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate Custom Cover Letter
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Document Preview */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-200">
                Generated Document Preview
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors"
                title="Download .txt"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <textarea
            value={generatedLetter}
            onChange={(e) => setGeneratedLetter(e.target.value)}
            rows={15}
            className="w-full bg-slate-950/70 border border-slate-800/80 rounded-xl p-5 font-sans text-xs sm:text-sm text-slate-200 leading-relaxed focus:outline-none focus:border-slate-700 resize-none transition-colors"
          />

          <p className="text-[11px] text-slate-500">
            💡 <strong>Tip:</strong> Click inside the text area to edit your letter directly before copying or exporting.
          </p>
        </div>
      </div>
    </main>
  );
}

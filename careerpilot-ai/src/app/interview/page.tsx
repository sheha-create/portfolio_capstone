'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Brain,
  HelpCircle,
} from 'lucide-react';
import Link from 'next/link';

interface Question {
  id: string;
  category: 'AI & RAG' | 'Python & Backend' | 'Next.js & Frontend' | 'Behavioral';
  difficulty: 'Junior' | 'Mid' | 'Behavioral';
  question: string;
  context: string;
  modelAnswer: string;
}

const QUESTIONS: Question[] = [
  {
    id: '1',
    category: 'AI & RAG',
    difficulty: 'Junior',
    question: 'Explain how Retrieval-Augmented Generation (RAG) reduces hallucinations in LLMs, and walk through how vector embeddings and cosine similarity enable context retrieval.',
    context: 'Discuss document chunking, embedding generation, vector databases, top-k similarity search, and prompt grounding.',
    modelAnswer:
      'RAG reduces hallucinations by grounding the LLM in external, authoritative knowledge rather than relying solely on parametric weights. The workflow begins with document chunking and vector embedding generation. When a user queries, the query is embedded and matched against chunks using cosine similarity. The top-k most relevant chunks are injected into the system prompt as verifiable context, forcing the model to generate factually accurate, citeable answers.',
  },
  {
    id: '2',
    category: 'Next.js & Frontend',
    difficulty: 'Junior',
    question: 'How does progressive token streaming in Next.js App Router and React 19 work, and why is it essential for low-latency AI interfaces?',
    context: 'Focus on chunked transfer encoding, Server-Sent Events/ReadableStreams, Time-to-First-Byte (TTFB), and user-perceived performance.',
    modelAnswer:
      'Progressive streaming uses HTTP chunked transfer encoding via ReadableStreams to send tokens to the client as soon as the LLM generates them, instead of waiting for the full response. This drops TTFB to sub-300ms, allows the user to start reading immediately, and permits mid-generation aborting via AbortController signals without wasting server tokens.',
  },
  {
    id: '3',
    category: 'Python & Backend',
    difficulty: 'Junior',
    question: 'How do you design a robust ETL pipeline in Python with Pandas and NumPy for high-volume data sanitization before feeding it into analytics dashboards?',
    context: 'Address null-value imputation, data type coercion, vectorization vs loops, and schema validation.',
    modelAnswer:
      'A robust Python ETL pipeline structures ingestion, validation, and transformation sequentially. We use Pandas vectorized operations instead of row loops for 100x performance gains, apply strict schema validation (e.g. Pydantic or schema assertions), handle missing values systematically through median/mode imputation or sentinel flags, and export sanitized Parquet/database tables for low-latency BI queries.',
  },
  {
    id: '4',
    category: 'Behavioral',
    difficulty: 'Behavioral',
    question: 'Tell me about a challenging technical trade-off or debugging dilemma you encountered in one of your AI or web development projects.',
    context: 'Use the STAR framework (Situation, Task, Action, Result) referencing real engineering considerations.',
    modelAnswer:
      'Situation: In my capstone project, early streaming tests showed UI layout jumps during rapid token arrival.\nTask: I needed to ensure smooth, flicker-free rendering while maintaining accessibility and sub-300ms responsiveness.\nAction: I implemented requestAnimationFrame debouncing and an accessible aria-live region with a dedicated streaming cursor indicator.\nResult: Zero layout shift, 98 Lighthouse accessibility score, and seamless UX across mobile and desktop.',
  },
];

export default function InterviewPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'AI & RAG' | 'Python & Backend' | 'Next.js & Frontend' | 'Behavioral'>('All');
  const [activeQuestion, setActiveQuestion] = useState<Question>(QUESTIONS[0]);
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<{
    score: number;
    strengths: string[];
    gaps: string[];
    feedback: string;
  } | null>(null);

  const filteredQuestions =
    selectedCategory === 'All'
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.category === selectedCategory);

  const handleEvaluate = async () => {
    if (!userAnswer.trim()) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/evaluate-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuestion.question,
          category: activeQuestion.category,
          context: activeQuestion.context,
          modelAnswer: activeQuestion.modelAnswer,
          userAnswer: userAnswer.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to evaluate answer');
      }

      setEvaluation(data);
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMessage(error.message || 'An error occurred during evaluation.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" />
              Live AI Interview Simulator
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 tracking-tight">
            Technical Interview Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Type your technical response and receive instant AI analysis with real scoring, verified strengths, technical gaps, and model answers.
          </p>
        </div>

        <Link
          href="/chat"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors"
        >
          Ask Career AI About Questions <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Question Selector & Bank */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {(['All', 'AI & RAG', 'Python & Backend', 'Next.js & Frontend', 'Behavioral'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setActiveQuestion(q);
                  setUserAnswer('');
                  setEvaluation(null);
                  setErrorMessage(null);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  activeQuestion.id === q.id
                    ? 'bg-slate-900 border-emerald-500 shadow-md'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-1.5">
                  <span className="text-emerald-400">{q.category}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                    {q.difficulty}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-200 line-clamp-2">
                  {q.question}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Practice & Evaluation Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-900/70 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-5 shadow-xl">
            {/* Active Question Box */}
            <div className="space-y-2 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                  {activeQuestion.category} · {activeQuestion.difficulty}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {activeQuestion.question}
              </h3>
              <p className="text-xs text-slate-400">
                <strong>Focus Area:</strong> {activeQuestion.context}
              </p>
            </div>

            {/* Answer Input */}
            <div className="space-y-2">
              <label htmlFor="answer-input" className="block text-xs font-semibold text-slate-300">
                Your Answer (Explain clearly as you would in a live technical interview)
              </label>
              <textarea
                id="answer-input"
                rows={7}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your response here. Discuss architectural concepts, implementation details, trade-offs, and concrete examples..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder:text-slate-600 text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-emerald-500 resize-none transition-colors"
              />
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-slate-500">
                {userAnswer.trim().split(/\s+/).filter(Boolean).length} words
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setUserAnswer(activeQuestion.modelAnswer);
                  }}
                  className="px-3 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 bg-slate-800 rounded-xl transition-colors"
                >
                  Load Benchmark Answer
                </button>

                <button
                  type="button"
                  onClick={handleEvaluate}
                  disabled={isSubmitting || !userAnswer.trim()}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5 animate-spin" /> Evaluating with Groq AI…
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" /> Evaluate My Answer
                    </>
                  )}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Live LLM Evaluation Results */}
            {evaluation && (
              <div className="mt-6 p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Groq LLM Technical Assessment
                  </span>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full border ${
                    evaluation.score >= 8
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      : evaluation.score >= 5
                      ? 'bg-amber-950 text-amber-300 border-amber-800'
                      : 'bg-rose-950 text-rose-300 border-rose-800'
                  }`}>
                    Technical Score: {evaluation.score} / 10
                  </span>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <h5 className="font-semibold text-emerald-400 flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-4 h-4" /> Demonstrated Strengths
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-slate-300">
                      {evaluation.strengths.map((str, idx) => (
                        <li key={idx}>{str}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-amber-400 flex items-center gap-1.5 mb-2">
                      <AlertCircle className="w-4 h-4" /> Technical Gaps & Inaccuracies
                    </h5>
                    <ul className="list-disc list-inside space-y-1.5 text-slate-300">
                      {evaluation.gaps.map((gap, idx) => (
                        <li key={idx}>{gap}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-300 space-y-1 leading-relaxed">
                    <p className="font-bold text-slate-200">Personalized Coaching Feedback:</p>
                    <p className="text-slate-300">{evaluation.feedback}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import {
  Sparkles,
  Send,
  Square,
  RotateCcw,
  Bot,
  User,
  ArrowRight,
  HelpCircle,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';
import SafeMarkdown from './markdown-renderer';

const SUGGESTED_QUESTIONS = [
  'Which project best demonstrates AI?',
  'Tell me about CareerPilot AI.',
  'What did Shehana build herself?',
  'What should I ask her in an interview?',
  'Which project is best for full-stack?',
  'How can I contact Shehana?',
];

interface AskPortfolioProps {
  className?: string;
  variant?: 'card' | 'standalone';
}

export default function AskPortfolio({ className = '', variant = 'card' }: AskPortfolioProps) {
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    messages,
    setMessages,
    sendMessage,
    status,
    stop,
    error,
  } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/ask-portfolio',
    }),
  });

  const isStreaming = status === 'streaming';
  const isSubmitted = status === 'submitted';
  const isLoading = isStreaming || isSubmitted;

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, status]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputVal).trim();
    if (!query || isLoading) return;

    sendMessage({
      role: 'user',
      parts: [{ type: 'text', text: query }],
    });
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={`relative rounded-3xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-2xl shadow-2xl overflow-hidden ring-1 ring-white/10 ${className}`}
    >
      {/* Top Header */}
      <div className="px-6 py-4 border-b border-slate-800/90 bg-slate-950/70 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-950/50 flex-shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold font-heading text-white tracking-tight">
                Ask My Portfolio
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                Evidence AI
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Ask about my projects, skills, AI work, and experience.
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => setMessages([])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors self-start sm:self-auto"
            title="Clear conversation history"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Suggested Starter Questions (when conversation is fresh) */}
      {messages.length === 0 && (
        <div className="p-6 border-b border-slate-800/60 bg-slate-950/40 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Suggested Questions:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((question, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(question)}
                className="text-left text-xs px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 text-slate-300 hover:text-emerald-300 transition-all shadow-sm active:scale-95"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conversation Stream Log */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Ask My Portfolio Agent Responses"
        className="p-6 space-y-5 max-h-[420px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800"
      >
        {messages.length === 0 && (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-800/40 flex items-center justify-center text-emerald-400 mx-auto">
              <Bot className="w-6 h-6" />
            </div>
            <div className="max-w-md mx-auto space-y-1 text-xs">
              <p className="font-semibold text-slate-200">
                Explore Shehana's verified deliverables & background
              </p>
              <p className="text-slate-400">
                Ask about her technical capstones (CareerPilot AI, Zenith RAG, Food Label Analyzer), tech stack, or interview question ideas.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => {
          const isUser = message.role === 'user';
          const textContent = message.parts
            ?.map((p) => (p.type === 'text' ? p.text : ''))
            .join('') || '';

          return (
            <div
              key={message.id}
              className={`flex items-start gap-3 text-xs sm:text-sm ${
                isUser ? 'justify-end' : 'justify-start'
              }`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-800/80 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5 shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`rounded-2xl p-4 max-w-[85%] leading-relaxed ${
                  isUser
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-200 shadow-sm'
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap">{textContent}</p>
                ) : (
                  <SafeMarkdown content={textContent} />
                )}
              </div>

              {isUser && (
                <div className="w-7 h-7 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Loading / Thinking Pulse State */}
        {isSubmitted && (
          <div className="flex items-center gap-3 text-xs text-slate-400 animate-pulse">
            <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-800/80 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Consulting verified portfolio evidence…</span>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span className="flex-1">{error.message || 'Failed to generate answer. Please try again.'}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Controls */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="space-y-2"
        >
          <div className="relative flex items-center">
            <textarea
              ref={inputRef}
              rows={1}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Ask about Shehana's projects, skills, AI work, or interview questions..."
              maxLength={500}
              aria-label="Ask a question about Shehana's portfolio"
              className="w-full pl-4 pr-24 py-3 rounded-2xl bg-slate-900 border border-slate-700/90 text-slate-100 placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 resize-none transition-colors"
            />

            <div className="absolute right-2.5 flex items-center gap-1.5">
              {isStreaming ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold rounded-xl flex items-center gap-1 transition-colors border border-slate-700"
                >
                  <Square className="w-3 h-3 fill-current" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!inputVal.trim() || isLoading}
                  aria-label="Send portfolio question"
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 text-white transition-all shadow-md active:scale-95 flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
            <span>Powered by Groq LPUs · Grounded strictly in approved portfolio facts</span>
            <span>{inputVal.length} / 500</span>
          </div>
        </form>
      </div>
    </div>
  );
}

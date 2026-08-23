'use client';

import React, { useRef, useEffect, useState, useId } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import {
  Sparkles,
  Send,
  Square,
  Bot,
  User,
  ArrowDown,
  RefreshCw,
  Briefcase,
  Target,
  FileCheck,
  AlertCircle,
  Copy,
  Check,
  Trash2,
} from 'lucide-react';
import { SafeMarkdown } from './markdown-renderer';

const MAX_INPUT_CHARS = 2000;

// ── Evidence-aware starter prompts for students & early-career candidates ─────
const STARTER_PROMPTS = [
  {
    title: 'Evaluate Internship / Junior SWE Fit',
    icon: Target,
    prompt:
      'Evaluate my fit for a Junior Frontend Developer role. I have completed projects in React 19, TypeScript, and Tailwind CSS, including a real-time streaming AI interface with stop controls. What are my verified strengths, and what evidence gaps remain?',
  },
  {
    title: 'Technical Skill Gap Analysis',
    icon: Briefcase,
    prompt:
      'I have 1 year of academic experience with Python, SQL, and Git. I want to qualify for an entry-level Data Engineer role. Based strictly on this background, what concrete technical gaps and portfolio projects should I prioritize?',
  },
  {
    title: 'Frame Capstone Project on Resume',
    icon: FileCheck,
    prompt:
      'I built CareerPilot AI: a Next.js 16 app with streaming AI chat, WCAG 2.1 AA accessible custom components (Modal, Tabs, Disclosure), and automated Vitest tests. Help me frame this capstone project with impactful, evidence-based bullet points.',
  },
];

interface CareerChatProps {
  compact?: boolean;
}

export function CareerChat({ compact = false }: CareerChatProps) {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const baseId = useId();
  const inputHintId = `${baseId}-input-hint`;
  const charCountId = `${baseId}-char-count`;
  const chatLogId = `${baseId}-chat-log`;

  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isUserScrolledUp = useRef<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // AI SDK v7 useChat Hook with default transport for /api/chat
  const { messages, setMessages, sendMessage, regenerate, stop, status, error } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  const isLoading = status === 'streaming' || status === 'submitted';
  const charCount = input.length;
  const isOverLimit = charCount > MAX_INPUT_CHARS;
  const canSend = input.trim().length > 0 && !isOverLimit && !isLoading;

  // ── Smart Auto-Scroll Behavior ──────────────────────────────────────────────
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const scrolledUp = distFromBottom > 100;
    isUserScrolledUp.current = scrolledUp;
    setShowScrollBtn(scrolledUp && messages.length > 0);
  };

  useEffect(() => {
    if (!isUserScrolledUp.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const scrollToBottom = () => {
    isUserScrolledUp.current = false;
    setShowScrollBtn(false);
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // ── Message Submission ───────────────────────────────────────────────────────
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isOverLimit || isLoading) return;

    sendMessage({ role: 'user', parts: [{ type: 'text', text: trimmed }] });
    setInput('');
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (text: string, id: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleClear = () => {
    if (messages.length === 0) return;
    if (window.confirm('Clear current qualification chat history?')) {
      setMessages([]);
      setInput('');
      textareaRef.current?.focus();
    }
  };

  // ── Thinking state (FR-04): Request sent, waiting for first streaming token ──
  const lastMsg = messages[messages.length - 1];
  const isThinking =
    isLoading &&
    (!lastMsg ||
      lastMsg.role === 'user' ||
      (lastMsg.role === 'assistant' &&
        !lastMsg.parts?.some(
          (p) => p.type === 'text' && (p as { type: 'text'; text: string }).text.trim()
        )));

  return (
    <div
      className={`relative flex flex-col w-full rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl overflow-hidden ${
        compact ? 'h-[600px]' : 'h-[calc(100vh-13rem)] min-h-[560px]'
      }`}
      aria-label="Career Qualification AI Chat Interface"
    >
      {/* ── Chat Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex-shrink-0" aria-hidden="true">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-950/50">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-semibold text-slate-100 tracking-tight">
                Career Qualification Chat
              </h2>
              <span className="hidden sm:inline-flex text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60">
                Evidence-Aware LLM
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate">
              {isLoading
                ? 'Streaming career qualification assessment…'
                : 'Evaluating verified fit, evidence gaps & next steps'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 0 && !isLoading && (
            <>
              <button
                type="button"
                onClick={() => regenerate()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 rounded-lg border border-slate-700/60 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
                aria-label="Retry last AI response"
                title="Retry last response"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Retry</span>
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:text-rose-400 bg-slate-800/40 hover:bg-slate-800 rounded-lg border border-slate-700/40 transition-colors focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:outline-none"
                aria-label="Clear chat history"
                title="Clear conversation"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Messages Scroll Area (role="log" for WCAG AA) ────────────────────────── */}
      <div
        id={chatLogId}
        ref={scrollRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-busy={isLoading}
        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5"
      >
        {/* Empty / Welcome State */}
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-8 space-y-6">
            <div
              className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shadow-inner"
              aria-hidden="true"
            >
              <Bot className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-100">
                Evidence-Aware Career Qualification
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connect your actual projects, skills, and coursework to specific internship or
                entry-level job requirements. Get structured insights on strengths, missing evidence,
                and actionable next steps without generic advice.
              </p>
            </div>

            {/* Starter prompts */}
            <div className="w-full space-y-2.5 pt-2 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
                Select a qualification scenario
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {STARTER_PROMPTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setInput(item.prompt);
                        textareaRef.current?.focus();
                      }}
                      className="group flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/50 transition-all duration-200 text-left focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
                      aria-label={`Prompt template: ${item.title}`}
                    >
                      <div
                        className="p-2 rounded-lg bg-emerald-950/70 text-emerald-400 border border-emerald-800/50 group-hover:scale-105 transition-transform flex-shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-200 group-hover:text-emerald-300 mb-0.5">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {item.prompt}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Message List */}
        {messages.map((m) => {
          const isUser = m.role === 'user';
          const textContent =
            m.parts
              ?.filter((p) => p.type === 'text')
              .map((p) => (p as { type: 'text'; text: string }).text)
              .join('') ?? '';

          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 sm:gap-3.5 ${
                isUser ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-md ${
                  isUser
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-emerald-400 border border-slate-700'
                }`}
                aria-hidden="true"
              >
                {isUser ? (
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`flex flex-col max-w-[88%] sm:max-w-[82%] rounded-2xl px-3.5 sm:px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-emerald-700 text-white rounded-tr-none shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                }`}
              >
                {/* Message Header Row */}
                <div
                  className={`flex items-center justify-between gap-3 mb-1.5 pb-1.5 border-b text-[10px] font-semibold ${
                    isUser
                      ? 'border-emerald-600/50 text-emerald-100'
                      : 'border-slate-800 text-emerald-400'
                  }`}
                >
                  <span>{isUser ? 'Candidate Context' : 'CareerPilot AI Advisor'}</span>
                  {!isUser && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(textContent, m.id)}
                        className="text-slate-400 hover:text-slate-200 transition-colors p-1 rounded hover:bg-slate-800 focus-visible:ring-1 focus-visible:ring-emerald-400 focus-visible:outline-none"
                        aria-label="Copy response text to clipboard"
                        title="Copy response"
                      >
                        {copiedId === m.id ? (
                          <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3 h-3" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Content with Safe Markdown Parsing */}
                {isUser ? (
                  <div className="break-words whitespace-pre-wrap">{textContent}</div>
                ) : (
                  <SafeMarkdown content={textContent} />
                )}
              </div>
            </div>
          );
        })}

        {/* Thinking Indicator (FR-04) */}
        {isThinking && (
          <div className="flex items-start gap-2.5 sm:gap-3.5 flex-row">
            <div
              className="flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400 flex items-center justify-center shadow-md"
              aria-hidden="true"
            >
              <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div
              className="rounded-2xl rounded-tl-none px-4 py-3 bg-slate-900 border border-slate-800 shadow-md max-w-[80%]"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold mb-1">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                CareerPilot AI is analyzing…
              </div>
              <p className="text-xs text-slate-400 animate-pulse">
                Evaluating candidate evidence and cross-checking job requirements…
              </p>
            </div>
          </div>
        )}

        {/* Error Banner with Recoverable State (FR-07) */}
        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-800/70 text-rose-300 text-xs flex items-start gap-2.5 shadow-md"
          >
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-semibold text-rose-200 mb-0.5">Streaming Error</p>
              <p className="text-rose-300/90 leading-relaxed">
                {error.message ||
                  'Failed to communicate with the AI service. Please check your network or server configuration.'}
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => regenerate()}
                  className="px-2.5 py-1 rounded bg-rose-900/80 hover:bg-rose-900 text-rose-100 font-medium transition-colors border border-rose-700/60 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:outline-none"
                >
                  Retry Request
                </button>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Floating Scroll Pill ───────────────────────────────────────────────── */}
      {showScrollBtn && (
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20">
          <button
            type="button"
            onClick={scrollToBottom}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold shadow-lg border border-emerald-500/40 transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            aria-label="Scroll to latest chat message"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
            Scroll to latest
          </button>
        </div>
      )}

      {/* ── Input & Controls Area (FR-01, FR-05, FR-09) ─────────────────────────── */}
      <div className="flex-shrink-0 p-3 sm:p-4 border-t border-slate-800 bg-slate-900/90 backdrop-blur-md">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about job fit, missing skills, or how to frame capstone evidence…"
              rows={2}
              aria-label="Career Qualification Question"
              aria-describedby={`${inputHintId} ${charCountId}`}
              className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border text-slate-100 text-sm placeholder:text-slate-500 focus:outline-none resize-none transition-colors ${
                isOverLimit
                  ? 'border-rose-500 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                  : 'border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
              }`}
            />
          </div>

          {/* Stop / Send Button */}
          {isLoading ? (
            <button
              type="button"
              onClick={() => stop()}
              className="flex-shrink-0 flex items-center justify-center gap-1.5 h-[56px] px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md transition-colors border border-rose-500/30 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:outline-none"
              aria-label="Stop AI generation"
              title="Stop generation"
            >
              <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              <span className="hidden sm:inline">Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSend}
              disabled={!canSend}
              className="flex-shrink-0 flex items-center justify-center gap-1.5 h-[56px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold shadow-md transition-colors focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
              aria-label="Submit career qualification question"
              title="Send question"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          )}
        </div>

        {/* Input helper & character counter */}
        <div className="flex items-center justify-between mt-2 px-1 text-[10px] sm:text-[11px] text-slate-500">
          <span id={inputHintId}>
            <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Enter</kbd> send
            {' · '}
            <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Shift+Enter</kbd> new line
          </span>
          <span
            id={charCountId}
            className={`font-mono ${isOverLimit ? 'text-rose-400 font-bold' : 'text-slate-500'}`}
          >
            {charCount}/{MAX_INPUT_CHARS}
          </span>
        </div>
      </div>
    </div>
  );
}


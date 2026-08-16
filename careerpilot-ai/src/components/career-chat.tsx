'use client';

import React, { useRef, useEffect, useState } from 'react';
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
} from 'lucide-react';

// ── Starter prompt suggestions ────────────────────────────────────────────────
const STARTER_PROMPTS = [
  {
    title: 'Evaluate Job Suitability',
    icon: Target,
    prompt:
      'Please evaluate my suitability for a Senior Frontend Developer role. I have 3 years of experience with React, TypeScript, Next.js, and REST APIs. I built a streaming AI capstone project and an e-commerce platform. How strong is my fit, and what are the gaps?',
  },
  {
    title: 'Identify Missing Skills',
    icon: Briefcase,
    prompt:
      'I want to transition into a Full-Stack Cloud Engineer role (AWS + Node.js + React). Based on a frontend developer background, what key technical skills, certifications, and project types am I missing to be competitive?',
  },
  {
    title: 'Frame a Capstone Project',
    icon: FileCheck,
    prompt:
      'I built a Next.js app with real-time Claude AI streaming, stop-generation controls, and multi-turn conversation history. Help me frame this capstone project on my resume and LinkedIn to maximize recruiter and hiring manager impact.',
  },
];

interface CareerChatProps {
  compact?: boolean;
}

export function CareerChat({ compact = false }: CareerChatProps) {
  // Self-managed input state (AI SDK v7 useChat does not include input/handleInputChange)
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isUserScrolledUp = useRef<boolean>(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // AI SDK v7 useChat — DefaultChatTransport is the concrete HttpChatTransport implementation
  // It handles JSON event-stream parsing compatible with toUIMessageStreamResponse()
  const { messages, sendMessage, regenerate, stop, status, error } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  const isLoading = status === 'streaming' || status === 'submitted';

  // ── Smart Auto-Scroll ────────────────────────────────────────────────────────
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

  // Send a message via the AI SDK v7 sendMessage API
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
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

  // Thinking: request sent but no assistant content streamed yet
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
        compact ? 'h-[600px]' : 'h-[calc(100vh-12rem)] min-h-[560px]'
      }`}
    >
      {/* ── Header ─────────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950 animate-pulse" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-semibold text-slate-100 tracking-tight">
                Career Qualification Advisor
              </h2>
              <span className="hidden sm:inline-flex text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 flex-shrink-0">
                Groq Llama 3.3 70B
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate">
              {isLoading
                ? 'Generating streaming response…'
                : 'Real-time AI guidance on career readiness & role fit'}
            </p>
          </div>
        </div>

        {messages.length > 0 && !isLoading && (
          <button
            onClick={() => regenerate()}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 rounded-lg border border-slate-700/50 transition-colors"
            title="Retry last response"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retry</span>
          </button>
        )}
      </div>

      {/* ── Messages Scroll Area ────────────────────────────────────────────────── */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5"
      >
        {/* Empty / Welcome State */}
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-8 space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 shadow-inner">
              <Bot className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-100">
                Career Qualification Chat
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Ask about job suitability, missing skills, capstone project framing, or career
                positioning. Responses stream in real-time powered by Groq Llama 3.3 70B.
              </p>
            </div>

            {/* Starter prompts */}
            <div className="w-full space-y-2 pt-2 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">
                Try a starter prompt
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {STARTER_PROMPTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => setInput(item.prompt)}
                      className="group flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/50 transition-all duration-200 text-left"
                    >
                      <div className="p-2 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 group-hover:scale-105 transition-transform flex-shrink-0">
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
          // Extract text content from parts array (AI SDK v7 UIMessage format)
          const textContent = m.parts
            ?.filter((p) => p.type === 'text')
            .map((p) => (p as { type: 'text'; text: string }).text)
            .join('') ?? '';

          return (
            <div
              key={m.id}
              className={`flex items-start gap-2.5 sm:gap-3.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-md ${
                  isUser
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-emerald-400 border border-slate-700'
                }`}
              >
                {isUser ? (
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={`flex flex-col max-w-[88%] sm:max-w-[80%] rounded-2xl px-3.5 sm:px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-emerald-700 text-white rounded-tr-none shadow-md'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                }`}
              >
                {/* Label row */}
                <div
                  className={`flex items-center justify-between gap-3 mb-1.5 pb-1.5 border-b text-[10px] font-semibold ${
                    isUser
                      ? 'border-emerald-600/50 text-emerald-100'
                      : 'border-slate-800/80 text-emerald-400'
                  }`}
                >
                  <span>{isUser ? 'You' : 'CareerPilot AI'}</span>
                  {!isUser && (
                    <span className="font-mono font-normal text-slate-500">Groq Llama 3.3 70B</span>
                  )}
                </div>

                {/* Message content */}
                <div className="break-words whitespace-pre-wrap leading-relaxed">
                  {textContent}
                </div>
              </div>
            </div>
          );
        })}

        {/* Thinking Indicator — shown before first token arrives */}
        {isThinking && (
          <div className="flex items-start gap-2.5 sm:gap-3.5 flex-row">
            <div className="flex-shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400 flex items-center justify-center shadow-md">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="rounded-2xl rounded-tl-none px-4 py-3 bg-slate-900 border border-slate-800 shadow-md max-w-[80%]">
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                CareerPilot AI is thinking…
              </div>
              <p className="text-xs text-slate-400 animate-pulse">
                Analyzing your qualification context and preparing career assessment…
              </p>
            </div>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-rose-200 mb-0.5">Streaming Error</p>
              <p className="text-rose-300/90">
                {error.message || 'Failed to connect. Please check your API key in .env.local.'}
              </p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Scroll-to-bottom floating pill ─────────────────────────────────────── */}
      {showScrollBtn && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20">
          <button
            onClick={scrollToBottom}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold shadow-lg border border-emerald-500/30 transition-all"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            Scroll to latest
          </button>
        </div>
      )}

      {/* ── Input Area ─────────────────────────────────────────────────────────── */}
      <div className="flex-shrink-0 p-3 sm:p-4 border-t border-slate-800 bg-slate-900/90 backdrop-blur-md">
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about job fit, skill gaps, or how to frame your project…"
            rows={2}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none transition-colors"
          />

          {/* Stop while streaming, Send otherwise */}
          {isLoading ? (
            <button
              type="button"
              onClick={() => stop()}
              className="flex-shrink-0 flex items-center gap-1.5 h-[52px] px-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md transition-colors border border-rose-500/30"
              title="Stop generation"
            >
              <Square className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSend}
              disabled={!input.trim()}
              className="flex-shrink-0 flex items-center gap-1.5 h-[52px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold shadow-md transition-colors"
              title="Send message"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between mt-2 px-1 text-[10px] sm:text-[11px] text-slate-500">
          <span>
            <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Enter</kbd> send
            {' · '}
            <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">Shift+Enter</kbd> new line
          </span>
          <span className="hidden sm:block">CareerPilot AI — Streaming v1.0</span>
        </div>
      </div>
    </div>
  );
}

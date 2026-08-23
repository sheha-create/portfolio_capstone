'use client';

import React from 'react';

interface SafeMarkdownProps {
  content: string;
  className?: string;
}

/**
 * SafeMarkdown Component (FR-10 Safe Rendering)
 * Safely parses and renders Markdown text without using innerHTML or executing untrusted HTML/scripts.
 */
export function SafeMarkdown({ content, className = '' }: SafeMarkdownProps) {
  if (!content) return null;

  // Split lines into structured blocks
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];

  let inCodeBlock = false;
  let codeBlockBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={key} className="my-2 space-y-1.5 list-disc list-inside text-slate-300">
          {listBuffer.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  const flushCodeBlock = (key: string) => {
    if (codeBlockBuffer.length > 0) {
      elements.push(
        <pre
          key={key}
          className="my-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto"
        >
          <code>{codeBlockBuffer.join('\n')}</code>
        </pre>
      );
      codeBlockBuffer = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks (```)
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        inCodeBlock = false;
        flushCodeBlock(`code-${i}`);
      } else {
        flushList(`list-before-code-${i}`);
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockBuffer.push(line);
      continue;
    }

    // Unordered lists
    const listMatch = line.match(/^[-*•]\s+(.*)$/);
    if (listMatch) {
      listBuffer.push(listMatch[1]);
      continue;
    } else {
      flushList(`list-${i}`);
    }

    // Empty lines
    if (!line.trim()) {
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      elements.push(
        <h3
          key={`h3-${i}`}
          className="text-sm sm:text-base font-bold text-emerald-400 mt-4 mb-1.5 flex items-center gap-1.5"
        >
          {renderInline(line.replace(/^###\s+/, ''))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="text-base sm:text-lg font-bold text-slate-100 mt-5 mb-2 pb-1 border-b border-slate-800"
        >
          {renderInline(line.replace(/^##\s+/, ''))}
        </h2>
      );
    } else if (line.startsWith('# ')) {
      elements.push(
        <h1 key={`h1-${i}`} className="text-lg sm:text-xl font-bold text-white mt-6 mb-2">
          {renderInline(line.replace(/^#\s+/, ''))}
        </h1>
      );
    } else {
      // Standard paragraph
      elements.push(
        <p key={`p-${i}`} className="my-1.5 text-slate-200 leading-relaxed text-sm">
          {renderInline(line)}
        </p>
      );
    }
  }

  // Flush remaining buffers
  flushList('list-end');
  flushCodeBlock('code-end');

  return <div className={`space-y-1 ${className}`}>{elements}</div>;
}

/**
 * Safely parses inline markdown (bold **text**, inline `code`, italic *text*) into React nodes
 */
function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  const splits = text.split(regex);

  splits.forEach((part, index) => {
    if (!part) return;

    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      parts.push(
        <strong key={index} className="font-semibold text-slate-100">
          {inner}
        </strong>
      );
    } else if (part.startsWith('`') && part.endsWith('`')) {
      const inner = part.slice(1, -1);
      parts.push(
        <code
          key={index}
          className="px-1.5 py-0.5 rounded bg-slate-800/80 border border-slate-700/60 font-mono text-[11px] text-emerald-300"
        >
          {inner}
        </code>
      );
    } else {
      parts.push(<span key={index}>{part}</span>);
    }
  });

  return <>{parts}</>;
}

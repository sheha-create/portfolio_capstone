'use client';

import React from 'react';
import Link from 'next/link';

interface SafeMarkdownProps {
  content: string;
  className?: string;
}

/**
 * SafeMarkdown Component (FR-10 Safe Rendering)
 * Safely parses and renders Markdown text into React nodes without dangerouslySetInnerHTML.
 */
export function SafeMarkdown({ content, className = '' }: SafeMarkdownProps) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];

  let inCodeBlock = false;
  let codeBlockBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul key={key} className="my-2 space-y-1.5 list-disc list-inside text-slate-300 text-xs sm:text-sm">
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
          className="my-3 p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-emerald-400 font-mono text-xs overflow-x-auto"
        >
          <code>{codeBlockBuffer.join('\n')}</code>
        </pre>
      );
      codeBlockBuffer = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code block toggle
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        flushCodeBlock(`code-${i}`);
        inCodeBlock = false;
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

    // Unordered lists (- or *)
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      listBuffer.push(line.trim().slice(2));
      continue;
    }

    // Numbered lists (1. , 2. )
    const numberedMatch = line.trim().match(/^\d+\.\s+(.*)/);
    if (numberedMatch) {
      listBuffer.push(numberedMatch[1]);
      continue;
    }

    // Flush any pending list
    flushList(`list-${i}`);

    // Empty lines
    if (!line.trim()) {
      elements.push(<div key={`spacer-${i}`} className="h-1.5" />);
      continue;
    }

    // Headings
    if (line.startsWith('### ')) {
      elements.push(
        <h4 key={`h3-${i}`} className="text-sm font-bold text-white mt-3 mb-1.5 flex items-center gap-1.5">
          {renderInline(line.slice(4))}
        </h4>
      );
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h3 key={`h2-${i}`} className="text-base font-bold text-white mt-4 mb-2">
          {renderInline(line.slice(3))}
        </h3>
      );
      continue;
    }
    if (line.startsWith('# ')) {
      elements.push(
        <h2 key={`h1-${i}`} className="text-lg font-extrabold text-white mt-5 mb-2">
          {renderInline(line.slice(2))}
        </h2>
      );
      continue;
    }

    // Standard paragraph
    elements.push(
      <p key={`p-${i}`} className="my-1.5 text-slate-200 leading-relaxed text-xs sm:text-sm">
        {renderInline(line)}
      </p>
    );
  }

  // Flush remaining buffers
  flushList('list-end');
  flushCodeBlock('code-end');

  return <div className={`space-y-1 ${className}`}>{elements}</div>;
}

/**
 * Safely parses inline markdown (bold **text**, inline `code`, links [text](url)) into React nodes
 */
function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  // Regex to match bold, inline code, and links [label](url)
  const regex = /(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g;
  const splits = text.split(regex);

  splits.forEach((part, index) => {
    if (!part) return;

    if (part.startsWith('**') && part.endsWith('**')) {
      const inner = part.slice(2, -2);
      parts.push(
        <strong key={index} className="font-semibold text-slate-100">
          {renderInline(inner)}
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
    } else if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (match) {
        const label = match[1];
        const url = match[2];
        const isInternal = url.startsWith('/') || url.startsWith('#');

        if (isInternal) {
          parts.push(
            <Link
              key={index}
              href={url}
              className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300 underline decoration-emerald-500/40 hover:decoration-emerald-400 transition-colors"
            >
              {label}
            </Link>
          );
        } else {
          parts.push(
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300 underline decoration-emerald-500/40 hover:decoration-emerald-400 transition-colors"
            >
              {label}
            </a>
          );
        }
      } else {
        parts.push(<span key={index}>{part}</span>);
      }
    } else {
      parts.push(<span key={index}>{part}</span>);
    }
  });

  return <>{parts}</>;
}

export default SafeMarkdown;

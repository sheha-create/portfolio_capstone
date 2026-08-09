'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface DisclosureProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export function Disclosure({ title, children, defaultExpanded = false }: DisclosureProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-gray-800 rounded-md overflow-hidden bg-near-black">
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="disclosure-content"
          className="flex w-full items-center justify-between px-4 py-3 font-medium text-near-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span>{title}</span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </button>
      </h3>
      <div
        id="disclosure-content"
        hidden={!isExpanded}
        className="px-4 py-3 text-gray-300"
      >
        {children}
      </div>
    </div>
  );
}

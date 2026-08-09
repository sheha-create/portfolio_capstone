'use client';

import React, { useState, useRef, KeyboardEvent } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTabId?: string;
}

export function Tabs({ tabs, defaultTabId }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTabId || tabs[0]?.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let newIndex = index;

    if (e.key === 'ArrowRight') {
      newIndex = (index + 1) % tabs.length;
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      newIndex = (index - 1 + tabs.length) % tabs.length;
      e.preventDefault();
    } else if (e.key === 'Home') {
      newIndex = 0;
      e.preventDefault();
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
      e.preventDefault();
    }

    if (newIndex !== index) {
      setActiveTab(tabs[newIndex].id);
      tabRefs.current[newIndex]?.focus();
    }
  };

  return (
    <div className="w-full">
      <div 
        role="tablist" 
        aria-label="Playground Tabs"
        className="flex space-x-1 border-b border-gray-800"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[index] = el; }}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`px-4 py-2 font-medium text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald transition-colors ${
                isActive 
                  ? 'text-deep-emerald border-b-2 border-deep-emerald' 
                  : 'text-gray-400 hover:text-near-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={!isActive}
            tabIndex={0}
            className="p-4 bg-gray-900 rounded-b-lg border border-t-0 border-gray-800 text-near-white focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-emerald"
          >
            {isActive && tab.content}
          </div>
        );
      })}
    </div>
  );
}

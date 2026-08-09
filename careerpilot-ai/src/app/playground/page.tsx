'use client';

import React, { useRef, useState } from 'react';
import { Modal } from './components/Modal';
import { Tabs } from './components/Tabs';
import { Disclosure } from './components/Disclosure';

export default function PlaygroundPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalTriggerRef = useRef<HTMLButtonElement>(null);

  const demoTabs = [
    {
      id: 'tab1',
      label: 'Profile',
      content: <div>This is the Profile panel. Use Tab to move focus into this panel.</div>
    },
    {
      id: 'tab2',
      label: 'Settings',
      content: <div>Settings content goes here. Test left/right arrow keys to navigate tabs.</div>
    },
    {
      id: 'tab3',
      label: 'Billing',
      content: <div>Billing information and history.</div>
    }
  ];

  return (
    <main className="max-w-4xl mx-auto p-8 space-y-12">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Accessibility Playground</h1>
        <p className="text-gray-400">Custom components built from scratch focusing on ARIA patterns and keyboard navigation.</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-heading font-semibold border-b border-gray-800 pb-2">1. Modal Dialog</h2>
        <div>
          <button
            ref={modalTriggerRef}
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-deep-emerald text-white rounded-md hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-near-black"
          >
            Open Modal
          </button>

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Interactive Modal"
            triggerRef={modalTriggerRef}
          >
            <div className="space-y-4">
              <p>This is a custom modal dialog. Focus should be trapped inside.</p>
              <div>
                <label htmlFor="demo-input" className="block text-sm font-medium mb-1">Demo Input</label>
                <input
                  id="demo-input"
                  type="text"
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:border-deep-emerald focus:ring-1 focus:ring-deep-emerald"
                  placeholder="Type here..."
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-deep-emerald text-white hover:bg-emerald-600 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </Modal>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-heading font-semibold border-b border-gray-800 pb-2">2. Tabs</h2>
        <Tabs tabs={demoTabs} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-heading font-semibold border-b border-gray-800 pb-2">3. Disclosure</h2>
        <div className="space-y-2">
          <Disclosure title="What is this playground?">
            <p>This playground demonstrates accessible component patterns implemented from scratch.</p>
          </Disclosure>
          <Disclosure title="How does keyboard navigation work here?">
            <p>You can use Tab, Shift+Tab, Enter, Space, and Arrow keys to interact with the components according to W3C ARIA practices.</p>
          </Disclosure>
        </div>
      </section>
    </main>
  );
}

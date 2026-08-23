import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React, { useRef } from 'react';
import { Modal } from '../../careerpilot-ai/src/app/playground/components/Modal';
import { Tabs } from '../../careerpilot-ai/src/app/playground/components/Tabs';
import { Disclosure } from '../../careerpilot-ai/src/app/playground/components/Disclosure';

// Wrapper for Modal testing with ref
function ModalTestWrapper({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  return (
    <div>
      <button ref={triggerRef}>Trigger</button>
      <Modal isOpen={isOpen} onClose={onClose} title="Test Modal" triggerRef={triggerRef}>
        <p>Modal Body Content</p>
        <button onClick={onClose}>Close Button</button>
      </Modal>
    </div>
  );
}

describe('Accessibility Playground Components', () => {
  describe('Modal Component', () => {
    it('does not render when isOpen is false', () => {
      render(<ModalTestWrapper isOpen={false} onClose={vi.fn()} />);
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('renders with dialog role, title, and backdrop when isOpen is true', () => {
      render(<ModalTestWrapper isOpen={true} onClose={vi.fn()} />);
      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Modal Body Content')).toBeInTheDocument();
    });

    it('invokes onClose when Escape key is pressed', () => {
      const handleClose = vi.fn();
      render(<ModalTestWrapper isOpen={true} onClose={handleClose} />);

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it('invokes onClose when clicking the close button', () => {
      const handleClose = vi.fn();
      render(<ModalTestWrapper isOpen={true} onClose={handleClose} />);

      const closeBtn = screen.getByRole('button', { name: /Close modal/i });
      fireEvent.click(closeBtn);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Tabs Component', () => {
    const tabsData = [
      { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
      { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
      { id: 'tab3', label: 'Tab 3', content: <div>Content 3</div> },
    ];

    it('renders tab list and selects first tab by default', () => {
      render(<Tabs tabs={tabsData} />);

      expect(screen.getByRole('tablist', { name: /Playground Tabs/i })).toBeInTheDocument();
      const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
      expect(tab1).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Content 1')).toBeInTheDocument();
    });

    it('switches tabs on click', () => {
      render(<Tabs tabs={tabsData} />);

      const tab2 = screen.getByRole('tab', { name: 'Tab 2' });
      fireEvent.click(tab2);

      expect(tab2).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Content 2')).toBeInTheDocument();
    });

    it('navigates tabs using ArrowRight and ArrowLeft keys', () => {
      render(<Tabs tabs={tabsData} />);

      const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
      fireEvent.keyDown(tab1, { key: 'ArrowRight' });

      const tab2 = screen.getByRole('tab', { name: 'Tab 2' });
      expect(tab2).toHaveAttribute('aria-selected', 'true');

      fireEvent.keyDown(tab2, { key: 'ArrowLeft' });
      expect(tab1).toHaveAttribute('aria-selected', 'true');
    });
  });

  describe('Disclosure Component', () => {
    it('renders collapsed by default with aria-expanded="false"', () => {
      render(
        <Disclosure title="FAQ Question">
          <p>Answer details</p>
        </Disclosure>
      );

      const trigger = screen.getByRole('button', { name: /FAQ Question/i });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('expands when clicked and shows content', () => {
      render(
        <Disclosure title="FAQ Question">
          <p>Answer details</p>
        </Disclosure>
      );

      const trigger = screen.getByRole('button', { name: /FAQ Question/i });
      fireEvent.click(trigger);

      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByText('Answer details')).toBeInTheDocument();
    });
  });
});

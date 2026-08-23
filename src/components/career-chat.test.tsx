import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { CareerChat } from '../../careerpilot-ai/src/components/career-chat';

// Mock useChat hook from @ai-sdk/react
const mockSendMessage = vi.fn();
const mockRegenerate = vi.fn();
const mockStop = vi.fn();
const mockSetMessages = vi.fn();

let mockUseChatState = {
  messages: [] as any[],
  sendMessage: mockSendMessage,
  regenerate: mockRegenerate,
  stop: mockStop,
  setMessages: mockSetMessages,
  status: 'ready' as string,
  error: null as Error | null,
};

vi.mock('@ai-sdk/react', () => ({
  useChat: () => mockUseChatState,
}));

describe('CareerChat Component (FR-01 to FR-10 & Accessibility)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseChatState = {
      messages: [],
      sendMessage: mockSendMessage,
      regenerate: mockRegenerate,
      stop: mockStop,
      setMessages: mockSetMessages,
      status: 'ready',
      error: null,
    };
  });

  it('renders idle welcome screen with qualification starter prompts (FR-01)', () => {
    render(<CareerChat />);

    expect(screen.getByText(/Evidence-Aware Career Qualification/i)).toBeInTheDocument();
    expect(screen.getByText(/Evaluate Internship \/ Junior SWE Fit/i)).toBeInTheDocument();
    expect(screen.getByText(/Technical Skill Gap Analysis/i)).toBeInTheDocument();
    expect(screen.getByText(/Frame Capstone Project on Resume/i)).toBeInTheDocument();
  });

  it('disables the Send button when input is empty or whitespace (Resilience)', () => {
    render(<CareerChat />);

    const sendBtn = screen.getByRole('button', { name: /Submit career qualification question/i });
    expect(sendBtn).toBeDisabled();

    const textarea = screen.getByLabelText(/Career Qualification Question/i);
    fireEvent.change(textarea, { target: { value: '   ' } });
    expect(sendBtn).toBeDisabled();
  });

  it('populates input when a starter prompt button is clicked', () => {
    render(<CareerChat />);

    const promptBtn = screen.getByLabelText(/Prompt template: Evaluate Internship \/ Junior SWE Fit/i);
    fireEvent.click(promptBtn);

    const textarea = screen.getByLabelText(/Career Qualification Question/i) as HTMLTextAreaElement;
    expect(textarea.value).toContain('Evaluate my fit for a Junior Frontend Developer role');

    const sendBtn = screen.getByRole('button', { name: /Submit career qualification question/i });
    expect(sendBtn).toBeEnabled();
  });

  it('submits a message on Send button click (FR-01, FR-02)', () => {
    render(<CareerChat />);

    const textarea = screen.getByLabelText(/Career Qualification Question/i);
    fireEvent.change(textarea, { target: { value: 'My skills are React and Node.js.' } });

    const sendBtn = screen.getByRole('button', { name: /Submit career qualification question/i });
    expect(sendBtn).toBeEnabled();
    fireEvent.click(sendBtn);

    expect(mockSendMessage).toHaveBeenCalledTimes(1);
    expect(mockSendMessage).toHaveBeenCalledWith({
      role: 'user',
      parts: [{ type: 'text', text: 'My skills are React and Node.js.' }],
    });
  });

  it('submits on Enter key press and ignores Shift+Enter for newlines (Accessibility & Keyboard)', () => {
    render(<CareerChat />);

    const textarea = screen.getByLabelText(/Career Qualification Question/i);
    fireEvent.change(textarea, { target: { value: 'Testing keyboard submission.' } });

    // Shift + Enter should NOT submit
    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: true });
    expect(mockSendMessage).not.toHaveBeenCalled();

    // Plain Enter should submit
    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: false });
    expect(mockSendMessage).toHaveBeenCalledTimes(1);
  });

  it('displays thinking state indicator before assistant tokens arrive (FR-04)', () => {
    mockUseChatState = {
      ...mockUseChatState,
      status: 'submitted',
      messages: [
        {
          id: '1',
          role: 'user',
          parts: [{ type: 'text', text: 'Do I qualify for Cloud SWE?' }],
        },
      ],
    };

    render(<CareerChat />);

    expect(screen.getByText(/CareerPilot AI is analyzing/i)).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays Stop button during streaming and invokes stop() when clicked (FR-05)', () => {
    mockUseChatState = {
      ...mockUseChatState,
      status: 'streaming',
      messages: [
        {
          id: '1',
          role: 'user',
          parts: [{ type: 'text', text: 'Question' }],
        },
        {
          id: '2',
          role: 'assistant',
          parts: [{ type: 'text', text: 'Partial streaming output...' }],
        },
      ],
    };

    render(<CareerChat />);

    const stopBtn = screen.getByRole('button', { name: /Stop AI generation/i });
    expect(stopBtn).toBeInTheDocument();

    fireEvent.click(stopBtn);
    expect(mockStop).toHaveBeenCalledTimes(1);
  });

  it('renders multi-turn conversation messages with safe formatting (FR-06, FR-10)', () => {
    mockUseChatState = {
      ...mockUseChatState,
      status: 'ready',
      messages: [
        {
          id: '1',
          role: 'user',
          parts: [{ type: 'text', text: 'Turn 1 Question' }],
        },
        {
          id: '2',
          role: 'assistant',
          parts: [{ type: 'text', text: '### 🎯 Role Match & Strengths\n- Strong React skills.' }],
        },
        {
          id: '3',
          role: 'user',
          parts: [{ type: 'text', text: 'Turn 2 Follow-up Question' }],
        },
        {
          id: '4',
          role: 'assistant',
          parts: [{ type: 'text', text: '### ⚠️ Evidence & Skill Gaps\n- Missing AWS deployment.' }],
        },
      ],
    };

    render(<CareerChat />);

    expect(screen.getByText('Turn 1 Question')).toBeInTheDocument();
    expect(screen.getByText(/Strong React skills\./i)).toBeInTheDocument();
    expect(screen.getByText('Turn 2 Follow-up Question')).toBeInTheDocument();
    expect(screen.getByText(/Missing AWS deployment\./i)).toBeInTheDocument();
  });

  it('displays recoverable error state with retry action (FR-07)', () => {
    mockUseChatState = {
      ...mockUseChatState,
      status: 'error',
      error: new Error('Network connection failed.'),
      messages: [],
    };

    render(<CareerChat />);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/Streaming Error/i);
    expect(alert).toHaveTextContent(/Network connection failed\./i);

    const retryBtn = screen.getByRole('button', { name: /Retry Request/i });
    fireEvent.click(retryBtn);
    expect(mockRegenerate).toHaveBeenCalledTimes(1);
  });

  it('enforces character count validation and alerts over limit', () => {
    render(<CareerChat />);

    const textarea = screen.getByLabelText(/Career Qualification Question/i);
    const longText = 'a'.repeat(2005);
    fireEvent.change(textarea, { target: { value: longText } });

    expect(screen.getByText('2005/2000')).toBeInTheDocument();
    const sendBtn = screen.getByRole('button', { name: /Submit career qualification question/i });
    expect(sendBtn).toBeDisabled();
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SafeMarkdown } from '../../careerpilot-ai/src/components/markdown-renderer';

describe('SafeMarkdown Component (FR-10 Safe Rendering)', () => {
  it('renders null or empty when no content is provided', () => {
    const { container } = render(<SafeMarkdown content="" />);
    expect(container.firstChild).toBeNull();
  });

  it('renders headings correctly (### and ##)', () => {
    const markdown = `## Overall Assessment\n### 🎯 Role Match & Strengths\nStrong TypeScript experience.`;
    render(<SafeMarkdown content={markdown} />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Overall Assessment');
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('🎯 Role Match & Strengths');
  });

  it('renders unordered bullet lists', () => {
    const markdown = `- React 19 and Next.js\n- TypeScript interfaces\n- Tailwind CSS design`;
    render(<SafeMarkdown content={markdown} />);

    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
    expect(listItems[0]).toHaveTextContent('React 19 and Next.js');
    expect(listItems[1]).toHaveTextContent('TypeScript interfaces');
    expect(listItems[2]).toHaveTextContent('Tailwind CSS design');
  });

  it('renders bold and inline code safely', () => {
    const markdown = `Candidate has **strong** understanding of \`async/await\` functions.`;
    render(<SafeMarkdown content={markdown} />);

    const strongEl = screen.getByText('strong');
    expect(strongEl.tagName).toBe('STRONG');

    const codeEl = screen.getByText('async/await');
    expect(codeEl.tagName).toBe('CODE');
  });

  it('renders fenced code blocks', () => {
    const markdown = "```typescript\nconst score = 95;\nconsole.log(score);\n```";
    render(<SafeMarkdown content={markdown} />);

    expect(screen.getByText(/const score = 95/i)).toBeInTheDocument();
  });

  it('safely escapes script tags without executing or creating script DOM elements', () => {
    const malicious = `Testing <script>alert("xss")</script> safe output.`;
    render(<SafeMarkdown content={malicious} />);

    expect(document.querySelector('script')).toBeNull();
    expect(screen.getByText(/Testing <script>alert\("xss"\)<\/script> safe output\./i)).toBeInTheDocument();
  });
});

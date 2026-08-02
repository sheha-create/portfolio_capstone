import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Sparkles } from 'lucide-react';
import FeatureCard from './FeatureCard';

describe('FeatureCard Component', () => {
  it('renders title, description, and icon correctly', () => {
    render(
      <FeatureCard
        icon={Sparkles}
        title="AI Resume Analyzer"
        description="Optimize your resume for recruiters and ATS systems."
      />
    );

    expect(screen.getByRole('heading', { name: /AI Resume Analyzer/i })).toBeInTheDocument();
    expect(screen.getByText(/Optimize your resume/i)).toBeInTheDocument();
  });

  it('renders badge if provided', () => {
    render(
      <FeatureCard
        icon={Sparkles}
        title="AI Resume Analyzer"
        description="Optimize your resume."
        badge="New"
      />
    );

    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('acts as a button and triggers onClick if clicked', () => {
    const handleClick = vi.fn();
    render(
      <FeatureCard
        icon={Sparkles}
        title="AI Resume Analyzer"
        description="Optimize your resume."
        onClick={handleClick}
      />
    );

    const cardButton = screen.getByRole('button', { name: /AI Resume Analyzer/i });
    expect(cardButton).toBeInTheDocument();

    fireEvent.click(cardButton);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Hero from './Hero';

describe('Hero Component', () => {
  it('renders core branding and navigation headings', () => {
    render(<Hero />);
    
    // Check main title
    const mainTitle = screen.getByRole('heading', { level: 1 });
    expect(mainTitle).toHaveTextContent(/Land Your Dream Job/i);
    expect(mainTitle).toHaveTextContent(/AI Career Coaching/i);
    
    // Check brand name in header
    expect(screen.getAllByText(/CareerPilot/i)[0]).toBeInTheDocument();
  });

  it('provides semantic layout landmarks for accessibility', () => {
    render(<Hero />);
    
    // Header banner landmark
    expect(screen.getByRole('banner')).toBeInTheDocument();
    
    // Navigation landmark
    expect(screen.getByRole('navigation', { name: /Main Navigation/i })).toBeInTheDocument();
    
    // Main content landmark
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('handles tab switching interaction for the interactive mockup dashboard', () => {
    render(<Hero />);
    
    // Verify that the Resume Analyzer tab is active by default
    const resumeTab = screen.getByRole('tab', { name: /Resume Analyzer/i });
    expect(resumeTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: /Resume Analyzer/i })).toBeInTheDocument();
    expect(screen.getByText(/AI Resume Analysis/i)).toBeInTheDocument();

    // Click the Internship Tracker tab
    const trackerTab = screen.getByRole('tab', { name: /Internship Tracker/i });
    fireEvent.click(trackerTab);

    // Verify tracker tab is active and resume tab is inactive
    expect(trackerTab).toHaveAttribute('aria-selected', 'true');
    expect(resumeTab).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByRole('tabpanel', { name: /Internship Tracker/i })).toBeInTheDocument();
    expect(screen.getByText(/Application Pipeline/i)).toBeInTheDocument();
    
    // Click the Cover Letter tab
    const coverTab = screen.getByRole('tab', { name: /Cover Letter/i });
    fireEvent.click(coverTab);

    // Verify cover letter tab is active
    expect(coverTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: /Cover Letter/i })).toBeInTheDocument();
    expect(screen.getByText(/AI Cover Letter Customizer/i)).toBeInTheDocument();
  });

  it('allows optimizing the resume score inside the interactive mockup', () => {
    render(<Hero />);
    
    // Optimizing score
    const optimizeBtn = screen.getByRole('button', { name: /Optimize/i });
    const scoreText = screen.getByText('88');
    expect(scoreText).toBeInTheDocument();
    
    fireEvent.click(optimizeBtn);
    expect(screen.getByText('90')).toBeInTheDocument();
  });
});

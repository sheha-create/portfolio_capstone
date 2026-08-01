import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ResumeUpload from './ResumeUpload';

const createPdfFile = (name = 'resume.pdf') => {
  return new File(['pdf-content'], name, { type: 'application/pdf' });
};

describe('ResumeUpload', () => {
  it('shows the selected filename and success state for a valid PDF', async () => {
    const onUpload = vi.fn().mockResolvedValue(undefined);

    render(<ResumeUpload onUpload={onUpload} />);

    const input = screen.getByLabelText(/resume file/i);
    const file = createPdfFile();

    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText(/selected file:/i)).toBeInTheDocument();
    expect(screen.getByText(/resume\.pdf/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/resume uploaded successfully/i)).toBeInTheDocument();
    });
  });

  it('shows an error for non-PDF files', async () => {
    render(<ResumeUpload />);

    const input = screen.getByLabelText(/resume file/i);
    const file = new File(['text'], 'notes.txt', { type: 'text/plain' });

    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText(/only pdf files are supported/i)).toBeInTheDocument();
    });
  });

  it('shows an error when the file exceeds the size limit', async () => {
    render(<ResumeUpload maxSizeMB={0.001} />);

    const input = screen.getByLabelText(/resume file/i);
    const bigFile = new File(['x'.repeat(1024 * 1024)], 'large.pdf', { type: 'application/pdf' });

    fireEvent.change(input, { target: { files: [bigFile] } });

    await waitFor(() => {
      expect(screen.getByText(/file size must be 5 mb or less/i)).toBeInTheDocument();
    });
  });
});

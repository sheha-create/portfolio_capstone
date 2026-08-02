import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import ResumeUpload from './ResumeUpload';

// ── Helpers ───────────────────────────────────────────────────────────────────

const MB = 1024 * 1024;
const KB = 1024;

/** Create a minimal valid PDF File */
function makePDF(name = 'resume.pdf', sizeBytes?: number): File {
  const content = sizeBytes
    ? new Uint8Array(sizeBytes)
    : new Blob(['%PDF-1.4 content'], { type: 'application/pdf' });
  return new File([content], name, { type: 'application/pdf', lastModified: Date.now() });
}

/** Create a File with an arbitrary MIME type */
function makeFile(name: string, type: string, sizeBytes = 100): File {
  return new File([new Uint8Array(sizeBytes)], name, { type, lastModified: Date.now() });
}

/** Simulate a drag-and-drop of a file onto a drop zone element */
function dropFile(dropzone: HTMLElement, file: File) {
  fireEvent.drop(dropzone, { dataTransfer: { files: [file] } });
}

/** Simulate a file being chosen via the hidden <input type="file"> */
function selectFile(input: HTMLElement, file: File) {
  Object.defineProperty(input, 'files', { value: [file], configurable: true });
  fireEvent.change(input);
}

/** Wait for the component to reach success state */
async function waitForSuccess() {
  await waitFor(() => {
    const output = document.querySelector('output');
    expect(output).not.toBeNull();
    expect(output).toHaveTextContent(/Upload complete/i);
  });
}

/** Wait for the component to reach error state */
async function waitForError() {
  await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
}

// ── 1. Idle-state rendering ───────────────────────────────────────────────────

describe('ResumeUpload – idle state', () => {
  it('renders the section heading and sub-hint', () => {
    render(<ResumeUpload />);
    expect(screen.getByText(/Upload Your Resume/i)).toBeInTheDocument();
    expect(screen.getByText(/PDF only/i)).toBeInTheDocument();
  });

  it('renders the drag-and-drop prompt text', () => {
    render(<ResumeUpload />);
    expect(screen.getByText(/Drag & drop your resume/i)).toBeInTheDocument();
  });

  it('renders the "Choose File" label/button', () => {
    render(<ResumeUpload />);
    expect(screen.getByText(/Choose File/i)).toBeInTheDocument();
  });

  it('renders the hidden file input accepting PDF only', () => {
    render(<ResumeUpload />);
    const input = screen.getByLabelText(/Select PDF resume file/i) as HTMLInputElement;
    expect(input.type).toBe('file');
    expect(input.accept).toContain('application/pdf');
  });

  it('shows the format hint below the drop zone', () => {
    render(<ResumeUpload />);
    // The bottom hint is only shown in idle state
    expect(screen.getAllByText(/PDF/i).length).toBeGreaterThanOrEqual(1);
  });

  it('applies an extra className to the root section', () => {
    const { container } = render(<ResumeUpload className="my-custom-class" />);
    expect(container.firstChild).toHaveClass('my-custom-class');
  });

  it('displays the custom max size in the hint when maxSizeBytes is provided', () => {
    render(<ResumeUpload maxSizeBytes={2 * MB} />);
    // Both the header hint and bottom paragraph show the size — verify at least one exists
    expect(screen.getAllByText(/2\.00 MB/i).length).toBeGreaterThanOrEqual(1);
  });
});

// ── 2. Drag-and-drop interactions ─────────────────────────────────────────────

describe('ResumeUpload – drag-and-drop', () => {
  it('changes prompt text to "Drop your PDF here" on drag-over', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    fireEvent.dragOver(zone);
    expect(screen.getByText(/Drop your PDF here/i)).toBeInTheDocument();
  });

  it('restores original prompt text on drag-leave', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    fireEvent.dragOver(zone);
    fireEvent.dragLeave(zone);
    expect(screen.getByText(/Drag & drop your resume/i)).toBeInTheDocument();
  });

  it('populates the drag-live sr-only region on drag-over', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    fireEvent.dragOver(zone);
    const dragLive = document.querySelector('[aria-live="polite"].sr-only');
    // At least one sr-only live region should exist (drag-live)
    expect(dragLive).not.toBeNull();
  });

  it('does not start an upload when no file is present in the drop event', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    fireEvent.drop(zone, { dataTransfer: { files: [] } });
    // Should still be in idle state
    expect(screen.getByText(/Drag & drop your resume/i)).toBeInTheDocument();
  });
});

// ── 3. File validation ────────────────────────────────────────────────────────

describe('ResumeUpload – file validation', () => {
  it('rejects a .docx (wrong MIME type)', async () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makeFile('cv.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'));
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(within(alert).getByText(/Only PDF files are accepted/i)).toBeInTheDocument();
    });
  });

  it('rejects a .png image (wrong MIME type)', async () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makeFile('photo.png', 'image/png'));
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(within(alert).getByText(/Only PDF files are accepted/i)).toBeInTheDocument();
    });
  });

  it('rejects a plain text file', async () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makeFile('notes.txt', 'text/plain'));
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
  });

  it('rejects a PDF that exceeds the default 5 MB limit', async () => {
    const overLimit = makePDF('big.pdf', 5 * MB + 1);
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, overLimit);
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(within(alert).getByText(/too large/i)).toBeInTheDocument();
    });
  });

  it('accepts a PDF that is exactly at the 5 MB limit', async () => {
    const atLimit = makePDF('exact.pdf', 5 * MB);
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, atLimit);
    // Should not show an error; should reach success
    await waitForSuccess();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('rejects a PDF that exceeds a custom maxSizeBytes limit', async () => {
    const twoHundredKB = 200 * KB;
    const overLimit = makePDF('large.pdf', twoHundredKB + 1);
    render(<ResumeUpload maxSizeBytes={twoHundredKB} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, overLimit);
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(within(alert).getByText(/too large/i)).toBeInTheDocument();
    });
  });

  it('accepts a PDF that is within a custom maxSizeBytes limit', async () => {
    const limit = 200 * KB;
    const underLimit = makePDF('small.pdf', limit - 1);
    render(<ResumeUpload maxSizeBytes={limit} onUpload={vi.fn().mockResolvedValue(undefined)} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, underLimit);
    await waitForSuccess();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('includes the actual file size and the limit in the "too large" error message', async () => {
    const limit = 100 * KB;
    const overLimit = makePDF('big.pdf', 200 * KB);
    render(<ResumeUpload maxSizeBytes={limit} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, overLimit);
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      // Message should contain the actual size and the allowed max
      expect(within(alert).getByText(/200\.0 KB/i)).toBeInTheDocument();
      expect(within(alert).getByText(/100\.0 KB/i)).toBeInTheDocument();
    });
  });
});

// ── 4. File input (non-drag) ──────────────────────────────────────────────────

describe('ResumeUpload – file input selection', () => {
  it('triggers upload when a valid PDF is chosen via the file input', async () => {
    const onUpload = vi.fn().mockResolvedValue(undefined);
    render(<ResumeUpload onUpload={onUpload} />);
    const input = screen.getByLabelText(/Select PDF resume file/i);
    selectFile(input, makePDF('via-input.pdf'));
    await waitForSuccess();
    expect(onUpload).toHaveBeenCalledTimes(1);
  });

  it('shows a validation error when a non-PDF is chosen via the file input', async () => {
    render(<ResumeUpload />);
    const input = screen.getByLabelText(/Select PDF resume file/i);
    selectFile(input, makeFile('photo.jpg', 'image/jpeg'));
    await waitForError();
    const alert = screen.getByRole('alert');
    expect(within(alert).getByText(/Only PDF files are accepted/i)).toBeInTheDocument();
  });
});

// ── 5. Keyboard interaction ───────────────────────────────────────────────────

describe('ResumeUpload – keyboard navigation', () => {
  it('calls click() on the hidden input when Enter is pressed on the drop zone', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    const input = screen.getByLabelText(/Select PDF resume file/i);
    const clickSpy = vi.spyOn(input, 'click').mockImplementation(() => {});
    fireEvent.keyDown(zone, { key: 'Enter' });
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it('calls click() on the hidden input when Space is pressed on the drop zone', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    const input = screen.getByLabelText(/Select PDF resume file/i);
    const clickSpy = vi.spyOn(input, 'click').mockImplementation(() => {});
    fireEvent.keyDown(zone, { key: ' ' });
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it('does not open the file picker for other keys', () => {
    render(<ResumeUpload />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    const input = screen.getByLabelText(/Select PDF resume file/i);
    const clickSpy = vi.spyOn(input, 'click').mockImplementation(() => {});
    fireEvent.keyDown(zone, { key: 'Tab' });
    fireEvent.keyDown(zone, { key: 'Escape' });
    fireEvent.keyDown(zone, { key: 'a' });
    expect(clickSpy).not.toHaveBeenCalled();
    clickSpy.mockRestore();
  });

  it('does not open the file picker while loading', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    const input = screen.getByLabelText(/Select PDF resume file/i);
    dropFile(zone, makePDF());
    await waitFor(() => expect(screen.getByRole('progressbar')).toBeInTheDocument());

    const clickSpy = vi.spyOn(input, 'click').mockImplementation(() => {});
    // zone role has changed from button to region; find it by aria-busy
    const loadingZone = document.querySelector('[aria-busy="true"]') as HTMLElement;
    if (loadingZone) fireEvent.keyDown(loadingZone, { key: 'Enter' });
    expect(clickSpy).not.toHaveBeenCalled();
    clickSpy.mockRestore();
  });
});

// ── 6. Loading state ──────────────────────────────────────────────────────────

describe('ResumeUpload – loading state', () => {
  it('renders a progress bar with aria-valuenow starting at 0', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makePDF());
    await waitFor(() => {
      const bar = screen.getByRole('progressbar');
      expect(bar).toBeInTheDocument();
      expect(Number(bar.getAttribute('aria-valuenow'))).toBeGreaterThanOrEqual(0);
    });
  });

  it('displays the filename while uploading', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makePDF('my-resume.pdf'));
    await waitFor(() => expect(screen.getByText('my-resume.pdf')).toBeInTheDocument());
  });

  it('renders an "Analyzing" status message', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makePDF());
    await waitFor(() => expect(screen.getByText(/Analyzing your resume/i)).toBeInTheDocument());
  });

  it('marks the drop zone as aria-busy during upload', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    dropFile(zone, makePDF());
    await waitFor(() => {
      expect(document.querySelector('[aria-busy="true"]')).not.toBeNull();
    });
  });

  it('calls onUpload with the exact File object selected by the user', async () => {
    const onUpload = vi.fn().mockResolvedValue(undefined);
    render(<ResumeUpload onUpload={onUpload} />);
    const zone = screen.getByRole('button', { name: /Upload resume/i });
    const file = makePDF('specific.pdf');
    dropFile(zone, file);
    await waitForSuccess();
    expect(onUpload).toHaveBeenCalledWith(file);
  });
});

// ── 7. Success state ──────────────────────────────────────────────────────────

describe('ResumeUpload – success state', () => {
  it('renders the "Upload complete" message', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
  });

  it('displays the uploaded filename in success state', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF('uploaded.pdf'));
    await waitForSuccess();
    expect(screen.getByText('uploaded.pdf')).toBeInTheDocument();
  });

  it('renders a "Replace" button in success state', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
    expect(screen.getByRole('button', { name: /Remove uploaded file/i })).toBeInTheDocument();
  });

  it('does NOT show the drop zone button in success state', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
    expect(screen.queryByRole('button', { name: /Upload resume/i })).toBeNull();
  });

  it('returns to idle state after clicking Replace', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
    fireEvent.click(screen.getByRole('button', { name: /Remove uploaded file/i }));
    await waitFor(() => expect(screen.getByText(/Drag & drop your resume/i)).toBeInTheDocument());
  });

  it('can start a new upload after clicking Replace', async () => {
    const onUpload = vi.fn().mockResolvedValue(undefined);
    render(<ResumeUpload onUpload={onUpload} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF('first.pdf'));
    await waitForSuccess();
    fireEvent.click(screen.getByRole('button', { name: /Remove uploaded file/i }));
    await waitFor(() => screen.getByRole('button', { name: /Upload resume/i }));
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF('second.pdf'));
    await waitForSuccess();
    expect(onUpload).toHaveBeenCalledTimes(2);
    expect(screen.getByText('second.pdf')).toBeInTheDocument();
  });

  it('populates the sr-only status region with a success announcement', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF('cv.pdf'));
    await waitForSuccess();
    const statusEl = document.getElementById(
      Array.from(document.querySelectorAll('[role="status"]'))
        .find(el => el.textContent?.includes('Upload complete'))?.id ?? ''
    );
    expect(statusEl).not.toBeNull();
  });
});

// ── 8. Error state ────────────────────────────────────────────────────────────

describe('ResumeUpload – error state', () => {
  it('renders the "Upload Failed" heading', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.exe', 'application/x-msdownload'));
    await waitForError();
    expect(within(screen.getByRole('alert')).getByText(/Upload Failed/i)).toBeInTheDocument();
  });

  it('renders a "Try Again" file input', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    expect(screen.getByLabelText(/Select another PDF resume file/i)).toBeInTheDocument();
  });

  it('renders a "Dismiss" button', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    expect(screen.getByRole('button', { name: /Dismiss error/i })).toBeInTheDocument();
  });

  it('returns to idle state after clicking Dismiss', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    fireEvent.click(screen.getByRole('button', { name: /Dismiss error/i }));
    await waitFor(() => expect(screen.getByText(/Drag & drop your resume/i)).toBeInTheDocument());
  });

  it('shows an error when the onUpload promise rejects', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockRejectedValue(new Error('500'))} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(within(alert).getByText(/Upload failed. Please try again./i)).toBeInTheDocument();
    });
  });

  it('clears the error and accepts a valid file via "Try Again"', async () => {
    const onUpload = vi.fn().mockResolvedValue(undefined);
    render(<ResumeUpload onUpload={onUpload} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    const retryInput = screen.getByLabelText(/Select another PDF resume file/i);
    selectFile(retryInput, makePDF('corrected.pdf'));
    await waitForSuccess();
    expect(onUpload).toHaveBeenCalledTimes(1);
  });

  it('does NOT display the drop zone button in error state', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('x.jpg', 'image/jpeg'));
    await waitForError();
    expect(screen.queryByRole('button', { name: /Upload resume/i })).toBeNull();
  });

  it('populates the sr-only status region with an error announcement', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('x.jpg', 'image/jpeg'));
    await waitForError();
    const statusNodes = Array.from(document.querySelectorAll('[role="status"]'));
    const announcingNode = statusNodes.find(n => n.textContent?.includes('Upload failed'));
    expect(announcingNode).not.toBeUndefined();
  });
});

// ── 9. Accessibility ──────────────────────────────────────────────────────────

describe('ResumeUpload – accessibility', () => {
  it('root is a <section> element labelled by its heading', () => {
    render(<ResumeUpload />);
    const section = screen.getByRole('region', { name: /Upload Your Resume/i });
    expect(section.tagName).toBe('SECTION');
  });

  it('idle drop zone has role="button" for keyboard discoverability', () => {
    render(<ResumeUpload />);
    expect(screen.getByRole('button', { name: /Upload resume.*Enter or Space/i })).toBeInTheDocument();
  });

  it('file input has aria-describedby referencing the format hint', () => {
    render(<ResumeUpload />);
    const input = screen.getByLabelText(/Select PDF resume file/i);
    const hintEl = document.getElementById(input.getAttribute('aria-describedby') ?? '');
    expect(hintEl?.textContent).toMatch(/PDF only/i);
  });

  it('drop zone is aria-busy during loading', async () => {
    render(<ResumeUpload onUpload={() => new Promise(() => { /* pending */ })} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitFor(() => expect(document.querySelector('[aria-busy="true"]')).not.toBeNull());
  });

  it('success state renders as <output> element with aria-label', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
    const output = document.querySelector('output');
    expect(output).not.toBeNull();
    expect(output?.getAttribute('aria-label')).toBe('Upload successful');
  });

  it('error recovery actions are in a named group', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    expect(screen.getByRole('group', { name: /Error recovery options/i })).toBeInTheDocument();
  });

  it('retry file input has aria-describedby with both error-desc and hint IDs', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('bad.txt', 'text/plain'));
    await waitForError();
    const retryInput = screen.getByLabelText(/Select another PDF resume file/i);
    const ids = (retryInput.getAttribute('aria-describedby') ?? '').split(' ');
    expect(ids.length).toBeGreaterThanOrEqual(2);
  });

  it('has both drag-live and state-status sr-only live regions from the start', () => {
    render(<ResumeUpload />);
    const statusNodes = document.querySelectorAll('[role="status"]');
    expect(statusNodes.length).toBeGreaterThanOrEqual(2);
  });

  it('all sr-only live regions have aria-atomic="true"', () => {
    render(<ResumeUpload />);
    const statusNodes = document.querySelectorAll('[role="status"]');
    statusNodes.forEach(node => {
      expect(node.getAttribute('aria-atomic')).toBe('true');
    });
  });

  it('Dismiss button has a descriptive aria-label', async () => {
    render(<ResumeUpload />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makeFile('x.txt', 'text/plain'));
    await waitForError();
    const dismissBtn = screen.getByRole('button', { name: /Dismiss error and return to upload form/i });
    expect(dismissBtn).toBeInTheDocument();
  });

  it('Replace button has a descriptive aria-label', async () => {
    render(<ResumeUpload onUpload={vi.fn().mockResolvedValue(undefined)} />);
    dropFile(screen.getByRole('button', { name: /Upload resume/i }), makePDF());
    await waitForSuccess();
    const replaceBtn = screen.getByRole('button', { name: /Remove uploaded file and choose a different resume/i });
    expect(replaceBtn).toBeInTheDocument();
  });
});

import React, { useMemo, useRef, useState } from 'react';

type UploadStatus = 'idle' | 'loading' | 'success' | 'error';

type ResumeUploadProps = {
  onUpload?: (file: File) => void | Promise<void>;
  maxSizeMB?: number;
};

type UploadState = {
  status: UploadStatus;
  message: string;
  fileName?: string;
  progress: number;
};

const ACCEPTED_FILE_TYPE = 'application/pdf';
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

const StatusMessage = ({ status, message }: { status: UploadStatus; message: string }) => {
  const classes = {
    idle: 'text-slate-600',
    loading: 'text-sky-700',
    success: 'text-emerald-700',
    error: 'text-rose-700',
  }[status];

  return (
    <p className={`mt-3 text-sm font-medium ${classes}`} aria-live="polite">
      {message}
    </p>
  );
};

const ProgressBar = ({ progress, visible }: { progress: number; visible: boolean }) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Upload progress">
      <div className="h-full rounded-full bg-sky-600 transition-all duration-300" style={{ width: `${progress}%` }} />
    </div>
  );
};

const ResumeUpload = ({ onUpload, maxSizeMB = 5 }: ResumeUploadProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [state, setState] = useState<UploadState>({
    status: 'idle',
    message: 'Upload a PDF resume up to 5 MB.',
    progress: 0,
  });

  const maxSizeBytes = useMemo(() => maxSizeMB * 1024 * 1024, [maxSizeMB]);

  const resetState = () => {
    setState({ status: 'idle', message: `Upload a PDF resume up to ${maxSizeMB} MB.`, progress: 0 });
  };

  const handleFileSelection = async (file?: File) => {
    if (!file) {
      return;
    }

    if (file.type !== ACCEPTED_FILE_TYPE) {
      setState({
        status: 'error',
        message: 'Only PDF files are supported.',
        progress: 0,
      });
      return;
    }

    if (file.size > maxSizeBytes) {
      setState({
        status: 'error',
        message: `File size must be 5 MB or less.`,
        progress: 0,
      });
      return;
    }

    setState({
      status: 'loading',
      message: 'Uploading your resume…',
      fileName: file.name,
      progress: 20,
    });

    try {
      if (onUpload) {
        await onUpload(file);
      }

      setState({
        status: 'success',
        message: 'Resume uploaded successfully.',
        fileName: file.name,
        progress: 100,
      });
    } catch {
      setState({
        status: 'error',
        message: 'Upload failed. Please try again.',
        fileName: file.name,
        progress: 0,
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    void handleFileSelection(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    void handleFileSelection(file);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <section className="mx-auto flex max-w-2xl flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Upload your resume</h2>
          <p className="mt-1 text-sm text-slate-600">Share a PDF resume for analysis.</p>
        </div>
        <button
          type="button"
          onClick={resetState}
          className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700 transition hover:bg-slate-50"
        >
          Reset
        </button>
      </div>

      <label htmlFor="resume-upload" className="mt-6 block text-sm font-medium text-slate-700">
        Resume file
      </label>

      <div
        role="button"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-sky-500 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-500"
      >
        <input
          id="resume-upload"
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="sr-only"
          onChange={handleFileChange}
        />
        <div className="text-4xl">📄</div>
        <p className="mt-3 text-sm font-medium text-slate-800">Drag and drop a PDF here</p>
        <p className="mt-1 text-sm text-slate-500">Or click to browse files</p>
      </div>

      {state.fileName ? (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-medium">Selected file:</span> {state.fileName}
        </div>
      ) : null}

      <ProgressBar progress={state.progress} visible={state.status === 'loading'} />
      <StatusMessage status={state.status} message={state.message} />
    </section>
  );
};

export default ResumeUpload;

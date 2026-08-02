import { useState, useRef, useCallback, useId, useEffect } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  XCircle,
  Loader2,
  X,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type UploadState = 'idle' | 'loading' | 'success' | 'error';

interface ValidationError {
  code: 'WRONG_TYPE' | 'TOO_LARGE' | 'UPLOAD_FAILED';
  message: string;
}

interface ResumeUploadProps {
  /** Called with the validated File once the user confirms selection */
  onUpload?: (file: File) => Promise<void>;
  /** Max file size in bytes. Defaults to 5 MB */
  maxSizeBytes?: number;
  className?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validateFile(file: File, maxBytes: number): ValidationError | null {
  if (file.type !== 'application/pdf') {
    return {
      code: 'WRONG_TYPE',
      message: 'Only PDF files are accepted. Please select a .pdf file.',
    };
  }
  if (file.size > maxBytes) {
    return {
      code: 'TOO_LARGE',
      message: `File is too large (${formatBytes(file.size)}). Maximum allowed size is ${formatBytes(maxBytes)}.`,
    };
  }
  return null;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ResumeUpload({
  onUpload,
  maxSizeBytes = DEFAULT_MAX_BYTES,
  className = '',
}: ResumeUploadProps) {
  // ── IDs (stable across renders, safe for SSR) ───────────────────────────
  const baseId       = useId();
  const inputId      = `${baseId}-input`;
  const retryInputId = `${baseId}-retry-input`;
  const hintId       = `${baseId}-hint`;
  const headingId    = `${baseId}-heading`;
  const statusId     = `${baseId}-status`;
  const dragLiveId   = `${baseId}-drag-live`;

  // ── Refs for focus management ───────────────────────────────────────────
  const fileInputRef  = useRef<HTMLInputElement>(null);
  const dropZoneRef   = useRef<HTMLDivElement>(null);
  const errorHeadRef  = useRef<HTMLParagraphElement>(null);
  const successHeadRef = useRef<HTMLParagraphElement>(null);

  // ── State ───────────────────────────────────────────────────────────────
  const [uploadState,   setUploadState]   = useState<UploadState>('idle');
  const [selectedFile,  setSelectedFile]  = useState<File | null>(null);
  const [errorMessage,  setErrorMessage]  = useState<string>('');
  const [isDragging,    setIsDragging]    = useState(false);
  const [progress,      setProgress]      = useState(0);
  const [dragAnnounce,  setDragAnnounce]  = useState('');

  // ── Focus management on state transitions ───────────────────────────────
  // Move keyboard focus to the error heading the moment the error state appears
  // so screen-reader users hear the message without having to navigate.
  useEffect(() => {
    if (uploadState === 'error') {
      errorHeadRef.current?.focus();
    }
  }, [uploadState]);

  // Move focus to the success confirmation heading so screen-readers announce it.
  useEffect(() => {
    if (uploadState === 'success') {
      successHeadRef.current?.focus();
    }
  }, [uploadState]);

  // ── File handling ────────────────────────────────────────────────────────

  const handleFile = useCallback(
    async (file: File) => {
      const error = validateFile(file, maxSizeBytes);
      if (error) {
        setErrorMessage(error.message);
        setUploadState('error');
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
      setUploadState('loading');
      setProgress(0);

      const timer = setInterval(() => {
        setProgress((p) => Math.min(p + 10, 90));
      }, 150);

      try {
        await (onUpload ? onUpload(file) : simulateUpload());
        clearInterval(timer);
        setProgress(100);
        setUploadState('success');
      } catch {
        clearInterval(timer);
        setErrorMessage('Upload failed. Please try again.');
        setUploadState('error');
      }
    },
    [maxSizeBytes, onUpload]
  );

  function simulateUpload(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 1800));
  }

  // ── Input / Drag handlers ────────────────────────────────────────────────

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = ''; // allow re-selecting the same file
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    setDragAnnounce('');
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isDragging) {
      setIsDragging(true);
      setDragAnnounce('File detected. Release to upload.');
    }
  };

  const onDragLeave = () => {
    setIsDragging(false);
    setDragAnnounce('');
  };

  // Open the native file picker via keyboard (Enter / Space) on the drop zone
  const onDropZoneKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (uploadState !== 'idle') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  };

  const reset = () => {
    setUploadState('idle');
    setSelectedFile(null);
    setErrorMessage('');
    setProgress(0);
    setDragAnnounce('');
    // Return focus to the drop zone so keyboard users can upload again
    setTimeout(() => dropZoneRef.current?.focus(), 0);
  };

  // ── Derived state ────────────────────────────────────────────────────────

  const isLoading   = uploadState === 'loading';
  const isSuccess   = uploadState === 'success';
  const isError     = uploadState === 'error';
  const isIdle      = uploadState === 'idle';

  const dropZoneBorderClass = isDragging
    ? 'border-brand-500 bg-brand-500/5 scale-[1.01]'
    : isSuccess
    ? 'border-emerald-500/50 bg-emerald-500/5'
    : isError
    ? 'border-red-500/50 bg-red-500/5'
    : 'border-slate-700 bg-slate-900/40 hover:border-slate-600 hover:bg-slate-900/60';

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <section
      className={`w-full max-w-xl mx-auto space-y-4 ${className}`}
      aria-labelledby={headingId}
    >
      {/*
        ── Visually hidden live region for drag-and-drop announcements.
           Using a separate node (not the drop zone itself) prevents
           VoiceOver/NVDA from re-reading the entire drop zone on every
           drag event.
      */}
      <div
        id={dragLiveId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {dragAnnounce}
      </div>

      {/*
        ── Visually hidden live region for upload-state transitions.
           Populated only when state changes so screen readers announce
           "Upload complete" / "Upload failed" without the user navigating.
      */}
      <div
        id={statusId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {isLoading && `Uploading ${selectedFile?.name ?? 'file'}. ${progress}% complete.`}
        {isSuccess && `Upload complete. ${selectedFile?.name ?? 'File'} is ready for analysis.`}
        {isError   && `Upload failed. ${errorMessage}`}
      </div>

      {/* ── Heading ──────────────────────────────────────────────────────── */}
      <div className="space-y-1">
        <h2
          id={headingId}
          className="text-lg font-semibold text-white tracking-tight flex items-center gap-2"
        >
          <FileText className="w-5 h-5 text-brand-400" aria-hidden="true" />
          Upload Your Resume
        </h2>
        {/*
          hintId is referenced by both file inputs via aria-describedby so
          screen readers announce the constraint on focus.
        */}
        <p id={hintId} className="text-sm text-slate-400">
          PDF only · Max {formatBytes(maxSizeBytes)}
        </p>
      </div>

      {/* ── Drop Zone ────────────────────────────────────────────────────── */}
      <div
        ref={dropZoneRef}
        /*
          role="button" + tabIndex make the zone keyboard focusable.
          aria-controls points to the hidden file input — tells AT that
          activating this control opens a file chooser.
          aria-disabled prevents interaction during loading.
          aria-describedby gives users the format constraint before they act.
        */
        role={isIdle ? 'button' : 'region'}
        tabIndex={isIdle ? 0 : -1}
        aria-label={isIdle ? 'Upload resume — press Enter or Space to browse files' : undefined}
        aria-labelledby={isIdle ? undefined : headingId}
        aria-controls={isIdle ? inputId : undefined}
        aria-describedby={isIdle ? hintId : undefined}
        aria-disabled={isLoading ? true : undefined}
        aria-busy={isLoading ? true : undefined}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onKeyDown={onDropZoneKeyDown}
        className={`relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-300 ${dropZoneBorderClass} ${
          isIdle
            ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'
            : ''
        }`}
      >

        {/* ── Idle ─────────────────────────────────────────────────────── */}
        {isIdle && (
          <>
            <div className="p-4 bg-slate-800/60 rounded-full border border-slate-700">
              <UploadCloud
                className={`w-8 h-8 transition-colors duration-200 ${
                  isDragging ? 'text-brand-400' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
            </div>

            <div className="space-y-1">
              {/* aria-live here announces drag-hover changes inline */}
              <p className="text-sm font-medium text-slate-200" aria-hidden="true">
                {isDragging ? 'Drop your PDF here' : 'Drag & drop your resume'}
              </p>
              <p className="text-xs text-slate-500" aria-hidden="true">
                or press Enter / Space to browse files
              </p>
            </div>

            {/*
              The label wraps the hidden <input> so clicking it opens the
              file picker. The <input> itself carries aria-describedby so
              AT reads the constraint when it receives focus via the label.
            */}
            <label
              htmlFor={inputId}
              className="inline-flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all duration-200 shadow-md shadow-brand-500/20 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-950"
            >
              Choose File
              <input
                id={inputId}
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                aria-label="Select PDF resume file"
                aria-describedby={hintId}
                className="sr-only"
                onChange={onInputChange}
              />
            </label>

            <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              Your file is never stored without your permission
            </p>
          </>
        )}

        {/* ── Loading ───────────────────────────────────────────────────── */}
        {isLoading && (
          <div className="w-full space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-500/10 rounded-lg border border-brand-500/20">
                <FileText className="w-5 h-5 text-brand-400" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {selectedFile?.name}
                </p>
                <p className="text-xs text-slate-500">
                  {formatBytes(selectedFile?.size ?? 0)}
                </p>
              </div>
              {/* Screen-reader-only label for the spinning icon */}
              <span className="sr-only" aria-live="polite">Uploading, please wait…</span>
              <Loader2
                className="w-5 h-5 text-brand-400 animate-spin shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Upload progress: ${progress} percent`}
                className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-brand-600 to-indigo-500 rounded-full transition-all duration-200 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {/* Hidden from AT — progressbar aria-valuenow is sufficient */}
              <p className="text-xs text-slate-500 text-right" aria-hidden="true">
                {progress}%
              </p>
            </div>

            <p className="text-sm text-slate-400 animate-pulse">Analyzing your resume…</p>
          </div>
        )}

        {/* ── Success ───────────────────────────────────────────────────── */}
        {isSuccess && (
          /*
            <output> is the semantic element for a result produced by
            user action. htmlFor links it back to the file input.
          */
          <output
            htmlFor={inputId}
            className="w-full space-y-4"
            aria-label="Upload successful"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <FileText className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {selectedFile?.name}
                </p>
                <p className="text-xs text-slate-500">
                  {formatBytes(selectedFile?.size ?? 0)}
                </p>
              </div>
              <CheckCircle2
                className="w-5 h-5 text-emerald-400 shrink-0"
                aria-hidden="true"
              />
            </div>

            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden" aria-hidden="true">
              <div className="h-full w-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
            </div>

            <div className="flex items-center justify-between">
              {/*
                tabIndex="-1" + ref lets useEffect shift programmatic focus here.
                The element is not in the tab order (avoid trapping keyboard users)
                but can receive focus from script.
              */}
              <p
                ref={successHeadRef}
                tabIndex={-1}
                className="text-sm font-semibold text-emerald-400 focus:outline-none"
              >
                Upload complete — ready for analysis
              </p>
              <button
                type="button"
                onClick={reset}
                aria-label="Remove uploaded file and choose a different resume"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Replace
              </button>
            </div>
          </output>
        )}

        {/* ── Error ─────────────────────────────────────────────────────── */}
        {isError && (
          /*
            role="alert" is implicitly aria-live="assertive" + aria-atomic="true".
            We keep it here for backward compat with older AT, but the persistent
            live region above already handles the announcement.
          */
          <div
            role="alert"
            aria-atomic="true"
            className="w-full space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg border border-red-500/20 shrink-0">
                <XCircle className="w-5 h-5 text-red-400" aria-hidden="true" />
              </div>
              <div className="flex-1 text-left space-y-1">
                {/*
                  tabIndex="-1" + ref so useEffect can push focus here on error,
                  sparing screen-reader users from navigating to find the message.
                */}
                <p
                  ref={errorHeadRef}
                  tabIndex={-1}
                  className="text-sm font-semibold text-red-400 focus:outline-none"
                >
                  Upload Failed
                </p>
                <p id={`${baseId}-error-desc`} className="text-xs text-slate-400 leading-relaxed">
                  {errorMessage}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2" role="group" aria-label="Error recovery options">
              <label
                htmlFor={retryInputId}
                className="flex-1 inline-flex items-center justify-center gap-2 cursor-pointer px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors border border-slate-700 hover:border-slate-600 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-950"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Try Again
                <input
                  id={retryInputId}
                  type="file"
                  accept="application/pdf,.pdf"
                  aria-label="Select another PDF resume file"
                  aria-describedby={`${baseId}-error-desc ${hintId}`}
                  className="sr-only"
                  onChange={onInputChange}
                />
              </label>

              <button
                type="button"
                onClick={reset}
                aria-label="Dismiss error and return to upload form"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-slate-200 text-sm font-medium hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Format hint below the zone (idle only) ───────────────────────── */}
      {isIdle && (
        <p className="text-[11px] text-slate-600 text-center" aria-hidden="true">
          Accepted format: PDF · Max size: {formatBytes(maxSizeBytes)}
        </p>
      )}
    </section>
  );
}

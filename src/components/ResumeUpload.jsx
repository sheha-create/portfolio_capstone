import React, { useRef, useState } from "react";
import "./ResumeUpload.css";

const SUPPORTED_EXTENSIONS = [".pdf", ".doc", ".docx"];

const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const isValidFileType = (file) => {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  return SUPPORTED_EXTENSIONS.includes(extension);
};

const ResumeUpload = ({
  onUpload,
  maxSizeMB = 5,
  label = "Upload your resume",
  accept = SUPPORTED_EXTENSIONS.join(","),
}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndStoreFile = (file) => {
    if (!file) {
      return;
    }

    if (!isValidFileType(file)) {
      setSelectedFile(null);
      setError("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setSelectedFile(null);
      setError(`File size must be less than ${maxSizeMB} MB.`);
      return;
    }

    setSelectedFile(file);
    setError("");
    onUpload?.(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    validateAndStoreFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    validateAndStoreFile(file);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="resume-upload">
      <label className="resume-upload__label">{label}</label>

      <div
        className={`resume-upload__dropzone ${isDragging ? "is-dragging" : ""}`}
        onClick={openFilePicker}
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="resume-upload__input"
          accept={accept}
          onChange={handleFileChange}
        />

        <div className="resume-upload__icon">📄</div>
        <p className="resume-upload__title">Drag and drop your resume here</p>
        <p className="resume-upload__hint">or click to browse your files</p>
        <p className="resume-upload__formats">Supported formats: {accept}</p>
      </div>

      {selectedFile ? (
        <div className="resume-upload__file">
          <strong>Selected file:</strong> {selectedFile.name}
          <span> ({formatFileSize(selectedFile.size)})</span>
        </div>
      ) : null}

      {error ? <p className="resume-upload__error">{error}</p> : null}
    </div>
  );
};

export default ResumeUpload;

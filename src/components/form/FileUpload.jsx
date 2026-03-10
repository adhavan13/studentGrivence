import { useState } from "react";

/**
 * Reusable file upload component with drag-and-drop and preview support.
 */
function FileUpload({
  label,
  name,
  onChange,
  accept,
  error,
  required = false,
}) {
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onChange?.(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setFileName(file.name);
      onChange?.(file);
    }
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-semibold text-slate-700">
          {label}
          {required && <span className="ml-1 text-rose-500">*</span>}
        </label>
      )}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${
          isDragging
            ? "border-teal-400 bg-teal-50"
            : error
              ? "border-rose-300 bg-rose-50"
              : "border-slate-300 bg-slate-50 hover:border-slate-400"
        }`}
      >
        <input
          type="file"
          id={name}
          name={name}
          accept={accept}
          onChange={handleFileChange}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        <div className="pointer-events-none space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
          </div>
          {fileName ? (
            <p className="text-sm font-medium text-slate-700">{fileName}</p>
          ) : (
            <>
              <p className="text-sm font-medium text-slate-700">
                Drop your file here or{" "}
                <span className="text-teal-600">browse</span>
              </p>
              <p className="text-xs text-slate-500">PDF, JPG, PNG up to 10MB</p>
            </>
          )}
        </div>
      </div>
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </div>
  );
}

export default FileUpload;

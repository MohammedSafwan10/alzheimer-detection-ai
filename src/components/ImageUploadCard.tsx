import { useRef, useState } from 'react';

interface ImageUploadCardProps {
  title: string;
  description: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  helper?: string;
  step?: number;
  accept?: string;
}

export function ImageUploadCard({
  title,
  description,
  file,
  onFileChange,
  helper,
  step,
  accept = 'image/*',
}: ImageUploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File | null) => {
    onFileChange(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      handleFileSelect(droppedFile);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleFileSelect(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <section className="glass-panel animate-fade-in overflow-hidden p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-slateInk">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
        {step && (
          <span className="rounded-full bg-neuro-100 px-3 py-1 text-xs font-medium text-neuro-700">
            Step {step}
          </span>
        )}
      </div>

      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className={`relative cursor-pointer overflow-hidden rounded-xl border-2 border-dashed transition-all ${
          file
            ? 'border-neuro-300 bg-neuro-50/50'
            : 'border-slate-300 bg-slate-50/50 hover:border-neuro-400 hover:bg-neuro-50/30'
        }`}
        style={{ minHeight: preview ? 'auto' : '200px' }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
          className="hidden"
        />

        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="h-full w-full object-contain"
              style={{ maxHeight: '400px' }}
            />
            <button
              onClick={handleRemove}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition hover:bg-red-600"
              aria-label="Remove image"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="bg-white/95 p-3 backdrop-blur-sm">
              <p className="truncate text-sm font-medium text-slate-700">{file?.name}</p>
              <p className="text-xs text-slate-500">{(file!.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neuro-100">
              <svg className="h-6 w-6 text-neuro-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="mb-1 text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-500">PNG, JPG, GIF, WebP up to 10MB (AVIF/HEIC auto-converted)</p>
          </div>
        )}
      </div>

      {helper && <p className="mt-3 text-xs text-slate-500">{helper}</p>}
    </section>
  );
}

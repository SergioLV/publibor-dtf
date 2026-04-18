import { useState, useRef, useCallback } from 'react';
import type { ChangeEvent, DragEvent, MouseEvent } from 'react';

export default function HeroUpload() {
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const dragCounter = useRef(0);

  const openFilePicker = useCallback((e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    fileRef.current?.click();
  }, []);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const onDragEnter = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) setIsDragging(false);
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current = 0;
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setFileName(file.name);
      if (fileRef.current) {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileRef.current.files = dt.files;
      }
    }
  };

  const handleButtonClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (fileName) {
      const el = document.getElementById('cotizar');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      fileRef.current?.click();
    }
  };

  return (
    <div
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={`bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center transition-all ${
        isDragging ? 'ring-2 ring-[#c4911e] ring-offset-2 ring-offset-[#F3C242]' : ''
      }`}
    >
      {/* Hidden file input */}
      <input
        ref={fileRef}
        type="file"
        accept=".png,.jpg,.jpeg,.pdf,.ai,.psd,.svg,.eps,.cdr"
        onChange={onFile}
        style={{ display: 'none' }}
      />

      <p className="text-base font-bold text-neutral-900 mb-1">Sube tu diseño</p>
      <p className="text-sm text-neutral-500 mb-5">Arrastra tu archivo aquí o haz clic para seleccionar</p>

      {/* Clickable drop zone */}
      <button
        type="button"
        onClick={openFilePicker}
        className={`w-full border-2 border-dashed rounded-lg p-8 mb-5 transition-all cursor-pointer ${
          isDragging
            ? 'border-[#c4911e] bg-[#F3C242]/15 scale-[1.02]'
            : fileName
              ? 'border-[#c4911e]/40 bg-[#F3C242]/5'
              : 'border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50'
        }`}
      >
        {isDragging ? (
          <div>
            <svg className="w-12 h-12 mx-auto mb-2 text-[#c4911e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-sm text-[#c4911e] font-semibold">Suelta tu archivo aquí</p>
          </div>
        ) : fileName ? (
          <div className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5 text-[#9e6f18]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-sm text-[#9e6f18] font-medium">{fileName}</span>
          </div>
        ) : (
          <div>
            <svg className="w-10 h-10 mx-auto mb-2 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-xs text-neutral-400">PNG, PDF, AI, PSD, SVG, EPS, CDR</p>
          </div>
        )}
      </button>

      {/* Main CTA button */}
      <button
        type="button"
        onClick={handleButtonClick}
        className="w-full px-6 py-3 text-sm font-bold text-neutral-900 bg-[#F3C242] hover:bg-[#f7d06a] rounded-full transition-colors cursor-pointer"
      >
        {fileName ? 'Continuar con la cotización' : 'Seleccionar archivo'}
      </button>

      <p className="text-xs text-neutral-400 mt-4">
        Formatos: .PDF, .PNG, .AI, .SVG, .JPG, .PSD
      </p>
    </div>
  );
}

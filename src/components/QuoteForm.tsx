import { useState, useRef } from 'react';
import type { FormEvent, ChangeEvent, DragEvent } from 'react';

export default function QuoteForm() {
  const [fileName, setFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFileName(e.target.files[0].name);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) {
      setFileName(f.name);
      if (fileRef.current) {
        const dt = new DataTransfer();
        dt.items.add(f);
        fileRef.current.files = dt.files;
      }
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-[#F3C242] rounded-full text-neutral-900 text-xl font-bold">✓</div>
        <p className="text-lg font-bold text-neutral-900 mb-1">Cotización enviada</p>
        <p className="text-sm text-neutral-500 mb-6">Te contactamos a la brevedad.</p>
        <a
          href="https://wa.me/56900000000?text=Hola%2C%20envié%20una%20cotización%20DTF"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 border border-neutral-300 hover:border-neutral-400 px-5 py-2.5 rounded transition-colors"
        >
          Seguir por WhatsApp
        </a>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 bg-white border border-neutral-200 rounded text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:border-[#F3C242] focus:ring-1 focus:ring-[#F3C242]/30 transition-all';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* File upload */}
      <div>
        <label className="block text-sm font-semibold text-neutral-700 mb-1.5">Archivo</label>
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`cursor-pointer border-2 border-dashed rounded p-6 text-center transition-all ${
            isDragging ? 'border-[#F3C242] bg-[#F3C242]/5' : fileName ? 'border-[#F3C242]/40 bg-[#F3C242]/5' : 'border-neutral-200 hover:border-neutral-300 bg-white'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".png,.jpg,.jpeg,.pdf,.ai,.psd,.svg,.eps,.cdr"
            onChange={onFile}
            className="hidden"
          />
          {fileName ? (
            <p className="text-sm text-[#9e6f18] font-medium">{fileName}</p>
          ) : (
            <>
              <p className="text-sm text-neutral-500">
                Arrastra tu archivo o <span className="text-[#c4911e] font-semibold">selecciona</span>
              </p>
              <p className="text-xs text-neutral-400 mt-1">PNG, PDF, AI, PSD, SVG, EPS, CDR</p>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-neutral-700 mb-1.5">Nombre</label>
          <input id="name" type="text" required className={inputClass} placeholder="Tu nombre" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-1.5">Email</label>
          <input id="email" type="email" required className={inputClass} placeholder="tu@email.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-neutral-700 mb-1.5">WhatsApp</label>
          <input id="phone" type="tel" required className={inputClass} placeholder="+56 9 1234 5678" />
        </div>
        <div>
          <label htmlFor="qty" className="block text-sm font-semibold text-neutral-700 mb-1.5">Cantidad</label>
          <input id="qty" type="number" min="1" className={inputClass} placeholder="Ej: 50" />
        </div>
      </div>

      <div>
        <label htmlFor="app" className="block text-sm font-semibold text-neutral-700 mb-1.5">Aplicación</label>
        <select id="app" className={inputClass}>
          <option value="">¿Dónde lo vas a aplicar?</option>
          <option value="poleras">Poleras</option>
          <option value="polones">Polones / Buzos</option>
          <option value="totebags">Totebags</option>
          <option value="trabajo">Ropa de trabajo</option>
          <option value="deportiva">Ropa deportiva</option>
          <option value="gorros">Gorros / Accesorios</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-semibold text-neutral-700 mb-1.5">Notas</label>
        <textarea
          id="notes"
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="Tamaño, colores, plazo u otro detalle"
        />
      </div>

      <button
        type="submit"
        className="w-full px-6 py-3.5 text-sm font-bold text-neutral-900 bg-[#F3C242] hover:bg-[#f7d06a] rounded transition-colors cursor-pointer"
      >
        Enviar cotización
      </button>
    </form>
  );
}

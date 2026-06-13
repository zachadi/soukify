"use client";

import { useRef, useState } from "react";

interface Props {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
}

export function InlineUploader({ value = [], onChange, max = 5 }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function uploadFiles(files: FileList | File[]) {
    if (!files || files.length === 0) return;
    const remaining = max - value.length;
    if (remaining <= 0) return;

    setUploading(true);
    const fd = new FormData();
    Array.from(files).slice(0, remaining).forEach((f) => fd.append("files", f));

    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.urls) onChange([...value, ...data.urls]);
    setUploading(false);
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      {/* Previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-1.5">
          {value.map((url, i) => (
            <div key={url} className="relative group aspect-square rounded-lg overflow-hidden"
              style={{ backgroundColor: "var(--border)" }}>
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold rounded-lg"
              >
                ✕
              </button>
              {i === 0 && (
                <span className="absolute top-1 left-1 text-xs bg-orange-500 text-white px-1.5 py-0.5 rounded-md font-semibold leading-none">
                  1
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload button */}
      {value.length < max && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && uploadFiles(e.target.files)}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="w-full py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2"
            style={{
              backgroundColor: "color-mix(in srgb, var(--orange) 12%, transparent)",
              color: "var(--orange)",
              border: "1.5px dashed var(--orange)",
            }}
          >
            {uploading ? (
              <><span className="animate-spin">⏳</span> Téléchargement...</>
            ) : (
              <><span>📸</span> {value.length === 0 ? "Ajouter des photos" : `Ajouter (${value.length}/${max})`}</>
            )}
          </button>
        </>
      )}

      {value.length >= max && (
        <p className="text-xs text-center" style={{ color: "var(--text-faint)" }}>
          Maximum {max} images · <button type="button" onClick={() => onChange([])} className="underline" style={{ color: "var(--orange)" }}>Tout supprimer</button>
        </p>
      )}
    </div>
  );
}

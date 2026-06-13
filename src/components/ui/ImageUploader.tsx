"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
}

export function ImageUploader({ value = [], onChange, max = 5 }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFiles(files: FileList | File[]) {
    if (!files || files.length === 0) return;
    const remaining = max - value.length;
    if (remaining <= 0) return;

    const toUpload = Array.from(files).slice(0, remaining);
    setUploading(true);

    const fd = new FormData();
    toUpload.forEach((f) => fd.append("files", f));

    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();

    if (data.urls) onChange([...value, ...data.urls]);
    setUploading(false);
  }

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      uploadFiles(e.dataTransfer.files);
    },
    [value]
  );

  function removeImage(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  function moveImage(from: number, to: number) {
    const updated = [...value];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    onChange(updated);
  }

  return (
    <div className="space-y-3">
      {/* Image previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {value.map((url, i) => (
            <div key={url} className="relative group aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <img src={url} alt="" className="w-full h-full object-cover" />

              {/* Overlay controls */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => moveImage(i, i - 1)}
                    className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 text-xs font-bold"
                    title="Déplacer à gauche"
                  >
                    ←
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 text-xs font-bold"
                  title="Supprimer"
                >
                  ✕
                </button>
                {i < value.length - 1 && (
                  <button
                    type="button"
                    onClick={() => moveImage(i, i + 1)}
                    className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 text-xs font-bold"
                    title="Déplacer à droite"
                  >
                    →
                  </button>
                )}
              </div>

              {/* Main image badge */}
              {i === 0 && (
                <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  Principale
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      {value.length < max && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
            ${dragging
              ? "border-orange-400 bg-orange-50"
              : "border-slate-200 hover:border-orange-300 hover:bg-orange-50/50"
            }
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => e.target.files && uploadFiles(e.target.files)}
          />

          {uploading ? (
            <div className="space-y-2">
              <div className="text-2xl animate-pulse">⏳</div>
              <p className="text-sm text-slate-500">Téléchargement en cours...</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-3xl">🖼️</div>
              <p className="text-sm font-medium text-slate-700">
                Glisse tes images ici ou <span className="text-orange-500">clique pour choisir</span>
              </p>
              <p className="text-xs text-slate-400">
                JPG, PNG, WEBP · Max {max} images · {value.length}/{max} ajoutées
              </p>
            </div>
          )}
        </div>
      )}

      {value.length >= max && (
        <p className="text-xs text-slate-400 text-center">
          Maximum {max} images atteint.{" "}
          <button type="button" onClick={() => onChange(value.slice(0, -1))} className="text-orange-500 hover:underline">
            Supprimer la dernière
          </button>
        </p>
      )}
    </div>
  );
}

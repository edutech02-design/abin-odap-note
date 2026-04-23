'use client';

import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(file, e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-stone-700 mb-3">📷 문제 사진 업로드</h2>
      <div
        className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer
          ${dragging ? 'border-yellow-500 bg-yellow-50' : 'border-yellow-300 bg-yellow-50/50 hover:bg-yellow-50'}
        `}
        style={{ minHeight: 200 }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <div className="p-3">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-72 mx-auto rounded-xl object-contain"
            />
            <p className="text-center text-sm text-stone-400 mt-2">클릭해서 다른 사진으로 변경</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14 gap-3 text-stone-400">
            <span className="text-5xl">📄</span>
            <p className="font-semibold text-stone-500">사진을 드래그하거나 클릭해서 업로드</p>
            <p className="text-sm">JPG, PNG, WEBP 지원</p>
          </div>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onChange} />
    </div>
  );
}

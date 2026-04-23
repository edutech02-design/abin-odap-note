'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResultView from '@/components/AnalysisResult';
import { Subject, AnalysisResult } from '@/types';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState<number>(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File, dataUrl: string) => {
    setImageFile(file);
    setPreview(dataUrl);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요.'); return; }
    if (!preview) { setError('문제 사진을 업로드해주세요.'); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: preview, subject, count }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? '분석에 실패했습니다.');
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: '#fef9c3' }}>
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-sm border-2 border-yellow-200">
            <span className="text-4xl">📒</span>
            <div className="text-left">
              <h1 className="text-2xl font-extrabold text-stone-800">아빈이의 오답노트</h1>
              <p className="text-sm text-stone-400">문제 사진을 올리면 AI가 유사 문제를 만들어줘요</p>
            </div>
          </div>
        </header>

        {/* 입력 카드 */}
        <div className="card p-6 space-y-6">
          <SubjectSelector selected={subject} onSelect={(s) => { setSubject(s); setResult(null); setError(null); }} />
          <hr className="border-yellow-100" />
          <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
          <hr className="border-yellow-100" />
          <ProblemCountSelector count={count} onChange={setCount} />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600 font-medium">
              ⚠️ {error}
            </div>
          )}

          <button
            className="btn-primary w-full py-4 text-lg"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="spinner" />
                AI가 분석 중...
              </span>
            ) : (
              '✨ 문제 생성하기'
            )}
          </button>
        </div>

        {/* 결과 */}
        {result && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🎉</span>
              <h2 className="text-lg font-bold text-stone-700">분석 결과</h2>
              <span className="ml-auto text-sm bg-yellow-100 text-yellow-700 font-semibold px-3 py-1 rounded-full border border-yellow-200">
                {result.subject}
              </span>
            </div>
            <AnalysisResultView result={result} />
          </div>
        )}

        <footer className="text-center mt-10 text-xs text-stone-400">
          Powered by GPT-4o Vision · 아빈이의 오답노트 🌟
        </footer>
      </div>
    </div>
  );
}

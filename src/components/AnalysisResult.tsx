'use client';

import { AnalysisResult, GeneratedProblem, FillInTheBlank } from '@/types';
import { useState } from 'react';

interface Props {
  result: AnalysisResult;
}

export default function AnalysisResultView({ result }: Props) {
  const [showAnswers, setShowAnswers] = useState<Set<number>>(new Set());

  const toggleAnswer = (i: number) => {
    setShowAnswers((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 주제 분석 */}
      <Section title="🔍 주제 분석" color="bg-blue-50 border-blue-200">
        <p className="font-semibold text-blue-800 text-lg mb-1">{result.topic}</p>
        <p className="text-stone-600 leading-relaxed whitespace-pre-line">{result.conceptAnalysis}</p>
      </Section>

      {/* 핵심 개념 */}
      <Section title="💡 핵심 개념 정리" color="bg-purple-50 border-purple-200">
        <ul className="space-y-2">
          {result.keyConcepts.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-stone-700">
              <span className="mt-1 w-5 h-5 rounded-full bg-purple-400 text-white text-xs flex items-center justify-center flex-shrink-0">{i + 1}</span>
              <span className="leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 빈칸 채우기 */}
      {result.fillInTheBlanks.length > 0 && (
        <Section title="✏️ 빈칸 채우기 연습" color="bg-green-50 border-green-200">
          <div className="space-y-4">
            {result.fillInTheBlanks.map((item, i) => (
              <FillBlankItem key={i} item={item} index={i} />
            ))}
          </div>
        </Section>
      )}

      {/* 유사 문제 */}
      <Section title="📝 유사 문제" color="bg-amber-50 border-amber-200">
        <div className="space-y-5">
          {result.generatedProblems.map((p, i) => (
            <ProblemItem key={i} problem={p} index={i} showAnswer={showAnswers.has(i)} onToggle={() => toggleAnswer(i)} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-2xl border-2 p-5 ${color}`}>
      <h3 className="font-bold text-stone-800 text-base mb-3">{title}</h3>
      {children}
    </div>
  );
}

function ProblemItem({ problem, index, showAnswer, onToggle }: {
  problem: GeneratedProblem;
  index: number;
  showAnswer: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-xl p-4 border border-amber-200">
      <p className="font-semibold text-stone-800 mb-2">
        <span className="text-amber-500 mr-1">Q{problem.number}.</span>
        {problem.question}
      </p>
      {problem.options && (
        <ol className="ml-4 mb-3 space-y-1">
          {problem.options.map((opt, j) => (
            <li key={j} className="text-stone-600 text-sm">
              {j + 1}. {opt}
            </li>
          ))}
        </ol>
      )}
      <button
        onClick={onToggle}
        className="text-sm font-semibold text-amber-600 hover:text-amber-800 transition-colors"
      >
        {showAnswer ? '▲ 정답 숨기기' : '▼ 정답 보기'}
      </button>
      {showAnswer && (
        <div className="mt-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
          <p className="text-sm font-bold text-amber-800">정답: {problem.answer}</p>
          <p className="text-sm text-stone-600 mt-1 leading-relaxed">{problem.explanation}</p>
        </div>
      )}
    </div>
  );
}

function FillBlankItem({ item, index }: { item: FillInTheBlank; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const parts = item.sentence.split('___');

  return (
    <div className="bg-white rounded-xl p-4 border border-green-200">
      <p className="text-stone-700 leading-relaxed mb-2">
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                onClick={() => setRevealed(!revealed)}
                className={`inline-block mx-1 px-3 py-0.5 rounded cursor-pointer font-semibold text-sm transition-all border
                  ${revealed
                    ? 'bg-green-100 text-green-700 border-green-300'
                    : 'bg-green-200 text-green-200 border-green-300 hover:opacity-80'}
                `}
              >
                {revealed ? item.blanks[i] ?? '?' : item.blanks[i] ?? '?'}
              </span>
            )}
          </span>
        ))}
      </p>
      <button
        onClick={() => setRevealed(!revealed)}
        className="text-xs font-semibold text-green-600 hover:text-green-800"
      >
        {revealed ? '▲ 답 숨기기' : '▼ 빈칸 정답 보기'}
      </button>
    </div>
  );
}

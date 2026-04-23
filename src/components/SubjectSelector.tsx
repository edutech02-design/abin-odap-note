'use client';

import { Subject } from '@/types';

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; emoji: string; color: string; active: string }[] = [
  { name: '국어', emoji: '📖', color: 'bg-rose-50 text-rose-600 border-rose-200', active: 'bg-rose-500 text-white border-rose-500' },
  { name: '영어', emoji: '🔤', color: 'bg-blue-50 text-blue-600 border-blue-200', active: 'bg-blue-500 text-white border-blue-500' },
  { name: '수학', emoji: '📐', color: 'bg-purple-50 text-purple-600 border-purple-200', active: 'bg-purple-500 text-white border-purple-500' },
  { name: '과학', emoji: '🔬', color: 'bg-green-50 text-green-600 border-green-200', active: 'bg-green-500 text-white border-green-500' },
  { name: '역사', emoji: '🏛️', color: 'bg-orange-50 text-orange-600 border-orange-200', active: 'bg-orange-500 text-white border-orange-500' },
];

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-700 mb-3">📚 과목 선택</h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map((s) => (
          <button
            key={s.name}
            onClick={() => onSelect(s.name)}
            className={`subject-btn border-2 ${selected === s.name ? s.active : s.color} hover:scale-105`}
          >
            {s.emoji} {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}

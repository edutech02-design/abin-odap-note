'use client';

interface Props {
  count: number;
  onChange: (count: number) => void;
}

const OPTIONS = [1, 3, 5, 10];

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-700 mb-3">🔢 생성할 문제 개수</h2>
      <div className="flex gap-3">
        {OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-14 h-14 rounded-xl font-bold text-lg transition-all border-2
              ${count === n
                ? 'bg-yellow-400 text-white border-yellow-400 shadow-md scale-105'
                : 'bg-white text-stone-600 border-yellow-200 hover:border-yellow-400 hover:scale-105'}
            `}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

import React from 'react';

interface ConstraintWheelProps {
  rotation: number;
  isSpinning: boolean;
  hasJustLanded: boolean;
  onPressWheel?: () => void;
}

export const ConstraintWheel: React.FC<ConstraintWheelProps> = ({
  rotation,
  isSpinning,
  hasJustLanded,
  onPressWheel,
}) => {
  const cx = 100;
  const cy = 100;

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Subtle reveal halo when wheel finishes landing */}
      <div
        className={`pointer-events-none absolute -inset-3 rounded-full transition-opacity duration-300 ${
          hasJustLanded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(186, 59, 107, 0.25) 0%, rgba(186, 59, 107, 0) 70%)',
        }}
      />

      {/* Exact Figma 8-petal Berry Magenta wheel */}
      <button
        type="button"
        onClick={onPressWheel}
        disabled={isSpinning || hasJustLanded}
        aria-label="Press to spin constraint wheel"
        className="relative h-[168px] w-[168px] rounded-full shadow-[0_8px_24px_rgba(186,59,107,0.22)] transition-transform duration-150 active:scale-[0.96] disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BA3B6B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
      >
        <div
          className="h-full w-full will-change-transform"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? 'transform 2300ms cubic-bezier(0.12, 0.85, 0.22, 1)'
              : 'transform 300ms ease-out',
          }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full">
            {/* Solid Berry Magenta Disc */}
            <circle cx={cx} cy={cy} r={96} fill="#BA3B6B" />

            {/* 8 Alternating Petals: Teal at 0/90/180/270, Soft Cream-Blush at 45/135/225/315 */}
            {Array.from({ length: 8 }).map((_, idx) => {
              const angle = idx * 45;
              const isTeal = idx % 2 === 0;
              return (
                <g key={idx} transform={`rotate(${angle}, ${cx}, ${cy})`}>
                  <path
                    d="M100 84 C84 62, 85 32, 100 22 C115 32, 116 62, 100 84 Z"
                    fill={isTeal ? '#226A5C' : '#FAF0F4'}
                  />
                </g>
              );
            })}

            {/* Cream Center Hub */}
            <circle cx={cx} cy={cy} r={20} fill="#FAF6EE" />
          </svg>
        </div>
      </button>
    </div>
  );
};

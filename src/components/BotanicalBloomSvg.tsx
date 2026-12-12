import React from 'react';

interface BotanicalBloomSvgProps {
  className?: string;
}

export const BotanicalBloomSvg: React.FC<BotanicalBloomSvgProps> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 120 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Botanical bloom illustration"
    >
      {/* Curved stem */}
      <path
        d="M59 56 C57 78, 56 96, 61 118"
        stroke="#226A5C"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Left lower leaf */}
      <path
        d="M57 93 C44 91, 35 84, 33 74 C44 74, 54 81, 57 93 Z"
        fill="#B6CEC0"
        stroke="#226A5C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M56 92 C48 87, 42 82, 37 77"
        stroke="#226A5C"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Right upper leaf */}
      <path
        d="M58 80 C68 79, 80 71, 82 60 C70 61, 61 68, 58 80 Z"
        fill="#B6CEC0"
        stroke="#226A5C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M59 79 C66 74, 73 69, 78 64"
        stroke="#226A5C"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* 5 Rounded Petals */}
      <g>
        {/* Top petal */}
        <ellipse
          cx="60"
          cy="25"
          rx="11.5"
          ry="13"
          fill="#D89CB3"
          stroke="#226A5C"
          strokeWidth="1.6"
        />
        {/* Top-right petal */}
        <ellipse
          cx="76"
          cy="36"
          rx="12"
          ry="11"
          transform="rotate(20 76 36)"
          fill="#D89CB3"
          stroke="#226A5C"
          strokeWidth="1.6"
        />
        {/* Bottom-right petal */}
        <ellipse
          cx="70"
          cy="52"
          rx="11"
          ry="12"
          transform="rotate(-18 70 52)"
          fill="#D89CB3"
          stroke="#226A5C"
          strokeWidth="1.6"
        />
        {/* Bottom-left petal */}
        <ellipse
          cx="50"
          cy="52"
          rx="11"
          ry="12"
          transform="rotate(18 50 52)"
          fill="#D89CB3"
          stroke="#226A5C"
          strokeWidth="1.6"
        />
        {/* Top-left petal */}
        <ellipse
          cx="44"
          cy="36"
          rx="12"
          ry="11"
          transform="rotate(-20 44 36)"
          fill="#D89CB3"
          stroke="#226A5C"
          strokeWidth="1.6"
        />
      </g>

      {/* Center sage ring & dot */}
      <circle
        cx="60"
        cy="40"
        r="7.5"
        fill="#C3D8CB"
        stroke="#226A5C"
        strokeWidth="1.6"
      />
      <circle cx="60" cy="40" r="2.2" fill="#226A5C" />
    </svg>
  );
};

import React from 'react';

interface BotanicalCornerProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const BotanicalCorner: React.FC<BotanicalCornerProps> = ({
  position = 'top-left',
  className = '',
}) => {
  const rotation = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  }[position];

  return (
    <div className={`absolute w-8 h-8 pointer-events-none opacity-80 ${rotation} ${className}`}>
      <svg viewBox="0 0 40 40" className="w-full h-full fill-none">
        {/* Outer Frame Corner Line */}
        <path d="M 2 38 L 2 2 L 38 2" stroke="#D99A29" strokeWidth="1.5" />
        <path d="M 6 38 L 6 6 L 38 6" stroke="#3E2723" strokeWidth="0.75" />

        {/* Poppy Flower Red Petals */}
        <circle cx="12" cy="12" r="4.5" fill="#C84B31" opacity="0.9" />
        <circle cx="15" cy="10" r="3.5" fill="#E06D53" opacity="0.9" />
        <circle cx="10" cy="15" r="3.5" fill="#A8321A" opacity="0.9" />
        <circle cx="12" cy="12" r="1.5" fill="#3E2723" />

        {/* Botanical Green Leaves */}
        <path
          d="M 16 16 C 22 14, 26 20, 28 22 C 22 22, 18 20, 16 16 Z"
          fill="#586B4D"
          opacity="0.85"
        />
        <path
          d="M 12 18 C 12 24, 18 28, 20 30 C 18 24, 15 20, 12 18 Z"
          fill="#748B69"
          opacity="0.85"
        />
        <path
          d="M 18 12 C 24 12, 28 18, 30 20 C 24 18, 20 15, 18 12 Z"
          fill="#43533A"
          opacity="0.8"
        />
      </svg>
    </div>
  );
};

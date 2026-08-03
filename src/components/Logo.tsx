import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '', showText = true }) => {
  const dimensions = {
    sm: { circle: 'w-9 h-9', svg: 36, fontSize: 'text-xs' },
    md: { circle: 'w-12 h-12', svg: 48, fontSize: 'text-sm' },
    lg: { circle: 'w-20 h-20', svg: 80, fontSize: 'text-xl' },
    xl: { circle: 'w-28 h-28', svg: 112, fontSize: 'text-3xl' },
  }[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Vintage Seal Circular Logo Badge */}
      <div className={`relative ${dimensions.circle} shrink-0 group`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md group-hover:rotate-6 transition-transform duration-500"
        >
          {/* Background Parchment Seal */}
          <circle cx="50" cy="50" r="48" fill="#F5EFE0" stroke="#D99A29" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#3E2723" strokeWidth="1" strokeDasharray="2 1.5" />
          <circle cx="50" cy="50" r="36" fill="#1C1E21" stroke="#D99A29" strokeWidth="1.5" />

          {/* Curved Text Path Top */}
          <path id="textPathTop" d="M 18,50 A 32,32 0 1,1 82,50" fill="none" />
          <text fontSize="8.5" fontWeight="bold" fill="#D99A29" letterSpacing="1.2">
            <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
              CAFE AT NO 12
            </textPath>
          </text>

          {/* Curved Text Path Bottom */}
          <path id="textPathBottom" d="M 82,50 A 32,32 0 0,1 18,50" fill="none" />
          <text fontSize="6" fontWeight="bold" fill="#F5EFE0" letterSpacing="1">
            <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
              YORK • EST. 2021
            </textPath>
          </text>

          {/* Center Illustrated Coffee Cup & Steam */}
          <g transform="translate(35, 38) scale(0.6)">
            {/* Steam Trails */}
            <path
              d="M12 2 C10 -3, 14 -3, 12 -8 M22 0 C20 -5, 24 -5, 22 -10 M32 3 C30 -2, 34 -2, 32 -7"
              fill="none"
              stroke="#D99A29"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-pulse"
            />
            {/* Cup Body */}
            <path
              d="M5 10 L40 10 C40 32, 5 32, 5 10 Z"
              fill="#F5EFE0"
              stroke="#D99A29"
              strokeWidth="2.5"
            />
            {/* Latte Art Microfoam Heart */}
            <path
              d="M22.5 15 C20 12, 16 14, 19 19 L22.5 22.5 L26 19 C29 14, 25 12, 22.5 15 Z"
              fill="#D99A29"
            />
            {/* Handle */}
            <path
              d="M40 14 C48 14, 48 26, 40 26"
              fill="none"
              stroke="#D99A29"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Saucer */}
            <path
              d="M0 34 L45 34 C45 37, 0 37, 0 34 Z"
              fill="#D99A29"
              stroke="#3E2723"
              strokeWidth="1"
            />
          </g>

          {/* Small Stars / Botanical Accent Dots */}
          <circle cx="16" cy="50" r="1.5" fill="#D99A29" />
          <circle cx="84" cy="50" r="1.5" fill="#D99A29" />
        </svg>
      </div>

      {showText && (
        <div className="leading-tight">
          <span className={`block font-serif font-bold text-white tracking-tight ${dimensions.fontSize}`}>
            Cafe at No 12
          </span>
          <span className="text-[10px] tracking-widest text-[#D99A29] uppercase font-bold block">
            York • Dringhouses
          </span>
        </div>
      )}
    </div>
  );
};

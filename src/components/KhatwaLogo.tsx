import React, { useId } from 'react';

interface KhatwaLogoProps {
  className?: string;
  size?: number | string;
}

export const KhatwaLogo: React.FC<KhatwaLogoProps> = ({ className = '', size = 44 }) => {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="250" y1="0" x2="250" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EB038" />
          <stop offset="30%" stopColor="#87B413" />
          <stop offset="55%" stopColor="#EBB600" />
          <stop offset="80%" stopColor="#EE771A" />
          <stop offset="100%" stopColor="#EB3D28" />
        </linearGradient>
      </defs>

      {/* Rounded Square Container */}
      <rect width="500" height="500" rx="110" fill={`url(#${gradientId})`} />

      {/* Dark Leaf Shape */}
      <path
        d="M 250,55 C 315,140 315,280 250,335 C 185,280 185,140 250,55 Z"
        fill="#181925"
      />

      {/* Central Leaf Vein */}
      <path
        d="M 250,75 L 250,315"
        stroke="#656877"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Smile Arc Underneath Leaf */}
      <path
        d="M 130,340 C 180,415 320,415 370,340"
        stroke="#181925"
        strokeWidth="38"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

import React from 'react';

interface GoldCoinProps {
  size?: number | string;
  className?: string;
}

export default function GoldCoin({ size = 16, className = "" }: GoldCoinProps) {
  return (
    <svg 
      className={`inline-block select-none ${className}`} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ verticalAlign: 'middle', display: 'inline-block' }}
    >
      <circle cx="12" cy="12" r="10" fill="url(#goldGrad)" stroke="#B45309" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="7" fill="url(#goldInnerGrad)" stroke="#D97706" strokeWidth="1" />
      <text x="12" y="16" fill="#78350F" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
        $
      </text>
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="40%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="goldInnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="50%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
    </svg>
  );
}

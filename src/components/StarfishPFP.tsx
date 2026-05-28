/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface StarfishPFPProps {
  color?: string;
  size?: number | string;
  className?: string;
  showFace?: boolean;
}

export default function StarfishPFP({
  color = '#F7B2B7',
  size = '100%',
  className = '',
  showFace = true,
}: StarfishPFPProps) {
  // Safe default in case color is somehow null/undefined
  const activeColor = color || '#F7B2B7';

  // Highlight color is a subtle white tone overlay
  const highlightGradientId = `starfish-highlight-grad-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <svg 
      viewBox="0 0 120 120" 
      style={{ width: size, height: size }}
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={highlightGradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.12} />
        </radialGradient>
        
        {/* Soft elegant drop shadow for physical presence */}
        <filter id="starfish-drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3.5" stdDeviation="2.5" floodColor="#3c2121" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Main Shadowed Starfish Group */}
      <g filter="url(#starfish-drop-shadow)">
        {/* Curved Organic 5-arm Starfish Path */}
        <path
          d="M 60,10 
             Q 64,36 74,44 
             Q 93,48 112,60 
             Q 98,68 84,76 
             Q 88,90 92,105 
             Q 76,95 60,84 
             Q 44,95 28,105 
             Q 32,90 36,76 
             Q 22,68 8,60 
             Q 27,48 46,44 
             Q 56,36 60,10 Z"
          fill={activeColor}
          stroke="#412224"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* 3D Volumetric Shiny Highlight layer overlay */}
        <path
          d="M 60,10 
             Q 64,36 74,44 
             Q 93,48 112,60 
             Q 98,68 84,76 
             Q 88,90 92,105 
             Q 76,95 60,84 
             Q 44,95 28,105 
             Q 32,90 36,76 
             Q 22,68 8,60 
             Q 27,48 46,44 
             Q 56,36 60,10 Z"
          fill={`url(#${highlightGradientId})`}
          pointerEvents="none"
        />
      </g>

      {/* Surface Suction Cups and Sandy Textures */}
      <g opacity="0.45" fill="#FFFFFF" pointerEvents="none">
        {/* Top arm textured spine dots */}
        <circle cx="60" cy="24" r="1.5" />
        <circle cx="60" cy="31" r="2.0" />
        <circle cx="60" cy="38" r="2.5" />
        
        {/* Right arm textured spine dots */}
        <circle cx="98" cy="58" r="1.5" />
        <circle cx="90" cy="56" r="2.0" />
        <circle cx="82" cy="54" r="2.5" />
        
        {/* Bottom-right arm textured spine dots */}
        <circle cx="83" cy="92" r="1.5" />
        <circle cx="77" cy="85" r="2.0" />
        <circle cx="71" cy="78" r="2.5" />
        
        {/* Bottom-left arm textured spine dots */}
        <circle cx="37" cy="92" r="1.5" />
        <circle cx="43" cy="85" r="2.0" />
        <circle cx="49" cy="78" r="2.5" />
        
        {/* Left arm textured spine dots */}
        <circle cx="22" cy="58" r="1.5" />
        <circle cx="30" cy="56" r="2.0" />
        <circle cx="38" cy="54" r="2.5" />
      </g>

      {/* Starfish cute interactive facial expression */}
      {showFace && (
        <g>
          {/* Sweet Rosy Cheeks */}
          <ellipse cx="44" cy="65" rx="5.5" ry="3" fill="#F43F5E" opacity="0.5" />
          <ellipse cx="76" cy="65" rx="5.5" ry="3" fill="#F43F5E" opacity="0.5" />

          {/* Sparkly round eyes */}
          <circle cx="49" cy="59" r="4" fill="#312224" />
          <circle cx="47.5" cy="57.5" r="1.4" fill="#FFFFFF" />
          
          <circle cx="71" cy="59" r="4" fill="#312224" />
          <circle cx="69.5" cy="57.5" r="1.4" fill="#FFFFFF" />

          {/* Happy wobbly mouth curve */}
          <path 
            d="M 55,64 Q 60,69 65,64" 
            fill="none" 
            stroke="#312224" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
        </g>
      )}
    </svg>
  );
}

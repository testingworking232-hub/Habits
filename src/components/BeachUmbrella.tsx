import React from 'react';

interface BeachUmbrellaProps {
  isOpen: boolean;
}

export default function BeachUmbrella({ isOpen }: BeachUmbrellaProps) {
  return (
    <svg 
      width="100%" 
      height="100%" 
      viewBox="0 0 64 64" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="filter drop-shadow-md select-none pointer-events-none"
    >
      {/* Wooden handle pole sticking out diagonally */}
      <line 
        x1="22" 
        y1="58" 
        x2="42" 
        y2="18" 
        stroke="#D19875" 
        strokeWidth="3.5" 
        strokeLinecap="round" 
      />
      
      {/* Shading/stripe on pole */}
      <line 
        x1="22" 
        y1="55" 
        x2="42" 
        y2="15" 
        stroke="#7c2d12" 
        strokeWidth="1" 
        strokeDasharray="1 3" 
        opacity="0.35" 
      />

      {/* Pointy tip of umbrella (finial) pointing out diagonally */}
      <path 
        d="M40 18 L46 11 L43 19 Z" 
        fill="#b45309" 
        stroke="#7cb2b7" 
        strokeWidth="0.5" 
      />

      {/* Canopy group - moves based on open state */}
      <g>
        {/* Soft under-shadow cast on backend objects */}
        <path 
          d={isOpen 
            ? "M14 34 Q32 10 52 20 Q36 24 14 34 Z" 
            : "M26 28 Q32 15 38 18 Q32 22 26 28 Z"
          } 
          fill="#312e81" 
          opacity="0.1" 
          className="transition-all duration-700 ease-out" 
        />
        
        {/* Main Canopy backdrop (Classic Pink Beach stripe canopy background) */}
        <path 
          d={isOpen 
            ? "M14 34 Q32 10 52 19 Q38 27 14 34 Z" 
            : "M26 28 Q32 14 38 17 Q32 23 26 28 Z"
          } 
          fill="#F7B2B7" 
          className="transition-all duration-750 ease-out" 
        />
        
        {/* Alternating White striped panels */}
        {/* Panel 1 */}
        <path 
          d={isOpen 
            ? "M24 31 Q32 10 32 25 Q24 31 24 31" 
            : "M29 27 Q32 14 32 23 Q29 27 29 27"
          } 
          fill="#FFFFFF" 
          opacity="0.95"
          className="transition-all duration-750 ease-out" 
        />

        {/* Panel 2 */}
        <path 
          d={isOpen 
            ? "M42 24 Q32 10 32 25 Q42 24 42 24" 
            : "M35 21 Q32 14 32 23 Q35 21 35 21"
          } 
          fill="#FFFFFF" 
          opacity="0.95"
          className="transition-all duration-750 ease-out" 
        />

        {/* Canopy trim details (Fringes edge scallops) */}
        <path 
          d={isOpen
            ? "M14 34 Q24 31 32 25 Q38 23 52 19"
            : "M26 28 Q29 27 32 23 Q34 22 38 17"
          }
          stroke="#e11d48"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="transition-all duration-750 ease-out"
        />

        {/* Little dangling retro fringes hanging down if open */}
        {isOpen && (
          <g className="animate-fade-in duration-500">
            <circle cx="14" cy="35" r="1.5" fill="#f43f5e" />
            <circle cx="23" cy="32" r="1.5" fill="#f43f5e" />
            <circle cx="32" cy="26" r="1.5" fill="#f43f5e" />
            <circle cx="41.5" cy="24.5" r="1.5" fill="#f43f5e" />
            <circle cx="51.5" cy="20.5" r="1.5" fill="#f43f5e" />
          </g>
        )}
      </g>
    </svg>
  );
}

import React from 'react';

interface BeachBackgroundProps {
  isDarkMode: boolean;
}

export default function BeachBackground({ isDarkMode }: BeachBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Self-contained CSS Animation Keyframes */}
      <style>{`
        @keyframes swayTree {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(2.5deg); }
        }
        @keyframes swayFrond {
          0%, 100% { transform: rotate(-1deg) scaleY(1); }
          50% { transform: rotate(3deg) scaleY(0.98); }
        }
        @keyframes surgeWaveOne {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(4px) translateX(-15px); }
        }
        @keyframes surgeWaveTwo {
          0%, 100% { transform: translateY(2px) translateX(-5px); }
          50% { transform: translateY(-3px) translateX(10px); }
        }
        @keyframes windBlow {
          0% { transform: translateX(-150px) translateY(10px); opacity: 0; }
          10% { opacity: 0.4; }
          80% { opacity: 0.4; }
          100% { transform: translateX(500px) translateY(-10px); opacity: 0; }
        }
        @keyframes rollBall {
          0% { transform: translateX(-80px) rotate(0deg); }
          15% { transform: translateX(450px) rotate(720deg); }
          100% { transform: translateX(550px) rotate(720deg); }
        }
        @keyframes twinkleStar {
          0%, 100% { opacity: 0.3; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes sunPulse {
          0%, 100% { opacity: 0.85; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        .animate-sway-tree {
          animation: swayTree 6s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .animate-sway-frond {
          animation: swayFrond 4s ease-in-out infinite;
          transform-origin: center bottom;
        }
        .animate-wave-1 {
          animation: surgeWaveOne 12s ease-in-out infinite;
        }
        .animate-wave-2 {
          animation: surgeWaveTwo 16s ease-in-out infinite;
        }
        .animate-wind-1 {
          animation: windBlow 9s linear infinite;
        }
        .animate-wind-2 {
          animation: windBlow 13s linear infinite;
          animation-delay: 4s;
        }
        .animate-roll-ball {
          animation: rollBall 18s cubic-bezier(0.25, 1, 0.5, 1) infinite;
        }
        .animate-twinkle-1 {
          animation: twinkleStar 3s ease-in-out infinite;
        }
        .animate-twinkle-2 {
          animation: twinkleStar 4s ease-in-out infinite;
          animation-delay: 1.5s;
        }
        .animate-twinkle-3 {
          animation: twinkleStar 2.5s ease-in-out infinite;
          animation-delay: 0.7s;
        }
        .animate-sun {
          animation: sunPulse 5s ease-in-out infinite;
        }
      `}</style>

      {/* Skies dynamic backdrop */}
      <div 
        className={`absolute inset-x-0 top-0 h-[65%] transition-colors duration-1000 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-900/60' 
            : 'bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50/45'
        }`}
      >
        {isDarkMode ? (
          /* Midnight Sky Overlay with twinkling stars and moon */
          <div className="absolute inset-0">
            {/* Stars */}
            <div className="absolute top-[10%] left-[8%] w-1 h-1 bg-white rounded-full animate-twinkle-1" />
            <div className="absolute top-[25%] left-[24%] w-1.5 h-1.5 bg-amber-100 rounded-full animate-twinkle-2" />
            <div className="absolute top-[15%] left-[45%] w-1 h-1 bg-white rounded-full animate-twinkle-3" />
            <div className="absolute top-[35%] left-[62%] w-1 h-1 bg-amber-50 rounded-full animate-twinkle-1" />
            <div className="absolute top-[12%] left-[78%] w-1.5 h-1.5 bg-white rounded-full animate-twinkle-2" />
            <div className="absolute top-[28%] left-[89%] w-1 h-1 bg-indigo-200 rounded-full animate-twinkle-3" />
            <div className="absolute top-[45%] left-[15%] w-1 h-1 bg-white rounded-full animate-twinkle-2" />
            <div className="absolute top-[50%] left-[48%] w-1 h-1 bg-white rounded-full animate-twinkle-1" />
            <div className="absolute top-[40%] left-[80%] w-1 h-1 bg-indigo-100 rounded-full animate-twinkle-3" />

            {/* Glowing Golden Crescent Moon */}
            <div className="absolute top-[12%] right-[12%] w-10 h-10 flex items-center justify-center">
              <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(253,224,71,0.5)]">🌙</span>
            </div>
          </div>
        ) : (
          /* Sunset/Day Sunny Sky Overlay */
          <div className="absolute inset-0 overflow-hidden">
            {/* Gently glowing golden sun */}
            <div className="absolute top-[10%] right-[15%] w-12 h-12 rounded-full bg-amber-100/30 flex items-center justify-center animate-sun">
              <div className="w-8 h-8 rounded-full bg-amber-300/40" />
            </div>
            {/* Soft drifting cartoon cloud in the background */}
            <div className="absolute top-[22%] left-[10%] opacity-25 text-white text-3xl">☁️</div>
            <div className="absolute top-[38%] right-[25%] opacity-15 text-white text-4xl">☁️</div>
          </div>
        )}

        {/* Windy Lines drifting across sea level */}
        <div className="absolute inset-x-0 bottom-16 h-12 overflow-hidden">
          <div className="animate-wind-1 absolute top-2 left-0 w-28 h-0.5 bg-white/30 rounded-full blur-[0.2px]" />
          <div className="animate-wind-2 absolute top-8 left-0 w-36 h-[0.8px] bg-white/20 rounded-full blur-[0.3px]" />
        </div>
      </div>

      {/* Sea waves layers (slow rhythmic transition) */}
      <div className="absolute inset-x-0 bottom-[14%] top-[45%] flex flex-col justify-end z-10 select-none">
        {/* Sky Sunset Sea Horizon boundary */}
        <div className="h-0.5 w-full bg-sky-300/30 dark:bg-indigo-950/40" />

        {/* Deep Water base */}
        <div className="relative h-24 w-full">
          {/* Wave Layer 1 (Back wave, slightly darker) */}
          <div className="animate-wave-2 absolute inset-x-0 bottom-6 h-10 opacity-35">
            <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="w-full h-full">
              <path 
                d="M0 5 Q 30 1, 60 5 T 120 5 L 120 10 L 0 10 Z" 
                fill={isDarkMode ? '#1e1b4b' : '#38bdf8'} 
              />
            </svg>
          </div>

          {/* Wave Layer 2 (Front wave, lighter foam aspect) */}
          <div className="animate-wave-1 absolute inset-x-0 bottom-2 h-12 opacity-50">
            <svg viewBox="0 0 120 10" preserveAspectRatio="none" className="w-full h-full">
              <path 
                d="M0 6 Q 30 10, 60 5 T 120 6 L 120 10 L 0 10 Z" 
                fill={isDarkMode ? '#312e81' : '#7dd3fc'} 
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Sandy Bottom Shoreline */}
      <div className={`absolute inset-x-0 bottom-0 h-[22%] z-20 ${
        isDarkMode 
          ? 'bg-gradient-to-t from-slate-900 to-slate-800' 
          : 'bg-gradient-to-t from-[#FEF9E7] to-[#FDF2E9]'
      } border-t border-amber-100/10`}>
        {/* Soft detailed shade grains or shadow */}
        <div className="absolute top-1 inset-x-0 h-1 bg-amber-200/10 dark:bg-indigo-950/20" />

        {/* Diagonal Palm Tree - Swaying gently in wind */}
        <div className="absolute -left-1 -bottom-4 w-28 h-40 animate-sway-tree z-30 flex flex-col items-center">
          {/* Trunk */}
          <svg width="60" height="120" viewBox="0 0 60 120" fill="none" className="translate-x-3 translate-y-3">
            <path 
              d="M10 120 C 15 80, 25 40, 35 15 C 38 12, 42 12, 44 15 C 34 42, 24 82, 17 120 Z" 
              fill={isDarkMode ? '#1e293b' : '#bc7a5c'} 
              stroke={isDarkMode ? '#0f172a' : '#854d0e'} 
              strokeWidth="0.5" 
            />
            {/* Textured trunk ridges */}
            <path d="M11 110 Q 15 110, 16 109" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
            <path d="M12 95 Q 17 94, 20 92" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
            <path d="M15 80 Q 21 78, 23 75" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
            <path d="M19 65 Q 24 62, 26 59" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
            <path d="M23 50 Q 28 46, 29 42" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
            <path d="M28 32 Q 32 28, 33 24" stroke={isDarkMode ? '#334155' : '#a16207'} strokeWidth="1" />
          </svg>

          {/* Palm Fronds (Top Group) */}
          <div className="absolute top-1 left-7 w-24 h-24 animate-sway-frond pointer-events-none">
            {/* Coconut nodes */}
            <span className="absolute top-[32%] left-[45%] text-[9px] z-40" title="Beach Coconuts">🥥🥥</span>
            
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="overflow-visible">
              {/* Frond 1 */}
              <path 
                d="M40 40 Q25 20, 5 35 Q18 38, 40 40 Z" 
                fill={isDarkMode ? '#334155' : '#15803d'} 
                stroke={isDarkMode ? '#1e293b' : '#166534'} 
                strokeWidth="0.5" 
              />
              {/* Frond 2 */}
              <path 
                d="M40 40 Q45 10, 68 15 Q55 28, 40 40 Z" 
                fill={isDarkMode ? '#334155' : '#16a34a'} 
                stroke={isDarkMode ? '#1e293b' : '#15803d'} 
                strokeWidth="0.5" 
              />
              {/* Frond 3 */}
              <path 
                d="M40 40 Q65 35, 75 60 Q55 52, 40 40 Z" 
                fill={isDarkMode ? '#334155' : '#15803d'} 
                stroke={isDarkMode ? '#1e293b' : '#166534'} 
                strokeWidth="0.5" 
              />
              {/* Frond 4 */}
              <path 
                d="M40 40 Q25 55, 15 72 Q25 60, 40 40 Z" 
                fill={isDarkMode ? '#334155' : '#22c55e'} 
                stroke={isDarkMode ? '#1e293b' : '#16a34a'} 
                strokeWidth="0.5" 
              />
            </svg>
          </div>
        </div>

        {/* Small starfish resting on the sand occasionally */}
        <div className="absolute right-10 bottom-4 text-sm opacity-80" title="Starfish in the sand">⭐️</div>

        {/* Beach Volleyball rolling by gently in a slow, occasional repeat across the shoreline base */}
        <div className="absolute inset-x-0 bottom-2.5 h-8 overflow-hidden">
          <div className="absolute left-0 top-0 w-8 h-8 animate-roll-ball">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="11.5" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
              {/* Classic volleyball panels */}
              <path d="M12 0.5 C12 8, 8 12, 0.5 12" stroke="#FBBF24" strokeWidth="2.5" />
              <path d="M12 23.5 C12 16, 16 12, 23.5 12" stroke="#60A5FA" strokeWidth="2.5" />
              <path d="M0.5 12 C8 12, 12 16, 12 23.5" stroke="#FFFFFF" strokeWidth="1" />
              <path d="M23.5 12 C16 12, 12 8, 12 0.5" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="12" cy="12" r="2.5" fill="#EF4444" />
            </svg>
          </div>
        </div>

        {/* Small sand dunes or subtle waves detail */}
        <div className="absolute bottom-1 right-24 text-[10px] text-amber-250 dark:text-slate-750 opacity-40 italic">
          〰️ sand ripples
        </div>
      </div>
    </div>
  );
}

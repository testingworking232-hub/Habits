import React from 'react';

interface SlothEnemyProps {
  level: number;
  bossHp: number; // e.g. 0 to Math.max (typically 100, increases with round!)
  isHurt?: boolean;
}

export default function SlothEnemy({ level = 1, bossHp, isHurt = false }: SlothEnemyProps) {
  // Determine boss tier and arena round based on current Level (Round 1 to 5+)
  const getEnemyTier = () => {
    const currentLvl = level || 1;
    if (currentLvl >= 5) {
      return {
        id: 5,
        round: 5,
        name: 'Zenith Overlord Sloth 👑',
        maxHp: 300,
        subTitle: 'Stardust cosmic beachfront. Gravity ceases, +1.5x Multiplier!',
        accent: '#A855F7', // Cosmic Purple
        colorClass: 'text-purple-600 dark:text-purple-300'
      };
    } else if (currentLvl === 4) {
      return {
        id: 4,
        round: 4,
        name: 'Ancient Tiki Sloth 🗿',
        maxHp: 250,
        subTitle: 'Mystic drums shield him. High penalties but +1.3x Multiplier!',
        accent: '#D97706', // Amber gold
        colorClass: 'text-amber-600 dark:text-amber-400'
      };
    } else if (currentLvl === 3) {
      return {
        id: 3,
        round: 3,
        name: 'Fiery Sloth 🔥',
        maxHp: 200,
        subTitle: 'Lava vents and steaming rage alerts! +1.2x Multiplier!',
        accent: '#EF4444', // Hot Fiery Red
        colorClass: 'text-red-500 dark:text-red-400'
      };
    } else if (currentLvl === 2) {
      return {
        id: 2,
        round: 2,
        name: 'Mega Wave Sloth 😎',
        maxHp: 150,
        subTitle: 'Cool, rockin neon-shades & retro lagoon waves. +1.1x Multiplier!',
        accent: '#3B82F6', // Ocean Blue
        colorClass: 'text-blue-500 dark:text-blue-400'
      };
    } else {
      return {
        id: 1,
        round: 1,
        name: 'The Beach Sloth 🦥',
        maxHp: 100,
        subTitle: 'Just climbing a palm tree in ultimate peace. 1.0x standard rate.',
        accent: '#10B981', // Emerald Green
        colorClass: 'text-emerald-500 dark:text-emerald-400'
      };
    }
  };

  const enemy = getEnemyTier();
  const hpPercent = Math.min(100, Math.max(0, (bossHp / enemy.maxHp) * 100));

  return (
    <div 
      style={{
        borderColor: isHurt ? '#F43F5E' : `${enemy.accent}40`,
        boxShadow: isHurt ? '0 0 15px rgba(244, 63, 94, 0.3)' : 'none'
      }}
      className={`relative w-full aspect-video flex flex-col justify-end p-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#FFF5F8]/30 to-[#F7D2C4]/5 dark:from-slate-900/40 dark:to-slate-950/20 border transition-all ${isHurt ? 'animate-shake select-none ring-4 ring-pink-400/30 scale-95 duration-75' : 'hover:scale-[1.01] duration-300'}`}
    >
      
      {/* Background Palm Tree Scene with dynamic tint based on tier */}
      <div className="absolute inset-0 pointer-events-none opacity-80">
        <svg viewBox="0 0 200 120" className="w-full h-full">
          {/* Dynamic Sky Hue based on active Round */}
          {enemy.id === 5 && (
            <defs>
              <linearGradient id="cosmicSky" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#581c87" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          )}
          <path 
            d="M 0,105 Q 100,90 200,105 L 200,120 L 0,120 Z" 
            fill={enemy.id === 5 ? 'url(#cosmicSky)' : '#FFEAA7'} 
            opacity={enemy.id === 5 ? '0.8' : '0.35'} 
          />
          
          {/* Palm Tree Left */}
          <path d="M 12,120 Q 25,70 15,0 L 22,0 Q 32,70 18,120 Z" fill="#C68B59" />
          {/* Palm Leaves config */}
          <path d="M 15,10 Q -5,0 0,25 Q 15,10 15,10 Z" fill={enemy.id === 3 ? '#991b1b' : '#34D399'} />
          <path d="M 15,10 Q 5,-20 30,-5 Q 15,10 15,10 Z" fill={enemy.id === 5 ? '#6b21a8' : '#059669'} />
          <path d="M 15,10 Q 35,5 40,28 Q 15,10 15,10 Z" fill={enemy.id === 4 ? '#b45309' : '#10B981'} />

          {/* Coconuts */}
          <circle cx="12" cy="18" r="3.5" fill="#8B5A2B" />
          <circle cx="20" cy="19" r="3" fill="#8B5A2B" />
        </svg>
      </div>

      {/* Sloth Character Photo Cover */}
      <div className="absolute inset-0 select-none overflow-hidden rounded-2xl">
        <div 
          className={`absolute inset-0 w-full h-full transition-transform duration-500 ${bossHp === 0 ? 'scale-0 translate-y-24 rotate-12 opacity-0' : 'scale-100'}`}
        >
          <img 
            src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_40_func6a" 
            alt="Sloth Mascot Cover" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.95] dark:brightness-[0.8] hover:scale-105 transition-transform duration-700"
          />

          {/* Dynamic tier-based overlays on top of the mascot photo */}
          {enemy.id === 5 && (
            <span className="absolute top-4 left-1/2 -translate-x-1/2 text-4xl animate-bounce drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" title="Overlord crown">👑</span>
          )}
          {enemy.id === 4 && (
            <span className="absolute right-4 bottom-20 text-4xl drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" title="Tiki totem">🗿</span>
          )}
          {enemy.id === 3 && (
            <>
              <span className="absolute left-4 top-12 text-4xl animate-pulse drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" title="Steaming rage">🔥</span>
              <span className="absolute right-4 top-12 text-4xl animate-pulse drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" title="Steaming rage">🔥</span>
            </>
          )}
          {enemy.id === 2 && (
            <span className="absolute top-[35%] left-1/2 -translate-x-1/2 text-5xl filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] font-bold select-none" style={{ textShadow: '0 4px 8px rgba(0,0,0,0.6)' }} title="Beach sunglasses">🕶️</span>
          )}
        </div>

        {/* Fainted cloud text if HP is zero */}
        {bossHp === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
            <div className="bg-white/95 dark:bg-slate-900/95 px-4 py-2.5 rounded-2xl border border-green-300 text-green-600 font-extrabold text-xs animate-bounce flex items-center gap-1.5 shadow-lg">
              🌸 Sloth pacified and happy in this round!
            </div>
          </div>
        )}
      </div>

      {/* --- Boss Stats & Custom Health Banner (NOW A VERY SLEEK BOTTOM OVERLAY BAR TO KEEP THE SLOTH VISIBLE) --- */}
      <div 
        className="absolute bottom-0 left-0 right-0 z-10 w-full p-1.5 px-2.5 rounded-b-2xl flex flex-col gap-0.5 backdrop-blur-sm bg-slate-950/50 border-t border-white/5 text-white shadow-md"
      >
        <div className="flex justify-between items-center text-[9px] font-semibold">
          <span className="font-extrabold flex items-center gap-1">
            <span className="text-[#FFD166] text-[8px]">🏆 R{enemy.round}</span>
            <span className="text-[8px] font-mono opacity-95 tracking-tight">
              {enemy.name}
            </span>
          </span>
          <span className="text-[8px] font-black font-mono bg-black/40 px-1 py-0.2 rounded">
            HP {bossHp}/{enemy.maxHp}
          </span>
        </div>

        {/* Boss HP bar (sleeker and lower profile) */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${hpPercent}%`, 
              backgroundColor: hpPercent > 50 ? enemy.accent : hpPercent > 20 ? '#F39C12' : '#E74C3C' 
            }}
          />
        </div>

        {/* Subtitle and extra indicators in one single slim row to prevent taking up vertical height */}
        <div className="hidden sm:flex justify-between items-center text-[7px] opacity-85 font-medium leading-none">
          <span className="line-clamp-1 italic text-slate-300 max-w-[65%]">
            {enemy.subTitle}
          </span>
          <div className="flex gap-1.5 font-extrabold uppercase tracking-wider text-slate-300">
            <span>🛡️ {enemy.id >= 5 ? '45' : enemy.id === 4 ? '33' : enemy.id === 3 ? '24' : enemy.id === 2 ? '9' : '0'}%</span>
            <span>💰 {enemy.id >= 5 ? '40' : enemy.id === 4 ? '30' : enemy.id === 3 ? '25' : enemy.id === 2 ? '20' : '15'}g</span>
          </div>
        </div>
      </div>
    </div>
  );
}

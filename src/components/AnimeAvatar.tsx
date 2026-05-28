import React from 'react';

interface AnimeAvatarProps {
  gender?: string;
  skinColor?: string; // e.g. '#FFF0E5' (white), '#FFE5EC' (fair pink), '#F5C6A5' (tanned)
  hairColor?: string; // e.g. '#1A1A1A' (black), '#E9C46A' (blonde), '#F7B2B7' (pink)
  eyeColor?: string; // e.g. '#2D3748' (charcoal), '#7A5C43' (brown), etc.
  headType?: string; // 'cute' | 'wink' | 'cool'
  torsoType?: string; // 'classic' | 'athletic' | 'sunkissed'
  legsType?: string; // 'classic' | 'slender' | 'active'
  equippedAccessories?: string;
  equippedTop?: string;
  equippedBottom?: string;
  equippedWig?: string;
  level?: number;
  showEffects?: boolean;
  isMannequin?: boolean;
}

export default function AnimeAvatar({
  skinColor = '#FFF0E5',
  hairColor = '#222222',
  eyeColor = '#7A5C43',
  headType = 'cute',
  torsoType = 'classic',
  legsType = 'classic',
  equippedAccessories = '',
  equippedTop = '',
  equippedBottom = '',
  equippedWig = '',
  level = 1,
  showEffects = true,
  isMannequin = false
}: AnimeAvatarProps) {

  // Generate a unique ID suffix per rendering instance to decouple SVG id references globally
  const idSuffix = React.useRef(Math.random().toString(36).substring(2, 9)).current;

  // Dynamic Aura color based on levels
  const getAuraColor = () => {
    if (level >= 5) return 'rgba(251,234,204,0.6)'; // Accent (light yellow/gold)
    if (level >= 4) return 'rgba(247,178,183,0.5)'; // Primary (pink aura)
    if (level >= 3) return 'rgba(247,210,196,0.4)'; // Secondary (orange highlights)
    if (level >= 2) return 'rgba(251,234,204,0.3)';
    return 'transparent';
  };

  // Convert Hex color selections into highly responsive CSS filters to dynamically tint the image layers!
  // This preserves the high-fidelity hand-drawn default avatar art while allowing seamless customization.
  const getSkinFilter = () => {
    const skin = skinColor.toLowerCase();
    if (skin === '#f5c6a5' || skin === 'tan' || skin === 'bronze') {
      // Golden tanned skin filter adjustments
      return 'brightness(0.92) sepia(0.24) saturate(1.25) contrast(1.05)';
    }
    if (skin === '#ffe5ec' || skin === 'pink' || skin === 'rose') {
      // Rosy blush pink skin filter adjustments
      return 'saturate(1.2) hue-rotate(345deg) brightness(1.03)';
    }
    if (skin === '#d4a373' || skin === 'dark' || skin === 'brown') {
      // Warm deep bronze skin
      return 'brightness(0.78) sepia(0.35) saturate(1.3) contrast(1.08)';
    }
    // Default crisp color adjustment
    return 'brightness(1.02) contrast(1.01)';
  };

  const getHairFilter = () => {
    const hair = hairColor.toLowerCase();
    if (hair === '#f7b2b7' || hair === 'pink') {
      return 'hue-rotate(310deg) saturate(1.8) brightness(1.1)';
    }
    if (hair === '#e9c46a' || hair === 'blonde' || hair === 'gold') {
      return 'hue-rotate(-15deg) saturate(1.5) brightness(1.2) contrast(0.95)';
    }
    if (hair === '#a06cd5' || hair === 'purple' || hair === 'violet') {
      return 'hue-rotate(250deg) saturate(1.6) brightness(0.9)';
    }
    if (hair === '#1a1a1a' || hair === 'black' || hair === 'dark') {
      return 'contrast(1.3) brightness(0.72) grayscale(0.5)';
    }
    return 'none';
  };

  return (
    <div className="relative w-full aspect-[4/5] flex items-center justify-center p-2 rounded-2xl overflow-hidden bg-gradient-to-b from-[#FFF5F8]/50 to-[#F7D2C4]/20 border border-[#F7B2B7]/30">
      {/* Background Aura Visual FX for level up achievements */}
      {showEffects && level > 1 && (
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${getAuraColor()} 0%, transparent 65%)`
          }}
        >
          {/* Pulsing floating gold stars or particles */}
          <div className="absolute w-full h-full animate-pulse top-0 left-0">
            {level >= 2 && <span className="absolute text-yellow-500 top-4 left-6 text-sm animate-bounce">★</span>}
            {level >= 3 && <span className="absolute text-[#F7B2B7] top-12 right-8 text-lg animate-bounce duration-1000">✨</span>}
            {level >= 4 && <span className="absolute text-yellow-400 bottom-12 left-10 text-xs animate-spin">✦</span>}
            {level >= 5 && <span className="absolute text-pink-400 bottom-8 right-12 text-md animate-bounce">🌟</span>}
          </div>
        </div>
      )}

      {/* Main Svg character stack combining precise transparent image layers and vector overlays */}
      <svg 
        id="anime-character-svg"
        viewBox="0 0 200 250" 
        className="w-full h-full max-h-[230px] select-none filter drop-shadow-[0_4px_6px_rgba(247,178,183,0.15)]"
      >
        <defs>
          {/* Subtle drop shadow filter for clothing & accessories to give depth */}
          <filter id={`depthShadow-${idSuffix}`} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.2" floodOpacity="0.12" />
          </filter>

          {/* Premium hair color gradients */}
          <linearGradient id={`sunsetBraidsGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffd89b" />
            <stop offset="50%" stopColor="#ef9a4a" />
            <stop offset="100%" stopColor="#b84e03" />
          </linearGradient>
          <linearGradient id={`sunsetBraidsBackGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ca6218" />
            <stop offset="100%" stopColor="#803300" />
          </linearGradient>

          <linearGradient id={`beachyWavesGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe5ec" />
            <stop offset="45%" stopColor="#f7b2b7" />
            <stop offset="100%" stopColor="#b5636a" />
          </linearGradient>
          <linearGradient id={`beachyWavesBackGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b5636a" />
            <stop offset="100%" stopColor="#6e353b" />
          </linearGradient>

          <linearGradient id={`starryMidnightGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3d566e" />
            <stop offset="50%" stopColor="#2c3e50" />
            <stop offset="100%" stopColor="#0f171e" />
          </linearGradient>
          <linearGradient id={`starryMidnightBackGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e2b38" />
            <stop offset="100%" stopColor="#080d12" />
          </linearGradient>

          <linearGradient id={`silverFlowingGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#dfe6e9" />
            <stop offset="100%" stopColor="#95a5a6" />
          </linearGradient>
          <linearGradient id={`silverFlowingBackGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b2bec3" />
            <stop offset="100%" stopColor="#636e72" />
          </linearGradient>

          {/* Premium Clothing gradients */}
          <linearGradient id={`denimShortsGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5b7fb5" />
            <stop offset="100%" stopColor="#283e5a" />
          </linearGradient>

          <linearGradient id={`tennisSkirtGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="85%" stopColor="#fff0f3" />
            <stop offset="100%" stopColor="#f5cbd2" />
          </linearGradient>

          <linearGradient id={`croppedTankGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffb3ba" />
            <stop offset="100%" stopColor="#ff7b8b" />
          </linearGradient>

          <linearGradient id={`coralBikiniGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9f43" />
            <stop offset="100%" stopColor="#ee5253" />
          </linearGradient>

          <linearGradient id={`hawaiianShirtGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffe9be" />
            <stop offset="60%" stopColor="#fcd18e" />
            <stop offset="100%" stopColor="#d9994c" />
          </linearGradient>

          <linearGradient id={`blouseGrad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#fff0f5" />
            <stop offset="100%" stopColor="#fca9bd" />
          </linearGradient>

          <linearGradient id={`cozyHoodieGrad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd2c4" />
            <stop offset="50%" stopColor="#e8a892" />
            <stop offset="100%" stopColor="#c5785f" />
          </linearGradient>

          {/* Eye Radials */}
          <radialGradient id={`eyeIrisLeftGrad-${idSuffix}`} cx="50%" cy="50%" r="50%" fx="35%" fy="35%">
            <stop offset="0%" stopColor="#f7d9c4" />
            <stop offset="40%" stopColor="#b33939" />
            <stop offset="80%" stopColor="#5c1a1a" />
            <stop offset="100%" stopColor="#1e0505" />
          </radialGradient>
          <radialGradient id={`eyeIrisRightGrad-${idSuffix}`} cx="50%" cy="50%" r="50%" fx="35%" fy="35%">
            <stop offset="0%" stopColor="#f7d9c4" />
            <stop offset="40%" stopColor="#b33939" />
            <stop offset="80%" stopColor="#5c1a1a" />
            <stop offset="100%" stopColor="#1e0505" />
          </radialGradient>
        </defs>

        {/* Level visual accessories: Level 3+ gets magic warrior sword strapped to back! */}
        {level >= 3 && (
          <g id="evolution-weapon">
            {/* Sword handle */}
            <rect x="142" y="48" width="8" height="35" rx="3" fill="#D4A373" transform="rotate(32 142 48)" />
            {/* Hand guard */}
            <ellipse cx="147" cy="78" rx="10" ry="4" fill="#F7B2B7" transform="rotate(32 147 78)" />
            {/* Glowing crystal */}
            <circle cx="130" cy="48" r="4" fill="#FFEAA7" className="animate-ping" />
            <circle cx="130" cy="48" r="3.5" fill="#FFEAA7" />
          </g>
        )}

        {/* ================= LAYER 1: LOWER BODY (LEGS SLICE) ================= */}
        {/* Render the user's authentic legs transparent slice: image_35_wioudo */}
        <g id="body-legs">
          {isMannequin ? (
            <g id="mannequin-legs-base">
              {/* Elegant realistic mannequin legs - beautiful curves, faceless style */}
              {/* Left Leg */}
              <path d="M 80,143 C 74,165 77,195 78,215 C 79,228 77,236 74,242 L 91,242 C 92,235 91,215 92,195 C 96,170 97,155 100,147 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Right Leg */}
              <path d="M 120,143 C 126,165 123,195 122,215 C 121,228 123,236 126,242 L 109,242 C 108,235 109,215 108,195 C 104,170 103,155 100,147 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Left shadow shade */}
              <path d="M 80,143 C 74,165 77,195 78,215 C 79,228 77,236 74,242 Q 82,242 85,242 Q 85,225 85,195 Q 89,170 90,147 Z" fill="#E8D7D2" opacity="0.45" />
              {/* Groin/inner thigh shadow */}
              <path d="M 100,147 Q 97,165 92,195 L 108,195 Q 103,165 100,147 Z" fill="#E8D7D2" opacity="0.38" />
            </g>
          ) : (
            <>
              <image 
                href="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_35_wioudo"
                x="0"
                y="0"
                width="200"
                height="250"
                referrerPolicy="no-referrer"
                style={{ filter: getSkinFilter() }}
              />

              {/* Legs anatomical variations */}
              {legsType === 'slender' && (
                <g opacity="0.3">
                  {/* Highlight toning lines for legs */}
                  <path d="M 86,182 Q 91,185 96,182" fill="none" stroke="#E0959A" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 104,182 Q 109,185 114,182" fill="none" stroke="#E0959A" strokeWidth="1.5" strokeLinecap="round" />
                </g>
              )}

              {/* Active foot style (anklet removed per user instructions) */}
            </>
          )}
        </g>

        {/* ================= LAYER 2: MID BODY (TORSO & ARMS SLICE) ================= */}
        {/* Render the user's authentic torso transparent slice: image_34_fb1ovc */}
        <g id="body-torso">
          {isMannequin ? (
            <g id="mannequin-torso-base">
              {/* Sleek, stylish human chest/waist/hip core with shoulders connected to the neck */}
              <path d="M 91,92 L 109,92 Q 119,93 125,97 Q 122,112 119,125 Q 112,143 100,143 Q 88,143 81,125 Q 78,112 75,97 Q 81,93 91,92 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Left hanging arm starting at the new shoulder position */}
              <path d="M 75,97 C 69,110 65,124 64,138 C 63,145 67,147 69,147 C 71,147 72,138 75,122 C 77,110 79,102 80,97 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Right hanging arm starting at the new shoulder position */}
              <path d="M 125,97 C 131,110 135,124 136,138 C 137,145 133,147 131,147 C 129,147 128,138 125,122 C 123,110 121,102 120,97 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Left-side torso light shadow adjusted for shoulders */}
              <path d="M 91,92 Q 81,93 75,97 Q 78,112 81,125 Q 92,143 100,143 Q 88,143 81,125 Q 78,112 75,97 Q 81,93 91,92 Z" fill="#E8D7D2" opacity="0.45" />
              {/* Gentle clavicle line detail */}
              <path d="M 90,98 Q 100,101 110,98" stroke="#D8C5C0" strokeWidth="0.8" fill="none" opacity="0.7" />
            </g>
          ) : (
            <>
              <image 
                href="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_34_fb1ovc"
                x="0"
                y="0"
                width="200"
                height="250"
                referrerPolicy="no-referrer"
                style={{ filter: getSkinFilter() }}
              />

              {/* Torso anatomical variations */}
              {torsoType === 'athletic' && (
                <g opacity="0.32" id="athletic-tone-lines">
                  {/* Muscle contours over the high-fidelity image */}
                  <path d="M 85,110 Q 100,114 115,110" fill="none" stroke="#E0959A" strokeWidth="1" strokeLinecap="round" />
                  <path d="M 96,122 L 104,122" fill="none" stroke="#E0959A" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M 98,132 L 102,132" fill="none" stroke="#E0959A" strokeWidth="1" strokeLinecap="round" />
                </g>
              )}

              {torsoType === 'sunkissed' && (
                <g opacity="0.25" id="sunkissed-overtone">
                  {/* Golden summer sunbath highlights */}
                  <path d="M 78,102 Q 100,110 122,102 L 120,132 Q 100,138 80,132 Z" fill="#FFEAA7" className="mix-blend-overlay" />
                </g>
              )}
            </>
          )}
        </g>

        {/* ================= LAYER 2.8: BACK HAIR (UNDER HEAD) ================= */}
        {equippedWig && (
          <g id={`body-wig-back-${idSuffix}`}>
            {equippedWig === 'wig_sunset_braids' && (
              <g id={`sunset-braids-back-${idSuffix}`}>
                <path d="M 78,54 L 78,100 C 78,104 80,104 80,100 Z" fill={`url(#sunsetBraidsBackGrad-${idSuffix})`} stroke="#803300" strokeWidth="1" />
                <path d="M 122,54 L 122,100 C 122,104 120,104 120,100 Z" fill={`url(#sunsetBraidsBackGrad-${idSuffix})`} stroke="#803300" strokeWidth="1" />
                <circle cx="79" cy="100" r="2.5" fill="#F7B2B7" />
                <circle cx="121" cy="100" r="2.5" fill="#F7B2B7" />
              </g>
            )}
            {equippedWig === 'wig_beachy_dawn_wavy' && (
              <path d="M 78,48 L 78,128 C 82,130 92,126 100,126 C 108,126 118,130 122,128 L 122,48 Z" fill={`url(#beachyWavesBackGrad-${idSuffix})`} opacity="0.9" />
            )}
            {equippedWig === 'wig_starry_night_midnight' && (
              <g id={`starry-night-midnight-back-${idSuffix}`}>
                <circle cx="78" cy="27" r="10" fill={`url(#starryMidnightGrad-${idSuffix})`} stroke="#080d12" strokeWidth="1.2" />
                <circle cx="122" cy="27" r="10" fill={`url(#starryMidnightGrad-${idSuffix})`} stroke="#080d12" strokeWidth="1.2" />
                <path d="M 78,22 Q 78,14 74,16 Z" stroke="#f1c40f" strokeWidth="1.2" />
                <polygon points="78,21 80,24 83,24 81,26 82,29 78,27 74,29 75,26 73,24 76,24" fill="#f1c40f" />
                <polygon points="122,21 124,24 127,24 125,26 126,29 122,27 118,29 119,26 117,24 120,24" fill="#f1c40f" />
                <path d="M 78,48 L 78,112 L 122,112 L 122,48 Z" fill={`url(#starryMidnightBackGrad-${idSuffix})`} />
              </g>
            )}
            {equippedWig === 'wig_silver_flowing' && (
              <path d="M 78,46 L 78,138 Q 100,140 122,138 L 122,46 Z" fill={`url(#silverFlowingBackGrad-${idSuffix})`} opacity="0.9" />
            )}
          </g>
        )}

        {/* ================= LAYER 3: HEAD AND FACE SLICE ================= */}
        {/* Render the user's authentic head transparent slice: image_31_tsrbul */}
        <g id="body-head">
          {isMannequin ? (
            <g id="mannequin-head-base">
              {/* Elegant realistic human head/face (faceless neutral, bald shape) */}
              {/* Ears */}
              <ellipse cx="79" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              <ellipse cx="121" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Sleek neck extended down to top of the torso shoulders (y=92) */}
              <path d="M 93,72 C 93,82 93,92 91,92 L 109,92 C 107,92 107,82 107,72 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Balanced head shape covering crown to jawline */}
              <path d="M 82,50 C 82,34 118,34 118,50 C 118,63 110,72 100,74 C 90,72 82,63 82,50 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
              {/* Soft dimensional shadow */}
              <path d="M 82,50 C 82,63 90,72 100,74 C 94,71 90,62 90,50 C 90,38 94,33 100,34 C 88,34 82,38 82,50 Z" fill="#E8D7D2" opacity="0.4" />

              {/* BEAUTIFUL HIGH-FIDELITY ANIME EYE SYSTEM */}
              {/* Confident, gentle double-fold eyelids */}
              <path d="M 80,48 Q 87,46 94,49" fill="none" stroke="#8C6A62" strokeWidth="0.8" opacity="0.75" />
              <path d="M 106,48 Q 113,46 120,49" fill="none" stroke="#8C6A62" strokeWidth="0.8" opacity="0.75" />

              {/* Shy brows */}
              <path d="M 79,44 Q 86.5,41 93,44" fill="none" stroke="#5C4540" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 107,44 Q 113.5,41 121,44" fill="none" stroke="#5C4540" strokeWidth="1.4" strokeLinecap="round" />
              
              {/* Sclera / Eye White Base with slight soft top shadow */}
              <ellipse cx="87" cy="54" rx="5" ry="6.5" fill="#FFFFFF" stroke="#4A3732" strokeWidth="0.5" />
              <ellipse cx="113" cy="54" rx="5" ry="6.5" fill="#FFFFFF" stroke="#4A3732" strokeWidth="0.5" />
              {/* Eye shade overlay for deep anime looking shadow */}
              <path d="M 82,51 Q 87,55 92,51 A 5 6.5 0 0 1 82,51" fill="#c3d5e0" opacity="0.25" />
              <path d="M 108,51 Q 113,55 118,51 A 5 6.5 0 0 1 108,51" fill="#c3d5e0" opacity="0.25" />

              {/* Tonal round irises with rich master gradients */}
              <ellipse cx="87" cy="54" rx="4.8" ry="6.2" fill={`url(#eyeIrisLeftGrad-${idSuffix})`} stroke="#4A3732" strokeWidth="0.6" />
              <ellipse cx="113" cy="54" rx="4.8" ry="6.2" fill={`url(#eyeIrisRightGrad-${idSuffix})`} stroke="#4A3732" strokeWidth="0.6" />
              
              {/* Dark glossy anime pupil core */}
              <ellipse cx="87" cy="54.5" rx="2.5" ry="3.4" fill="#1e0505" />
              <ellipse cx="113" cy="54.5" rx="2.5" ry="3.4" fill="#1e0505" />
              
              {/* Adorable multi-tiered sparkle & crescent reflection highlights */}
              {/* Left Eye Sparkles */}
              <circle cx="85.2" cy="51.5" r="1.6" fill="#FFFFFF" />
              <circle cx="88.8" cy="56.8" r="0.8" fill="#FFFFFF" />
              <circle cx="89.2" cy="53.5" r="0.5" fill="#FFFFFF" opacity="0.8" />
              <path d="M 84.5,56.5 Q 86,58 87.5,57.5" fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.6" />

              {/* Right Eye Sparkles */}
              <circle cx="111.2" cy="51.5" r="1.6" fill="#FFFFFF" />
              <circle cx="114.8" cy="56.8" r="0.8" fill="#FFFFFF" />
              <circle cx="115.2" cy="53.5" r="0.5" fill="#FFFFFF" opacity="0.8" />
              <path d="M 110.5,56.5 Q 112,58 113.5,57.5" fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.6" />

              {/* Top Thick Eyelash curves */}
              <path d="M 81,52 Q 87,46.5 93,52" fill="none" stroke="#3D2925" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 107,52 Q 113,46.5 119,52" fill="none" stroke="#3D2925" strokeWidth="2.8" strokeLinecap="round" />
              
              {/* Secondary delicate eyelash wings */}
              <path d="M 92,51 L 94.5,49.5" fill="none" stroke="#3D2925" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 108,51 L 105.5,49.5" fill="none" stroke="#3D2925" strokeWidth="1.2" strokeLinecap="round" />

              {/* Soft sweet pink blush under eyes with beautiful hand-drawn hatch marks */}
              <ellipse cx="80" cy="62" rx="5" ry="2" fill="#FF8484" opacity="0.4" />
              <ellipse cx="120" cy="62" rx="5" ry="2" fill="#FF8484" opacity="0.4" />
              <g opacity="0.65">
                <path d="M 77,61 L 79,63 M 80,61 L 82,63 M 83,61 L 85,63" stroke="#ff6b6b" strokeWidth="0.75" strokeLinecap="round" />
                <path d="M 117,61 L 119,63 M 120,61 L 122,63 M 123,61 L 125,63" stroke="#ff6b6b" strokeWidth="0.75" strokeLinecap="round" />
              </g>

              {/* Little cute button nose */}
              <circle cx="100" cy="59.5" r="0.75" fill="#CBB6AE" />

              {/* Tiny happy smiling mouth with tongue accent */}
              <path d="M 97.5,64.2 Q 100,67 102.5,64.2" fill="none" stroke="#7A4E45" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 98,64.5 Q 100,67.5 102,64.5" fill="#fca5a5" opacity="0.6" />
            </g>
          ) : (
            <>
              <image 
                href="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_31_tsrbul"
                x="0"
                y="0"
                width="200"
                height="250"
                referrerPolicy="no-referrer"
                style={{ 
                  filter: `${getSkinFilter()} ${getHairFilter() !== 'none' ? getHairFilter() : ''}`
                }}
              />

              {/* Interactive expression / cosmetics overlays resting perfectly over the custom image coord spaces */}
              {(() => {
                if (headType === 'wink') {
                  return (
                    <g id="blushing-wink-overlay">
                      {/* Left Playful closed/winking eye eyelid overlay */}
                      <path d="M 80,55 Q 87,48 94,55" fill="none" stroke="#222222" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M 81,56 Q 87,51 93,56" fill="none" stroke="#F7B2B7" strokeWidth="1" />
                      
                      {/* Floating sparkly star bursts */}
                      <path d="M 72,42 L 74,45 L 77,46 L 74,47 L 72,50 L 70,47 L 67,46 L 70,45 Z" fill="#FFEAA7" className="animate-ping" />
                      <path d="M 72,42 L 74,45 L 77,46 L 74,47 L 72,50 L 70,47 L 67,46 L 70,45 Z" fill="#FFEAA7" />
                    </g>
                  );
                } else if (headType === 'cool') {
                  return (
                    <g id="glowing-radiant-highlights">
                      {/* Confident anime high-definition eyebrows */}
                      <path d="M 78,44 L 92,46" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
                      <path d="M 122,44 L 108,46" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
                      {/* Small gold sparkle forehead seal */}
                      <polygon points="100,34 102,38 106,40 102,42 100,46 98,42 94,40 98,38" fill="#FFEAA7" />
                    </g>
                  );
                } else {
                  // Cute soft default indicators
                  return (
                    <g id="cute-blush-overlay">
                      {/* Shy sweet peach blush oval cheeks */}
                      <ellipse cx="80" cy="62" rx="4.5" ry="2" fill="#FF8A8A" opacity="0.45" />
                      <ellipse cx="120" cy="62" rx="4.5" ry="2" fill="#FF8A8A" opacity="0.45" />
                    </g>
                  );
                }
              })()}

              {/* Adorable delicate blushing cheeks for everyone */}
              <ellipse cx="82" cy="64" rx="4" ry="1.8" fill="#F7B2B7" opacity="0.35" />
              <ellipse cx="118" cy="64" rx="4" ry="1.8" fill="#F7B2B7" opacity="0.35" />
            </>
          )}
        </g>

        {/* ================= LAYER 3.5: EQUIPPED CUSTOM WIG ================= */}
        {equippedWig && (
          <g id={`body-wig-front-${idSuffix}`} filter={`url(#depthShadow-${idSuffix})`}>
            {equippedWig === 'wig_sunset_braids' && (
              <g id={`sunset-braids-${idSuffix}`}>
                <path d="M 79,48 C 76,28 124,28 121,48 C 115,48 108,44 100,47 C 92,44 85,48 79,48 Z" fill={`url(#sunsetBraidsGrad-${idSuffix})`} stroke="#b84e03" strokeWidth="1" />
                <path d="M 80,48 Q 95,50 100,55 Q 105,50 120,48 Q 100,58 80,48" fill="#ffcf8a" stroke="#ca6218" strokeWidth="0.8" />
                <path d="M 88,38 Q 100,41 112,38" fill="none" stroke="#ffd89b" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              </g>
            )}
            {equippedWig === 'wig_beachy_dawn_wavy' && (
              <g id={`beachy-dawn-wavy-${idSuffix}`}>
                <path d="M 78,56 C 72,78 74,106 81,118 C 84,118 84,100 81,78 Z" fill={`url(#beachyWavesGrad-${idSuffix})`} stroke="#b5636a" strokeWidth="0.8" />
                <path d="M 122,56 C 128,78 126,106 119,118 C 116,118 116,100 119,78 Z" fill={`url(#beachyWavesGrad-${idSuffix})`} stroke="#b5636a" strokeWidth="0.8" />
                <path d="M 80,48 C 75,26 125,26 120,48 C 116,47 110,43 100,46 C 90,43 84,47 80,48 Z" fill={`url(#beachyWavesGrad-${idSuffix})`} stroke="#b5636a" strokeWidth="1" />
                <path d="M 81,48 Q 100,52 119,48 Q 105,58 92,53 Q 84,54 81,48" fill={`url(#beachyWavesGrad-${idSuffix})`} />
              </g>
            )}
            {equippedWig === 'wig_starry_night_midnight' && (
              <g id={`starry-night-midnight-${idSuffix}`}>
                <path d="M 80,48 C 75,28 125,28 120,48 C 114,48 108,44 100,46 C 92,44 86,48 80,48 Z" fill={`url(#starryMidnightGrad-${idSuffix})`} stroke="#0f171e" strokeWidth="1" />
                <path d="M 80,48 Q 90,46 100,52 Q 110,46 120,48 Q 100,56 80,48" fill={`url(#starryMidnightGrad-${idSuffix})`} />
                <circle cx="86" cy="38" r="1.2" fill="#fff" opacity="0.9" />
                <circle cx="114" cy="38" r="1.2" fill="#fff" opacity="0.9" />
                <circle cx="100" cy="33" r="1" fill="#fff" opacity="0.9" />
                <path d="M 88,34 Q 100,37 114,34" fill="none" stroke="#6eb3e6" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
              </g>
            )}
            {equippedWig === 'wig_silver_flowing' && (
              <g id={`silver-flowing-${idSuffix}`}>
                <path d="M 80,48 C 75,26 125,26 120,48 C 114,47 108,42 100,45 C 92,42 86,47 80,48 Z" fill={`url(#silverFlowingGrad-${idSuffix})`} stroke="#95a5a6" strokeWidth="1.2" />
                <path d="M 79,48 C 74,70 76,110 84,124 L 88,122 C 82,106 81,72 82,48 Z" fill={`url(#silverFlowingGrad-${idSuffix})`} />
                <path d="M 121,48 C 126,70 124,110 116,124 L 112,122 C 118,106 119,72 118,48 Z" fill={`url(#silverFlowingGrad-${idSuffix})`} />
                <path d="M 80,47 Q 100,50 120,47 L 111,54 L 100,49 L 89,54 Z" fill={`url(#silverFlowingGrad-${idSuffix})`} stroke="#95a5a6" strokeWidth="0.5" />
                <path d="M 86,34 Q 100,37 114,34" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <path d="M 79,64 Q 77,88 81,102" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
              </g>
            )}
          </g>
        )}

        {/* ================= LAYER 5: BOTTOM APPAREL DRESS UP ================= */}
        <g id="bottom-clothing" filter={`url(#depthShadow-${idSuffix})`}>
          {(() => {
            const bottom = equippedBottom?.toLowerCase() || '';
            const isCustom = bottom !== '' && !bottom.includes('none') && !bottom.includes('unclothed') && !bottom.includes('base');

            // If the user wants to REMOVE the clothes, or has nothing custom equipped, we don't display default clothes!
            if (!isCustom) {
              return null; 
            }

            // Draw Custom Bottom Item overlay coordinates mapped precisely to legs layout
            if (bottom.includes('denim_shorts') || bottom.includes('high_shorts') || bottom.includes('cargo') || bottom.includes('crochet_shorts')) {
              const fillVal = bottom.includes('crochet_shorts') ? '#FFFDF9' : `url(#denimShortsGrad-${idSuffix})`;
              const strokeVal = bottom.includes('crochet_shorts') ? '#E4D5C5' : '#1d2a3c';
              return (
                <g>
                  <path 
                    d="M 75,134 L 125,134 Q 128,148 127,160 L 104,160 Q 100,152 96,160 L 73,160 Q 72,148 75,134 Z" 
                    fill={fillVal} 
                    stroke={strokeVal} 
                    strokeWidth="1.2" 
                  />
                  {/* Premium gold contrast stitching */}
                  {!bottom.includes('crochet_shorts') && (
                    <>
                      <path d="M 78,136 Q 100,140 122,136" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.8" />
                      <path d="M 81,137 Q 85,147 91,144 M 119,137 Q 115,147 109,144" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.8" />
                      <path d="M 100,137 L 100,152" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.6" />
                      {/* Rugged frayed pockets details */}
                      <path d="M 75,159 L 79,159 M 84,159 L 88,159 M 112,159 L 116,159 M 121,155 L 124,157" stroke="#ffffff" strokeWidth="1" opacity="0.75" />
                    </>
                  )}
                  {/* Crochet open knit floral lace overlay at bottom */}
                  {bottom.includes('crochet_shorts') && (
                    <g opacity="0.8">
                      <path d="M 73,158 Q 78,161 83,158 Q 88,161 93,158 M 107,158 Q 112,161 117,158 Q 122,161 127,158" fill="none" stroke="#E4D5C5" strokeWidth="1" />
                      <circle cx="78" cy="158" r="1.2" fill="#E4D5C5" />
                      <circle cx="88" cy="158" r="1.2" fill="#E4D5C5" />
                      <circle cx="112" cy="158" r="1.2" fill="#E4D5C5" />
                      <circle cx="122" cy="158" r="1.2" fill="#E4D5C5" />
                    </g>
                  )}
                </g>
              );
            } else if (bottom.includes('skirt') || bottom.includes('tennis') || bottom.includes('sarong')) {
              const isSarong = bottom.includes('sarong') || bottom.includes('pareo');
              const fillVal = isSarong ? `url(#coralBikiniGrad-${idSuffix})` : `url(#tennisSkirtGrad-${idSuffix})`;
              const strokeVal = isSarong ? '#ee5253' : '#F7B2B7';
              return (
                <g>
                  <path 
                    d="M 75,133 L 125,133 Q 135,152 140,179 Q 100,189 60,179 Q 65,152 75,133 Z" 
                    fill={fillVal} 
                    stroke={strokeVal} 
                    strokeWidth="1.2" 
                  />
                  {/* Detailed structural pleats with 3D shadow depths */}
                  {!isSarong ? (
                    <>
                      <path d="M 85,133 Q 79,165 70,176" fill="none" stroke="#f29eae" strokeWidth="1.2" />
                      <path d="M 91,133 Q 88,167 82,178" fill="none" stroke="#f29eae" strokeWidth="1" />
                      <path d="M 100,133 L 100,181" fill="none" stroke="#f29eae" strokeWidth="1.2" />
                      <path d="M 109,133 Q 112,167 118,178" fill="none" stroke="#f29eae" strokeWidth="1" />
                      <path d="M 115,133 Q 121,165 130,176" fill="none" stroke="#f29eae" strokeWidth="1.2" />
                      {/* Ribbon bow decoration */}
                      <path d="M 82,136 Q 84,131 87,136 Q 89,141 85,144 Q 81,141 82,136 Z" fill="#F7B2B7" />
                    </>
                  ) : (
                    // Sarong ties and wave patterns
                    <g>
                      <path d="M 125,133 Q 131,130 128,140 Q 124,142 121,136" fill="#ee5253" />
                      <circle cx="127" cy="133" r="3" fill="#FFEAA7" />
                      {/* Wave silhouettes on sarong coverup */}
                      <path d="M 70,150 Q 75,145 80,150 Q 85,155 90,150 Q 95,145 100,150" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.45" />
                      <path d="M 105,155 Q 110,150 115,155 Q 120,160 125,155" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.45" />
                    </g>
                  )}
                </g>
              );
            } else if (bottom.includes('bikini') || bottom.includes('frilled_bloomers')) {
              const bgFill = bottom.includes('bloomers') ? '#FFF' : `url(#coralBikiniGrad-${idSuffix})`;
              const strokeColor = bottom.includes('bloomers') ? '#F7B2B7' : '#d22d35';
              return (
                <g>
                  <path 
                    d="M 75,134 Q 100,145 125,134 Q 126,137 116,156 Q 100,164 84,156 Q 74,137 75,134 Z" 
                    fill={bgFill} 
                    stroke={strokeColor} 
                    strokeWidth="1.2" 
                  />
                  {/* Draw straps for cute swim details */}
                  <path d="M 75,134 Q 69,130 67,135" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 125,134 Q 131,130 133,135" fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
                  {/* Ruffle flouncing on bloomers */}
                  {bottom.includes('bloomers') && (
                    <path d="M 75,134 Q 85,137 95,134 Q 105,137 115,134 Q 125,134 125,136 Q 115,139 100,137 Q 85,139 75,136 Z" fill="#FFEAE9" />
                  )}
                </g>
              );
            } else if (bottom.includes('pants') || bottom.includes('jogger') || bottom.includes('linen') || bottom.includes('capri')) {
              const isLinen = bottom.includes('linen');
              const fillVal = isLinen ? '#ECEFF1' : '#34D399';
              const strokeVal = isLinen ? '#B0BEC5' : '#059669';
              return (
                <g>
                  {/* Beautiful linen/jogger draping contours */}
                  <path 
                    d="M 75,134 L 125,134 Q 128,175 124,224 L 108,224 L 102,158 L 98,158 L 92,224 L 76,224 Q 72,175 75,134 Z" 
                    fill={fillVal} 
                    stroke={strokeVal} 
                    strokeWidth="1.2" 
                  />
                  {/* Wrinkling/draping line details at joints and pockets */}
                  <path d="M 80,140 Q 84,142 88,138 M 120,140 Q 116,142 112,138" fill="none" stroke={strokeVal} strokeWidth="0.8" opacity="0.6" />
                  <path d="M 78,175 Q 84,178 86,173" fill="none" stroke={strokeVal} strokeWidth="0.8" opacity="0.6" />
                  <path d="M 122,175 Q 116,178 114,173" fill="none" stroke={strokeVal} strokeWidth="0.8" opacity="0.6" />
                  <path d="M 82,210 H 90 M 110,210 H 118" fill="none" stroke={strokeVal} strokeWidth="0.8" opacity="0.5" />
                </g>
              );
            }
            return null;
          })()}
        </g>

        {/* ================= LAYER 6: TOP APPAREL DRESS UP ================= */}
        <g id="top-clothing" filter={`url(#depthShadow-${idSuffix})`}>
          {(() => {
            const top = equippedTop?.toLowerCase() || '';
            const isCustom = top !== '' && !top.includes('none') && !top.includes('unclothed') && !top.includes('base');

            // If the user wants to REMOVE the clothes, or has nothing custom equipped, we don't display default clothes!
            if (!isCustom) {
              return null; 
            }

            // Draw Custom top items matching the torso anatomy with custom inward side curves and proper shoulders
            if (top.includes('cropped_tank')) {
              return (
                <g>
                  {/* Fitted Tank top shape with beautiful premium pink gradient - curved inward from the sides */}
                  <path 
                    d="M 75,94 Q 100,100 125,94 Q 116,110 121,126 Q 100,131 79,126 Q 84,110 75,94 Z" 
                    fill={`url(#croppedTankGrad-${idSuffix})`} 
                    stroke="#ff5e7e" 
                    strokeWidth="1.2" 
                  />
                  {/* Sporty straps going up to shoulder slope */}
                  <path d="M 83,94 L 86,93" stroke={`url(#croppedTankGrad-${idSuffix})`} strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M 117,94 L 114,93" stroke={`url(#croppedTankGrad-${idSuffix})`} strokeWidth="2.8" strokeLinecap="round" />

                  {/* Contrast White bindings for that athletic style */}
                  <path d="M 83,94 Q 100,94 117,94" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M 75,94 C 81,102 85,96 86,93" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M 125,94 C 119,102 115,96 114,93" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M 79,126 Q 100,131 121,126" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

                  {/* Ribbed lines extending to inward curve */}
                  <g stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" opacity="0.6">
                    <line x1="88" y1="100" x2="88" y2="122" />
                    <line x1="94" y1="101" x2="94" y2="125" />
                    <line x1="100" y1="102" x2="100" y2="126" />
                    <line x1="106" y1="101" x2="106" y2="125" />
                    <line x1="112" y1="100" x2="112" y2="122" />
                  </g>
                </g>
              );
            } else if (top.includes('bikini') || top.includes('tube')) {
              return (
                <g>
                  {/* Fitted Tank/Cup shape with hot coral gradient - curved inward from the sides */}
                  <path 
                    d="M 75,94 Q 100,100 125,94 Q 116,110 121,126 Q 100,131 79,126 Q 84,110 75,94 Z" 
                    fill={`url(#coralBikiniGrad-${idSuffix})`} 
                    stroke="#ee5253" 
                    strokeWidth="1.2" 
                  />
                  {!top.includes('tube') && (
                    <g>
                      {/* Left shoulder strap */}
                      <path d="M 83,94 L 86,93" stroke={`url(#coralBikiniGrad-${idSuffix})`} strokeWidth="2.5" strokeLinecap="round" />
                      {/* Right shoulder strap */}
                      <path d="M 117,94 L 114,93" stroke={`url(#coralBikiniGrad-${idSuffix})`} strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                  )}
                  {/* Sweet contrast white piping and ribbon in the center */}
                  <path d="M 79,126 Q 100,131 121,126" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.75" />
                  <circle cx="100" cy="113" r="2.5" fill="#FFEAA7" />
                  <path d="M 100,113 Q 95,119 98,122 M 100,113 Q 105,119 102,122" fill="none" stroke="#FFEAA7" strokeWidth="1" />
                </g>
              );
            } else if (top.includes('shoulder_blouse') || top.includes('off_shoulder')) {
              // Off-shoulder blouse, aligned below shoulders (y=97) with off-shoulder elegance!
              return (
                <g>
                  {/* Main blouse body sitting lower at y=97 with luxurious pink chiffon gradient - curved inward from the sides */}
                  <path 
                    d="M 75,97 Q 100,102 125,97 Q 117,114 122,136 Q 100,138 78,136 Q 83,114 75,97 Z" 
                    fill={`url(#blouseGrad-${idSuffix})`} 
                    stroke="#ff758c" 
                    strokeWidth="1.2" 
                  />
                  {/* Flounced sleeves/ruffles sitting on the arms but below shoulder line */}
                  {/* Left off-shoulder flounce */}
                  <path d="M 75,97 C 68,97 62,104 60,112 C 65,114 71,106 75,103 Z" fill={`url(#blouseGrad-${idSuffix})`} stroke="#ff758c" strokeWidth="1" />
                  {/* Right off-shoulder flounce */}
                  <path d="M 125,97 C 132,97 138,104 140,112 C 135,114 129,106 125,103 Z" fill={`url(#blouseGrad-${idSuffix})`} stroke="#ff758c" strokeWidth="1" />
                  {/* Elegant central drawstring / chest bow detail */}
                  <path d="M 98,104 L 102,104" stroke="#ff758c" strokeWidth="1.5" />
                  <circle cx="100" cy="104" r="2.5" fill="#FFEAA7" />
                  <path d="M 100,104 Q 96,111 97,114 M 100,104 Q 104,111 103,114" fill="none" stroke="#ff758c" strokeWidth="1" />
                  {/* Gentle flounce/ruffle shading lines on top edge */}
                  <path d="M 75,97 Q 100,101 125,97" fill="none" stroke="#ff758c" strokeWidth="1.2" strokeDasharray="3,2" />
                  <path d="M 85,105 Q 100,110 115,105" fill="none" stroke="#ffccd5" strokeWidth="1.5" opacity="0.6" />
                  {/* Beautiful flowing hem accent line following the new curve */}
                  <path d="M 79,134 Q 100,136 121,134" fill="none" stroke="#ffccd5" strokeWidth="1.5" opacity="0.6" />
                </g>
              );
            } else if (top.includes('hoodie') || top.includes('jacket') || top.includes('sweater')) {
              return (
                <g>
                   {/* Cozily layered hoodie block in gorgeous warm earthy peach gradient - curved inward from the sides */}
                  <path 
                    d="M 71,80 Q 100,84 129,80 Q 120,108 125,138 Q 100,140 75,138 Q 80,108 71,80 Z" 
                    fill={`url(#cozyHoodieGrad-${idSuffix})`} 
                    stroke="#a75b42" 
                    strokeWidth="1.5" 
                  />
                  {/* Sleeves matching the body lines */}
                  <path d="M 71,80 Q 58,100 51,132 L 62,138 Q 67,102 71,82 Z" fill={`url(#cozyHoodieGrad-${idSuffix})`} stroke="#a75b42" strokeWidth="1" />
                  <path d="M 129,80 Q 142,100 149,132 L 138,138 Q 133,102 129,82 Z" fill={`url(#cozyHoodieGrad-${idSuffix})`} stroke="#a75b42" strokeWidth="1" />
                  {/* Draw strings with metallic golden aglets */}
                  <path d="M 94,86 L 94,108" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 106,86 L 106,108" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="93" y="106" width="2" height="3" fill="#FFEAA7" rx="0.5" />
                  <rect x="105" y="106" width="2" height="3" fill="#FFEAA7" rx="0.5" />
                  {/* Cozy front kangaroo pocket matching the curved bottom */}
                  <path d="M 83,118 L 117,118 L 114,136 Q 100,139 86,136 Z" fill="rgba(255,255,255,0.12)" stroke="#a75b42" strokeWidth="0.8" />
                </g>
              );
            } else {
              // Hawaiian tropical resort shirt - beautifully premium with tropical leaf silhouette print inside the gradient - curved inward from the sides
              return (
                <g>
                  <path 
                    d="M 73,82 L 127,82 Q 119,110 124,140 Q 100,142 76,140 Q 81,110 73,82 Z" 
                    fill={`url(#hawaiianShirtGrad-${idSuffix})`} 
                    stroke="#c07d2f" 
                    strokeWidth="1.2" 
                  />
                  {/* Left sleeve split */}
                  <path d="M 73,82 L 61,96 L 70,100 Z" fill={`url(#hawaiianShirtGrad-${idSuffix})`} stroke="#c07d2f" strokeWidth="1" />
                  {/* Right sleeve split */}
                  <path d="M 127,82 L 139,96 L 130,100 Z" fill={`url(#hawaiianShirtGrad-${idSuffix})`} stroke="#c07d2f" strokeWidth="1" />
                  {/* Beautiful Palm leaf flower configurations printed on the fabric */}
                  {/* Palm Silhouette Left */}
                  <path d="M 80,95 Q 84,93 88,96 Q 81,99 80,95 M 82,93 Q 86,91 85,96 M 78,97 Q 82,102 85,96" fill="#ca8026" opacity="0.45" />
                  {/* Palm Silhouette Right */}
                  <path d="M 116,110 Q 120,108 124,111 Q 117,114 116,110 M 118,108 Q 122,106 121,111 M 114,112 Q 118,117 121,111" fill="#ca8026" opacity="0.45" />
                  <path d="M 88,114 Q 92,112 96,115 Q 89,118 88,114" fill="#ca8026" opacity="0.45" />
                  {/* V-neck collar pattern */}
                  <path d="M 93,82 L 100,92 L 107,82" fill="none" stroke="#a46820" strokeWidth="1.8" />
                  {/* Column buttons styled lower for flared drape */}
                  <circle cx="100" cy="102" r="1.5" fill="#5c3a11" />
                  <circle cx="100" cy="118" r="1.5" fill="#5c3a11" />
                  <circle cx="100" cy="132" r="1.5" fill="#5c3a11" />
                </g>
              );
            }
          })()}
        </g>

        {/* ================= LAYER 7: ACCESSORIES AND HEADWEAR ================= */}
        {equippedAccessories && (
          <g id="custom-accessories" filter={`url(#depthShadow-${idSuffix})`}>
            {equippedAccessories.includes('starfish') && (
              <g>
                <path 
                  d="M 118,36 L 125,43 L 122,52 L 114,48 L 107,52 L 109,43 Z" 
                  fill="#FFFbe0" 
                  stroke="#F2994A" 
                  strokeWidth="1.2" 
                />
                {/* 3D coral bumps and highlights */}
                <circle cx="118.5" cy="44.5" r="1" fill="#F2994A" />
                <circle cx="114" cy="47" r="1" fill="#F2994A" />
                <circle cx="122.5" cy="46.5" r="1.1" fill="#F2994A" />
                <circle cx="110" cy="49" r="0.8" fill="#F2994A" />
                <circle cx="118" cy="38" r="0.9" fill="#FFFFFF" opacity="0.8" />
              </g>
            )}
            {equippedAccessories.includes('flower_crown') && (
              <g>
                <ellipse cx="100" cy="36" rx="28" ry="6" fill="none" stroke="#52c49c" strokeWidth="2.5" />
                {/* Layered detailed flowers with glowing hearts */}
                {/* Flower 1 */}
                <circle cx="82" cy="35" r="4.5" fill="#FFFbe0" stroke="#f2ca35" strokeWidth="0.5" />
                <circle cx="82" cy="35" r="1.8" fill="#F2994A" />
                {/* Flower 2 */}
                <circle cx="91" cy="33" r="5.2" fill="#F7B2B7" stroke="#e07a82" strokeWidth="0.5" />
                <circle cx="91" cy="33" r="2.2" fill="#fff" />
                {/* Flower 3 */}
                <circle cx="100" cy="32" r="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
                <circle cx="100" cy="32" r="2" fill="#fcd34d" />
                {/* Flower 4 */}
                <circle cx="109" cy="33" r="5.2" fill="#F7B2B7" stroke="#e07a82" strokeWidth="0.5" />
                <circle cx="109" cy="33" r="2.2" fill="#fff" />
                {/* Flower 5 */}
                <circle cx="118" cy="35" r="4.5" fill="#FFFbe0" stroke="#f2ca35" strokeWidth="0.5" />
                <circle cx="118" cy="35" r="1.8" fill="#F2994A" />
              </g>
            )}
            {equippedAccessories.includes('straw_hat') && (
              <g>
                {/* Straw Hat base structure & stylish striped peach dangling ribbon */}
                <ellipse cx="100" cy="32" rx="44" ry="7.5" fill="#e4c491" stroke="#a4814c" strokeWidth="1.2" />
                <path d="M 76,31 C 76,8 124,8 124,31 Z" fill="#e4c491" stroke="#a4814c" strokeWidth="1" />
                <path d="M 77,28 Q 100,31 123,28" fill="none" stroke="#ff7b8b" strokeWidth="2.8" />
                {/* Ribbon details and flowing tail bow ties */}
                <path d="M 119,30 Q 126,34 122,48" fill="none" stroke="#ff7b8b" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 121,29 Q 131,31 127,45" fill="none" stroke="#ff7b8b" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            )}
            {equippedAccessories.includes('sunglasses') && (
              <g>
                {/* Cool stylish high-contrast sunglasses with gorgeous lens reflection streaks */}
                <ellipse cx="85" cy="54" rx="10.5" ry="8" fill="#1e1518" stroke="#ff9f43" strokeWidth="1.8" />
                <ellipse cx="85" cy="54" rx="9" ry="6.5" fill="#403035" />
                {/* Lens Reflections */}
                <path d="M 78,50 L 91,56" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
                <circle cx="82" cy="51" r="1.5" fill="#FFFFFF" opacity="0.8" />

                <ellipse cx="115" cy="54" rx="10.5" ry="8" fill="#1e1518" stroke="#ff9f43" strokeWidth="1.8" />
                <ellipse cx="115" cy="54" rx="9" ry="6.5" fill="#403035" />
                {/* Lens Reflections */}
                <path d="M 108,50 L 121,56" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
                <circle cx="112" cy="51" r="1.5" fill="#FFFFFF" opacity="0.8" />
                
                <path d="M 95.5,53.5 Q 100,50.5 104.5,53.5" fill="none" stroke="#ff9f43" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            )}
            {(equippedAccessories.includes('necklace') || equippedAccessories.includes('choker')) && (
              <g>
                {/* Fits neck precisely at y=80 with drop shell dynamic shadow */}
                <ellipse cx="100" cy="80" rx="11" ry="3.2" fill="none" stroke="#ffd2d7" strokeWidth="1.8" />
                <path d="M 95,81.5 Q 100,85 105,81.5" fill="none" stroke="#ffd2d7" strokeWidth="1" />
                {/* Aquamarine seashell glowing pendant */}
                <path d="M 98,82.5 L 100,86 L 102,82.5 Z" fill="#81ecec" stroke="#00cec9" strokeWidth="0.5" />
                <circle cx="100" cy="83.2" r="1.5" fill="#ffffff" opacity="0.9" />
              </g>
            )}
            {(equippedAccessories.includes('crossbody_bag') || equippedAccessories.includes('acc_crossbody_bag')) && (
              <g>
                <path d="M 72,94 L 122,136" fill="none" stroke="#8a5a36" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
                <rect x="110" y="124" width="22" height="17" rx="3.5" fill="#D4A373" stroke="#8a5a36" strokeWidth="1" />
                <circle cx="121" cy="132.5" r="2.2" fill="#FFFFFF" />
              </g>
            )}
            {(equippedAccessories.includes('tote') || equippedAccessories.includes('crochet_tote')) && (
              <g>
                <path d="M 112,126 Q 120,110 128,126" fill="none" stroke="#E6C280" strokeWidth="2" strokeLinecap="round" />
                <rect x="108" y="126" width="24" height="18" rx="2" fill="#FFF5F8" stroke="#E6C280" strokeWidth="1" />
                <path d="M 112,126 L 112,144 M 118,126 L 118,144 M 124,126 L 124,144 M 130,126 L 130,144" stroke="#CDA050" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.6" />
              </g>
            )}
            {(equippedAccessories.includes('keychain_charm') || equippedAccessories.includes('acc_keychain_charm')) && (
              <g>
                <line x1="122" y1="126" x2="122" y2="134" stroke="#94A3B8" strokeWidth="1.2" />
                <circle cx="122" cy="126" r="2.2" fill="none" stroke="#94A3B8" strokeWidth="1" />
                <path d="M 122,134 C 120,136 120,141 122,145 C 124,141 124,136 122,134 Z" fill="#34D399" stroke="#059669" strokeWidth="0.8" />
              </g>
            )}
            {(equippedAccessories.includes('camera_pouch') || equippedAccessories.includes('acc_camera_pouch')) && (
              <g>
                <path d="M 88,80 L 94,115 M 112,80 L 106,115" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
                <rect x="92" y="110" width="16" height="12" rx="2.5" fill="#334155" stroke="#1E293B" strokeWidth="1" />
                <circle cx="100" cy="116" r="3.5" fill="#64748B" stroke="#94A3B8" strokeWidth="0.8" />
                <circle cx="101" cy="115" r="1" fill="#FFFFFF" />
              </g>
            )}
            {(equippedAccessories.includes('waist_chain') || equippedAccessories.includes('acc_waist_chain')) && (
              <g>
                <path d="M 78,138 Q 100,147 122,138" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3,1.5" />
                <polygon points="100,144 102,147 105,147 103,149 104,152 100,150 96,152 97,149 95,147 98,147" fill="#FBBF24" />
              </g>
            )}
            {(equippedAccessories.includes('plush_keychain') || equippedAccessories.includes('acc_plush_keychain')) && (
              <g>
                <line x1="120" y1="130" x2="120" y2="136" stroke="#94A3B8" strokeWidth="1" />
                <circle cx="120" cy="140" r="4.5" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="0.8" />
                <circle cx="116" cy="136" r="1.8" fill="#F7D2C4" />
                <circle cx="124" cy="136" r="1.8" fill="#F7D2C4" />
                <ellipse cx="120" cy="141" rx="1.5" ry="1" fill="#FFFFFF" />
              </g>
            )}
            {(equippedAccessories.includes('towel_cape') || equippedAccessories.includes('acc_towel_cape')) && (
              <g opacity="0.95">
                <path d="M 72,92 C 68,96 66,115 64,136 Q 100,138 136,136 C 134,115 132,96 128,92" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1" />
                <path d="M 76,96 Q 72,115 70,136 M 88,96 Q 84,115 82,136 M 112,96 Q 116,115 118,136 M 124,96 Q 128,115 130,136" fill="none" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.6" />
              </g>
            )}
            {(equippedAccessories.includes('water_sling') || equippedAccessories.includes('acc_water_sling')) && (
              <g>
                <path d="M 74,94 L 115,138" fill="none" stroke="#F7B2B7" strokeWidth="1.8" strokeLinecap="round" />
                <rect x="110" y="126" width="10" height="18" rx="2" fill="#0EA5E9" stroke="#0284C7" strokeWidth="0.8" />
                <rect x="113" y="122" width="4" height="4" rx="0.5" fill="#FFEAA7" />
              </g>
            )}
            {(equippedAccessories.includes('leg_warmers') || equippedAccessories.includes('acc_leg_warmers')) && (
              <g id="accessory-leg-warmers">
                {/* Left side sock */}
                <rect x="75" y="208" width="16" height="20" rx="4" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1" />
                <line x1="79" y1="208" x2="79" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                <line x1="83" y1="208" x2="83" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                <line x1="87" y1="208" x2="87" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />

                {/* Right side sock */}
                <rect x="109" y="208" width="16" height="20" rx="4" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1" />
                <line x1="113" y1="208" x2="113" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                <line x1="117" y1="208" x2="117" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                <line x1="121" y1="208" x2="121" y2="228" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

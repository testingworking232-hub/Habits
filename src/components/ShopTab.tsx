import React, { useState } from 'react';
import { ALL_COSMETICS, SPECIAL_ITEMS, ACCESSORIES_ITEMS, TOPS_ITEMS, BOTTOMS_ITEMS, WIG_ITEMS } from '../data';
import { CosmeticItem, UserProfile } from '../types';
import { Award, ShoppingBag, Sparkles } from 'lucide-react';
import GoldCoin from './GoldCoin';

interface ShopTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  triggerToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
  isAdminMode?: boolean;
}

export default function ShopTab({ user, setUser, triggerToast, isAdminMode = false }: ShopTabProps) {
  const [activeCategory, setActiveCategory] = useState<'special' | 'accessories' | 'top' | 'bottom' | 'wig'>('special');

  // Filter items based on selected category
  const getCategoryItems = () => {
    switch (activeCategory) {
      case 'special':
        return SPECIAL_ITEMS;
      case 'accessories':
        return ACCESSORIES_ITEMS;
      case 'top':
        return TOPS_ITEMS;
      case 'bottom':
        return BOTTOMS_ITEMS;
      case 'wig':
        return WIG_ITEMS;
    }
  };

  const renderItemThumbnail = (item: CosmeticItem) => {
    let bgGradient = "from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20";
    let emoji = "✨";
    
    if (item.category === 'top') {
      bgGradient = "from-sky-50 to-blue-50 dark:from-sky-950/20 dark:to-blue-950/20";
      emoji = "👚";
    } else if (item.category === 'bottom') {
      bgGradient = "from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20";
      emoji = "🩳";
    } else if (item.category === 'accessories') {
      bgGradient = "from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20";
      emoji = "🎀";
    } else if (item.category === 'special') {
      bgGradient = "from-pink-100 via-purple-50 to-blue-100 dark:from-pink-950/30 dark:to-blue-950/30";
      emoji = "👑";
    } else if (item.category === 'wig') {
      bgGradient = "from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20";
      emoji = "💇‍♀️";
    }

    const emojiMap: Record<string, string> = {
      wig_sunset_braids: "🏖️",
      wig_beachy_dawn_wavy: "🏄‍♀️",
      wig_starry_night_midnight: "🌌",
      wig_silver_flowing: "👑",
      banner_twilight: "🌌",
      banner_sunny: "🌅",
      border_hawaii: "🌺",
      badge_elite: "🏆",
      color_profile: "🎨",
      acc_starfish_clip: "⭐",
      acc_straw_hat: "👒",
      acc_heart_sunglasses: "🕶️",
      acc_pearl_bracelet: "🔮",
      acc_crossbody_bag: "🎒",
      acc_keychain_charm: "🏄",
      acc_flower_crown: "🌸",
      acc_choker_necklace: "🖤",
      acc_bucket_hat: "👒",
      acc_beach_visor: "🧢",
      acc_friendship_bracelets: "🧶",
      acc_camera_pouch: "📷",
      acc_butterfly_hairpin: "🦋",
      acc_flipflop_charms: "🩴",
      acc_satin_ribbon: "🎀",
      acc_oversized_sunglasses: "😎",
      acc_waist_chain: "⛓️",
      acc_plush_keychain: "🧸",
      acc_tropical_clip: "🌺",
      acc_towel_cape: "🧣",
      acc_leg_warmers: "🧦",
      acc_water_sling: "🍼",
      top_beach_hoodie: "🧥",
      top_cropped_tank: "",
      top_shoulder_blouse: "👚",
      top_bikini_top: "👙",
      top_hawaiian_shirt: "👕",
      top_crochet_crop: "👚",
      top_sailor_blouse: "👚",
      top_mesh_coverup: "🕸️",
      top_anime_tee: "👕",
      top_puffy_sleeve: "👚",
      top_tube_top: "👙",
      top_sporty_jacket: "🧥",
      top_halter_top: "",
      top_knit_sweater: "🧶",
      top_ruffled_camisole: "👚",
      top_surf_jersey: "🏄",
      top_lace_cardigan: "🧥",
      top_tropical_shirt: "🌴",
      top_oneshoulder_top: "👚",
      top_kimono_coverup: "🥋",
      bot_denim_shorts: "👖",
      bot_beach_skirt: "👗",
      bot_cargo_shorts: "🩳",
      bot_pleated_skirt: "👗",
      bot_bikini_bottoms: "👙",
      bot_sarong_skirt: "👗",
      bot_maxi_skirt: "👗",
      bot_high_shorts: "🩳",
      bot_skater_skirt: "👗",
      bot_pareo_wrap: "👗",
      bot_tennis_skirt: "👗"
    };

    if (emojiMap[item.id]) {
      emoji = emojiMap[item.id];
    }

    // Render high-fidelity SVG graphics that EXACTLY match what they look like on the character
    const renderVisualContent = () => {
      // 1. SPECIFIC COUTURE TOPS RENDERER
      if (item.category === 'top') {
        const hanger = (
          <path d="M 50,22 C 50,15 54,15 54,18 C 54,20 48,22 42,26 L 58,26" fill="none" stroke="#A0AEC0" strokeWidth="2" strokeLinecap="round" />
        );

        if (item.id === 'top_cropped_tank') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,38 L 68,38 Q 72,55 70,72 Q 50,78 30,72 Q 28,55 32,38 Z" fill="#F7B2B7" stroke="#e0959a" strokeWidth="1.2" />
              <path d="M 40,38 L 44,26 M 60,38 L 56,26" stroke="#F7B2B7" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 44,26 Q 50,30 56,26" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 32,38 C 36,44 40,40 44,26" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
              <path d="M 68,38 C 64,44 60,40 56,26" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
              <path d="M 30,72 Q 50,78 70,72" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 42,44 L 42,66" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <path d="M 46,45 L 46,68" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <path d="M 50,46 L 50,69" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <path d="M 54,46 L 54,69" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <path d="M 58,45 L 58,68" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
              <path d="M 62,44 L 62,66" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
            </svg>
          );
        }

        if (item.id === 'top_bikini_top') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,44 L 68,44 Q 70,53 68,66 Q 50,71 32,66 Q 30,53 32,44 Z" fill="#F7B2B7" stroke="#e0959a" strokeWidth="1.2" />
              <path d="M 38,44 L 43,26" stroke="#F7B2B7" strokeWidth="2" strokeLinecap="round" />
              <path d="M 62,44 L 57,26" stroke="#F7B2B7" strokeWidth="2" strokeLinecap="round" />
              <path d="M 43,26 Q 50,22 57,26" fill="none" stroke="#F7B2B7" strokeWidth="1.5" />
              <circle cx="50" cy="55" r="3" fill="#FFEAA7" />
            </svg>
          );
        }

        if (item.id === 'top_tube_top') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,44 L 68,44 Q 70,53 68,66 Q 50,71 32,66 Q 30,53 32,44 Z" fill="#FF8A8A" stroke="#d22d35" strokeWidth="1.2" />
              <path d="M 32,46 H 68 M 32,64 H 68" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
            </svg>
          );
        }

        if (item.id === 'top_halter_top') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,45 C 38,42 45,45 50,56 C 55,45 62,42 68,45 Q 69,56 66,68 Q 50,74 34,68 Q 31,56 32,45 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.2" />
              <path d="M 50,56 L 50,26" fill="none" stroke="#EF4444" strokeWidth="2.5" />
            </svg>
          );
        }

        if (item.id === 'top_beach_hoodie') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 Q 50,38 72,34 Q 74,56 70,72 Q 50,75 30,72 Q 26,56 28,34 Z" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1.5" />
              <path d="M 28,34 Q 20,44 14,56 L 22,58 Q 26,44 28,36 Z" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1" />
              <path d="M 72,34 Q 80,44 86,56 L 78,58 Q 74,44 72,36 Z" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1" />
              <path d="M 38,34 C 38,18 62,18 62,34 Z" fill="#E2B9AA" opacity="0.5" stroke="#a75b42" strokeWidth="0.8" />
              <path d="M 45,36 L 45,48 M 55,36 L 55,48" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          );
        }

        if (item.id === 'top_sporty_jacket') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 Q 50,38 72,34 Q 74,58 70,74 Q 50,78 30,74 Q 26,58 28,34 Z" fill="#06B6D4" stroke="#0891B2" strokeWidth="1.5" />
              <path d="M 28,34 L 16,56 L 23,59 L 32,38 Z" fill="#06B6D4" stroke="#0891B2" strokeWidth="1" />
              <path d="M 72,34 L 84,56 L 77,59 L 68,38 Z" fill="#06B6D4" stroke="#0891B2" strokeWidth="1" />
              <path d="M 50,36 L 50,76" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
              <rect x="48.5" y="42" width="3" height="5" fill="#94A3B8" rx="0.5" />
              <path d="M 28,34 L 16,56" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.8" />
              <path d="M 72,34 L 84,56" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.8" />
            </svg>
          );
        }

        if (item.id === 'top_knit_sweater') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 Q 50,38 72,34 Q 74,58 70,74 Q 50,78 30,74 Q 26,58 28,34 Z" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
              <path d="M 28,34 Q 18,48 12,62 L 19,65 Q 26,48 28,36 Z" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1" />
              <path d="M 72,34 Q 82,48 88,62 L 81,65 Q 74,48 72,36 Z" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1" />
              <g stroke="#F43F5E" strokeWidth="4" opacity="0.65">
                <path d="M 29,44 Q 50,48 71,44" fill="none" />
                <path d="M 30,56 Q 50,60 70,56" fill="none" />
                <path d="M 30,68 Q 50,72 70,68" fill="none" />
                <path d="M 24,42 L 16,56" fill="none" />
                <path d="M 76,42 L 84,56" fill="none" />
              </g>
            </svg>
          );
        }

        if (item.id === 'top_shoulder_blouse') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 26,42 L 74,42 Q 76,58 72,74 Q 50,78 28,74 Q 24,58 26,42 Z" fill="#F87171" stroke="#DC2626" strokeWidth="1.2" />
              <circle cx="20" cy="48" r="8" fill="#F87171" stroke="#DC2626" strokeWidth="1" />
              <circle cx="80" cy="48" r="8" fill="#F87171" stroke="#DC2626" strokeWidth="1" />
              <circle cx="50" cy="50" r="3" fill="#FDE047" />
              <path d="M 50,53 L 47,62 M 50,53 L 53,62" stroke="#FFFFFF" strokeWidth="1" />
            </svg>
          );
        }

        if (item.id === 'top_hawaiian_shirt') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 L 72,34 Q 74,56 70,72 Q 50,75 30,72 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1.2" />
              <path d="M 28,34 L 18,44 L 25,48 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1" />
              <path d="M 72,34 L 82,44 L 75,48 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1" />
              <path d="M 38,44 Q 40,40 44,43 Q 48,42 45,46" fill="none" stroke="#EA580C" strokeWidth="1" opacity="0.6" />
              <path d="M 62,54 Q 65,50 68,52 Q 71,51 69,56" fill="none" stroke="#EA580C" strokeWidth="1" opacity="0.6" />
              <path d="M 45,34 L 50,44 L 55,34" fill="none" stroke="#D9994C" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="1.5" fill="#78350F" />
              <circle cx="50" cy="58" r="1.5" fill="#78350F" />
              <circle cx="50" cy="66" r="1.5" fill="#78350F" />
            </svg>
          );
        }

        if (item.id === 'top_crochet_crop') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,38 L 68,38 Q 72,55 69,70 Q 50,74 31,70 Q 28,55 32,38 Z" fill="#FFFDF9" stroke="#E4D5C5" strokeWidth="1.2" />
              <path d="M 38,38 L 41,26 M 62,38 L 59,26" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
              <path d="M 31,70 Q 36,73 41,70 Q 46,73 51,70 Q 56,73 61,70 Q 66,73 69,70" fill="none" stroke="#E4D5C5" strokeWidth="1.5" />
              <circle cx="36" cy="70" r="1" fill="#E4D5C5" />
              <circle cx="46" cy="70" r="1" fill="#E4D5C5" />
              <circle cx="56" cy="70" r="1" fill="#E4D5C5" />
              <circle cx="66" cy="70" r="1" fill="#E4D5C5" />
              <path d="M 50,48 C 50,45 44,42 44,48 C 44,52 50,56 50,56 C 50,56 56,52 56,48 C 56,42 50,45 50,48 Z" fill="none" stroke="#E4D5C5" strokeWidth="1" />
            </svg>
          );
        }

        if (item.id === 'top_sailor_blouse') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 L 72,34 Q 74,56 70,72 Q 50,75 30,72 Z" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.2" />
              <path d="M 28,34 L 18,44 L 25,48 Z" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1" />
              <path d="M 72,34 L 82,44 L 75,48 Z" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1" />
              <path d="M 32,34 L 50,48 L 68,34 Z" fill="#1E3A8A" />
              <path d="M 30,34 L 30,42 L 40,42" fill="none" stroke="#FFFFFF" strokeWidth="0.8" />
              <path d="M 70,34 L 70,42 L 60,42" fill="none" stroke="#FFFFFF" strokeWidth="0.8" />
              <polygon points="50,48 47,56 50,60 53,56" fill="#EF4444" />
              <path d="M 30,72 Q 50,75 70,72" fill="none" stroke="#1E3A8A" strokeWidth="2" />
            </svg>
          );
        }

        if (item.id === 'top_mesh_coverup') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 Q 50,38 72,34 Q 74,56 70,72 Q 50,75 30,72 Q 26,56 28,34 Z" fill="rgba(71,85,105,0.25)" stroke="#475569" strokeWidth="1.2" />
              <path d="M 28,34 Q 18,46 14,58 L 22,60 Q 26,46 28,36 Z" fill="rgba(71,85,105,0.25)" stroke="#475569" strokeWidth="1" />
              <path d="M 72,34 Q 82,46 86,58 L 78,60 Q 74,46 72,36 Z" fill="rgba(71,85,105,0.25)" stroke="#475569" strokeWidth="1" />
              <g stroke="#475569" strokeWidth="0.5" opacity="0.4" strokeDasharray="2,2">
                <line x1="30" y1="36" x2="30" y2="72" />
                <line x1="40" y1="36" x2="40" y2="74" />
                <line x1="50" y1="38" x2="50" y2="75" />
                <line x1="60" y1="36" x2="60" y2="74" />
                <line x1="70" y1="36" x2="70" y2="72" />
                <line x1="28" y1="44" x2="72" y2="44" />
                <line x1="29" y1="54" x2="71" y2="54" />
                <line x1="29" y1="64" x2="71" y2="64" />
              </g>
            </svg>
          );
        }

        if (item.id === 'top_anime_tee') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 L 72,34 Q 74,56 70,72 Q 50,75 30,72 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
              <path d="M 28,34 L 18,44 L 25,48 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1" />
              <path d="M 72,34 L 82,44 L 75,48 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1" />
              <g opacity="0.8">
                <path d="M 42,50 Q 45,47 48,50" fill="none" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M 52,50 L 58,50" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="45" cy="52" r="0.75" fill="#F43F5E" />
                <circle cx="55" cy="52" r="0.75" fill="#F43F5E" />
                <ellipse cx="39" cy="54" rx="2" ry="0.8" fill="#FDA4AF" />
                <ellipse cx="61" cy="54" rx="2" ry="0.8" fill="#FDA4AF" />
                <path d="M 48.5,53.5 Q 50,55.5 51.5,53.5" fill="none" stroke="#222" strokeWidth="1" strokeLinecap="round" />
              </g>
            </svg>
          );
        }

        if (item.id === 'top_puffy_sleeve') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,38 L 68,38 Q 72,55 70,68 Q 50,72 30,68 Q 28,55 32,38 Z" fill="#E9D5FF" stroke="#C084FC" strokeWidth="1.2" />
              <path d="M 40,38 L 43,26 M 60,38 L 57,26" stroke="#E9D5FF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="28" cy="42" r="7" fill="#E9D5FF" stroke="#C084FC" strokeWidth="1" />
              <circle cx="72" cy="42" r="7" fill="#E9D5FF" stroke="#C084FC" strokeWidth="1" />
              <path d="M 48,46 Q 50,42 52,46 Q 53,49 50,51 Q 47,49 48,46 Z" fill="#F472B6" />
              <circle cx="50" cy="46" r="1.5" fill="#FFF" />
              <path d="M 30,68 Q 50,72 70,68" fill="none" stroke="#C084FC" strokeWidth="1" strokeDasharray="2,2" />
            </svg>
          );
        }

        if (item.id === 'top_ruffled_camisole') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 34,40 L 66,40 Q 69,54 67,68 Q 50,71 33,68 Q 31,54 34,40 Z" fill="#99F6E4" stroke="#0D9488" strokeWidth="1.2" />
              <path d="M 38,40 L 38,26 M 62,40 L 62,26" stroke="#0D9488" strokeWidth="1" strokeLinecap="round" />
              <path d="M 33,48 Q 50,52 67,48" fill="none" stroke="#0D9488" strokeWidth="1.2" />
              <path d="M 33,56 Q 50,60 67,56" fill="none" stroke="#0D9488" strokeWidth="1.2" />
              <path d="M 33,68 Q 38,71 43,68 Q 48,71 53,68 Q 58,71 63,68 Q 68,71 67,68" fill="none" stroke="#0D9488" strokeWidth="1" />
            </svg>
          );
        }

        if (item.id === 'top_surf_jersey') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 30,34 Q 50,38 70,34 Q 72,56 68,72 Q 50,74 32,72 Q 28,56 30,34 Z" fill="#1D4ED8" stroke="#1E40AF" strokeWidth="1.5" />
              <path d="M 30,34 Q 20,44 14,58 L 22,60 Q 27,44 30,36 Z" fill="#10B981" stroke="#059669" strokeWidth="1" />
              <path d="M 70,34 Q 80,44 86,58 L 78,60 Q 73,44 70,36 Z" fill="#10B981" stroke="#059669" strokeWidth="1" />
              <circle cx="50" cy="50" r="6" fill="#FBBF24" opacity="0.9" />
              <path d="M 44,52 Q 50,47 56,52" fill="none" stroke="#1D4ED8" strokeWidth="1" />
            </svg>
          );
        }

        if (item.id === 'top_lace_cardigan') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 36,40 L 64,40 L 62,68 L 38,68 Z" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
              <path d="M 28,34 Q 50,38 72,34 Q 74,56 70,72 Q 50,75 30,72 Q 26,56 28,34 Z" fill="rgba(255,255,255,0.72)" stroke="#CBD5E1" strokeWidth="1" />
              <path d="M 28,34 L 18,52 L 25,55 L 32,38 Z" fill="rgba(255,255,255,0.72)" stroke="#CBD5E1" strokeWidth="1" />
              <path d="M 72,34 L 82,52 L 75,55 L 68,38 Z" fill="rgba(255,255,255,0.72)" stroke="#CBD5E1" strokeWidth="1" />
              <path d="M 44,36 L 40,72 M 56,36 L 60,72" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
              <circle cx="34" cy="46" r="1.2" fill="#95A5A6" opacity="0.5" />
              <circle cx="66" cy="46" r="1.2" fill="#95A5A6" opacity="0.5" />
              <circle cx="36" cy="58" r="1.2" fill="#95A5A6" opacity="0.5" />
              <circle cx="64" cy="58" r="1.2" fill="#95A5A6" opacity="0.5" />
            </svg>
          );
        }

        if (item.id === 'top_tropical_shirt') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 28,34 L 72,34 Q 74,56 70,72 Q 50,75 30,72 Z" fill="#10B981" stroke="#047857" strokeWidth="1.2" />
              <path d="M 28,34 L 18,44 L 25,48 Z" fill="#10B981" stroke="#047857" strokeWidth="1" />
              <path d="M 72,34 L 82,44 L 75,48 Z" fill="#10B981" stroke="#047857" strokeWidth="1" />
              <circle cx="38" cy="46" r="3.2" fill="#EC4899" />
              <circle cx="38" cy="46" r="1" fill="#FDE047" />
              <circle cx="62" cy="56" r="3.2" fill="#EC4899" />
              <circle cx="62" cy="56" r="1" fill="#FDE047" />
              <circle cx="48" cy="62" r="2.5" fill="#EC4899" />
              <circle cx="48" cy="62" r="0.8" fill="#FDE047" />
              <circle cx="56" cy="40" r="2.5" fill="#EC4899" />
              <circle cx="56" cy="40" r="0.8" fill="#FDE047" />
            </svg>
          );
        }

        if (item.id === 'top_oneshoulder_top') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 32,38 L 68,38 Q 72,55 70,70 Q 50,74 30,70 Q 28,55 32,38 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.2" />
              <path d="M 38,38 L 41,26" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
              <path d="M 68,38 C 62,42 56,38 50,38" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
              <path d="M 30,70 Q 50,74 70,70" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.8" />
            </svg>
          );
        }

        if (item.id === 'top_kimono_coverup') {
          return (
            <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
              {hanger}
              <path d="M 26,34 L 74,34 Q 76,58 72,74 Q 50,76 28,74 Q 24,58 26,34 Z" fill="#FFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <path d="M 26,34 L 10,48 L 10,64 L 28,54 Z" fill="#FFF" stroke="#E2E8F0" strokeWidth="1.2" />
              <path d="M 74,34 L 90,48 L 90,64 L 72,54 Z" fill="#FFF" stroke="#E2E8F0" strokeWidth="1.2" />
              <rect x="30" y="58" width="40" height="10" fill="#EC4899" rx="1" stroke="#DB2777" strokeWidth="0.8" />
              <path d="M 38,34 L 50,58 L 62,34" fill="none" stroke="#FDA4AF" strokeWidth="1.5" />
              <circle cx="16" cy="54" r="1.5" fill="#FB7185" />
              <circle cx="84" cy="54" r="1.5" fill="#FB7185" />
              <circle cx="34" cy="42" r="1.5" fill="#FB7185" />
              <circle cx="66" cy="42" r="1.5" fill="#FB7185" />
            </svg>
          );
        }

        // Default top fallback just in case
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            {hanger}
            <path d="M 29,34 L 71,34 Q 73,56 70,72 Q 50,75 30,72 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1.2" />
            <path d="M 29,34 L 18,44 L 25,48 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1" />
            <path d="M 71,34 L 82,44 L 75,48 Z" fill="#FCD18E" stroke="#D9994C" strokeWidth="1" />
            <path d="M 45,34 L 50,42 L 55,34" fill="none" stroke="#D9994C" strokeWidth="1.5" />
          </svg>
        );
      }

      // 5. BOTTOMS: Denim/Cargo shorts (dark indigo denim blue with stitch lines)
      if (item.category === 'bottom' && (item.id.includes('denim') || item.id.includes('shorts') && !item.id.includes('athletic') && !item.id.includes('linen') && !item.id.includes('pajama') && !item.id.includes('crochet'))) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 30,22 L 70,22" stroke="#A0AEC0" strokeWidth="1.5" />
            <path d="M 50,22 C 50,15 54,15 54,18 Q 54,20 45,22" fill="none" stroke="#A0AEC0" strokeWidth="1.6" />
            <line x1="36" y1="22" x2="36" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <line x1="64" y1="22" x2="64" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <path d="M 32,34 L 68,34 Q 71,46 70,58 L 52,58 Q 50,51 48,58 L 30,58 Q 29,46 32,34 Z" fill="#3b5b8c" stroke="#2d4363" strokeWidth="1.2" />
            <path d="M 36,36 Q 41,45 45,43 M 64,36 Q 59,45 55,43" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.8" />
          </svg>
        );
      }

      // 6. BOTTOMS: Bikini brief bottoms (coral coral with matching trim)
      if (item.category === 'bottom' && item.id.includes('bikini')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 30,22 L 70,22" stroke="#A0AEC0" strokeWidth="1.5" />
            <path d="M 50,22 C 50,15 54,15 54,18 Q 54,20 45,22" fill="none" stroke="#A0AEC0" strokeWidth="1.6" />
            <line x1="36" y1="22" x2="36" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <line x1="64" y1="22" x2="64" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <path d="M 32,34 Q 50,44 68,34 Q 69,37 59,54 Q 50,62 41,54 Q 31,37 32,34 Z" fill="#F7B2B7" stroke="#e0959a" strokeWidth="1.2" />
          </svg>
        );
      }

      // 7. BOTTOMS: Flowy summer skirts (creamy white pleats with rose shadow lines)
      if (item.category === 'bottom' && (item.id.includes('skirt') || item.id.includes('wear') || item.id.includes('wrap') || item.id.includes('pareo'))) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 30,22 L 70,22" stroke="#A0AEC0" strokeWidth="1.5" />
            <path d="M 50,22 C 50,15 54,15 54,18 Q 54,20 45,22" fill="none" stroke="#A0AEC0" strokeWidth="1.6" />
            <line x1="36" y1="22" x2="36" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <line x1="64" y1="22" x2="64" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <path d="M 32,34 L 68,34 Q 78,54 82,72 Q 50,82 18,72 Q 22,54 32,34 Z" fill="#FFF5F8" stroke="#F7B2B7" strokeWidth="1.2" />
            <path d="M 42,34 Q 36,65 27,70 M 50,34 L 50,78 M 58,34 Q 64,65 73,70" fill="none" stroke="#F7D2C4" strokeWidth="1" opacity="0.6" />
          </svg>
        );
      }

      // 8. BOTTOMS: Slender pants / Joggers / Emerald sportswear (gorgeous turquoise base screen worn)
      if (item.category === 'bottom') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 30,22 L 70,22" stroke="#A0AEC0" strokeWidth="1.5" />
            <path d="M 50,22 C 50,15 54,15 54,18 Q 54,20 45,22" fill="none" stroke="#A0AEC0" strokeWidth="1.6" />
            <line x1="36" y1="22" x2="36" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <line x1="64" y1="22" x2="64" y2="34" stroke="#A0AEC0" strokeWidth="1" />
            <path d="M 32,34 L 68,34 Q 70,55 67,76 L 53,76 L 51,44 L 49,44 L 47,76 L 33,76 Q 30,55 32,34 Z" fill="#34D399" stroke="#059669" strokeWidth="1" />
          </svg>
        );
      }

      // 9. SPECIAL: Twilight banner gradient preview (Vector SVG illustration instead of emoji)
      if (item.id === 'banner_twilight') {
        return (
          <div className="w-14 h-14 rounded-xl border border-indigo-300 shadow-md flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-150 relative" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #31103f 50%, #db2777 100%)' }}>
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-90 select-none">
              <circle cx="15" cy="20" r="1.5" fill="#FFF" opacity="0.8" />
              <circle cx="45" cy="15" r="1" fill="#FFF" opacity="0.9" />
              <circle cx="75" cy="25" r="1.5" fill="#FFF" opacity="0.6" />
              <circle cx="85" cy="18" r="1.8" fill="#FFF" opacity="0.75" />
              <circle cx="30" cy="35" r="1.2" fill="#FFF" opacity="0.5" />
              <path d="M 20,45 L 21.5,47.5 L 24,48 L 21.5,48.5 L 20,51 L 18.5,48.5 L 16,48 L 18.5,47.5 Z" fill="#FFEAA7" opacity="0.85" />
              <path d="M 68,12 L 69,14 L 71,14.5 L 69,15 L 68,17 L 67,15 L 65,14.5 L 67,14 Z" fill="#FFEAA7" opacity="0.9" />
              <path d="M 50,22 C 34,22 28,42 42,56 C 24,42 28,18 50,22 Z" fill="#FDE047" opacity="0.95" />
              <path d="M 0,70 Q 25,60 50,75 T 100,65 L 100,100 L 0,100 Z" fill="#1E1B4B" opacity="0.6" />
              <path d="M 0,80 Q 30,75 60,90 T 100,80 L 100,100 L 0,100 Z" fill="#0F172A" opacity="0.8" />
            </svg>
          </div>
        );
      }

      // 10. SPECIAL: Sunny banner gradient preview (Vector SVG illustration instead of emoji)
      if (item.id === 'banner_sunny') {
        return (
          <div className="w-14 h-14 rounded-xl border border-amber-300 shadow-md flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-150 relative" style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #f43f5e 100%)' }}>
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-90 select-none">
              <circle cx="50" cy="40" r="28" fill="#F59E0B" opacity="0.15" />
              <circle cx="50" cy="40" r="20" fill="#F59E0B" opacity="0.3" />
              <circle cx="50" cy="40" r="13" fill="#FFEAA7" stroke="#FFF" strokeWidth="1" />
              <path d="M 0,68 C 20,65 30,73 50,68 C 70,63 80,71 100,68 L 100,100 L 0,100 Z" fill="#F43F5E" opacity="0.5" />
              <path d="M 0,78 C 25,74 35,82 60,76 C 85,73 95,80 100,78 L 100,100 L 0,100 Z" fill="#E11D48" opacity="0.85" />
              <path d="M 22,25 Q 26,21 30,25 Q 34,21 38,25" fill="none" stroke="#FFF" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
              <path d="M 72,21 Q 75,18 78,21 Q 81,18 84,21" fill="none" stroke="#FFF" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
            </svg>
          </div>
        );
      }

      // 11. SPECIAL: Elite Badge star crest design
      if (item.id === 'badge_elite') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 transition-transform duration-150">
            <polygon points="50,15 90,30 90,65 50,90 10,65 10,30" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            <polygon points="50,22 82,34 82,61 50,82 18,61 18,34" fill="#FDE047" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <polygon points="50,35 55,46 67,46 58,54 62,66 50,58 38,66 42,54 33,46 45,46" fill="#F59E0B" />
          </svg>
        );
      }

      // 12. SPECIAL: Paint color customizable selection item
      if (item.id === 'color_profile') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 transition-transform duration-150">
            <path d="M 25,65 C 20,45 35,22 55,22 C 75,22 84,38 80,55 C 76,70 55,80 35,78 C 28,77 26,71 25,65 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="40" cy="36" r="6" fill="#F7B2B7" />
            <circle cx="58" cy="36" r="6" fill="#FBEACC" />
            <circle cx="68" cy="50" r="6" fill="#06D6A0" />
            <circle cx="58" cy="65" r="6" fill="#E9C46A" />
            <circle cx="40" cy="62" r="6" fill="#06b6d4" />
            <ellipse cx="32" cy="48" rx="4" ry="6" fill="#FFF" stroke="#94A3B8" />
          </svg>
        );
      }

      // 13. SPECIAL: Hawaii profile outline frame
      if (item.id === 'border_hawaii') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 transition-transform duration-150">
            <circle cx="50" cy="50" r="32" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.4" />
            <circle cx="50" cy="50" r="28" fill="none" stroke="#D1FAE5" strokeWidth="4.5" />
            <circle cx="50" cy="18" r="8" fill="#F7B2B7" />
            <circle cx="50" cy="18" r="3.5" fill="#FFEAA7" />
            <circle cx="74" cy="28" r="7.5" fill="#FFC0CB" />
            <circle cx="74" cy="28" r="3.2" fill="#FFEAA7" />
            <circle cx="82" cy="50" r="8" fill="#F7B2B7" />
            <circle cx="82" cy="50" r="3.5" fill="#FFEAA7" />
            <circle cx="74" cy="72" r="7.5" fill="#FFC0CB" />
            <circle cx="74" cy="72" r="3.2" fill="#FFEAA7" />
            <circle cx="50" cy="82" r="8" fill="#F7B2B7" />
            <circle cx="50" cy="82" r="3.5" fill="#FFEAA7" />
          </svg>
        );
      }

      // 13.5 CUSTOM ACCESSORIES PREVIEWS (EXACTLY MATCH AVATAR STYLE)
      if (item.id === 'acc_keychain_charm') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <line x1="50" y1="20" x2="50" y2="40" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="50" cy="20" r="4.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M 50,40 C 42,46 42,66 50,82 C 58,66 58,46 50,40 Z" fill="#34D399" stroke="#059669" strokeWidth="1.5" />
            <path d="M 50,44 L 50,78" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2,3" opacity="0.6" />
          </svg>
        );
      }

      if (item.id === 'acc_camera_pouch') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 30,25 L 42,68 M 70,25 L 58,68" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            <rect x="36" y="58" width="28" height="20" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="50" cy="68" r="6" fill="#64748B" stroke="#94A3B8" strokeWidth="1.2" />
            <circle cx="52" cy="66" r="1.5" fill="#FFFFFF" />
          </svg>
        );
      }

      if (item.id === 'acc_waist_chain') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 18,35 Q 50,55 82,35" fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="4,2" />
            <polygon points="50,48 53,54 59,54 55,58 57,64 50,60 43,64 45,58 41,54 47,54" fill="#FBBF24" />
          </svg>
        );
      }

      if (item.id === 'acc_plush_keychain') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <line x1="50" y1="15" x2="50" y2="40" stroke="#94A3B8" strokeWidth="1.8" />
            <circle cx="50" cy="55" r="14" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1.2" />
            <circle cx="40" cy="42" r="5" fill="#F7D2C4" />
            <circle cx="60" cy="42" r="5" fill="#F7D2C4" />
            <ellipse cx="50" cy="58" rx="4" ry="2.5" fill="#FFFFFF" />
            <circle cx="45" cy="52" r="1.5" fill="#000" />
            <circle cx="55" cy="52" r="1.5" fill="#000" />
          </svg>
        );
      }

      if (item.id === 'acc_towel_cape') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 22,35 C 16,42 12,65 10,85 Q 50,88 90,85 C 88,65 84,42 78,35" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 28,38 Q 24,65 20,85 M 42,39 Q 38,65 35,85 M 58,39 Q 62,65 65,85 M 72,38 Q 76,65 80,85" fill="none" stroke="#0EA5E9" strokeWidth="2.2" opacity="0.75" />
          </svg>
        );
      }

      if (item.id === 'acc_water_sling') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 20,38 L 58,82" fill="none" stroke="#F7B2B7" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="52" y="60" width="16" height="26" rx="3.5" fill="#0EA5E9" stroke="#0284C7" strokeWidth="1.2" />
            <rect x="56" y="55" width="8" height="5" rx="1" fill="#FFEAA7" />
          </svg>
        );
      }

      if (item.id === 'acc_leg_warmers') {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <rect x="24" y="32" width="22" height="36" rx="5" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1.5" />
            <line x1="29" y1="32" x2="29" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />
            <line x1="35" y1="32" x2="35" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />
            <line x1="41" y1="32" x2="41" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />

            <rect x="54" y="32" width="22" height="36" rx="5" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1.5" />
            <line x1="59" y1="32" x2="59" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />
            <line x1="65" y1="32" x2="65" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />
            <line x1="71" y1="32" x2="71" y2="68" stroke="#E0959A" strokeWidth="1" opacity="0.6" />
          </svg>
        );
      }

      // 14. ACCESSORIES: Sun Hats / Straw Cap
      if (item.category === 'accessories' && (item.id.includes('hat') || item.id.includes('visor'))) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <ellipse cx="50" cy="54" rx="42" ry="12" fill="#E6C280" stroke="#CDA050" strokeWidth="1.2" />
            <path d="M 28,54 C 28,26 72,26 72,54 Z" fill="#E6C280" stroke="#CDA050" strokeWidth="1" />
            <path d="M 29,50 Q 50,54 71,50" fill="none" stroke="#F7B2B7" strokeWidth="2.8" />
          </svg>
        );
      }

      // 15. ACCESSORIES: Flower Crown
      if (item.id.includes('flower_crown')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <ellipse cx="50" cy="48" rx="34" ry="10" fill="none" stroke="#6EE7B7" strokeWidth="3" />
            <circle cx="20" cy="47" r="5" fill="#FFEAA7" />
            <circle cx="32" cy="44" r="6" fill="#F7B2B7" />
            <circle cx="50" cy="42" r="5.5" fill="#FFC0CB" />
            <circle cx="68" cy="44" r="6" fill="#F7B2B7" />
            <circle cx="80" cy="47" r="5" fill="#FFEAA7" />
          </svg>
        );
      }

      // 16. ACCESSORIES: Heart Sunglasses
      if (item.id.includes('sunglasses')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <g>
              <ellipse cx="34" cy="50" rx="13" ry="10.5" fill="rgba(60,40,45,0.85)" stroke="#F7B2B7" strokeWidth="2" />
              <circle cx="30" cy="46" r="3.2" fill="#FFFFFF" opacity="0.75" />
              <ellipse cx="66" cy="50" rx="13" ry="10.5" fill="rgba(60,40,45,0.85)" stroke="#F7B2B7" strokeWidth="2" />
              <circle cx="62" cy="46" r="3.2" fill="#FFFFFF" opacity="0.75" />
              <path d="M 47,48 Q 50,45 53,48" fill="none" stroke="#F7B2B7" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </svg>
        );
      }

      // 17. ACCESSORIES: Bead Necklace / Chokers
      if (item.id.includes('necklace') || item.id.includes('choker') || item.id.includes('bracelet') || item.id.includes('bracelets')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <ellipse cx="50" cy="48" rx="22" ry="9" fill="none" stroke="#FFE3E3" strokeWidth="3" />
            <circle cx="50" cy="57" r="4.5" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="0.8" />
            <circle cx="32" cy="45" r="1.5" fill="#F7B2B7" />
            <circle cx="38" cy="51" r="1.5" fill="#FBEACC" />
            <circle cx="62" cy="51" r="1.5" fill="#FBEACC" />
            <circle cx="68" cy="45" r="1.5" fill="#F7B2B7" />
          </svg>
        );
      }

      // 18. ACCESSORIES: Worn crossbody bag / tote style
      if (item.id.includes('bag') || item.id.includes('tote')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 28,45 L 72,75" fill="none" stroke="#8a5a36" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            <rect x="58" y="58" width="26" height="22" rx="4" fill="#D4A373" stroke="#8a5a36" strokeWidth="1.5" />
            <circle cx="71" cy="69" r="3" fill="#FFFFFF" stroke="#8a5a36" strokeWidth="0.8" />
          </svg>
        );
      }

      // 19. ACCESSORIES: Original head Starfish hair clip
      if (item.id.includes('starfish_clip')) {
        return (
          <svg viewBox="0 0 100 100" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <path d="M 50,18 L 58,40 L 82,40 L 63,54 L 71,78 L 50,62 L 29,78 L 37,54 L 18,40 L 42,40 Z" fill="#FFFbe0" stroke="#F2994A" strokeWidth="2" />
            <circle cx="50" cy="47" r="3" fill="#FF8A8A" />
            <circle cx="44" cy="45" r="1" fill="#000" />
            <circle cx="56" cy="45" r="1" fill="#000" />
          </svg>
        );
      }

      // 19.5 WIGS DISPLAY: Accurate Mannequin Head featuring the specific hair wig model
      if (item.category === 'wig') {
        const isSunset = item.id === 'wig_sunset_braids';
        const isBeachy = item.id === 'wig_beachy_dawn_wavy';
        const isStarry = item.id === 'wig_starry_night_midnight';
        const isSilver = item.id === 'wig_silver_flowing';

        let wigSrc = "";
        let wigX = "54";
        let wigY = "14";
        let wigW = "92";
        let wigH = "92";

        if (isSunset) {
          wigSrc = "https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image__48_-removebg-preview_o8zjkt";
          wigX = "52"; wigY = "12"; wigW = "96"; wigH = "135";
        } else if (isBeachy) {
          wigSrc = "https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image__49_-removebg-preview_i7etsb";
          wigX = "52"; wigY = "12"; wigW = "96"; wigH = "135";
        } else if (isStarry) {
          wigSrc = "https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image__47_-removebg-preview_nvqpy9";
          wigX = "46"; wigY = "8"; wigW = "108"; wigH = "116";
        } else if (isSilver) {
          wigSrc = "https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image__50_-removebg-preview_veglva";
          wigX = "50"; wigY = "12"; wigW = "100"; wigH = "145";
        }

        return (
          <svg viewBox="44 8 112 112" className="w-14 h-14 filter drop-shadow group-hover:scale-110 active:rotate-3 transition-transform duration-150">
            <defs>
              <radialGradient id="mannequinEyeIris" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                <stop offset="0%" stopColor="#d4a373" />
                <stop offset="70%" stopColor="#8a5a36" />
                <stop offset="100%" stopColor="#432c1a" />
              </radialGradient>
            </defs>
            
            {/* Mannequin Stand Base */}
            <path d="M 85,115 L 115,115 L 110,120 L 90,120 Z" fill="#D8C5C0" />
            
            {/* Neck */}
            <path d="M 93,72 C 93,82 93,105 91,105 L 109,105 C 107,105 107,82 107,72 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
            
            {/* Ears */}
            <ellipse cx="79" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
            <ellipse cx="121" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
            
            {/* Facial Head Shape */}
            <path d="M 82,50 C 82,34 118,34 118,50 C 118,63 110,72 100,74 C 90,72 82,63 82,50 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
            
            {/* Soft mannequin face shadow */}
            <path d="M 82,50 C 82,63 90,72 100,74 C 94,71 90,62 90,50 C 90,38 94,33 100,34 C 88,34 82,38 82,50 Z" fill="#E8D7D2" opacity="0.4" />
            
            {/* Beautiful high-fidelity anime eyes system */}
            <g opacity="0.85">
              <path d="M 80,48 Q 87,46 94,49" fill="none" stroke="#8C6A62" strokeWidth="0.8" opacity="0.75" />
              <path d="M 106,48 Q 113,46 120,49" fill="none" stroke="#8C6A62" strokeWidth="0.8" opacity="0.75" />

              <path d="M 79,44 Q 86.5,41 93,44" fill="none" stroke="#5C4540" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M 107,44 Q 113.5,41 121,44" fill="none" stroke="#5C4540" strokeWidth="1.4" strokeLinecap="round" />
              
              <ellipse cx="87" cy="54" rx="5" ry="6.5" fill="#FFFFFF" stroke="#4A3732" strokeWidth="0.5" />
              <ellipse cx="113" cy="54" rx="5" ry="6.5" fill="#FFFFFF" stroke="#4A3732" strokeWidth="0.5" />
              
              <ellipse cx="87" cy="54" rx="4.8" ry="6.2" fill="url(#mannequinEyeIris)" stroke="#4A3732" strokeWidth="0.6" />
              <ellipse cx="113" cy="54" rx="4.8" ry="6.2" fill="url(#mannequinEyeIris)" stroke="#4A3732" strokeWidth="0.6" />
              
              <ellipse cx="87" cy="54.5" rx="2.5" ry="3.4" fill="#1e0505" />
              <ellipse cx="113" cy="54.5" rx="2.5" ry="3.4" fill="#1e0505" />
              
              <circle cx="85.2" cy="51.5" r="1.6" fill="#FFFFFF" />
              <circle cx="88.8" cy="56.8" r="0.8" fill="#FFFFFF" />
              <circle cx="111.2" cy="51.5" r="1.6" fill="#FFFFFF" />
              <circle cx="114.8" cy="56.8" r="0.8" fill="#FFFFFF" />
              
              <path d="M 81,52 Q 87,46.5 93,52" fill="none" stroke="#3D2925" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 107,52 Q 113,46.5 119,52" fill="none" stroke="#3D2925" strokeWidth="2.8" strokeLinecap="round" />
              
              <ellipse cx="80" cy="62" rx="5" ry="2" fill="#FF8484" opacity="0.4" />
              <ellipse cx="120" cy="62" rx="5" ry="2" fill="#FF8484" opacity="0.4" />
              
              <path d="M 97.5,64.2 Q 100,67 102.5,64.2" fill="none" stroke="#7A4E45" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Transparent high-fidelity overlay wig */}
            {wigSrc && (
              <image 
                href={wigSrc}
                x={wigX}
                y={wigY}
                width={wigW}
                height={wigH}
                referrerPolicy="no-referrer"
              />
            )}
          </svg>
        );
      }

      // 20. FALLBACK: Styled emojis
      return (
        <span className="text-3xl filter drop-shadow select-none transform group-hover:scale-115 active:rotate-6 transition-transform duration-150">
          {emoji}
        </span>
      );
    };

    return (
      <div className={`w-full h-20 rounded-xl bg-gradient-to-br ${bgGradient} border border-gray-100 dark:border-slate-800/60 flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-200 group`}>
        {/* Subtle grid pattern background */}
        <div className="absolute inset-x-0 inset-y-0 opacity-[0.04] pointer-events-none text-gray-900 font-mono text-[6px] leading-[4px] overflow-hidden select-none">
          {Array(18).fill("➕✖️➕✖️").join("\n")}
        </div>
        {renderVisualContent()}
      </div>
    );
  };

  const handlePurchase = (item: CosmeticItem) => {
    // Check if user already owns it
    if (user.ownedItems.includes(item.id)) {
      triggerToast('You already purchased this stylish item!', 'info');
      return;
    }

    // Check coin balance with Admin bypass
    if (user.coins < item.price && !isAdminMode) {
      triggerToast(`Insufficient coins! You need ${item.price - user.coins} more coins.`, 'warning');
      return;
    }

    // Apply exact business conditions
    const updatedOwned = [...user.ownedItems, item.id];
    let updatedBanner = user.profileBanner;
    let updatedBorder = user.profileBorder;
    let updatedBadge = user.specialBadge;
    let updatedColorUnlocked = user.isColorUnlocked;

    if (item.id === 'banner_twilight') {
      updatedBanner = 'twilight';
    } else if (item.id === 'banner_sunny') {
      updatedBanner = 'sunny';
    } else if (item.id === 'border_hawaii') {
      updatedBorder = 'hawaii';
    } else if (item.id === 'badge_elite') {
      updatedBadge = 'elite';
    } else if (item.id === 'color_profile') {
      updatedColorUnlocked = true;
    }

    // Spend coins
    setUser(prev => ({
      ...prev,
      coins: Math.max(0, prev.coins - item.price),
      ownedItems: updatedOwned,
      totalCoinsSpent: prev.totalCoinsSpent + (prev.coins >= item.price ? item.price : prev.coins),
      profileBanner: updatedBanner,
      profileBorder: updatedBorder,
      specialBadge: updatedBadge,
      isColorUnlocked: updatedColorUnlocked
    }));

    if (user.coins < item.price && isAdminMode) {
      triggerToast(`🛒 Admin Bypass! Purchased ${item.name} even with insufficient coins. Spent -${item.price} Coins.`, 'success');
    } else {
      triggerToast(`🛒 Purchased ${item.name}! Spent -${item.price} Coins. Equip it in changing room!`, 'success');
    }
  };

  const currentCoins = user.coins;

  return (
    <div className="flex flex-col gap-4 pb-20">
      
      {/* Coins Balance Indicator Card */}
      <div className="bg-gradient-to-r from-[#FBEACC] to-[#F7D2C4] p-4 rounded-2xl border border-[#F7B2B7]/30 flex justify-between items-center text-gray-800">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-amber-900 font-bold block tracking-wider uppercase">Catalyst Shop Pool</span>
          <span className="text-2xl font-black font-mono flex items-center gap-1 leading-none text-amber-950">
            <GoldCoin size={22} /> {currentCoins.toLocaleString()} <span className="text-[#F7B2B7] text-sm font-semibold pl-1">Spendable Gold</span>
          </span>
        </div>
        <ShoppingBag className="w-8 h-8 opacity-45 stroke-amber-900 animate-pulse shrink-0" />
      </div>

      {/* Categories Toggle Row */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl overflow-x-auto whitespace-nowrap scrollbar-none">
        {(['special', 'accessories', 'top', 'bottom', 'wig'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-1 py-1.5 px-2.5 text-center text-xs font-black rounded-lg transition-all capitalize active:scale-95 duration-100 ${activeCategory === cat ? 'bg-[#F7B2B7] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-2 gap-3">
        {getCategoryItems().map((item) => {
          const isOwned = user.ownedItems.includes(item.id);
          const cannotAfford = user.coins < item.price;

          return (
            <div 
              key={item.id}
              className={`p-3 bg-white rounded-2xl border flex flex-col justify-between gap-3 text-left transition-all ${isOwned ? 'border-amber-200' : 'border-gray-100 hover:border-[#F7B2B7]/40'} ${cannotAfford && !isOwned && !isAdminMode ? 'opacity-85' : 'opacity-100'}`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className={`text-[9px] font-black uppercase rounded py-0.5 px-1 ${item.category === 'special' ? 'bg-indigo-100 text-indigo-700' : item.category === 'accessories' ? 'bg-[#FFF5F8] text-[#F7B2B7]' : item.category === 'wig' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                    {item.category}
                  </span>
                  
                  {isOwned && (
                    <span className="bg-[#FBEACC] text-amber-800 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase shrink-0">
                      Owned
                    </span>
                  )}
                </div>

                {/* Animated Image/Illustration Preview */}
                <div className="mt-2.5">
                  {renderItemThumbnail(item)}
                </div>

                <h4 className="text-xs font-bold text-gray-800 tracking-tight mt-2 leading-snug">
                  {item.name}
                </h4>
                {item.description && (
                  <p className="text-[10px] text-gray-500 italic leading-normal mt-1 block">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between border-t pt-2 gap-1.5 mt-1.5">
                <span className="text-xs font-black text-amber-600 font-mono flex items-center gap-1">
                  <GoldCoin size={14} /> {item.price}
                </span>

                <button
                  disabled={isOwned}
                  onClick={() => handlePurchase(item)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider uppercase active:scale-95 duration-100 ${isOwned ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : (cannotAfford && !isAdminMode) ? 'bg-gray-100 text-[#F7B2B7] hover:bg-[#FFF5F8]' : 'bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white shadow-sm'}`}
                >
                  Buy
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { UserProfile, LeaderboardUser } from '../types';
import { ALL_COSMETICS, MOCK_CONTESTANTS } from '../data';
import AnimeAvatar from './AnimeAvatar';
import { Heart, Sparkles, Check, Bookmark, Shirt, Users, Award, Radio } from 'lucide-react';
import { calculateFashionScore, getCompetitorScore } from '../utils/fashionRules';

interface SocialTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  triggerToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
}

export default function SocialTab({ user, setUser, triggerToast }: SocialTabProps) {
  const [subView, setSubView] = useState<'runway' | 'wardrobe'>('runway');
  const [contestants, setContestants] = useState<LeaderboardUser[]>(MOCK_CONTESTANTS);
  
  // Changing Room selection states
  const [tempSkin, setTempSkin] = useState(user.characterSettings.skinColor);
  const [tempHair, setTempHair] = useState(user.characterSettings.hairColor);
  const [tempEye, setTempEye] = useState(user.characterSettings.eyeColor);
  const [tempHead, setTempHead] = useState(user.characterSettings.headType || 'cute');
  const [tempTorso, setTempTorso] = useState(user.characterSettings.torsoType || 'classic');
  const [tempLegs, setTempLegs] = useState(user.characterSettings.legsType || 'classic');
  
  const [tempAcc, setTempAcc] = useState(user.equippedItems.accessories || '');
  const [tempTop, setTempTop] = useState(user.equippedItems.top || '');
  const [tempBot, setTempBot] = useState(user.equippedItems.bottom || '');
  const [tempWig, setTempWig] = useState(user.equippedItems.wig || '');

  // Fashion Weekly Jury states
  const [isFashionGuideOpen, setIsFashionGuideOpen] = useState(false);
  const [isJuryTrialOpen, setIsJuryTrialOpen] = useState(false);
  const [trialPhase, setTrialPhase] = useState<'idle' | 'grading_sloth' | 'grading_crab' | 'grading_seagull' | 'result'>('idle');
  const [isUnifiedPreview, setIsUnifiedPreview] = useState(false);


  const getItemEmoji = (itemId: string) => {
    const emojiMap: Record<string, string> = {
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
      acc_arm_warmers: "🧣",
      acc_waist_chain: "⛓️",
      acc_plush_keychain: "🧸",
      acc_tropical_clip: "🌺",
      acc_towel_cape: "🧣",
      acc_leg_warmers: "🧦",
      acc_water_sling: "🍼",
      top_beach_hoodie: "🧥",
      top_cropped_tank: "🎽",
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
      top_halter_top: "🎽",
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
      bot_tennis_skirt: "👗",
      wig_beachy_dawn_wavy: "🏄‍♀️",
      wig_sunset_braids: "🏖️",
      wig_starry_night_midnight: "🌌",
      wig_silver_flowing: "👑"
    };
    return emojiMap[itemId] || "✨";
  };

  const renderWigSVG = (wigId: string, part: 'back' | 'front' = 'front') => {
    if (!wigId) return null;
    return (
      <g id={`etc-wig-overlay-${part}`}>
        {part === 'back' && (
          <>
            {wigId === 'wig_sunset_braids' && (
              <g id="mannequin-sunset-braids-back">
                <path d="M 78,54 L 78,100 C 78,104 80,104 80,100 Z" fill="#ef9a4a" stroke="#c86414" strokeWidth="1" />
                <path d="M 122,54 L 122,100 C 122,104 120,104 120,100 Z" fill="#ef9a4a" stroke="#c86414" strokeWidth="1" />
                <circle cx="79" cy="100" r="2.5" fill="#F7B2B7" />
                <circle cx="121" cy="100" r="2.5" fill="#F7B2B7" />
              </g>
            )}
            {wigId === 'wig_beachy_dawn_wavy' && (
              <path d="M 78,48 L 78,128 C 82,130 92,126 100,126 C 108,126 118,130 122,128 L 122,48 Z" fill="#c97b81" opacity="0.9" />
            )}
            {wigId === 'wig_starry_night_midnight' && (
              <g id="mannequin-starry-night-midnight-back">
                <circle cx="78" cy="27" r="10" fill="#2c3e50" stroke="#1a252f" strokeWidth="1.2" />
                <circle cx="122" cy="27" r="10" fill="#2c3e50" stroke="#1a252f" strokeWidth="1.2" />
                <path d="M 78,22 Q 78,14 74,16 Z" stroke="#f1c40f" strokeWidth="1.2" />
                <polygon points="78,21 80,24 83,24 81,26 82,29 78,27 74,29 75,26 73,24 76,24" fill="#f1c40f" />
                <polygon points="122,21 124,24 127,24 125,26 126,29 122,27 118,29 119,26 117,24 120,24" fill="#f1c40f" />
                <path d="M 78,48 L 78,112 L 122,112 L 122,48 Z" fill="#1a252f" />
              </g>
            )}
            {wigId === 'wig_silver_flowing' && (
              <path d="M 78,46 L 78,138 Q 100,140 122,138 L 122,46 Z" fill="#b2bec3" opacity="0.9" />
            )}
          </>
        )}
        {part === 'front' && (
          <>
            {wigId === 'wig_sunset_braids' && (
              <g id="mannequin-sunset-braids">
                <path d="M 79,48 C 76,28 124,28 121,48 C 115,48 108,44 100,47 C 92,44 85,48 79,48 Z" fill="#ef9a4a" stroke="#c86414" strokeWidth="1" />
                <path d="M 80,48 Q 95,50 100,55 Q 105,50 120,48 Q 100,58 80,48" fill="#ffcf8a" stroke="#c86414" strokeWidth="0.8" />
                <path d="M 88,38 Q 100,41 112,38" fill="none" stroke="#ffcf8a" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              </g>
            )}

            {wigId === 'wig_beachy_dawn_wavy' && (
              <g id="mannequin-beachy-dawn-wavy">
                <path d="M 78,56 C 72,78 74,106 81,118 C 84,118 84,100 81,78 Z" fill="#f7b2b7" stroke="#c97b81" strokeWidth="0.8" />
                <path d="M 122,56 C 128,78 126,106 119,118 C 116,118 116,100 119,78 Z" fill="#f7b2b7" stroke="#c97b81" strokeWidth="0.8" />
                <path d="M 80,48 C 75,26 125,26 120,48 C 116,47 110,43 100,46 C 90,43 84,47 80,48 Z" fill="#f7b2b7" stroke="#c97b81" strokeWidth="1" />
                <path d="M 81,48 Q 100,52 119,48 Q 105,58 92,53 Q 84,54 81,48" fill="#f7b2b7" />
              </g>
            )}

            {wigId === 'wig_starry_night_midnight' && (
              <g id="mannequin-starry-night-midnight">
                <path d="M 80,48 C 75,28 125,28 120,48 C 114,48 108,44 100,46 C 92,44 86,48 80,48 Z" fill="#2c3e50" stroke="#1a252f" strokeWidth="1" />
                <path d="M 80,48 Q 90,46 100,52 Q 110,46 120,48 Q 100,56 80,48" fill="#2c3e50" />
                <circle cx="86" cy="38" r="1.2" fill="#fff" opacity="0.9" />
                <circle cx="114" cy="38" r="1.2" fill="#fff" opacity="0.9" />
                <circle cx="100" cy="33" r="1" fill="#fff" opacity="0.9" />
                <path d="M 88,34 Q 100,37 112,34" fill="none" stroke="#6eb3e6" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
              </g>
            )}

            {wigId === 'wig_silver_flowing' && (
              <g id="mannequin-silver-flowing">
                <path d="M 80,48 C 75,26 125,26 120,48 C 114,47 108,42 100,45 C 92,42 86,47 80,48 Z" fill="#dfe6e9" stroke="#b2bec3" strokeWidth="1.2" />
                <path d="M 79,48 C 74,70 76,110 84,124 L 88,122 C 82,106 81,72 82,48 Z" fill="#dfe6e9" />
                <path d="M 121,48 C 126,70 124,110 116,124 L 112,122 C 118,106 119,72 118,48 Z" fill="#dfe6e9" />
                <path d="M 80,47 Q 100,50 120,47 L 111,54 L 100,49 L 89,54 Z" fill="#dfe6e9" stroke="#b2bec3" strokeWidth="0.5" />
                <path d="M 86,34 Q 100,37 114,34" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <path d="M 79,64 Q 77,88 81,102" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
                <path d="M 121,64 Q 123,88 119,102" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
              </g>
            )}
          </>
        )}
      </g>
    );
  };

  const getSkinFilterLocal = (skinHex: string) => {
    const skin = skinHex.toLowerCase();
    if (skin === '#f5c6a5' || skin === 'tan' || skin === 'bronze' || skin === '#c68b59') {
      return 'brightness(0.92) sepia(0.24) saturate(1.25) contrast(1.05)';
    }
    if (skin === '#ffe5ec' || skin === 'pink' || skin === 'rose') {
      return 'saturate(1.2) hue-rotate(345deg) brightness(1.03)';
    }
    if (skin === '#d4a373' || skin === 'dark' || skin === 'brown' || skin === '#623f2a') {
      return 'brightness(0.78) sepia(0.35) saturate(1.3) contrast(1.08)';
    }
    return 'brightness(1.02) contrast(1.01)';
  };

  const getHairFilterLocal = (hairHex: string) => {
    const hair = hairHex.toLowerCase();
    if (hair === '#f7b2b7' || hair === 'pink') {
      return 'hue-rotate(310deg) saturate(1.8) brightness(1.1)';
    }
    if (hair === '#e9c46a' || hair === 'blonde' || hair === 'gold') {
      return 'hue-rotate(-15deg) saturate(1.5) brightness(1.2) contrast(0.95)';
    }
    if (hair === '#9f2b68' || hair === 'purple' || hair === 'violet') {
      return 'hue-rotate(250deg) saturate(1.6) brightness(0.9)';
    }
    if (hair === '#1a1a1a' || hair === 'black' || hair === 'dark') {
      return 'contrast(1.3) brightness(0.72) grayscale(0.5)';
    }
    return 'none';
  };

  // Keep changing room states synchronized if user profile updates externally
  React.useEffect(() => {
    setTempSkin(user.characterSettings.skinColor);
    setTempHair(user.characterSettings.hairColor);
    setTempEye(user.characterSettings.eyeColor);
    setTempHead(user.characterSettings.headType || 'cute');
    setTempTorso(user.characterSettings.torsoType || 'classic');
    setTempLegs(user.characterSettings.legsType || 'classic');
    setTempAcc(user.equippedItems.accessories || '');
    setTempTop(user.equippedItems.top || '');
    setTempBot(user.equippedItems.bottom || '');
    setTempWig(user.equippedItems.wig || '');
  }, [user]);

  // Handle voting on contestants
  const handleVote = (targetUid: string) => {
    if (user.hasVotedToday) {
      triggerToast('You already voted today! Runway limits are 1 vote per day.', 'info');
      return;
    }

    setContestants(prev => prev.map(c => {
      if (c.uid === targetUid) {
        return { ...c, votes: c.votes + 1 };
      }
      return c;
    }));

    setUser(prev => ({ ...prev, hasVotedToday: true }));
    triggerToast('💖 Vote submitted successfully! Thanks for supporting our beach runway community!', 'success');
  };

  // Changing room saving
  const handleSaveOutfit = () => {
    setUser(prev => ({
      ...prev,
      characterSettings: {
        skinColor: tempSkin,
        hairColor: tempHair,
        eyeColor: tempEye,
        headType: tempHead,
        torsoType: tempTorso,
        legsType: tempLegs
      },
      equippedItems: {
        accessories: tempAcc || undefined,
        top: tempTop || undefined,
        bottom: tempBot || undefined,
        wig: tempWig || undefined
      }
    }));
    triggerToast('👚 Outfit equipped and character settings saved successfully!', 'success');
  };

  // Reset outfit edits
  const handleResetOutfitEdits = () => {
    setTempSkin(user.characterSettings.skinColor);
    setTempHair(user.characterSettings.hairColor);
    setTempEye(user.characterSettings.eyeColor);
    setTempHead(user.characterSettings.headType || 'cute');
    setTempTorso(user.characterSettings.torsoType || 'classic');
    setTempLegs(user.characterSettings.legsType || 'classic');
    setTempAcc(user.equippedItems.accessories || '');
    setTempTop(user.equippedItems.top || '');
    setTempBot(user.equippedItems.bottom || '');
    setTempWig(user.equippedItems.wig || '');
    triggerToast('♻️ Reverted edits to currently worn outfit.', 'info');
  };

  // Hair color pallets
  const HAIR_COLORS = [
    { name: 'Sleek Black', hex: '#1A1A1A' },
    { name: 'Blonde', hex: '#E9C46A' },
    { name: 'Brown', hex: '#6C584C' },
    { name: 'Pink', hex: '#F7B2B7' },
    { name: 'Purple', hex: '#9F2B68' }
  ];

  // Skin color pallets
  const SKIN_COLORS = [
    { name: 'White Tones', hex: '#FFF0E5' },
    { name: 'Fair Pink', hex: '#FFE5EC' },
    { name: 'Tanned Beach', hex: '#F5C6A5' },
    { name: 'Bronze Gold', hex: '#C68B59' },
    { name: 'Deep Cocoa', hex: '#623F2A' }
  ];

  // Eye color pallets
  const EYE_COLORS = [
    { name: 'Charcoal Slate', hex: '#2D3748' },
    { name: 'Brown', hex: '#7A5C43' },
    { name: 'Blue', hex: '#457B9D' },
    { name: 'Green', hex: '#4E7C59' },
    { name: 'Amber', hex: '#D4A373' }
  ];

  // Map user bought items and display categorized
  const getOwnedAccessoryItems = () => {
    const ids = user.ownedItems;
    return ALL_COSMETICS.filter(item => ids.includes(item.id) && item.category === 'accessories');
  };

  const getOwnedTopItems = () => {
    const ids = user.ownedItems;
    return ALL_COSMETICS.filter(item => ids.includes(item.id) && item.category === 'top');
  };

  const getOwnedBottomItems = () => {
    const ids = user.ownedItems;
    return ALL_COSMETICS.filter(item => ids.includes(item.id) && item.category === 'bottom');
  };

  const getOwnedWigItems = () => {
    const ids = user.ownedItems;
    return ALL_COSMETICS.filter(item => ids.includes(item.id) && item.category === 'wig');
  };

  return (
    <div className="flex flex-col gap-4 pb-20">
      
      {/* Social Tab Subnavigation Header */}
      <div className="flex gap-2">
        <button
          onClick={() => setSubView('runway')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 active:scale-95 duration-100 ${subView === 'runway' ? 'bg-[#FBEACC] border border-[#F7B2B7]/35 text-amber-900 shadow-sm' : 'bg-white border text-gray-500'}`}
        >
          <Radio className="w-4 h-4" /> Summer Runway
        </button>
        <button
          onClick={() => setSubView('wardrobe')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 active:scale-95 duration-100 ${subView === 'wardrobe' ? 'bg-[#FBEACC] border border-[#F7B2B7]/35 text-amber-900 shadow-sm' : 'bg-white border text-gray-500'}`}
        >
          <Shirt className="w-4 h-4" /> Changing Room
        </button>
      </div>

      {subView === 'runway' ? (
        // PUBLIC RUNWAY AND BEAUTIFUL PROFILE VOTING VIEW
        <div className="flex flex-col gap-4">
          
          {/* Weekly theme announcement */}
          <div className="bg-gradient-to-r from-[#F7B2B7] to-[#F7D2C4] p-4 rounded-2xl border border-[#F7B2B7]/30 text-white shadow-sm flex flex-col gap-1.5 relative overflow-hidden">
            <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full inline-block w-max">Runway theme</span>
            <h3 className="text-base font-black tracking-tight leading-snug">Summer Beach Party Look</h3>
            <p className="text-[11px] leading-relaxed opacity-95">
              Dress to impress according to summer beaches! Get voted as weekly stylist to harvest huge accolades!
            </p>
            
            <div className="flex justify-between items-center text-[10px] bg-white/10 px-3 py-1.5 rounded-lg font-mono w-full mt-1 shrink-0">
              <span>🚀 Winner announced Sunday night</span>
              <span>ENDS IN: 3d 10h</span>
            </div>
          </div>

          {/* Live Fashion Scoring Analysis & Accuracy Panel */}
          {(() => {
            const userScore = calculateFashionScore({
              accessories: user.equippedItems.accessories,
              top: user.equippedItems.top,
              bottom: user.equippedItems.bottom,
              skinColor: user.characterSettings.skinColor,
              hairColor: user.characterSettings.hairColor,
              eyeColor: user.characterSettings.eyeColor
            }, user.displayName || 'You');

            // Competitors scores list
            const competitorsList = [
              { name: 'You', score: userScore.totalScore, style: userScore.styleName, isUser: true, avatar: user.equippedItems },
              { name: 'Kai_Z', score: 88, style: '👓 Cool Riviera Sunset', isUser: false, avatar: { accessories: 'acc_heart_sunglasses', top: 'top_surf_jersey', bottom: 'bot_high_shorts', wig: 'wig_starry_night_midnight' } },
              { name: 'Mika_Fit', score: 82, style: '🧜‍♀️ Ocean Siren Star', isUser: false, avatar: { accessories: 'acc_starfish_clip', top: 'top_cropped_tank', bottom: 'bot_denim_shorts', wig: 'wig_beachy_dawn_wavy' } },
              { name: 'SunnyDays', score: 79, style: '🌴 Tropical Party Boss', isUser: false, avatar: { accessories: 'acc_straw_hat', top: 'top_tropical_shirt', bottom: 'bot_sarong_skirt', wig: 'wig_sunset_braids' } },
              { name: 'Breezy_Bee', score: 64, style: '🌸 Island Blossom Girl', isUser: false, avatar: { accessories: 'acc_flower_crown', top: 'top_ruffled_camisole', bottom: 'bot_beach_skirt', wig: 'wig_sunset_braids' } },
            ].sort((a, b) => b.score - a.score);

            const userRank = competitorsList.findIndex(item => item.isUser) + 1;

            const handleStartJuryTrial = () => {
              setIsJuryTrialOpen(true);
              setTrialPhase('grading_sloth');
              triggerToast('🐢 Coco Chanel-Sloth is inspecting your thread elegance...', 'info');

              setTimeout(() => {
                setTrialPhase('grading_crab');
                triggerToast('🦀 Mr. Crabby styling claws are measuring ocean synergy...', 'info');
              }, 1800);

              setTimeout(() => {
                setTrialPhase('grading_seagull');
                triggerToast('🐦 Gigi Hadid-Seagull is reviewing your palette rhythm...', 'info');
              }, 3600);

              setTimeout(() => {
                setTrialPhase('result');
                if (userScore.totalScore >= 89) {
                  setUser(prev => ({
                    ...prev,
                    coins: prev.coins + 150,
                    specialBadge: 'elite'
                  }));
                  triggerToast('👑 WEEKLY CHAMPION! You beat the core trend setting! Obtained Elite Title & +150 Coins!', 'success');
                } else {
                  setUser(prev => ({
                    ...prev,
                    coins: prev.coins + 20
                  }));
                  triggerToast('✨ Jury trial finished! Gained +20 Summer Coins. Revise matching sets to beat Kai_Z!', 'info');
                }
              }, 5400);
            };

            return (
              <div className="flex flex-col gap-3.5">
                
                {/* Score Summary box */}
                <div className="bg-white dark:bg-slate-900 duration-150 p-4 rounded-3xl border border-amber-100 dark:border-slate-800 shadow-sm flex flex-col gap-3 relative overflow-hidden">
                  
                  {/* Subtle decorative stamp */}
                  <div className="absolute right-4 top-4 w-12 h-12 rounded-full border-4 border-dashed border-pink-100 dark:border-slate-800 flex items-center justify-center rotate-12 pointer-events-none select-none">
                    <span className="text-[9px] font-black uppercase text-pink-300 dark:text-slate-700 tracking-wider">Jury Rated</span>
                  </div>

                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[9px] uppercase font-black text-rose-400 tracking-wider">Active Outfit Standing</span>
                      <h4 className="text-sm font-black text-slate-850 dark:text-slate-100 flex items-center gap-1">
                        🏆 Fashion Rank: <span className="text-rose-500 font-extrabold font-mono">#{userRank}</span> of 5
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        Theme Fit: <span className="text-slate-700 dark:text-gray-300 font-semibold">{userScore.styleName}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-end pr-8">
                      <span className="text-2xl font-black font-mono text-amber-500">{userScore.totalScore}</span>
                      <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Style Rating</span>
                    </div>
                  </div>

                  {/* Active bonuses display */}
                  <div className="bg-[#FFFDF9] dark:bg-slate-950/70 p-2.5 rounded-2xl border border-dashed border-amber-105">
                    <span className="text-[9px] font-black uppercase text-amber-600 block mb-1">Active Outfit Synergy Bonuses:</span>
                    {userScore.activeBonuses.length === 0 ? (
                      <div className="flex justify-between items-center">
                        <span className="text-[10.5px] italic text-gray-400 block py-0.5">No matching clothing set detected. (Wearing starter rags)</span>
                        <button
                          onClick={() => setIsFashionGuideOpen(true)}
                          className="text-[9.5px] font-black underline text-amber-600 hover:text-[#F7B2B7]"
                        >
                          View Synergy Guide 📋
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-1">
                        {userScore.activeBonuses.map((bonus, bidx) => (
                          <div key={bidx} className="flex justify-between items-center text-[10px] text-slate-600 dark:text-gray-350">
                            <span className="font-bold text-slate-850 dark:text-gray-250 flex items-center gap-1">⭐ {bonus.name}</span>
                            <span className="font-mono text-green-500">+{bonus.bonus} pts</span>
                          </div>
                        ))}
                        <p className="text-[9px] text-gray-400 mt-1">{userScore.activeBonuses[0].desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Micro comparison progress bar */}
                  <div className="flex flex-col gap-1 mt-1">
                    <div className="flex justify-between text-[9px] font-bold text-gray-500 uppercase tracking-wide">
                      <span>Palette Harmony Score</span>
                      <span>{userScore.colorHarmonyScore} / 30</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-sky-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${(userScore.colorHarmonyScore / 30) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Operational actions: Submission button & guides */}
                  <div className="flex gap-2 mt-1 w-full">
                    <button
                      onClick={() => setIsFashionGuideOpen(true)}
                      className="flex-1 py-2 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-150 dark:border-slate-750 font-bold text-[10px] rounded-xl hover:bg-slate-100 transition-colors uppercase"
                    >
                      📖 Synergy Guide
                    </button>
                    
                    <button
                      onClick={handleStartJuryTrial}
                      className="flex-1 py-2 bg-gradient-to-r from-amber-400 to-[#F7B2B7] text-white font-black text-[10px] rounded-xl hover:brightness-105 active:scale-95 duration-150 shadow-sm uppercase flex items-center justify-center gap-1"
                    >
                      👑 Submit to Jury Trial 
                    </button>
                  </div>

                </div>

                {/* Simulated Weekly Standing Comparisons Board */}
                <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 p-3 rounded-2xl">
                  <span className="text-[9.5px] font-black uppercase text-slate-400 tracking-wider block mb-2">Weekly Fashion Runway Rank (Accessories only)</span>
                  <div className="flex flex-col gap-1.5">
                    {competitorsList.map((item, idx) => (
                      <div 
                        key={item.name} 
                        className={`flex items-center justify-between p-1.5 rounded-xl text-xs transition-all ${
                          item.isUser 
                            ? 'bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/50 dark:border-rose-900/40 ring-1 ring-[#F7B2B7]/25' 
                            : 'border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center font-mono text-[9px] font-black ${
                            idx === 0 ? 'bg-amber-100 text-amber-800 font-extrabold' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {idx + 1}
                          </span>
                          <div>
                            <span className="font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                              {item.name}
                              {item.isUser && <span className="bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 text-[8px] font-bold px-1 rounded-full uppercase scale-90">you</span>}
                            </span>
                            <span className="text-[9px] text-gray-400 block">{item.style}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-700 dark:text-gray-300 font-mono">{item.score} pts</span>
                          <span className="text-[10px]">
                            {idx === 0 ? '👑' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '🐚'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] text-gray-400 mt-2 font-sans italic text-center">
                    To surpass Kai_Z (88 pts) and win the trophy, equip matching premium accessories and matching items!
                  </p>
                </div>

              </div>
            );
          })()}

          {/* Section listing other contenders */}
          <div className="flex flex-col gap-2 mt-1">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Top Contenders ({contestants.length})</span>
            
            <div className="grid grid-cols-2 gap-3.5">
              {contestants.map((cont) => (
                <div key={cont.uid} className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col pb-3 relative">
                  {/* Small Banner style preview with vector SVG backgrounds */}
                  <div className={`h-11 ${cont.profileBanner === 'twilight' ? 'bg-gradient-to-r from-indigo-700 to-pink-500' : cont.profileBanner === 'sunny' ? 'bg-gradient-to-r from-amber-400 to-orange-300' : 'bg-[#FFF5F8]'} p-2 flex justify-between items-start relative overflow-hidden`}>
                    {cont.profileBanner === 'twilight' && (
                      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full opacity-40" preserveAspectRatio="none">
                          <circle cx="15" cy="20" r="1.2" fill="#FFF" opacity="0.85" />
                          <circle cx="50" cy="15" r="1" fill="#FFF" opacity="0.9" />
                          <circle cx="80" cy="25" r="1.4" fill="#FFF" opacity="0.7" />
                          <path d="M 85,20 C 75,20 70,35 80,45 C 68,35 71,18 85,20 Z" fill="#FDE047" opacity="0.8" />
                          <path d="M 0,72 Q 25,65 50,78 T 100,68 L 100,100 L 0,100 Z" fill="#1E1B4B" opacity="0.5" />
                        </svg>
                      </div>
                    )}
                    {cont.profileBanner === 'sunny' && (
                      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full opacity-45" preserveAspectRatio="none">
                          <circle cx="50" cy="40" r="22" fill="#F59E0B" opacity="0.15" />
                          <circle cx="80" cy="30" r="8" fill="#FFEAA7" opacity="0.8" />
                          <path d="M 0,70 C 25,66 35,74 60,69 C 85,66 95,72 100,70 L 100,100 L 0,100 Z" fill="#F43F5E" opacity="0.4" />
                        </svg>
                      </div>
                    )}

                    <span className="bg-white/80 backdrop-blur-sm text-[8px] px-1.5 py-0.5 rounded font-black text-gray-800 z-10">
                      LV.{cont.level}
                    </span>
                    <span className="text-[10px] select-none z-10">
                      {cont.specialBadge === 'elite' ? '👑' : ''}
                    </span>
                  </div>

                  {/* Character visual drawing inside card */}
                  <div className="px-3 -mt-6">
                    <div className="w-full max-w-[110px] mx-auto aspect-square overflow-hidden bg-gray-50/80 rounded-2xl border border-gray-100">
                      <AnimeAvatar 
                        skinColor={cont.characterSettings.skinColor}
                        hairColor={cont.characterSettings.hairColor}
                        eyeColor={cont.characterSettings.eyeColor}
                        headType={cont.characterSettings.headType}
                        torsoType={cont.characterSettings.torsoType}
                        legsType={cont.characterSettings.legsType}
                        equippedAccessories={cont.equipped.accessories}
                        equippedTop={cont.equipped.top}
                        equippedBottom={cont.equipped.bottom}
                        equippedWig={cont.equipped.wig}
                        level={cont.level}
                        showEffects={false}
                        isMannequin={true}
                      />
                    </div>
                  </div>

                  {/* Character details and vote count */}
                  <div className="px-3 mt-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 truncate">{cont.displayName}</h4>
                      <p className="text-[9px] text-gray-500 leading-normal font-sans italic line-clamp-2 mt-1.5">
                        "{cont.bio}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t pt-2 mt-3 gap-1">
                      <span className="text-[10px] font-black font-mono text-pink-600 flex items-center gap-0.5">
                        💖 {cont.votes}
                      </span>
                      
                      <button
                        onClick={() => handleVote(cont.uid)}
                        className={`h-7 px-3 text-[10px] font-black rounded-lg active:scale-95 duration-100 flex items-center gap-1 ${user.hasVotedToday ? 'bg-gray-100 text-gray-400' : 'bg-red-50 text-[#F7B2B7] hover:bg-red-100/70 border border-[#F7B2B7]/20'}`}
                      >
                        <Heart className="w-3 h-3 fill-current" /> Vote
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        // WARDROBE CHANGING ROOM DRESSING VIEW
        <div className="flex flex-col gap-4">
          
          {/* Active Preview block - Premium Styled Look */}
          <div className="bg-white p-4 rounded-3xl border border-gray-150 shadow-sm flex flex-col gap-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Currently Styled Look</span>
              <span className="text-[9px] bg-red-50 text-[#F7B2B7] font-black px-2 py-0.5 rounded-full uppercase">Summer Setup</span>
            </div>
            
            {/* Preview Mode Toggle Controls */}
            <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl mb-1">
              <button 
                type="button"
                onClick={() => setIsUnifiedPreview(false)}
                className={`flex-1 py-1.5 text-[9px] font-black uppercase rounded-lg transition-all active:scale-95 duration-100 cursor-pointer ${!isUnifiedPreview ? 'bg-white dark:bg-slate-800 text-[#F7B2B7] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                📦 Segmented Parts
              </button>
              <button 
                type="button"
                onClick={() => setIsUnifiedPreview(true)}
                className={`flex-1 py-1.5 text-[9px] font-black uppercase rounded-lg transition-all active:scale-95 duration-100 cursor-pointer ${isUnifiedPreview ? 'bg-white dark:bg-slate-800 text-[#F7B2B7] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                👤 Altogether Preview
              </button>
            </div>

            {isUnifiedPreview ? (
              <div className="w-full max-w-[210px] mx-auto aspect-[4/5] rounded-2xl border border-gray-150 overflow-hidden shadow-md bg-gradient-to-b from-[#FFF5F8]/50 to-[#F7D2C4]/20 p-2 flex items-center justify-center">
                <div className="w-full h-full max-h-[200px]">
                  <AnimeAvatar 
                    skinColor={tempSkin}
                    hairColor={tempHair}
                    eyeColor={tempEye}
                    headType={tempHead}
                    torsoType={tempTorso}
                    legsType={tempLegs}
                    equippedAccessories={tempAcc}
                    equippedTop={tempTop}
                    equippedBottom={tempBot}
                    equippedWig={tempWig}
                    level={user.level}
                    showEffects={false}
                    isMannequin={true}
                  />
                </div>
              </div>
            ) : (
              /* Split stack with Absolutely NO Gap - Custom 3-Segment Format (Blue / Green / Yellow Layout) */
              <div className="w-full max-w-[210px] mx-auto flex flex-col rounded-2xl border border-gray-150 overflow-hidden shadow-md group">
                
                {/* TOP BLUE AREA: HEAD */}
                <div id="blue-head-box" className="relative aspect-[200/80] w-full overflow-hidden bg-[#e0f2fe] flex items-center justify-center transition-all hover:brightness-[1.02]">
                  <div className="absolute top-1.5 left-2 text-[8px] bg-sky-500/90 text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider z-10 shadow-sm backdrop-blur-[1px]">
                    HEAD (BLUE)
                  </div>
                  
                  <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-[0_2px_4px_rgba(14,165,233,0.15)]">
                    {/* Wigs equipped back show on Head */}
                    {tempWig && <g id="blue-area-wig-back">{renderWigSVG(tempWig, 'back')}</g>}
                    {/* Mannequin physical wood top & fabric head model underlay */}
                    <g id="mannequin-head-base">
                      {/* Elegant realistic human head/face (faceless neutral, bald shape) */}
                      {/* Ears */}
                      <ellipse cx="79" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      <ellipse cx="121" cy="53" rx="3.2" ry="5" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Sleek neck */}
                      <path d="M 94,72 C 94,82 95,86 92,86 L 108,86 C 105,86 106,82 106,72 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Balanced head shape covering crown to jawline */}
                      <path d="M 82,50 C 82,34 118,34 118,50 C 118,63 110,72 100,74 C 90,72 82,63 82,50 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Soft dimensional shadow */}
                      <path d="M 82,50 C 82,63 90,72 100,74 C 94,71 90,62 90,50 C 90,38 94,33 100,34 C 88,34 82,38 82,50 Z" fill="#E8D7D2" opacity="0.4" />

                      {/* BEAUTIFUL CUTE ANIMATION DOES EYES FOR MANNEQUIN HEAD */}
                      {/* Shy brows */}
                      <path d="M 80,45 Q 87,42 93,45" fill="none" stroke="#6D554F" strokeWidth="1.2" strokeLinecap="round" />
                      <path d="M 107,45 Q 113,42 120,45" fill="none" stroke="#6D554F" strokeWidth="1.2" strokeLinecap="round" />
                      
                      {/* Top Thick Eyelash curves */}
                      <path d="M 80,52 C 82,46 92,46 94,52" fill="none" stroke="#4A3732" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M 106,52 C 108,46 118,46 120,52" fill="none" stroke="#4A3732" strokeWidth="2.5" strokeLinecap="round" />
                      
                      {/* Secondary eyelashes/wings */}
                      <path d="M 93,51 L 96,49" fill="none" stroke="#4A3732" strokeWidth="1" strokeLinecap="round" />
                      <path d="M 107,51 L 104,49" fill="none" stroke="#4A3732" strokeWidth="1" strokeLinecap="round" />

                      {/* Tonal round irises */}
                      <ellipse cx="87" cy="54" rx="4.8" ry="6.2" fill="#7A5C43" stroke="#4A3732" strokeWidth="1" />
                      <ellipse cx="113" cy="54" rx="4.8" ry="6.2" fill="#7A5C43" stroke="#4A3732" strokeWidth="1" />
                      
                      {/* Dark glossy anime pupil core */}
                      <ellipse cx="87" cy="54.5" rx="2.8" ry="3.8" fill="#2D1C18" />
                      <ellipse cx="113" cy="54.5" rx="2.8" ry="3.8" fill="#2D1C18" />
                      
                      {/* Adorable white sparkle highlights */}
                      <circle cx="85" cy="51.5" r="1.8" fill="#FFFFFF" />
                      <circle cx="89" cy="56.5" r="0.9" fill="#FFFFFF" />
                      <circle cx="111" cy="51.5" r="1.8" fill="#FFFFFF" />
                      <circle cx="115" cy="56.5" r="0.9" fill="#FFFFFF" />

                      {/* Soft sweet pink blush under eyes */}
                      <ellipse cx="80" cy="62" rx="4.5" ry="2" fill="#FF8A8A" opacity="0.45" />
                      <ellipse cx="120" cy="62" rx="4.5" ry="2" fill="#FF8A8A" opacity="0.45" />

                      {/* Tiny happy smiling mouth */}
                      <path d="M 98,64 Q 100,66 102,64" fill="none" stroke="#8C6A62" strokeWidth="1.2" strokeLinecap="round" />
                    </g>
                    {/* Wigs equipped front show on Head */}
                    {tempWig && <g id="blue-area-wig-front">{renderWigSVG(tempWig, 'front')}</g>}
                    {/* Accessories equipped show in the blue HEAD area! */}
                    {tempAcc && (
                      <g id="blue-area-accessories">
                        {tempAcc.includes('starfish') && (
                          <path 
                            d="M 118,36 L 125,43 L 122,52 L 114,48 L 107,52 L 109,43 Z" 
                            fill="#FFFbe0" 
                            stroke="#F2994A" 
                            strokeWidth="1.2" 
                          />
                        )}
                        {tempAcc.includes('flower_crown') && (
                          <g>
                            <ellipse cx="100" cy="36" rx="28" ry="6" fill="none" stroke="#6EE7B7" strokeWidth="2.5" />
                            <circle cx="82" cy="35" r="4.5" fill="#FFEAA7" />
                            <circle cx="91" cy="33" r="5.2" fill="#F7B2B7" />
                            <circle cx="100" cy="32" r="4.8" fill="#FFC0CB" />
                            <circle cx="109" cy="33" r="5.2" fill="#F7B2B7" />
                            <circle cx="118" cy="35" r="4.5" fill="#FFEAA7" />
                          </g>
                        )}
                        {tempAcc.includes('straw_hat') && (
                          <g>
                            <ellipse cx="100" cy="32" rx="44" ry="7.5" fill="#E6C280" stroke="#CDA050" strokeWidth="1.2" />
                            <path d="M 76,31 C 76,10 124,10 124,31 Z" fill="#E6C280" stroke="#CDA050" strokeWidth="1" />
                            <path d="M 77,28 Q 100,31 123,28" fill="none" stroke="#F7B2B7" strokeWidth="2.5" />
                          </g>
                        )}
                        {tempAcc.includes('sunglasses') && (
                          <g>
                            <ellipse cx="86" cy="54" rx="10" ry="7.5" fill="rgba(60,40,45,0.78)" stroke="#F7D2C4" strokeWidth="1.5" />
                            <circle cx="83" cy="51" r="2.5" fill="#FFFFFF" opacity="0.6" />
                            <ellipse cx="114" cy="54" rx="10" ry="7.5" fill="rgba(60,40,45,0.78)" stroke="#F7D2C4" strokeWidth="1.5" />
                            <circle cx="111" cy="51" r="2.5" fill="#FFFFFF" opacity="0.6" />
                            <path d="M 96,53 Q 100,50 104,53" fill="none" stroke="#F7D2C4" strokeWidth="2" strokeLinecap="round" />
                          </g>
                        )}
                        {(tempAcc.includes('necklace') || tempAcc.includes('choker')) && (
                          <g>
                            <ellipse cx="100" cy="80" rx="11" ry="3.2" fill="none" stroke="#FFE3E3" strokeWidth="1.5" />
                            <circle cx="100" cy="83" r="2" fill="#FFFFFF" />
                          </g>
                        )}
                      </g>
                    )}
                  </svg>
                </div>

                {/* MIDDLE GREEN AREA: TORSO */}
                <div id="green-torso-box" className="relative aspect-[200/65] w-full overflow-hidden bg-[#e6fbf3] border-t border-b border-gray-100 flex items-center justify-center transition-all hover:brightness-[1.02]">
                  <div className="absolute top-1.5 left-2 text-[8px] bg-emerald-500/90 text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider z-10 shadow-sm backdrop-blur-[1px]">
                    TORSO (GREEN)
                  </div>

                  <svg viewBox="0 85 200 65" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-[0_2px_4px_rgba(16,185,129,0.15)]">
                    {/* Wigs equipped back show on Torso */}
                    {tempWig && <g id="green-area-wig-back">{renderWigSVG(tempWig, 'back')}</g>}
                    {/* Mannequin high-end tailor's torso form underlay */}
                    <g id="mannequin-torso-base">
                      {/* Sleek, stylish human chest/waist/hip core */}
                      <path d="M 81,92 L 119,92 Q 123,105 120,125 Q 112,143 100,143 Q 88,143 80,125 Q 77,105 81,92 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Left hanging arm */}
                      <path d="M 76,92 C 70,105 66,122 65,138 C 64,145 68,147 70,147 C 72,147 73,138 76,122 C 78,110 80,102 81,96 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Right hanging arm */}
                      <path d="M 124,92 C 130,105 134,122 135,138 C 136,145 132,147 130,147 C 128,147 127,138 124,122 C 122,110 120,102 119,96 Z" fill="#F3E6DF" stroke="#D8C5C0" strokeWidth="1" />
                      {/* Left-side torso light shadow */}
                      <path d="M 81,92 Q 87,105 84,125 Q 92,143 100,143 Q 88,143 80,125 Q 77,105 81,92 Z" fill="#E8D7D2" opacity="0.45" />
                      {/* Gentle clavicle line detail */}
                      <path d="M 90,97 Q 100,100 110,97" stroke="#D8C5C0" strokeWidth="0.8" fill="none" opacity="0.7" />
                    </g>
                    {/* Wigs equipped front show on Torso */}
                    {tempWig && <g id="green-area-wig-front">{renderWigSVG(tempWig, 'front')}</g>}
                    {/* Tops equipped show in the green TORSO area! */}
                    {tempTop && (
                      <g id="green-area-tops">
                        {(() => {
                          const top = tempTop.toLowerCase();
                          if (top.includes('cropped_tank')) {
                            return (
                              <g>
                                {/* Main Crop tank body */}
                                <path 
                                  d="M 74,94 Q 100,102 126,94 Q 128,110 124,124 Q 100,130 76,124 Q 72,110 74,94 Z" 
                                  fill="#F7B2B7" 
                                  stroke="#e0959a" 
                                  strokeWidth="1.2" 
                                />
                                {/* Double contrast sporty straps going up to neck area */}
                                <path d="M 80,94 L 84,80" stroke="#F7B2B7" strokeWidth="2.8" strokeLinecap="round" />
                                <path d="M 120,94 L 116,80" stroke="#F7B2B7" strokeWidth="2.8" strokeLinecap="round" />

                                {/* Contrast White bindings for retro neck and armhole linings */}
                                <path d="M 84,80 Q 100,85 116,80" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
                                <path d="M 74,94 C 80,102 85,96 84,80" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                                <path d="M 126,94 C 120,102 115,96 116,80" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
                                <path d="M 76,124 Q 100,130 124,124" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

                                {/* Knit ribs details in white transparency */}
                                <line x1="88" y1="100" x2="88" y2="120" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                                <line x1="94" y1="101" x2="94" y2="123" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                                <line x1="100" y1="102" x2="100" y2="124" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                                <line x1="106" y1="101" x2="106" y2="123" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                                <line x1="112" y1="100" x2="112" y2="120" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                              </g>
                            );
                          } else if (top.includes('bikini') || top.includes('tube')) {
                            return (
                              <g>
                                <path 
                                  d="M 74,94 Q 100,101 126,94 Q 128,110 124,124 Q 100,132 76,124 Q 72,110 74,94 Z" 
                                  fill="#F7B2B7" 
                                  stroke="#e0959a" 
                                  strokeWidth="1.2" 
                                />
                                {!top.includes('tube') && (
                                  <g>
                                    <path d="M 80,94 L 81,80" stroke="#F7B2B7" strokeWidth="2.5" strokeLinecap="round" />
                                    <path d="M 120,94 L 119,80" stroke="#F7B2B7" strokeWidth="2.5" strokeLinecap="round" />
                                  </g>
                                )}
                              </g>
                            );
                          } else if (top.includes('shoulder_blouse') || top.includes('off_shoulder')) {
                            // Off-shoulder blouse, moved down below shoulders (y=96) with off-shoulder elegance!
                            return (
                              <g>
                                {/* Main blouse body sitting lower at y=96 */}
                                <path 
                                  d="M 75,96 Q 100,103 125,96 Q 128,114 126,134 Q 100,138 74,134 Q 72,114 75,96 Z" 
                                  fill="#FFF0F5" 
                                  stroke="#E2929B" 
                                  strokeWidth="1.2" 
                                />
                                {/* Flounced sleeves/ruffles sitting on the arms but below shoulder line */}
                                {/* Left off-shoulder flounce */}
                                <path d="M 75,96 C 68,96 62,104 60,112 C 65,114 71,106 75,102 Z" fill="#FFF0F5" stroke="#E2929B" strokeWidth="1" />
                                {/* Right off-shoulder flounce */}
                                <path d="M 125,96 C 132,96 138,104 140,112 C 135,114 129,106 125,102 Z" fill="#FFF0F5" stroke="#E2929B" strokeWidth="1" />
                                {/* Elegant central drawstring / chest bow detail */}
                                <path d="M 98,101 L 102,101" stroke="#E2929B" strokeWidth="1.5" />
                                <circle cx="100" cy="101" r="2.5" fill="#F7B2B7" />
                                {/* Gentle flounce/ruffle lines on top edge */}
                                <path d="M 75,96 Q 100,100 125,96" fill="none" stroke="#E2929B" strokeWidth="1" strokeDasharray="2,2" />
                              </g>
                            );
                          } else if (top.includes('hoodie') || top.includes('jacket') || top.includes('sweater')) {
                            return (
                              <g>
                                <path 
                                  d="M 70,80 Q 100,86 130,80 Q 136,108 132,136 Q 100,140 68,136 Q 64,108 70,80 Z" 
                                  fill="#F7D2C4" 
                                  stroke="#e2b9aa" 
                                  strokeWidth="1.5" 
                                />
                                <path d="M 70,80 Q 58,100 52,130 L 60,132 Q 66,102 70,82 Z" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1" />
                                <path d="M 130,80 Q 142,100 148,130 L 140,132 Q 134,102 130,82 Z" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="1" />
                                <path d="M 94,86 L 94,104 M 106,86 L 106,104" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
                              </g>
                            );
                          } else {
                            // Tropical pattern shirt
                            return (
                              <g>
                                <path 
                                  d="M 73,82 L 127,82 Q 130,108 128,136 Q 100,140 72,136 Q 70,108 73,82 Z" 
                                  fill="#FBEACC" 
                                  stroke="#ebda9f" 
                                  strokeWidth="1.2" 
                                />
                                <path d="M 73,82 L 62,96 L 71,100 Z" fill="#FBEACC" stroke="#ebda9f" strokeWidth="1" />
                                <path d="M 127,82 L 138,96 L 129,100 Z" fill="#FBEACC" stroke="#ebda9f" strokeWidth="1" />
                                <path d="M 94,82 L 100,90 L 106,82" fill="none" stroke="#ebda9f" strokeWidth="1.5" />
                              </g>
                            );
                          }
                        })()}
                      </g>
                    )}
                    {tempAcc && (
                      <g id="green-area-accessories">
                        {tempAcc.includes('crossbody_bag') && (
                          <g>
                            <path d="M 72,94 L 126,142" fill="none" stroke="#8a5a36" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
                            <rect x="112" y="126" width="20" height="15" rx="3" fill="#D4A373" stroke="#8a5a36" strokeWidth="1" />
                            <circle cx="122" cy="133.5" r="2" fill="#FFFFFF" />
                          </g>
                        )}
                        {tempAcc.includes('crochet_tote') && (
                          <g>
                            <path d="M 112,126 Q 120,110 128,126" fill="none" stroke="#E6C280" strokeWidth="2" strokeLinecap="round" />
                            <rect x="108" y="126" width="24" height="18" rx="2" fill="#FFF5F8" stroke="#E6C280" strokeWidth="1" />
                            <path d="M 112,126 L 112,144 M 118,126 L 118,144 M 124,126 L 124,144 M 130,126 L 130,144" stroke="#CDA050" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.6" />
                          </g>
                        )}
                        {tempAcc.includes('keychain_charm') && (
                          <g>
                            <path d="M 124,128 L 124,136" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
                            <circle cx="124" cy="128" r="2" fill="none" stroke="#94A3B8" strokeWidth="1" />
                            <path d="M 124,136 C 122,138 122,142 124,146 C 126,142 126,138 124,136 Z" fill="#34D399" stroke="#059669" strokeWidth="0.8" />
                          </g>
                        )}
                        {tempAcc.includes('camera_pouch') && (
                          <g>
                            <path d="M 88,80 L 94,115 M 112,80 L 106,115" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
                            <rect x="92" y="110" width="16" height="12" rx="2.5" fill="#334155" stroke="#1E293B" strokeWidth="1" />
                            <circle cx="100" cy="116" r="3.5" fill="#64748B" stroke="#94A3B8" strokeWidth="0.8" />
                            <circle cx="101" cy="115" r="1" fill="#FFFFFF" />
                          </g>
                        )}
                        {tempAcc.includes('waist_chain') && (
                          <g>
                            <path d="M 78,138 Q 100,147 122,138" fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3,1.5" />
                            <polygon points="100,144 102,147 105,147 103,149 104,152 100,150 96,152 97,149 95,147 98,147" fill="#FBBF24" />
                          </g>
                        )}
                        {tempAcc.includes('plush_keychain') && (
                          <g>
                            <line x1="120" y1="130" x2="120" y2="136" stroke="#94A3B8" strokeWidth="1" />
                            <circle cx="120" cy="140" r="4.5" fill="#F7D2C4" stroke="#e2b9aa" strokeWidth="0.8" />
                            <circle cx="116" cy="136" r="1.8" fill="#F7D2C4" />
                            <circle cx="124" cy="136" r="1.8" fill="#F7D2C4" />
                            <ellipse cx="120" cy="141" rx="1.5" ry="1" fill="#FFFFFF" />
                          </g>
                        )}
                        {tempAcc.includes('towel_cape') && (
                          <g opacity="0.95">
                            <path d="M 72,92 C 68,96 66,115 64,136 Q 100,138 136,136 C 134,115 132,96 128,92" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1" />
                            <path d="M 76,96 Q 72,115 70,136 M 88,96 Q 84,115 82,136 M 112,96 Q 116,115 118,136 M 124,96 Q 128,115 130,136" fill="none" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.6" />
                          </g>
                        )}
                        {tempAcc.includes('water_sling') && (
                          <g>
                            <path d="M 74,94 L 115,138" fill="none" stroke="#F7B2B7" strokeWidth="1.8" strokeLinecap="round" />
                            <rect x="110" y="126" width="10" height="18" rx="2" fill="#0EA5E9" stroke="#0284C7" strokeWidth="0.8" />
                            <rect x="113" y="122" width="4" height="4" rx="0.5" fill="#FFEAA7" />
                          </g>
                        )}
                      </g>
                    )}
                  </svg>
                </div>

                {/* BOTTOM YELLOW AREA: LEGS */}
                <div id="yellow-legs-box" className="relative aspect-[200/105] w-full overflow-hidden bg-[#fffbeb] flex items-center justify-center transition-all hover:brightness-[1.02]">
                  <div className="absolute top-1.5 left-2 text-[8px] bg-amber-500/90 text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider z-10 shadow-sm backdrop-blur-[1px]">
                    LEGS (YELLOW)
                  </div>

                  <svg viewBox="0 145 200 105" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-[0_2px_4px_rgba(245,158,11,0.15)]">
                    {/* Mannequin stand and hip form underlay */}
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
                    {/* Bottoms equipped show in the yellow LEGS area! */}
                    {tempBot && (
                      <g id="yellow-area-bottoms">
                        {(() => {
                          const bottom = tempBot.toLowerCase();
                          if (bottom.includes('denim_shorts') || bottom.includes('high_shorts') || bottom.includes('cargo')) {
                            return (
                              <g>
                                <path 
                                  d="M 76,134 L 124,134 Q 127,148 126,160 L 105,160 Q 100,150 95,160 L 74,160 Q 73,148 76,134 Z" 
                                  fill="#3b5b8c" 
                                  stroke="#2d4363" 
                                  strokeWidth="1.2" 
                                />
                                <path d="M 80,136 Q 84,147 90,144 M 120,136 Q 116,147 110,144" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.8" />
                              </g>
                            );
                          } else if (bottom.includes('skirt') || bottom.includes('tennis')) {
                            return (
                              <g>
                                <path 
                                  d="M 76,134 L 124,134 Q 134,152 138,178 Q 100,188 62,178 Q 66,152 76,134 Z" 
                                  fill="#FFF5F8" 
                                  stroke="#F7B2B7" 
                                  strokeWidth="1.2" 
                                />
                                <path d="M 86,134 Q 80,165 71,175 M 100,134 L 100,180 M 114,134 Q 120,165 129,175" fill="none" stroke="#F7D2C4" strokeWidth="1" opacity="0.6" />
                              </g>
                            );
                          } else if (bottom.includes('bikini')) {
                            return (
                              <path 
                                d="M 76,134 Q 100,144 124,134 Q 125,137 115,155 Q 100,163 85,155 Q 75,137 76,134 Z" 
                                fill="#F7B2B7" 
                                stroke="#e0959a" 
                                strokeWidth="1.2" 
                              />
                            );
                          } else if (bottom.includes('pants') || bottom.includes('jogger')) {
                            return (
                              <path 
                                d="M 76,134 L 124,134 Q 127,175 123,222 L 107,222 L 101,155 L 99,155 L 93,222 L 77,222 Q 73,175 76,134 Z" 
                                fill="#34D399" 
                                stroke="#059669" 
                                strokeWidth="1" 
                              />
                            );
                          }
                          return null;
                        })()}
                      </g>
                    )}
                    {tempAcc && tempAcc.includes('leg_warmers') && (
                      <g id="yellow-area-leg-warmers">
                        {/* Left leg warmer cuff */}
                        <rect x="63" y="230" width="16" height="12" rx="3" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1" />
                        <line x1="67" y1="230" x2="67" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                        <line x1="71" y1="230" x2="71" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                        <line x1="75" y1="230" x2="75" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />

                        {/* Right leg warmer cuff */}
                        <rect x="121" y="230" width="16" height="12" rx="3" fill="#FFEAE9" stroke="#E0C6C5" strokeWidth="1" />
                        <line x1="125" y1="230" x2="125" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                        <line x1="129" y1="230" x2="129" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                        <line x1="133" y1="230" x2="133" y2="242" stroke="#E0959A" strokeWidth="0.8" opacity="0.6" />
                      </g>
                    )}
                  </svg>
                </div>

              </div>
            )}
          </div>

          {/* Owned cosmetic inventory selectors */}
          <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex flex-col gap-3">
            <span className="text-xs font-bold text-gray-800">Dress Purchased Items</span>

            {/* Accessories list */}
            <div>
              <span className="text-[10px] text-gray-400 font-bold block mb-2">Equip Accessories:</span>
              {getOwnedAccessoryItems().length === 0 ? (
                <span className="text-[11px] text-gray-400 italic block py-1">No accessories owned yet. Browse Catalyst Shop!</span>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setTempAcc('')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${tempAcc === '' ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-[#F7B2B7]' : 'bg-gray-50/50 hover:border-gray-200 text-gray-400'}`}
                  >
                    <span className="text-xl">🚫</span>
                    <span className="text-[10px] font-bold">Bare Accent</span>
                  </button>
                  {getOwnedAccessoryItems().map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTempAcc(item.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${tempAcc === item.id ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-gray-800' : 'bg-gray-50/50 text-gray-600 hover:border-gray-200'}`}
                    >
                      <span className="text-2xl filter drop-shadow select-none">{getItemEmoji(item.id)}</span>
                      <span className="text-[10px] font-bold truncate w-full text-center">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tops selection */}
            <div className="border-t pt-3">
              <span className="text-[10px] text-gray-400 font-bold block mb-2">Equip Tops:</span>
              {getOwnedTopItems().length === 0 ? (
                <span className="text-[11px] text-gray-400 italic block py-1">No custom tops owned. Wearing Starter tank top.</span>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setTempTop('')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${tempTop === '' ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-[#F7B2B7]' : 'bg-gray-50/50 hover:border-gray-200 text-gray-400'}`}
                  >
                    <span className="text-xl">👕</span>
                    <span className="text-[10px] font-bold">Starter Tank</span>
                  </button>
                  {getOwnedTopItems().map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTempTop(item.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${tempTop === item.id ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-gray-800' : 'bg-gray-50/50 text-gray-600 hover:border-gray-200'}`}
                    >
                      <span className="text-2xl filter drop-shadow select-none">{getItemEmoji(item.id)}</span>
                      <span className="text-[10px] font-bold truncate w-full text-center">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bottoms selection */}
            <div className="border-t pt-3">
              <span className="text-[10px] text-gray-400 font-bold block mb-2">Equip Bottoms:</span>
              {getOwnedBottomItems().length === 0 ? (
                <span className="text-[11px] text-gray-400 italic block py-1">No bottoms owned. Wearing Starter linen pants.</span>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setTempBot('')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${tempBot === '' ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-[#F7B2B7]' : 'bg-gray-50/50 hover:border-gray-200 text-gray-400'}`}
                  >
                    <span className="text-xl">👖</span>
                    <span className="text-[10px] font-bold">Starter Pants</span>
                  </button>
                  {getOwnedBottomItems().map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTempBot(item.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${tempBot === item.id ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-gray-800' : 'bg-gray-50/50 text-gray-600 hover:border-gray-200'}`}
                    >
                      <span className="text-2xl filter drop-shadow select-none">{getItemEmoji(item.id)}</span>
                      <span className="text-[10px] font-bold truncate w-full text-center">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wigs selection */}
            <div className="border-t pt-3">
              <span className="text-[10px] text-gray-400 font-bold block mb-2">Equip Custom Wigs:</span>
              {getOwnedWigItems().length === 0 ? (
                <span className="text-[11px] text-gray-400 italic block py-1">No custom wigs owned yet. Get one from the Catalyst Shop!</span>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setTempWig('')}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${tempWig === '' ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-[#F7B2B7]' : 'bg-gray-50/50 hover:border-gray-200 text-gray-400'}`}
                  >
                    <span className="text-xl">🚫</span>
                    <span className="text-[10px] font-bold">Default Hair</span>
                  </button>
                  {getOwnedWigItems().map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTempWig(item.id)}
                      className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${tempWig === item.id ? 'border-[#F7B2B7] bg-[#FFF5F8]/70 text-gray-800' : 'bg-gray-50/50 text-gray-600 hover:border-gray-200'}`}
                    >
                      <span className="text-2xl filter drop-shadow select-none">{getItemEmoji(item.id)}</span>
                      <span className="text-[10px] font-bold truncate w-full text-center">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Wardrobe Save/Reset Controller Action items */}
          <div className="flex gap-3">
            <button
              onClick={handleResetOutfitEdits}
              className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs rounded-xl transition-all"
            >
              Reset Edits
            </button>
            <button
              onClick={handleSaveOutfit}
              className="flex-1 py-3 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white font-black text-xs rounded-xl shadow-sm transition-all"
            >
              Save Dynamic Outfit
            </button>
          </div>

        </div>
      )}

      {/* 1. STYLING SYNERGY & SCORE CODES CHEAT-SHEET MODAL */}
      {isFashionGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-amber-200 rounded-3xl p-5 shadow-2.5xl flex flex-col gap-4 text-left">
            <div className="flex justify-between items-center pb-2 border-b">
              <div>
                <span className="text-[9px] font-black uppercase text-amber-600 tracking-wider">Runway Secrets</span>
                <h3 className="text-sm font-black text-slate-805 dark:text-slate-100">Weekly Outfit Synergy Rulebook</h3>
              </div>
              <button 
                onClick={() => setIsFashionGuideOpen(false)}
                className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-gray-150 rounded-full text-xs font-bold text-gray-500"
              >
                ✕
              </button>
            </div>

            <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
              To win the Weekly Fashion contest, you must score <span className="font-bold text-slate-800 dark:text-gray-200">89+ points</span>. The jury judges your equipped accessories & coloring using three specific guidelines:
            </p>

            <div className="flex flex-col gap-2.5 max-h-72 overflow-y-auto pr-1">
              {/* Combo 1 */}
              <div className="bg-amber-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-amber-100/50">
                <span className="text-[10px] font-black text-amber-700 flex items-center justify-between">
                  <span>🌺 1. Tropical Paradise Set</span>
                  <span className="font-mono bg-amber-100 px-1.5 py-0.2 rounded text-[8.5px]">+25 Synergy</span>
                </span>
                <p className="text-[9.5px] text-gray-400 mt-1">
                  <span className="font-medium text-slate-700 dark:text-gray-300">Equip:</span> Hawaiian / Tropical Shirt + Beach Skirt / Floral Pants + Straw Hat / Tropical Flower Clip
                </p>
              </div>

              {/* Combo 2 */}
              <div className="bg-sky-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-sky-100/50">
                <span className="text-[10px] font-black text-sky-700 flex items-center justify-between">
                  <span>🧜‍♀️ 2. Ocean Reef Collector Set</span>
                  <span className="font-mono bg-sky-100 px-1.5 py-0.2 rounded text-[8.5px]">+23 Synergy</span>
                </span>
                <p className="text-[9.5px] text-gray-400 mt-1">
                  <span className="font-medium text-slate-700 dark:text-gray-300">Equip:</span> Bikini / Cropped Tank + Bikini bottoms / Sarong + Seashell Necklace / Starfish Clip
                </p>
              </div>

              {/* Combo 3 */}
              <div className="bg-pink-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-pink-100/50">
                <span className="text-[10px] font-black text-pink-700 flex items-center justify-between">
                  <span>🌸 3. Island Blossom Princess Set</span>
                  <span className="font-mono bg-pink-100 px-1.5 py-0.2 rounded text-[8.5px]">+22 Synergy</span>
                </span>
                <p className="text-[9.5px] text-gray-400 mt-1">
                  <span className="font-medium text-slate-700 dark:text-gray-300">Equip:</span> Blouse / Crochet top + Maxi Skirt + Flower Crown / Butterfly Pin / Scrunchie
                </p>
              </div>

              {/* Combo 4 */}
              <div className="bg-emerald-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-emerald-100/50">
                <span className="text-[10px] font-black text-emerald-700 flex items-center justify-between">
                  <span>🌊 4. Pro Beach Surfer Set</span>
                  <span className="font-mono bg-emerald-100 px-1.5 py-0.2 rounded text-[8.5px]">+21 Synergy</span>
                </span>
                <p className="text-[9.5px] text-gray-400 mt-1">
                  <span className="font-medium text-slate-700 dark:text-gray-300">Equip:</span> Surf Jersey + Cargo Shorts / Denim + Beach Visor / Water Sling / Surf keychain
                </p>
              </div>

              {/* Combo 5 */}
              <div className="bg-purple-50/50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-purple-100/50">
                <span className="text-[10px] font-black text-purple-700 flex items-center justify-between">
                  <span>🕶️ 5. Riviera Elite Sunglasses Set</span>
                  <span className="font-mono bg-purple-100 px-1.5 py-0.2 rounded text-[8.5px]">+20 Synergy</span>
                </span>
                <p className="text-[9.5px] text-gray-400 mt-1">
                  <span className="font-medium text-slate-700 dark:text-gray-300">Equip:</span> Halter / Knit top + Linen Pants / High shorts + Heart / Oversized Sunglasses
                </p>
              </div>

              {/* Core tips */}
              <div className="bg-slate-50 p-2 rounded-xl border text-[9.5px] text-gray-500">
                <span className="font-extrabold text-slate-750 block mb-0.5">🎨 Palette Harmony (up to 30 pts):</span>
                Dyed Premium Hair colors (Pink, Purple, Blonde) combined with Sunkissed custom skin tones unlock higher color contrast ratings!
              </div>

              <div className="bg-slate-50 p-2 rounded-xl border text-[9.5px] text-gray-500">
                <span className="font-extrabold text-slate-750 block mb-0.5">🎒 Styling depth (up to 30 pts):</span>
                Do not leave slots bare! Equip customized accessories, tops, and bottoms to replace starter defaults and max out depth points.
              </div>
            </div>

            <button
              onClick={() => {
                setIsFashionGuideOpen(false);
                setSubView('wardrobe');
              }}
              className="w-full py-2.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white text-xs font-black rounded-xl uppercase transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              👗 Open Changing Room to Style Combo!
            </button>
          </div>
        </div>
      )}

      {/* 2. THREE-STAGE IMMERSIVE JURY EVALUATION TRIAL MODULE */}
      {isJuryTrialOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in font-sans">
          {(() => {
            const userScore = calculateFashionScore({
              accessories: user.equippedItems.accessories,
              top: user.equippedItems.top,
              bottom: user.equippedItems.bottom,
              skinColor: user.characterSettings.skinColor,
              hairColor: user.characterSettings.hairColor,
              eyeColor: user.characterSettings.eyeColor
            }, user.displayName || 'You');

            return (
              <div className="w-full max-w-sm bg-slate-900 border border-slate-700 text-slate-100 rounded-3xl p-5 shadow-2xl relative overflow-hidden flex flex-col gap-4 text-center">
                
                {/* Decorative spotlight beam flare */}
                <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-amber-400/10 to-transparent blur-xl pointer-events-none" />

                {/* Trial Screen Headers */}
                <div className="z-10 flex flex-col items-center">
                  <span className="text-[9px] font-black uppercase tracking-widest text-amber-400 animate-pulse">⭐ BEACH FRONT COUTURE TRIAL ⭐</span>
                  <h3 className="text-base font-black text-white mt-1">Weekly Style Judgment</h3>
                </div>

                {/* STEP 1: GRADED BY COCO CHANEL-SLOTH */}
                {trialPhase === 'grading_sloth' && (
                  <div className="z-10 flex flex-col items-center gap-2 py-4 animate-in zoom-in-95 duration-500">
                    <div className="relative w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border-2 border-amber-300">
                      <span className="text-4xl animate-bounce">🦥</span>
                      <span className="absolute -bottom-1 bg-amber-400 text-slate-950 font-black text-[7px] py-0.2 px-1.5 rounded-full uppercase">Jurist 1</span>
                    </div>
                    <span className="text-sm font-black text-amber-200 mt-1">Coco Chanel-Sloth 🐢</span>
                    <p className="text-[11px] text-slate-300 italic px-2 max-w-xs mt-1">
                      {userScore.juryComments.sloth}
                    </p>
                    <div className="flex gap-1.5 mt-2.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Inspecting hat & confort...</span>
                    </div>
                  </div>
                )}

                {/* STEP 2: GRADED BY MR. CRABBY */}
                {trialPhase === 'grading_crab' && (
                  <div className="z-10 flex flex-col items-center gap-2 py-4 animate-in zoom-in-95 duration-500">
                    <div className="relative w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border-2 border-[#F7B2B7]">
                      <span className="text-4xl animate-pulse">🦀</span>
                      <span className="absolute -bottom-1 bg-[#F7B2B7] text-slate-950 font-black text-[7px] py-0.2 px-1.5 rounded-full uppercase">Jurist 2</span>
                    </div>
                    <span className="text-sm font-black text-[#F7B2B7] mt-1">Mr. Crabby 🐚</span>
                    <p className="text-[11px] text-slate-300 italic px-2 max-w-xs mt-1">
                      {userScore.juryComments.crab}
                    </p>
                    <div className="flex gap-1.5 mt-2.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Measuring beach shell ratio...</span>
                    </div>
                  </div>
                )}

                {/* STEP 3: GRADED BY GIGI HADID-SEAGULL */}
                {trialPhase === 'grading_seagull' && (
                  <div className="z-10 flex flex-col items-center gap-2 py-4 animate-in zoom-in-95 duration-500">
                    <div className="relative w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border-2 border-sky-400">
                      <span className="text-4xl animate-bounce">🐦</span>
                      <span className="absolute -bottom-1 bg-sky-400 text-slate-950 font-black text-[7px] py-0.2 px-1.5 rounded-full uppercase">Jurist 3</span>
                    </div>
                    <span className="text-sm font-black text-sky-300 mt-1">Gigi Hadid-Seagull 💅</span>
                    <p className="text-[11px] text-slate-300 italic px-2 max-w-xs mt-1">
                      {userScore.juryComments.seagull}
                    </p>
                    <div className="flex gap-1.5 mt-2.5 items-center">
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Gazing at color palette rhythm...</span>
                    </div>
                  </div>
                )}

                {/* STATS RESOLUTIONS / CONCLUDING SCORECARD */}
                {trialPhase === 'result' && (
                  <div className="z-10 flex flex-col items-center gap-3 py-1.5 animate-in slide-in-from-bottom duration-700">
                    
                    {userScore.totalScore >= 89 ? (
                      /* Success display */
                      <div className="flex flex-col items-center gap-1 bg-[#FFFDF9]/10 p-3 rounded-2xl border border-dashed border-amber-300 w-full">
                        <span className="text-3xl">👑🌟🏆</span>
                        <h4 className="text-sm font-black text-amber-200">Weekly Champion Stylist!</h4>
                        <p className="text-[11.5px] text-green-300 max-w-xs px-1 text-center font-bold">
                          The beach-council is overwhelmed! You beat Kai_Z (88 pts) with your ultimate {userScore.styleName} set!
                        </p>
                        <div className="bg-amber-400/20 px-3 py-1.5 rounded-xl text-amber-300 border border-amber-500 text-[10.5px] font-mono font-black mt-2">
                          Reward: +150 Coins & Elite Crest Title Unlocked!
                        </div>
                      </div>
                    ) : (
                      /* Participation display */
                      <div className="flex flex-col items-center gap-1 bg-slate-800/60 p-3 rounded-2xl border border-dashed border-slate-700 w-full">
                        <span className="text-3xl">🥈🐚🌊</span>
                        <h4 className="text-sm font-black text-slate-200">Honorable Beach Award</h4>
                        <p className="text-[10.5px] text-slate-400 max-w-xs px-1 text-center leading-relaxed">
                          Fierce beach contest! Your style score of <span className="text-[#F7B2B7] font-black">{userScore.totalScore} pts</span> didn't quite surpass Kai_Z (88 pts) yet.
                        </p>
                        <p className="text-[9.5px] text-emerald-400 max-w-xs text-center italic mt-1 font-semibold">
                          Jury gifted you +20 Coins. Equip premium sets to style better!
                        </p>
                        <div className="bg-slate-700/60 px-3 py-1 rounded-xl text-slate-300 text-[10.5px] font-mono font-black mt-2">
                          Reward: +20 Coins Participation Gift
                        </div>
                      </div>
                    )}

                    {/* Numeric breakdown bars */}
                    <div className="w-full flex flex-col gap-2 bg-slate-950/40 p-3 rounded-xl text-left border border-slate-800">
                      <span className="text-[10px] font-black uppercase text-slate-405">Official Scores Breakdown:</span>
                      
                      {/* Theme bar */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between text-[9px] text-gray-300">
                          <span>Set & Theme Synergy Match</span>
                          <span className="font-mono">{userScore.themeMatchScore} / 40</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div className="bg-rose-450 h-full rounded-full" style={{ width: `${(userScore.themeMatchScore / 40) * 100}%` }} />
                        </div>
                      </div>

                      {/* Color palette */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between text-[9px] text-gray-300">
                          <span>Palette Harmony Index</span>
                          <span className="font-mono">{userScore.colorHarmonyScore} / 30</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div className="bg-sky-400 h-full rounded-full" style={{ width: `${(userScore.colorHarmonyScore / 30) * 100}%` }} />
                        </div>
                      </div>

                      {/* Styling depth */}
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between text-[9px] text-gray-300">
                          <span>Slot Occupancy & Depth</span>
                          <span className="font-mono">{userScore.stylingDepthScore} / 30</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div className="bg-yellow-405 h-full rounded-full" style={{ width: `${(userScore.stylingDepthScore / 30) * 100}%` }} />
                        </div>
                      </div>

                      {/* Final score indicator */}
                      <div className="flex justify-between items-center border-t border-slate-800 pt-2 mt-1">
                        <span className="text-[10.5px] font-extrabold text-slate-205">Total Styling Core Score:</span>
                        <span className="text-md font-black text-amber-400 font-mono">{userScore.totalScore} / 100</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsJuryTrialOpen(false);
                        setTrialPhase('idle');
                      }}
                      className="w-full py-2.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white font-black text-xs rounded-xl uppercase active:scale-95 duration-100 uppercase cursor-pointer shadow-sm"
                    >
                      🌅 Excellent, let me refine my look!
                    </button>
                  </div>
                )}

              </div>
            );
          })()}
        </div>
      )}

    </div>
  );
}


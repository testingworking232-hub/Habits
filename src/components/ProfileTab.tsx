import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ALL_COSMETICS } from '../data';
import { Lock, Settings, RefreshCw, Sparkles, Moon, Sun, AlertTriangle, ShieldCheck, Mail, Globe, Repeat, Heart } from 'lucide-react';
import StarfishPFP from './StarfishPFP';

interface ProfileTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  triggerToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onDataReset: () => void;
}

export default function ProfileTab({
  user,
  setUser,
  triggerToast,
  isDarkMode,
  setIsDarkMode,
  onDataReset
}: ProfileTabProps) {
  
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [editBioMode, setEditBioMode] = useState(false);
  const [bioText, setBioText] = useState(user.bio);
  const [displayNameText, setDisplayNameText] = useState(user.displayName);
  
  // Update state if user changes externally
  React.useEffect(() => {
    setBioText(user.bio);
    setDisplayNameText(user.displayName);
  }, [user.bio, user.displayName]);

  // Trading Sim state
  const [selectedOfferItem, setSelectedOfferItem] = useState('');
  const [selectedRequestItem, setSelectedRequestItem] = useState('');
  const [tradeSuccess, setTradeSuccess] = useState(false);

  // Profile Colors list
  const THEME_COLORS = [
    { name: 'Pink (Default)', hex: '#F7B2B7' },
    { name: 'Orange', hex: '#F7D2C4' },
    { name: 'Yellow Gold', hex: '#FBEACC' },
    { name: 'Mint Green', hex: '#A7F3D0' },
    { name: 'Sky Blue', hex: '#93C5FD' },
    { name: 'Royal Purple', hex: '#C084FC' },
    { name: 'Dark Slate', hex: '#475569' }
  ];

  const handleSaveBio = () => {
    if (!displayNameText.trim()) {
      triggerToast('⚠️ Username cannot be empty!', 'warning');
      return;
    }
    setUser(prev => ({ ...prev, displayName: displayNameText.trim(), bio: bioText }));
    setEditBioMode(false);
    triggerToast('📝 Updated your stylist profile!', 'success');
  };

  const handleColorThemeSelection = (hexColor: string) => {
    if (!user.isColorUnlocked) {
      triggerToast('🔒 Buy "Color Your Profile" in Catalyst Shop (300 Coins) to unlock custom color setups!', 'warning');
      return;
    }
    setUser(prev => ({ ...prev, activeProfileColor: hexColor }));
    triggerToast(`🎨 App theme custom accent color saved to profile!`, 'success');
  };

  const handleSimulateTrade = () => {
    if (!selectedOfferItem || !selectedRequestItem) {
      triggerToast('Please pick both an item to offer and an item to request.', 'warning');
      return;
    }

    const offerItem = ALL_COSMETICS.find(item => item.id === selectedOfferItem);
    const requestItem = ALL_COSMETICS.find(item => item.id === selectedRequestItem);

    if (!offerItem || !requestItem) {
      triggerToast('⚠️ Invalid items selected!', 'warning');
      return;
    }

    // Standard Requirement 1: Category Match
    if (offerItem.category !== requestItem.category) {
      triggerToast(`⚠️ Category Mismatch! You can only trade items that are of the same type: a ${offerItem.category} for a ${requestItem.category}!`, 'warning');
      return;
    }

    // Standard Requirement 2: Financial/Value Balance & Barter Premium Standard
    let coinsCost = 0;
    if (offerItem.price < requestItem.price) {
      const priceDifference = requestItem.price - offerItem.price;
      const premiumFee = 20;
      coinsCost = priceDifference + premiumFee;

      if (user.coins < coinsCost) {
        triggerToast(`❌ Proposal Declined! To trade up from ${offerItem.name} (${offerItem.price} Coins) to ${requestItem.name} (${requestItem.price} Coins), you must pay the value difference (${priceDifference} Coins) plus a standard 20 Coins premium fee. Total required: ${coinsCost} Gold. You only have ${user.coins} Gold!`, 'warning');
        return;
      }
    }

    // Trade logic
    const userOwned = [...user.ownedItems];
    
    // Remove offered item, add requested item
    const index = userOwned.indexOf(selectedOfferItem);
    if (index > -1) {
      userOwned.splice(index, 1);
    }
    userOwned.push(selectedRequestItem);

    setUser(prev => ({
      ...prev,
      ownedItems: userOwned,
      coins: prev.coins - coinsCost,
      // Clear equipped slots if we traded the item away
      equippedItems: {
        accessories: prev.equippedItems.accessories === selectedOfferItem ? undefined : prev.equippedItems.accessories,
        top: prev.equippedItems.top === selectedOfferItem ? undefined : prev.equippedItems.top,
        bottom: prev.equippedItems.bottom === selectedOfferItem ? undefined : prev.equippedItems.bottom,
      }
    }));

    setSelectedOfferItem('');
    setSelectedRequestItem('');
    setTradeSuccess(true);
    if (coinsCost > 0) {
      triggerToast(`🤝 Trade proposal accepted! Paid ${coinsCost} Gold difference fee and swapped ${offerItem.name} for ${requestItem.name}!`, 'success');
    } else {
      triggerToast(`🤝 Trade proposal accepted! Swapped equal/high value ${offerItem.name} for ${requestItem.name} for free!`, 'success');
    }
    setTimeout(() => setTradeSuccess(false), 3000);
  };

  // Get items the user actually owns to trade away (excluding specials)
  const getTradableOwnedItems = () => {
    const ownedIds = user.ownedItems;
    return ALL_COSMETICS.filter(item => ownedIds.includes(item.id) && item.category !== 'special');
  };

  // Get items user does not own to trade for
  const getTradableUnownedItems = () => {
    const ownedIds = user.ownedItems;
    return ALL_COSMETICS.filter(item => !ownedIds.includes(item.id) && item.category !== 'special');
  };

  const isTradeUnlocked = user.level >= 5;

  // Dynamic customized styling for page "bubbles" matching stylist color accent
  const bubbleStyle = {
    borderColor: `${user.activeProfileColor}35`,
    backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.45)' : `${user.activeProfileColor}08`,
  };

  return (
    <div className="flex flex-col gap-4 pb-4">
      
      {/* Bio Customizer Section */}
      <div 
        className="p-4 rounded-2xl border flex flex-col gap-3 transition-colors duration-300 shadow-sm"
        style={bubbleStyle}
      >
        <div 
          className="flex justify-between items-center p-2 rounded-xl border transition-colors duration-300"
          style={{
            backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.5)' : `${user.activeProfileColor}15`,
            borderColor: `${user.activeProfileColor}25`,
          }}
        >
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200">Runner Stylist Profile</span>
          <button 
            onClick={() => {
              if (editBioMode) handleSaveBio();
              else {
                setDisplayNameText(user.displayName);
                setBioText(user.bio);
                setEditBioMode(true);
              }
            }} 
            style={{ color: user.activeProfileColor }}
            className="text-xs font-bold hover:opacity-80 transition-opacity hover:underline"
          >
            {editBioMode ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>

        {editBioMode ? (
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block mb-1">Username / Runner Alias</label>
              <input
                type="text"
                value={displayNameText}
                onChange={(e) => setDisplayNameText(e.target.value)}
                maxLength={25}
                style={{ borderColor: `${user.activeProfileColor}50` }}
                className="w-full text-xs p-2.5 rounded-xl border outline-none font-sans font-medium bg-white dark:bg-slate-900 dark:text-white"
                placeholder="Enter username..."
              />
            </div>
            <div>
              <label className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider block mb-1">Bio / Tagline</label>
              <textarea
                value={bioText}
                onChange={(e) => setBioText(e.target.value)}
                maxLength={100}
                style={{ borderColor: `${user.activeProfileColor}50` }}
                className="w-full text-xs p-2.5 rounded-xl border outline-none font-sans bg-white dark:bg-slate-900 dark:text-white"
                rows={2}
                placeholder="Type your runway tagline..."
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mb-0.5 animate-pulse">Stylist ID</span>
              <p className="text-sm font-black text-gray-800 dark:text-gray-200 font-mono">
                @{user.displayName || 'Anonymous'}
              </p>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mb-0.5">Tagline</span>
              <p 
                className="text-xs text-gray-500 italic block leading-relaxed p-2.5 rounded-xl border border-dashed transition-all duration-300"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.3)' : `${user.activeProfileColor}05`,
                  borderColor: `${user.activeProfileColor}30`,
                  color: isDarkMode ? '#cbd5e1' : '#4b5563',
                }}
              >
                "{user.bio || 'Productive summer athlete and scholar in training!'}"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Profile Colors Unlock Option */}
      <div 
        className="p-4 rounded-2xl border flex flex-col gap-2.5 transition-colors duration-300 shadow-sm"
        style={bubbleStyle}
      >
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Stylist Custom Color Accent</span>
          {!user.isColorUnlocked && (
            <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[9px] px-2 py-0.5 rounded font-black uppercase flex items-center gap-0.5">
              <Lock className="w-2.5 h-2.5" /> Blocked
            </span>
          )}
        </div>
        <p className="text-[10px] text-gray-400 leading-relaxed">
          {!user.isColorUnlocked 
            ? 'Unlock custom profile paint options by buying Color Your Profile in Catalyst Shop for 300 Coins!'
            : 'Select your customizable theme focus color below to recolor all bubbles and headers instantly!'}
        </p>

        <div className="flex flex-wrap gap-2.5 mt-1">
          {THEME_COLORS.map((col) => (
            <button
              key={col.hex}
              onClick={() => handleColorThemeSelection(col.hex)}
              style={{ backgroundColor: col.hex }}
              title={col.name}
              className={`w-7 h-7 rounded-xl border-2 transition-all relative ${user.activeProfileColor === col.hex ? 'ring-2 ring-slate-800 scale-110 shadow-sm' : 'hover:scale-105 border-transparent'} ${!user.isColorUnlocked ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'}`}
            >
              {!user.isColorUnlocked && (
                <div className="absolute inset-0 bg-black/10 rounded-xl flex items-center justify-center">
                  <Lock className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Profile Banner Wallpaper Selector Bubble */}
      <div 
        className="p-4 rounded-2xl border flex flex-col gap-3 transition-colors duration-300 shadow-sm"
        style={bubbleStyle}
      >
        <div 
          className="flex justify-between items-center p-2 rounded-xl border transition-colors duration-300"
          style={{
            backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.5)' : `${user.activeProfileColor}15`,
            borderColor: `${user.activeProfileColor}25`,
          }}
        >
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
            🖼️ Style Card Wallpaper
          </span>
          <span 
            style={{ backgroundColor: user.activeProfileColor }}
            className="text-[9px] text-white px-2 py-0.5 rounded-full font-black uppercase tracking-wider"
          >
            {user.profileBanner || 'default'}
          </span>
        </div>
        <p className="text-[10px] text-gray-400 leading-normal">
          Select an elegant high-end backdrop wallpaper displayed instantly on your public shared runway Style Cards:
        </p>

        <div className="grid grid-cols-2 gap-2 mt-1">
          {[
            { id: 'default', name: 'Active Accent Color', style: `linear-gradient(135deg, ${user.activeProfileColor} 0%, ${user.activeProfileColor}cc 100%)` },
            { id: 'twilight', name: 'Cosmic Twilight', style: 'linear-gradient(135deg, #1e1b4b 0%, #31103f 50%, #db2777 100%)', requiresItem: 'banner_twilight' },
            { id: 'sunny', name: 'Sunny Horizon', style: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #f43f5e 100%)', requiresItem: 'banner_sunny' },
            { id: 'ocean', name: 'Ocean Breeze', style: 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)' },
            { id: 'mint', name: 'Bermuda Mint', style: 'linear-gradient(135deg, #34d399 0%, #059669 100%)' }
          ].filter(banner => !banner.requiresItem || user.ownedItems.includes(banner.requiresItem)).map((banner) => {
            const isLocked = banner.requiresItem && !user.ownedItems.includes(banner.requiresItem);
            return (
              <button
                key={banner.id}
                onClick={() => {
                  if (isLocked) {
                    triggerToast(`🔒 "${banner.name}" is locked! Purchase it in the Shop tab first.`, 'warning');
                    return;
                  }
                  setUser(prev => ({ ...prev, profileBanner: banner.id }));
                  triggerToast(`🖼️ Adjusted your style card wallpaper to ${banner.name}!`, 'success');
                }}
                style={{ background: banner.style }}
                className={`h-11 rounded-xl p-2.5 text-left border flex flex-col justify-end transition-all relative overflow-hidden active:scale-95 hover:scale-[1.02] ${
                  (user.profileBanner || 'default') === banner.id 
                    ? 'ring-2 ring-slate-800 border-white font-bold' 
                    : 'border-slate-200/50'
                } ${isLocked ? 'opacity-85' : ''}`}
              >
                <div className="absolute inset-0 bg-transparent" />
                <span className="text-[9px] font-black text-white px-1.5 py-0.5 rounded backdrop-blur-md bg-black/25 uppercase tracking-wide flex items-center gap-1 z-10">
                  {isLocked && <Lock className="w-2.5 h-2.5" />}
                  {banner.name}
                </span>
                {isLocked && (
                  <div className="absolute top-1.5 right-2 text-white/80 bg-black/45 px-1 py-0.5 rounded text-[8px] font-bold z-10 flex items-center gap-0.5">
                    <Lock className="w-2 h-2" /> 400c
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Starfish Profile Picture Color Selector */}
      <div 
        className="p-4 rounded-2xl border flex flex-col gap-3 animate-fade-in shadow-sm transition-colors duration-300"
        style={bubbleStyle}
      >
        <div 
          className="flex justify-between items-center p-2.5 rounded-xl border transition-colors duration-300"
          style={{
            backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.5)' : `${user.activeProfileColor}15`,
            borderColor: `${user.activeProfileColor}25`,
          }}
        >
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
            ⭐ Starfish PFP Customizer
          </span>
          <span 
            className="text-[9px] text-white px-2 py-0.5 rounded-full font-black uppercase tracking-wider"
            style={{ backgroundColor: user.activeProfileColor }}
          >
            Active Avatar
          </span>
        </div>
        
        <p className="text-[10px] text-gray-400 leading-normal">
          Personalize your core starfish companion's shade! Selecting a new dye instantly shifts your primary header profile icon and public runway cards:
        </p>

        <div className="flex items-center gap-4 bg-slate-150/20 dark:bg-slate-900/40 p-3 rounded-2xl border border-dashed border-gray-250 dark:border-slate-700/60">
          {/* Active Starfish Render */}
          <div className="w-16 h-16 shrink-0 bg-white dark:bg-slate-950 border border-gray-150 dark:border-slate-800/60 rounded-2xl p-1.5 shadow-sm flex items-center justify-center relative">
            <StarfishPFP 
              color={user.starfishColor || '#F7B2B7'} 
              showFace={true} 
            />
          </div>

          {/* Swatch options */}
          <div className="flex-1 flex flex-col gap-1.5">
            <span className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wider block">Companion Pigment Swatch</span>
            <div className="grid grid-cols-4 gap-2">
              {[
                { name: 'Coral Pink', hex: '#F7B2B7' },
                { name: 'Sunset Peach', hex: '#F7D2C4' },
                { name: 'Sunlit Gold', hex: '#FCEACC' },
                { name: 'Bermuda Aqua', hex: '#38BDF8' },
                { name: 'Emerald Wave', hex: '#34D399' },
                { name: 'Lagoon Blue', hex: '#6366F1' },
                { name: 'Orchid Dream', hex: '#EC4899' },
                { name: 'Neon Amber', hex: '#F59E0B' }
              ].map((dye) => (
                <button
                  key={dye.hex}
                  onClick={() => {
                    setUser(prev => ({ ...prev, starfishColor: dye.hex }));
                    triggerToast(`⭐ Calibrated starfish companion tone to ${dye.name}!`, 'success');
                  }}
                  title={dye.name}
                  style={{ backgroundColor: dye.hex }}
                  className={`h-6 rounded-lg border transition-all hover:scale-110 active:scale-95 duration-100 ${
                    (user.starfishColor || '#F7B2B7') === dye.hex 
                      ? 'ring-2 ring-slate-700 border-white scale-105 shadow-sm' 
                      : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Item Trading Post Bazaar (Level 5+) */}
      <div 
        className="p-4 rounded-2xl border flex flex-col gap-2.5 relative overflow-hidden transition-colors duration-300 shadow-sm"
        style={bubbleStyle}
      >
        <div 
          className="flex justify-between items-center border-b pb-2"
          style={{ borderColor: `${user.activeProfileColor}20` }}
        >
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
            <Repeat className="w-4 h-4 animate-spin-slow" style={{ color: user.activeProfileColor }} /> Tradepost Bazaar
          </span>
          <span 
            style={{ 
              backgroundColor: `${user.activeProfileColor}15`,
              color: user.activeProfileColor 
            }}
            className="text-[9px] font-black uppercase rounded py-0.5 px-1.5"
          >
            Level 5 Requirement
          </span>
        </div>

        {!isTradeUnlocked ? (
          // LOCKED INTERACTIVE COVER
          <div className="py-6 text-center flex flex-col items-center justify-center gap-2">
            <Lock className="w-9 h-9 text-gray-400 stroke-[1.5]" />
            <h5 className="text-sm font-bold text-gray-700 dark:text-gray-300">Trading System Locked</h5>
            <p className="text-[10px] text-gray-400 max-w-xs leading-normal">
              Accumulate XP under the Summer Arena! Once you evolve your character to <span className="font-semibold" style={{ color: user.activeProfileColor }}>Level 5</span>, you can trade your clothes with simulated NPC competitors on the applet!
            </p>
          </div>
        ) : (
          // UNLOCKED INTERACTIVE TRADE BOARD
          <div className="flex flex-col gap-3 py-1">
            <p className="text-[10px] text-gray-400 leading-normal">
              Trade your unequipped wardrobe cosmetics directly with our beach companions. Offer an owned accessory/bottom and select what you want in return!
            </p>

            {tradeSuccess && (
              <div className="bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-900/40 text-xs p-2 rounded-xl text-center font-bold animate-pulse">
                🎉 Swap Verified! Catalog modified.
              </div>
            )}

            <div className="flex flex-col gap-2 text-xs">
              {/* Offer Selector */}
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-gray-700 dark:text-gray-300 text-[10px]">What will you Offer?</span>
                <select 
                  value={selectedOfferItem}
                  onChange={(e) => setSelectedOfferItem(e.target.value)}
                  className="p-2 border rounded-xl outline-none text-xs text-gray-600 bg-white dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800"
                >
                  <option value="">-- Choose what item to swap away --</option>
                  {getTradableOwnedItems().map(item => (
                    <option key={item.id} value={item.id}>
                      [{item.category.toUpperCase()}] {item.name} (-🪙{item.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Request Selector */}
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-gray-700 dark:text-gray-300 text-[10px]">What do you Request in return?</span>
                <select 
                  value={selectedRequestItem}
                  onChange={(e) => setSelectedRequestItem(e.target.value)}
                  className="p-2 border rounded-xl outline-none text-xs text-gray-600 bg-white dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800"
                >
                  <option value="">-- Choose target boutique item --</option>
                  {getTradableUnownedItems().map(item => (
                    <option key={item.id} value={item.id}>
                      [{item.category.toUpperCase()}] {item.name} (+🪙{item.price})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleSimulateTrade}
                disabled={!selectedOfferItem || !selectedRequestItem}
                style={{
                  backgroundColor: (!selectedOfferItem || !selectedRequestItem) ? undefined : user.activeProfileColor,
                }}
                className={`py-2.5 mt-2 rounded-xl text-xs font-black text-white active:scale-95 duration-100 ${(!selectedOfferItem || !selectedRequestItem) ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'hover:opacity-90 shadow-sm'}`}
              >
                Launch Exchange Proposition
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Global Core app settings (Light/Dark mode, Resets) */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col gap-3">
        <span className="text-xs font-bold text-gray-800 border-b pb-2">Stylist App Preferences</span>

        {/* Theme Toggle */}
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-500 font-medium">Render Darkness Mode</span>
          <button
            onClick={() => {
              setIsDarkMode(!isDarkMode);
              triggerToast(`Applied ${!isDarkMode ? 'Dark' : 'Light'} visual scheme context.`, 'success');
            }}
            className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg font-bold text-gray-700 active:scale-95 duration-100"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-pink-500" />}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* Global Reset */}
        <div className="flex justify-between items-center text-xs border-t pt-3">
          <span className="text-gray-500 font-medium text-red-700">Wipe My summer progress</span>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-bold active:scale-95 duration-100 flex items-center gap-1"
          >
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> Restarts Sandbox
          </button>
        </div>
      </div>

      {/* Information credits block */}
      <div className="bg-gray-100/50 p-4 rounded-2xl border border-gray-200/50 text-center flex flex-col gap-1.5">
        <span className="text-xs font-bold text-gray-700 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-pink-500" /> work it! Guard Info
        </span>
        <p className="text-[10px] text-gray-500 leading-normal font-sans">
          This system uses fully secured on-device local caching combined with cloud-based Firestore synchronization frameworks. Developed as a 3-habit fitness study RPG.
        </p>
        <span className="text-[9px] font-mono text-gray-400">UUID: {user.uid}</span>
      </div>

      {/* Database Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl border border-gray-100 p-5 shadow-2xl relative flex flex-col gap-3.5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h4 className="text-sm font-black">Warning: Fatal Data Deletion</h4>
            </div>

            <p className="text-xs text-gray-600 leading-normal">
              This action is absolute and irreversible! All cumulative levels, acquired cosmetics catalog, earned coin pools, streaks, and history logs will be deleted from your persistent local and cloud partitions.
            </p>

            <div className="flex gap-2 text-xs mt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-xl"
              >
                No, Keep My Vibe
              </button>
              <button
                onClick={() => {
                  onDataReset();
                  setShowResetConfirm(false);
                }}
                className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl active:scale-95 duration-100 shadow-sm"
              >
                Yes, Wipe Everything
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

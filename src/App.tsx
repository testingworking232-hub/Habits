import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Habit } from './types';
import { initFirebaseGracefully, firebaseDb, isRealFirebase, firebaseAuth } from './lib/firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import ArenaTab from './components/ArenaTab';
import StatsTab from './components/StatsTab';
import ShopTab from './components/ShopTab';
import SocialTab from './components/SocialTab';
import ProfileTab from './components/ProfileTab';
import AnimeAvatar from './components/AnimeAvatar';
import StarfishPFP from './components/StarfishPFP';
import GoldCoin from './components/GoldCoin';
import BeachUmbrella from './components/BeachUmbrella';
import BeachBackground from './components/BeachBackground';

import { Award, Trophy, ShoppingBag, Sparkles, LogIn, LogOut, Flame, Heart, ChevronRight, Play } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'work_it_user_data_sandbox';

const LEVEL_BADGES = [
  { level: 1, text: 'Beach Enthusiast', icon: '🏖️' },
  { level: 2, text: 'Tanning 24/7', icon: '☀️' },
  { level: 3, text: 'Hot Like Sun', icon: '🔥' },
  { level: 4, text: 'Mature Fashionista', icon: '👗' },
  { level: 5, text: 'Expert Fashionista', icon: '👑' }
];

const getBadgeForLevel = (lvl: number) => {
  const level = lvl || 1;
  if (level <= 1) return { text: 'Beach Enthusiast', icon: '🏖️' };
  if (level === 2) return { text: 'Tanning 24/7', icon: '☀️' };
  if (level === 3) return { text: 'Hot Like Sun', icon: '🔥' };
  if (level === 4) return { text: 'Mature Fashionista', icon: '👗' };
  return { text: 'Expert Fashionista', icon: '👑' }; // Level 5+
};

export default function App() {
  // Navigation Screens: 'arena' | 'stats' | 'shop' | 'social' | 'profile'
  const [activeTab, setActiveTab] = useState<'arena' | 'stats' | 'shop' | 'social' | 'profile'>('arena');
  const mainScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [activeTab]);
  
  // App Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Authenticated user tracking
  const [authUser, setAuthUser] = useState<any>(null);
  const [dbLoading, setDbLoading] = useState(true);

  // Core User Profile parameters
  const [userProfile, setUserProfile] = useState<UserProfile>({
    uid: 'sandbox_local_stylist',
    displayName: 'Mimi_Runs',
    level: 1,
    xp: 0,
    coins: 1200, // Starting default (sufficient to buy premium wigs immediately)
    ownedItems: [], // ID collections
    equippedItems: {},
    characterSettings: {
      skinColor: '#FFF0E5', // starting "white skinned" as requested
      hairColor: '#1A1A1A', // sleek straight anime black hair
      eyeColor: '#2D3748',   // charcoal slate eyes matching the reference picture
      headType: 'cute',
      torsoType: 'classic',
      legsType: 'classic'
    },
    lastLoginDate: new Date().toISOString().split('T')[0],
    activeProfileColor: '#F7B2B7', // Pink Default
    isColorUnlocked: false,
    profileBanner: 'default',
    starfishColor: '#F7B2B7',
    profileBorder: 'default',
    specialBadge: 'none',
    bio: 'Productive person in training! Fitness & Study are my goals.',
    runwayVotes: 0,
    perfectDaysCount: 0,
    totalCoinsSpent: 0,
    bestStreak: 0,
    hasVotedToday: false,
    weeklyStreakCount: 1 // base calculation streak multiplier
  });

  // Level-up full celebration banner
  const [showLevelUpScreen, setShowLevelUpScreen] = useState(false);
  const [lastLeveledValue, setLastLeveledValue] = useState(1);

  // Preview interactive public profile card modal state
  const [showPublicProfileModal, setShowPublicProfileModal] = useState(false);
  const [isBadgeMenuOpen, setIsBadgeMenuOpen] = useState(false);

  // Toast System
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'info'; id: number } | null>(null);

  // Web Audio Bells Synthesizers for Quest Finish Sound Effects
  const playCompletionSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const playToneNode = (freq: number, start: number, dur: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0.25, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };

      const now = audioCtx.currentTime;
      playToneNode(523.25, now, 0.15); // C5 chime
      playToneNode(783.99, now + 0.1, 0.15); // G5 chime
      playToneNode(1046.50, now + 0.2, 0.3); // C6 bell resonance
    } catch (e) {
      console.log('Audio synthesizers inactive (bypass).');
    }
  };

  const playLevelUpSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const playToneNode = (freq: number, start: number, dur: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0.3, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };

      const now = audioCtx.currentTime;
      playToneNode(261.63, now, 0.18); // C4 fanfare
      playToneNode(329.63, now + 0.12, 0.18); // E4
      playToneNode(392.00, now + 0.24, 0.18); // G4
      playToneNode(523.25, now + 0.36, 0.45); // C5 climax
    } catch (e) {
      console.log('Audio level fanfare bypass.');
    }
  };

  // Toast trigger wrapper
  const triggerToast = (msg: string, type: 'success' | 'warning' | 'info') => {
    if (type === 'success') {
      playCompletionSound();
    }
    const toastId = Math.random();
    setToast({ message: msg, type, id: toastId });
    setTimeout(() => {
      setToast(prev => prev && prev.id === toastId ? null : prev);
    }, 4500);
  };

  // Initialize Firebase and Auth Listeners securely on load
  useEffect(() => {
    const startAuthEngine = async () => {
      const result = await initFirebaseGracefully();
      
      if (result.isReal && result.auth) {
        // Real cloud sync modes
        result.auth.onAuthStateChanged(async (userObj) => {
          if (userObj) {
            setAuthUser(userObj);
            
            // Read profile Doc
            if (result.db) {
              const docRef = doc(result.db, 'users', userObj.uid);
              const snap = await getDoc(docRef);

              if (snap.exists()) {
                const loadedProfile = snap.data() as UserProfile;
                setUserProfile({
                  ...loadedProfile,
                  uid: userObj.uid
                });
                triggerToast(`☁️ Connected to Google Profile: ${loadedProfile.displayName || userObj.displayName}`, 'info');
              } else {
                // Provision initial profile for first log with default models
                const initialDef: UserProfile = {
                  uid: userObj.uid,
                  displayName: userObj.displayName || 'Beach Stylist',
                  level: 1,
                  xp: 10,
                  coins: 150,
                  ownedItems: [],
                  equippedItems: {},
                  characterSettings: { skinColor: '#FFF0E5', hairColor: '#1A1A1A', eyeColor: '#2D3748', headType: 'cute', torsoType: 'classic', legsType: 'classic' },
                  lastLoginDate: new Date().toISOString().split('T')[0],
                  activeProfileColor: '#F7B2B7',
                  isColorUnlocked: false,
                  profileBanner: 'default',
                  starfishColor: '#F7B2B7',
                  profileBorder: 'default',
                  specialBadge: 'none',
                  bio: 'New athlete on the summer runway!',
                  runwayVotes: 0,
                  perfectDaysCount: 0,
                  totalCoinsSpent: 0,
                  bestStreak: 1,
                  hasVotedToday: false,
                  weeklyStreakCount: 1
                };
                await setDoc(docRef, initialDef);
                setUserProfile(initialDef);
                triggerToast('🌴 Welcome to work it! Created your persistent cloud profile!', 'success');
              }
            }
          } else {
            setAuthUser(null);
            // Fall back to localStorage profile if not logged in
            loadSandboxLocalData();
          }
          setDbLoading(false);
        });
      } else {
        // Running entirely in Local mode
        loadSandboxLocalData();
        setDbLoading(false);
      }
    };

    startAuthEngine();
  }, []);

  // Sync profile edits back to active DB or local storage on adjustments
  useEffect(() => {
    if (dbLoading) return;

    const commitLocalUpdates = () => {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userProfile));
    };

    const commitCloudUpdates = async () => {
      if (isRealFirebase && firebaseDb && authUser) {
        try {
          await setDoc(doc(firebaseDb, 'users', authUser.uid), userProfile);
        } catch (e) {
          console.error("Cloud document sync failed.", e);
        }
      }
    };

    // Save locally
    commitLocalUpdates();

    // Auto trigger level up celebration
    if (userProfile.level > lastLeveledValue) {
      setLastLeveledValue(userProfile.level);
      setShowLevelUpScreen(true);
      playLevelUpSound();
      
      const levelUpTimer = setTimeout(() => {
        setShowLevelUpScreen(false);
      }, 4500);
      return () => clearTimeout(levelUpTimer);
    }

    // Save cloud
    commitCloudUpdates();
  }, [userProfile, authUser, dbLoading]);

  // Load sandbox offline data helper
  const loadSandboxLocalData = () => {
    try {
      const offlineCache = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (offlineCache) {
        const cachedObj = JSON.parse(offlineCache);
        setUserProfile(cachedObj);
        setLastLeveledValue(cachedObj.level || 1);
        console.log('Restored offline sandbox progress successfully.');
      } else {
        console.log('No existing offline sandbox found. Default initialized.');
      }
    } catch (e) {
      console.error("Local sandbox loading issue", e);
    }
  };

  // Perform a full visual data wipe
  const handleWipeRestore = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setUserProfile({
      uid: authUser?.uid || 'sandbox_local_stylist',
      displayName: authUser?.displayName || 'Mimi_Runs',
      level: 1,
      xp: 0,
      coins: 120,
      ownedItems: [],
      equippedItems: {},
      characterSettings: { skinColor: '#FFF0E5', hairColor: '#1A1A1A', eyeColor: '#2D3748', headType: 'cute', torsoType: 'classic', legsType: 'classic' },
      lastLoginDate: new Date().toISOString().split('T')[0],
      activeProfileColor: '#F7B2B7',
      isColorUnlocked: false,
      profileBanner: 'default',
      starfishColor: '#F7B2B7',
      profileBorder: 'default',
      specialBadge: 'none',
      bio: 'Productive person in training! Fitness & Study are my goals.',
      runwayVotes: 0,
      perfectDaysCount: 0,
      totalCoinsSpent: 0,
      bestStreak: 0,
      hasVotedToday: false,
      weeklyStreakCount: 1
    });
    setLastLeveledValue(1);
    triggerToast('♻️ Game sandbox and catalog wiped back to defaults!', 'info');
  };

  // Google Single Sign-In routine
  const handleGoogleLogin = async () => {
    // Check if firebase is configured
    if (!isRealFirebase || !firebaseAuth) {
      triggerToast('🔒 Cloud Authentication disabled. Provision Firebase in Google AI Studio to unlock!', 'warning');
      return;
    }
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(firebaseAuth, provider);
    } catch (err: any) {
      triggerToast(`Could not authenticate with Google: ${err.message}`, 'warning');
    }
  };

  const handleLogout = async () => {
    if (firebaseAuth) {
      await signOut(firebaseAuth);
      triggerToast('👋 Logged out of profile.', 'info');
    }
  };

  // Calculate XP boundaries
  const currentLevelMaxXP = 300 + (userProfile.level - 1) * 50;
  const xpPercentage = Math.min(100, (userProfile.xp / currentLevelMaxXP) * 100);

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-start p-0 lg:p-6 transition-colors duration-300 relative ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      {/* Centred viewport container for smart phone viewport */}
      <div 
        id="phone-wrapper"
        className="relative w-full max-w-[390px] min-h-screen lg:min-h-[720px] lg:h-[720px] lg:my-2 rounded-none lg:rounded-[40px] shadow-2xl overflow-hidden flex flex-col transition-all border-none lg:border-[8px] lg:border-white z-10"
        style={{
          backgroundColor: isDarkMode ? '#111827' : '#FFFDF9',
        }}
      >
        {/* Inner Phone Beach Background Layer */}
        <BeachBackground isDarkMode={isDarkMode} />
        
        {/* TOP FIXED BANNER HEADER (Natural Tones Gradient & Negative Margin body alignment) */}
        <header 
          className="sticky top-0 z-40 p-4 pb-3 flex flex-col gap-2 text-white transition-all select-none border-none animate-fade-in"
          style={{
            background: isDarkMode 
               ? 'linear-gradient(to bottom, rgba(30, 41, 59, 0.90), rgba(15, 23, 42, 0.82))' 
               : `linear-gradient(135deg, ${userProfile.activeProfileColor}f4, ${userProfile.activeProfileColor}d8)`,
            backdropFilter: 'blur(10px)'
          }}
        >
          <div className="flex justify-between items-center w-full">
            {/* Title */}
            <div className="flex items-center gap-2">
              <div 
                onClick={() => {
                  setShowPublicProfileModal(true);
                  triggerToast('🔍 Displaying your live Runway Style Card preview!', 'info');
                }}
                title="Click to see how your profile looks to other people!"
                className={`w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center shrink-0 relative cursor-pointer hover:scale-105 active:scale-95 duration-150 shadow-md animate-fade-in ${
                  userProfile.profileBorder === 'hawaii' ? 'p-1' : 'p-1 border-2 border-white'
                }`}
              >
                {userProfile.profileBorder === 'hawaii' && (
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-25 pointer-events-none scale-105">
                    <circle cx="50" cy="50" r="32" fill="none" stroke="#2563eb" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.1" />
                    <circle cx="50" cy="50" r="28" fill="none" stroke="#D1FAE5" strokeWidth="5" />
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
                )}
                <div className={userProfile.profileBorder === 'hawaii' ? "w-[68%] h-[68%] flex items-center justify-center z-10" : "w-full h-full flex items-center justify-center"}>
                  <StarfishPFP 
                    color={userProfile.starfishColor || '#F7B2B7'} 
                    showFace={true}
                    size="100%"
                  />
                </div>
              </div>
              <div>
                <h1 className="text-lg font-black tracking-tight leading-none text-white font-sans flex items-center gap-1">
                  🏖️ <span className="hover:animate-bounce">work it!</span>
                </h1>
                <div className="flex items-center gap-1.5 mt-1">
                  <span 
                    style={{ 
                      color: isDarkMode ? '#FFFFFF' : userProfile.activeProfileColor,
                      backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.15)' : '#FFFFFF'
                    }}
                    className="text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-wide shadow-sm"
                  >
                    Level {userProfile.level}
                  </span>
                  <span className="text-[10px] opacity-90 font-medium text-white">Warrior</span>
                </div>
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="flex items-center gap-1.5 text-xs">
              {/* COINS POOL B */}
              <div className="flex items-center gap-1.5 bg-amber-500/25 border border-yellow-400/30 text-white font-black px-3 py-1.5 rounded-full backdrop-blur-md shadow-inner">
                <GoldCoin size={18} />
                <span className="text-yellow-300 font-extrabold drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">{userProfile.coins}</span>
              </div>

              {/* Cloud Auth trigger indicators */}
              <div className="shrink-0">
                {authUser ? (
                  <button 
                    onClick={handleLogout}
                    title={`Google connected as ${authUser.email}. Click to Logout`}
                    className="w-7 h-7 bg-white/25 hover:bg-white/40 text-white rounded-full flex items-center justify-center active:scale-95 duration-100 text-xs font-semibold backdrop-blur-md"
                  >
                    👋
                  </button>
                ) : (
                  <button 
                    onClick={handleGoogleLogin}
                    title="Sign In with Google for Cloud Persisted Saving"
                    className="w-7 h-7 bg-white/20 text-white rounded-full border border-white/20 flex items-center justify-center hover:bg-white/30 text-[10px] backdrop-blur-md"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* LEVEL XP PROGRESS METER BAR */}
          <div className="flex flex-col gap-1 w-full -mt-1">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider opacity-90">
              <span>XP: {userProfile.xp} / {currentLevelMaxXP}</span>
              <span className="font-mono">{Math.floor(xpPercentage)}%</span>
            </div>
            
            <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500 bg-white"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>
        </header>

        {/* INDEPENDENT INTERNAL SCROLLABLE VIEWPORT (Negative Margin Overlay) */}
        <main 
          ref={mainScrollRef}
          className="flex-1 overflow-y-auto -mt-3.5 rounded-t-[24px] px-4 pt-4 pb-20 select-none shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)] transition-all z-10 backdrop-blur-[3px]"
          style={{
            backgroundColor: isDarkMode ? 'rgba(17, 24, 39, 0.35)' : 'rgba(255, 253, 249, 0.35)'
          }}
        >
          
          {/* Active rendering tabs content */}
          {activeTab === 'arena' && (
            <ArenaTab 
              user={userProfile} 
              setUser={setUserProfile} 
              triggerToast={triggerToast} 
              isAdminMode={isAdminMode}
              setIsAdminMode={setIsAdminMode}
            />
          )}

          {activeTab === 'stats' && (
            <StatsTab 
              user={userProfile} 
              setUser={setUserProfile} 
              triggerToast={triggerToast} 
            />
          )}

          {activeTab === 'shop' && (
            <ShopTab 
              user={userProfile} 
              setUser={setUserProfile} 
              triggerToast={triggerToast} 
              isAdminMode={isAdminMode}
            />
          )}

          {activeTab === 'social' && (
            <SocialTab 
              user={userProfile} 
              setUser={setUserProfile} 
              triggerToast={triggerToast} 
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab 
              user={userProfile} 
              setUser={setUserProfile} 
              triggerToast={triggerToast} 
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              onDataReset={handleWipeRestore}
            />
          )}

        </main>

        {/* TOAST TEMPORARY ALERTS SCREEN POP */}
        {toast && (
          <div className="absolute top-16 left-4 right-4 z-50 p-3 bg-gray-900/95 text-white text-xs font-bold rounded-2xl border border-gray-700/60 shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top-6 duration-300">
            <div className="text-base select-none">
              {toast.type === 'success' ? '🏆' : toast.type === 'warning' ? '🚨' : '🏖️'}
            </div>
            <div className="flex-1 font-sans font-medium">{toast.message}</div>
          </div>
        )}

        {/* FULL SCREEN LEVEL-UP CINEMATIC OVERLAY CELEBRATION */}
        {showLevelUpScreen && (
          <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-6 text-center overflow-hidden animate-in fade-in duration-500">
            {/* Custom keyframes for coin rain */}
            <style>{`
              @keyframes coinRain {
                0% {
                  transform: translateY(-10vh) rotate(0deg);
                  opacity: 0;
                }
                10% {
                  opacity: 1;
                }
                90% {
                  opacity: 1;
                }
                100% {
                  transform: translateY(110vh) rotate(360deg);
                  opacity: 0;
                }
              }
              .animate-coin-rain {
                animation: coinRain linear infinite;
              }
            `}</style>

            {/* Shower of Raining Coins */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              {Array.from({ length: 45 }).map((_, idx) => {
                const leftPos = (idx * 2.3 + Math.random() * 5) % 100;
                const delay = Math.random() * 2.5;
                const duration = 2.0 + Math.random() * 2.0;
                const size = 16 + Math.ceil(Math.random() * 12);
                const opacity = 0.6 + Math.random() * 0.4;
                return (
                  <div
                    key={idx}
                    style={{
                      left: `${leftPos}%`,
                      animationDelay: `${delay}s`,
                      animationDuration: `${duration}s`,
                      transform: `scale(${size / 24})`,
                      opacity: opacity,
                    }}
                    className="absolute top-0 animate-coin-rain select-none"
                  >
                    <GoldCoin size={24} />
                  </div>
                );
              })}
            </div>

            {/* Sparkle explosion */}
            <div className="absolute top-1/4 animate-bounce text-yellow-300 text-6xl">✨</div>
            <div className="absolute top-1/3 left-1/4 animate-ping text-pink-400 text-xl opacity-75">✦</div>
            <div className="absolute top-1/2 right-1/4 animate-ping text-yellow-400 text-2xl opacity-75">🌟</div>

            {/* Main Interactive Level-up glass card */}
            <div className="relative z-10 bg-slate-900/40 backdrop-blur-xl p-8 rounded-3xl border border-white/20 text-white max-w-sm flex flex-col items-center gap-4 shadow-2xl scale-100 duration-500 animate-in zoom-in-95">
              <span className="text-yellow-400 font-extrabold text-[10px] uppercase tracking-widest block bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">
                ⭐ Level Up Celebration ⭐
              </span>
              
              <h2 className="text-3xl font-black tracking-tight text-white mt-1">
                LEVEL {userProfile.level} REACHED!
              </h2>

              <p className="text-xs text-gray-200 leading-normal max-w-xs">
                Your dedication to summer self-discipline paid off! Your credentials have evolved.
              </p>

              {/* Title Badge Earned Box */}
              <div className="w-full bg-white/10 dark:bg-slate-950/40 border border-white/20 rounded-2xl p-4 flex flex-col items-center gap-1 animate-pulse">
                <span className="text-4xl">{getBadgeForLevel(userProfile.level).icon}</span>
                <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block mt-1">
                  New Title Badge Earned:
                </span>
                <span className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-amber-300">
                  {getBadgeForLevel(userProfile.level).text}
                </span>
              </div>

              {/* +200 Coin Shower Rewards Box */}
              <div className="flex items-center gap-2.5 bg-amber-500/20 border border-amber-400/30 px-5 py-2.5 rounded-xl mt-1">
                <GoldCoin size={24} className="animate-bounce" />
                <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
                  +200 Gold Coins Added!
                </span>
              </div>

              <div className="text-[9px] text-yellow-300 italic font-semibold max-w-[200px]">
                {userProfile.level >= 5 
                  ? '🤝 Bazaar Trading unlocked! Customize gear anytime.'
                  : '🔥 Keep completing daily quests to unlock Trading bazaar at Level 5!'}
              </div>

              <button
                onClick={() => setShowLevelUpScreen(false)}
                className="w-full py-2.5 px-4 mt-2 bg-gradient-to-r from-[#F7B2B7] to-[#F7D2C4] hover:opacity-95 text-white text-xs font-black rounded-xl active:scale-95 duration-100 shadow-md uppercase tracking-wider cursor-pointer"
              >
                Let's Go! ⚔️
              </button>
            </div>
          </div>
        )}

        {/* PUBLIC STYLE PREVIEW CARD MODAL (Triggered when user clicks top-left avatar icon) */}
        {showPublicProfileModal && (
          <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center animate-in fade-in duration-200 select-none">
            
            <div 
              className="relative w-full max-w-[325px] rounded-[28px] overflow-hidden shadow-2xl bg-white flex flex-col border border-gray-100 text-slate-800 animate-in zoom-in-95 duration-200"
              style={{
                borderColor: userProfile.activeProfileColor
              }}
            >
              
              {/* Dynamic Beach Umbrella shifting diagonally */}
              <div 
                className="absolute z-10 w-20 h-20 pointer-events-none transition-all duration-700 ease-in-out"
                style={{
                  top: isBadgeMenuOpen ? '185px' : '4px',
                  left: isBadgeMenuOpen ? '232px' : '158px',
                  transform: isBadgeMenuOpen ? 'rotate(45deg) scale(1.15)' : 'rotate(10deg) scale(0.9)',
                }}
              >
                <BeachUmbrella isOpen={isBadgeMenuOpen} />
              </div>

              {/* TOP RENDERED SCENE BANNER BACKDROP WITH THEME SETS */}
              <div 
                className="h-24 p-3.5 flex justify-between items-start transition-all duration-300 relative overflow-hidden"
                style={{
                  background: userProfile.profileBanner === 'twilight' 
                    ? 'linear-gradient(135deg, #1e1b4b 0%, #31103f 50%, #db2777 100%)' 
                    : userProfile.profileBanner === 'sunny'
                    ? 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #f43f5e 100%)'
                    : userProfile.profileBanner === 'ocean'
                    ? 'linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)'
                    : userProfile.profileBanner === 'mint'
                    ? 'linear-gradient(135deg, #34d399 0%, #059669 100%)'
                    : `linear-gradient(135deg, ${userProfile.activeProfileColor} 0%, ${userProfile.activeProfileColor}cc 100%)`
                }}
              >
                {/* Visual vectors for special banners on the active profile card */}
                {userProfile.profileBanner === 'twilight' && (
                  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-full h-full opacity-45" preserveAspectRatio="none">
                      <circle cx="15" cy="20" r="1" fill="#FFF" opacity="0.8" />
                      <circle cx="45" cy="15" r="0.8" fill="#FFF" opacity="0.9" />
                      <circle cx="75" cy="25" r="1.2" fill="#FFF" opacity="0.6" />
                      <circle cx="85" cy="18" r="1" fill="#FFF" opacity="0.75" />
                      <circle cx="30" cy="35" r="0.8" fill="#FFF" opacity="0.5" />
                      <path d="M 20,45 L 21,46.5 L 22.5,47 L 21,47.5 L 20,49 L 19,47.5 L 17.5,47 L 19,46.5 Z" fill="#FFEAA7" opacity="0.75" />
                      <path d="M 68,12 L 68.5,13 L 69.5,13.2 L 68.5,13.5 L 68,14.5 L 67.5,13.5 L 66.5,13.2 L 67.5,13 Z" fill="#FFEAA7" opacity="0.8" />
                      {/* Golden Crescent Moon drawing */}
                      <path d="M 82,24 C 70,24 65,39 75,50 C 62,39 65,21 82,24 Z" fill="#FDE047" opacity="0.85" />
                      <path d="M 0,70 Q 25,60 50,75 T 100,65 L 100,100 L 0,100 Z" fill="#1E1B4B" opacity="0.4" />
                      <path d="M 0,80 Q 30,75 60,90 T 100,80 L 100,100 L 0,100 Z" fill="#0F172A" opacity="0.5" />
                    </svg>
                  </div>
                )}
                {userProfile.profileBanner === 'sunny' && (
                  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <svg viewBox="0 0 100 100" className="w-full h-full opacity-50" preserveAspectRatio="none">
                      <circle cx="50" cy="40" r="28" fill="#F59E0B" opacity="0.1" />
                      <circle cx="50" cy="40" r="20" fill="#F59E0B" opacity="0.2" />
                      {/* Bright golden sun drawing */}
                      <circle cx="78" cy="35" r="11" fill="#FFEAA7" stroke="#FFF" strokeWidth="0.5" />
                      <path d="M 0,68 C 20,65 30,73 50,68 C 70,63 80,71 100,68 L 100,100 L 0,100 Z" fill="#F43F5E" opacity="0.3" />
                      <path d="M 0,78 C 25,74 35,82 60,76 C 85,73 95,80 100,78 L 100,100 L 0,100 Z" fill="#E11D48" opacity="0.6" />
                      <path d="M 22,25 Q 26,21 30,25 Q 34,21 38,25" fill="none" stroke="#FFF" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
                      <path d="M 72,21 Q 75,18 78,21 Q 81,18 84,21" fill="none" stroke="#FFF" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
                    </svg>
                  </div>
                )}
                {/* Level badge */}
                <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/20 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full z-10">
                  LV.{userProfile.level}
                </div>
                
                {userProfile.specialBadge === 'elite' ? (
                  <span className="text-xl animate-bounce z-10" title="Elite Stylist Badge">👑</span>
                ) : (
                  <span className="text-xs text-white/85 font-black uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded-full text-[8px] z-10">
                    Standard Member
                  </span>
                )}
              </div>

              {/* MAIN CHARACTER GRAPHIC PREVIEW WITH NEGATIVE OVERLAP */}
              <div className="relative px-4 flex flex-col items-center">
                 {/* Circular ring boundary matching Profile Borders */}
                <div 
                  className={`w-28 h-28 -mt-12 rounded-full bg-white flex items-center justify-center relative z-20 shadow-lg ${userProfile.profileBorder === 'hawaii' ? 'p-1' : 'p-2 ring-2 ring-white'}`}
                >
                  {/* Floral Hawaii visual attachments if bought & equipped - matching the exact store preview ring */}
                  {userProfile.profileBorder === 'hawaii' && (
                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-25 pointer-events-none scale-105">
                      <circle cx="50" cy="50" r="32" fill="none" stroke="#2563eb" strokeWidth="1" strokeDasharray="3,3" opacity="0.1" />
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
                  )}

                  <div className={userProfile.profileBorder === 'hawaii' ? "w-[65%] h-[65%] flex items-center justify-center z-10" : "w-full h-full flex items-center justify-center"}>
                    <StarfishPFP 
                      color={userProfile.starfishColor || '#F7B2B7'} 
                      showFace={true}
                      size="100%"
                    />
                  </div>
                </div>

                {/* Display Titles */}
                <h3 className="text-base font-black tracking-tight mt-3 text-slate-800 flex items-center gap-1">
                  {userProfile.displayName}
                  {userProfile.specialBadge === 'elite' && (
                    <span className="text-[#F7B2B7] text-[10px] font-extrabold uppercase bg-pink-100 border border-pink-200 px-1.5 py-0.2 rounded">Elite</span>
                  )}
                </h3>
                
                {/* Dynamic Clickable Badge */}
                <div className="relative z-30 flex flex-col items-center select-none w-full mt-1">
                  <button 
                    onClick={() => {
                      setIsBadgeMenuOpen(!isBadgeMenuOpen);
                      triggerToast(
                        isBadgeMenuOpen 
                          ? '⛱️ Collapsed badge menu. Umbrella resting behind avatar.' 
                          : '⛱️ Umbrella opened! Displaying level badges progress fan.', 
                        'info'
                      );
                    }}
                    className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase mt-1 tracking-wider text-center cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm border"
                    style={{
                      backgroundColor: `${userProfile.activeProfileColor}20`,
                      color: userProfile.activeProfileColor,
                      borderColor: `${userProfile.activeProfileColor}30`
                    }}
                  >
                    <span>{getBadgeForLevel(userProfile.level).icon}</span>
                    <span>{getBadgeForLevel(userProfile.level).text}</span>
                    <span className="text-[8px] opacity-65 group-hover:opacity-100 transition-opacity ml-0.5">
                      {isBadgeMenuOpen ? '▲ Close' : '▼ View Roadmap'}
                    </span>
                  </button>

                  {isBadgeMenuOpen && (
                    <div 
                      className="mt-3 w-full bg-[#FFFBF0] dark:bg-slate-900 border-2 border-amber-200 p-3 rounded-2xl shadow-xl flex flex-col gap-1.5 relative overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300"
                    >
                      {/* Umbrella stripes bar detail */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#F7B2B7] via-white to-[#F7B2B7] opacity-60"></div>

                      <div className="flex justify-between items-center text-[9px] font-black text-amber-900 dark:text-amber-200 uppercase tracking-widest border-b pb-1 border-amber-100/50">
                        <span className="flex items-center gap-1">🏖️ Level-up Badge Roadmap</span>
                        <span className="text-[7.5px] text-[#F7B2B7] font-normal lowercase">level up</span>
                      </div>

                      <div className="flex flex-col gap-1.5 mt-1 text-[10px]">
                        {LEVEL_BADGES.map((badge, index) => {
                          const isCurrent = userProfile.level === badge.level || (badge.level === 5 && userProfile.level >= 5);
                          const isPast = userProfile.level > badge.level && !(badge.level === 5 && userProfile.level >= 5);

                          return (
                            <div 
                              key={badge.level}
                              className={`p-1.5 rounded-xl flex items-center justify-between border select-none transition-all duration-300 ${
                                isCurrent 
                                  ? 'bg-amber-100/90 border-amber-300 dark:bg-slate-800 dark:border-amber-400 scale-[1.01] shadow' 
                                  : isPast 
                                    ? 'bg-emerald-50/50 border-emerald-100/80 opacity-60 dark:bg-slate-900/60' 
                                    : 'bg-gray-100/40 border-gray-150/30 opacity-40'
                              }`}
                              style={{
                                transform: `rotate(${(index - 2) * 1.5}deg)`,
                              }}
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm shrink-0">{badge.icon}</span>
                                <div className="text-left">
                                  <span className={`text-[9.5px] font-black uppercase tracking-wide block leading-tight ${isCurrent ? 'text-amber-900 dark:text-amber-200' : isPast ? 'text-emerald-800' : 'text-gray-400'}`}>
                                    {badge.text}
                                  </span>
                                  <span className="text-[7.5px] text-gray-400 block leading-none">
                                    {badge.level === 5 ? 'Lvl 5+ Reward' : `Level ${badge.level} Badge`}
                                  </span>
                                </div>
                              </div>

                              <div className="shrink-0 scale-90">
                                {isCurrent ? (
                                  <span className="text-[7px] bg-amber-500 text-white font-black uppercase px-2 py-0.5 rounded-full animate-pulse">
                                    Active
                                  </span>
                                ) : isPast ? (
                                  <span className="text-[7px] bg-emerald-500 text-white font-black uppercase px-2 py-0.5 rounded-full">
                                    ✓ Earned
                                  </span>
                                ) : (
                                  <span className="text-[7px] bg-gray-200 text-gray-500 font-extrabold uppercase px-2 py-0.5 rounded-full">
                                    Locked
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Quotes text for Tagline Bio */}
                <p className="text-[10px] text-gray-500 italic mt-3 px-3 leading-relaxed py-2 bg-slate-50 border border-dashed border-gray-150 rounded-xl w-full">
                  "{userProfile.bio || 'Developing fitness & studying routines on the beautiful summer beaches!'}"
                </p>

                {/* Grid listing summary achievement logs */}
                <div className="grid grid-cols-2 gap-2 w-full mt-3 text-left">
                  {/* Public Likes tally */}
                  <div className="bg-gradient-to-br from-red-50 to-[#FFF5F8] border border-[#F7B2B7]/25 p-2 rounded-xl flex flex-col justify-between">
                    <span className="text-[8px] text-gray-400 font-extrabold uppercase tracking-wide">Public Runway Likes</span>
                    <span className="text-sm font-black text-rose-600 mt-1 font-mono flex items-center gap-0.5">
                      💖 {userProfile.runwayVotes} Votes
                    </span>
                  </div>

                  {/* Best streak daily habit loop */}
                  <div className="bg-gradient-to-br from-amber-50 to-[#FFFBF0] border border-amber-200/50 p-2 rounded-xl flex flex-col justify-between">
                    <span className="text-[8px] text-gray-400 font-extrabold uppercase tracking-wide">Best Habit Loop</span>
                    <span className="text-sm font-black text-amber-700 mt-1 font-mono flex items-center gap-0.5">
                      🔥 {userProfile.bestStreak} Days
                    </span>
                  </div>

                  {/* Ideal complete counts */}
                  <div className="bg-gradient-to-br from-green-50 to-[#F0FDF4] border border-green-200/40 p-2 rounded-xl flex flex-col justify-between">
                    <span className="text-[8px] text-gray-400 font-extrabold uppercase tracking-wide">Perfect Days</span>
                    <span className="text-sm font-black text-emerald-700 mt-1 font-mono flex items-center gap-0.5">
                      🎯 {userProfile.perfectDaysCount} Runs
                    </span>
                  </div>

                  {/* Shopping Spent parameters */}
                  <div className="bg-gradient-to-br from-amber-50 to-yellow-100/50 border border-amber-200 p-2 rounded-xl flex flex-col justify-between">
                    <span className="text-[8px] text-amber-800/80 font-extrabold uppercase tracking-wide">Total Gold Spent</span>
                    <span className="text-sm font-black text-amber-700 mt-1 font-mono flex items-center gap-1">
                      <GoldCoin size={14} /> {userProfile.totalCoinsSpent} Gold
                    </span>
                  </div>
                </div>

                {/* Simulated vote trigger as seen by other players on the public timeline */}
                <div className="w-full mt-3.5 flex gap-2">
                  <div className="w-full py-2 bg-pink-50 border border-pink-200 text-[#F7B2B7] font-black text-[10px] rounded-xl flex items-center justify-center gap-1 opacity-80 cursor-not-allowed">
                    <Heart className="w-3.5 h-3.5 fill-current" /> Vote Submitted (You)
                  </div>
                </div>

                <p className="text-[9px] text-gray-400 mt-2.5 italic">
                  *This showcases how other summer contestants perceive your card in the public stream.
                </p>

              </div>

              {/* ACTION FOOTER */}
              <div className="p-3 bg-slate-50/70 border-t border-gray-150 mt-4">
                <button
                  onClick={() => {
                    setShowPublicProfileModal(false);
                    setIsBadgeMenuOpen(false);
                  }}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-900 active:scale-95 duration-100 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  Back to My Sandbox
                </button>
              </div>

            </div>

          </div>
        )}

        {/* BOTTOM NAVIGATION FIXED TAB BAR */}
        <nav 
          className="absolute bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md flex items-center justify-around h-16 border-t px-2 pb-safe-bottom transition-colors"
          style={{
            backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
            borderColor: isDarkMode ? '#334155' : '#F2E6E6'
          }}
        >
          {/* Item 1: Tasks */}
          <button
            onClick={() => setActiveTab('arena')}
            className={`flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-xl transition-all active:scale-95 duration-100 ${activeTab === 'arena' ? 'text-[#F7B2B7]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            <img 
              src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_44_cbiqxv" 
              alt="Tasks" 
              className={`w-6 h-6 object-contain transition-transform select-none pointer-events-none ${activeTab === 'arena' ? 'scale-110 saturate-100' : 'opacity-60 saturate-50'}`}
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold">Tasks</span>
          </button>

          {/* Item 2: Stats */}
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-xl transition-all active:scale-95 duration-100 ${activeTab === 'stats' ? 'text-[#F7B2B7]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            <img 
              src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_42_rnnnh6" 
              alt="Stats" 
              className={`w-6 h-6 object-contain transition-transform select-none pointer-events-none ${activeTab === 'stats' ? 'scale-110 saturate-100' : 'opacity-60 saturate-50'}`}
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold">Stats</span>
          </button>

          {/* Item 3: Shop */}
          <button
            onClick={() => setActiveTab('shop')}
            className={`flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-xl transition-all active:scale-95 duration-100 ${activeTab === 'shop' ? 'text-[#F7B2B7]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            <img 
              src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_45_flmcdp" 
              alt="Shop" 
              className={`w-6 h-6 object-contain transition-transform select-none pointer-events-none ${activeTab === 'shop' ? 'scale-110 saturate-100' : 'opacity-60 saturate-50'}`}
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold">Shop</span>
          </button>

          {/* Item 4: Runway */}
          <button
            onClick={() => setActiveTab('social')}
            className={`flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-xl transition-all active:scale-95 duration-100 ${activeTab === 'social' ? 'text-[#F7B2B7]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            <img 
              src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_45_hom9ec" 
              alt="Runway" 
              className={`w-6 h-6 object-contain transition-transform select-none pointer-events-none ${activeTab === 'social' ? 'scale-110 saturate-100' : 'opacity-60 saturate-50'}`}
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold">Runway</span>
          </button>

          {/* Item 5: Profile */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center gap-0.5 w-14 h-12 rounded-xl transition-all active:scale-95 duration-100 ${activeTab === 'profile' ? 'text-[#F7B2B7]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            <img 
              src="https://res.cloudinary.com/dghkeyrgr/image/upload/f_auto,q_auto/image_43_kwgbud" 
              alt="Profile" 
              className={`w-6 h-6 object-contain transition-transform select-none pointer-events-none ${activeTab === 'profile' ? 'scale-110 saturate-100' : 'opacity-60 saturate-50'}`}
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </nav>

      </div>
    </div>
  );
}

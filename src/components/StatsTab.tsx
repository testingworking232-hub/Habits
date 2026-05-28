import React, { useState } from 'react';
import { TrendingUp, Award, Calendar, Trophy, Flame, Eye, Dumbbell, BookOpen, ChevronRight, CheckCircle, Smartphone } from 'lucide-react';
import { UserProfile } from '../types';
import GoldCoin from './GoldCoin';

interface StatsTabProps {
  user: UserProfile;
  setUser?: React.Dispatch<React.SetStateAction<UserProfile>>;
  triggerToast?: (msg: string, type: 'success' | 'warning' | 'info') => void;
}

export default function StatsTab({ user, setUser, triggerToast }: StatsTabProps) {
  const [showRecapModal, setShowRecapModal] = useState(false);

  // Helper to claim 50 coins per unlocked milestone
  const claimTrophyCoins = (trophyId: string) => {
    if (!setUser || !triggerToast) {
      console.warn("User state updater not bound to StatsTab.");
      return;
    }

    setUser(prev => {
      const alreadyClaimed = prev.ownedItems?.includes(`claimed_trophy_${trophyId}`);
      if (alreadyClaimed) return prev;

      return {
        ...prev,
        coins: prev.coins + 50,
        ownedItems: [...(prev.ownedItems || []), `claimed_trophy_${trophyId}`]
      };
    });

    triggerToast(`🏆 Milestone claimed! +50 Gold Coins added to your wallet! ✨`, 'success');
  };

  // Growth Data for weekly chart (e.g., how much XP was gained each day)
  const WEEKLY_GROWTH = [
    { day: 'M', xp: 80, isEarned: true },
    { day: 'T', xp: 120, isEarned: true },
    { day: 'W', xp: 100, isEarned: true },
    { day: 'T', xp: 140, isEarned: true },
    { day: 'F', xp: 60, isEarned: true },
    { day: 'S', xp: 180, isEarned: true },
    { day: 'S', xp: 160, isEarned: true }
  ];

  const totalXPThisWeek = WEEKLY_GROWTH.reduce((sum, item) => sum + item.xp, 0);

  // Milestones listing
  const TROPHIES = [
    { id: 'early_bird', title: 'Early Bird Studier', desc: 'Maintain a 3-day Study period streak', unlocked: true, icon: '📖' },
    { id: 'fit_champ', title: 'Fitness Champion', desc: 'Finish 10 total Workout clips', unlocked: user.level >= 2, icon: '💪' },
    { id: 'perfect_week', title: 'Perfect Beach Summer', desc: 'Earn 3 Perfect Days in a single week', unlocked: user.perfectDaysCount >= 3, icon: '🏖️' },
    { id: 'elite_warrior', title: 'Elite Challenger (Level 5)', desc: 'Equite the elite badge on your profile', unlocked: user.level >= 5, icon: '👑' }
  ];

  return (
    <div className="flex flex-col gap-4 pb-20">
      
      {/* Weekly Growth Chart Display */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Weekly Growth</span>
            <span className="text-lg font-black text-gray-800 font-sans">+{totalXPThisWeek} XP <span className="text-xs font-normal text-gray-500">this week</span></span>
          </div>
          <TrendingUp className="w-5 h-5 text-emerald-500" />
        </div>

        {/* Custom styled 7-day Bar chart columns using pure CSS/divs */}
        <div className="w-full flex justify-between items-end gap-2.5 h-24 pt-4 px-1">
          {WEEKLY_GROWTH.map((item, idx) => {
            const barHeightPercent = Math.min(100, (item.xp / 180) * 100);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                {/* Visual tooltip on hover */}
                <span className="text-[9px] font-bold text-gray-500 opacity-0 hover:opacity-100 transition-opacity font-mono">{item.xp}px</span>
                
                {/* Colored column */}
                <div 
                  className="w-full rounded-t-md transition-all duration-700 bg-gradient-to-b from-[#F7B2B7] to-[#F7D2C4] hover:brightness-105"
                  style={{ height: `${barHeightPercent}%` }}
                />
                
                {/* Day label */}
                <span className="text-[11px] font-bold text-gray-500 font-sans">{item.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid statistics highlights */}
      <div className="grid grid-cols-2 gap-3.5">
        <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center gap-3 text-slate-900">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg select-none">
            ⭐
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-bold block">Total XP</span>
            <span className="text-sm font-bold text-slate-900 font-mono font-black">{(user.level - 1) * 300 + user.xp} XP</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center gap-3 text-slate-900">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-lg select-none">
            <GoldCoin size={20} />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-bold block">Gold spent</span>
            <span className="text-sm font-bold text-slate-900 font-mono font-black">{user.totalCoinsSpent}</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center gap-3 text-slate-900">
          <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-lg select-none">
            🏆
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-bold block">Perfect Days</span>
            <span className="text-sm font-bold text-slate-900 font-mono font-black">{user.perfectDaysCount} Days</span>
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center gap-3 text-slate-900">
          <div className="w-10 h-10 rounded-xl bg-orange-50/50 flex items-center justify-center text-lg select-none">
            ⚡
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-bold block">Best Streak</span>
            <span className="text-sm font-bold text-slate-900 font-mono font-black">{user.weeklyStreakCount} days</span>
          </div>
        </div>
      </div>

      {/* Interactive Weekly Highlights Recap Card */}
      <div className="bg-gradient-to-r from-[#F7B2B7]/20 via-[#FBEACC]/15 to-[#FDE1D3]/10 p-4 rounded-2xl border border-[#F7B2B7]/30 flex justify-between items-center">
        <div className="flex flex-col gap-0.5 max-w-[70%]">
          <span className="text-[11px] font-bold text-[#F7B2B7] tracking-wider uppercase">Weekly Recap</span>
          <h4 className="text-sm font-bold text-gray-800">You are doing fantastic this week! Analyze your progress details!</h4>
        </div>
        <button 
          onClick={() => setShowRecapModal(true)}
          className="h-10 px-4 bg-white hover:bg-gray-50 text-gray-800 border border-[#F7B2B7]/30 text-xs font-bold rounded-xl shadow-sm transition-all shrink-0 active:scale-95 duration-100"
        >
          Details
        </button>
      </div>

      {/* Streaks records by habits category */}
      <div className="flex flex-col gap-2 mt-1">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Quest Completion Logs</span>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden divide-y divide-gray-50 text-xs">
          <div className="p-3 flex justify-between items-center">
            <span className="text-gray-500 font-medium flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-500" /> Study Hour Focus Goals
            </span>
            <span className="text-[#F7B2B7] font-bold">In Progress</span>
          </div>
          <div className="p-3 flex justify-between items-center">
            <span className="text-gray-500 font-medium flex items-center gap-1.5">
              <Dumbbell className="w-3.5 h-3.5 text-pink-500" /> YouTube Fitness Quests
            </span>
            <span className="text-[#F7B2B7] font-bold">Verified Streak</span>
          </div>
        </div>
      </div>

      {/* Badges / Trophy Cabinet */}
      <div className="flex flex-col gap-2 mt-2">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Milestones & Trophies</span>
        <div className="grid grid-cols-2 gap-3">
          {TROPHIES.map((trophy) => {
            const isClaimed = user.ownedItems?.includes(`claimed_trophy_${trophy.id}`);
            return (
              <div 
                key={trophy.id}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-between gap-1.5 transition-all min-h-[170px] ${
                  trophy.unlocked 
                    ? isClaimed 
                      ? 'bg-emerald-50/15 border-emerald-150/40 opacity-100 shadow-sm'
                      : 'bg-white border-[#FBEACC] opacity-100 shadow-md ring-2 ring-amber-400/20' 
                    : 'bg-gray-100/50 border-gray-200 opacity-60'
                }`}
              >
                <div className="flex flex-col items-center gap-1.5 w-full">
                  <div className={`text-2xl pt-1 select-none ${trophy.unlocked && !isClaimed ? 'animate-bounce' : ''}`}>{trophy.icon}</div>
                  <h5 className="text-[11px] font-bold text-gray-800 truncate w-full">{trophy.title}</h5>
                  <p className="text-[9px] text-gray-500 leading-normal font-sans grow">{trophy.desc}</p>
                </div>
                
                <div className="w-full flex flex-col gap-1.5 mt-auto">
                  <span className={`text-[8px] px-2 py-0.5 font-black uppercase rounded-full inline-block mx-auto ${trophy.unlocked ? 'bg-amber-100 text-amber-700' : 'bg-gray-200 text-gray-500'}`}>
                    {trophy.unlocked ? 'Unlocked' : 'Locked'}
                  </span>

                  {trophy.unlocked && (
                    isClaimed ? (
                      <span className="text-[9px] font-bold text-emerald-600 bg-emerald-100/70 border border-emerald-250 py-0.5 px-1.5 rounded-full block text-center select-none animate-fade-in">
                        ✓ Claimed (+50 Coins)
                      </span>
                    ) : (
                      <button
                        onClick={() => claimTrophyCoins(trophy.id)}
                        className="w-full py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 active:scale-95 duration-100 text-white font-black text-[9.5px] rounded-xl flex items-center justify-center gap-1.5 shadow-sm uppercase cursor-pointer border border-amber-500/20"
                      >
                        <GoldCoin size={12} /> Claim 50 Gold
                      </button>
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recap detail modal */}
      {showRecapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl border border-gray-100 overflow-hidden flex flex-col p-5 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-base font-black text-gray-900 flex items-center gap-1.5 border-b pb-2 mb-3">
              🏖️ Summer Beach Party Weekly Growth Recap
            </h3>

            <div className="flex flex-col gap-3 py-1 text-xs text-gray-600 leading-normal">
              <p>
                Fantastic job developing awesome summer habits! Here is your stylized weekly roundup:
              </p>
              <div className="bg-[#FFF5F8] p-3 rounded-xl border border-[#F7B2B7]/20 flex flex-col gap-1.5 font-sans">
                <div className="flex justify-between font-medium">
                  <span>Weekly XP Earned:</span>
                  <span className="text-[#F7B2B7] font-bold">+{totalXPThisWeek} XP</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Coins Harvested:</span>
                  <span className="text-amber-600 font-bold">180 Coins</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Completed Habits Count:</span>
                  <span className="text-emerald-600 font-bold">12 Quests</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-amber-50/50 border border-amber-200 p-2.5 rounded-xl">
                <Trophy className="w-8 h-8 text-amber-500 shrink-0" />
                <div>
                  <span className="font-bold block text-[11px] text-amber-800">Coach Encouragement</span>
                  <p className="text-[9px] text-amber-700 leading-normal">"Consistency builds legendary characters. Keep studying and moving under the summer heat, you are on track!"</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowRecapModal(false)}
              className="mt-4 py-2.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/95 active:scale-95 duration-100 text-white font-bold text-xs rounded-xl shadow-sm w-full"
            >
              Back to Arena
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

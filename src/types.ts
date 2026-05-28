/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  displayName: string;
  level: number;
  xp: number;
  coins: number;
  ownedItems: string[]; // item IDs
  equippedItems: {
    accessories?: string;
    top?: string;
    bottom?: string;
    wig?: string;
  };
  characterSettings: {
    skinColor: string; // 'white' | 'tan' | 'bronze' ...
    hairColor: string; // 'black' | 'blonde' | 'brown' | 'pink' ...
    eyeColor: string; // 'brown' | 'blue' | 'green' | 'amber' ...
    headType?: string; // 'cute' | 'wink' | 'cool'
    torsoType?: string; // 'classic' | 'athletic' | 'sunkissed'
    legsType?: string; // 'classic' | 'slender' | 'active'
  };
  lastLoginDate: string; // YYYY-MM-DD
  activeProfileColor: string; // Default 'pink', customized if purchased
  isColorUnlocked: boolean; // unlocked via Coloring purchase
  profileBanner: 'default' | 'sunny' | 'twilight';
  profileBorder: 'default' | 'hawaii';
  specialBadge: 'none' | 'elite';
  bio: string;
  runwayVotes: number;
  perfectDaysCount: number;
  totalCoinsSpent: number;
  bestStreak: number;
  hasVotedToday: boolean;
  weeklyStreakCount: number; // for current 7-day calculation
  starfishColor?: string; // Color of profile starfish PFP
}

export interface Habit {
  id: 'study' | 'workout' | 'steps';
  name: string;
  category: string;
  xpReward: number;
  coinsRewardDesc: string;
  streak: number;
  isCompletedToday: boolean;
}

export interface CosmeticItem {
  id: string;
  name: string;
  price: number;
  category: 'accessories' | 'top' | 'bottom' | 'special' | 'wig';
  bgColor?: string; // display color preview
  description?: string;
}

export interface LeaderboardUser {
  uid: string;
  displayName: string;
  level: number;
  xp: number;
  profileBanner: 'default' | 'sunny' | 'twilight';
  profileBorder: 'default' | 'hawaii';
  specialBadge: 'none' | 'elite';
  votes: number;
  bio: string;
  colorTheme: string;
  equipped: {
    accessories?: string;
    top?: string;
    bottom?: string;
    wig?: string;
  };
  characterSettings: {
    skinColor: string;
    hairColor: string;
    eyeColor: string;
    headType?: string;
    torsoType?: string;
    legsType?: string;
  };
}

export interface CompletionHistoryNode {
  date: string; // YYYY-MM-DD
  studyCompleted: boolean;
  workoutCompleted: boolean;
  stepsCompleted: boolean;
  xpEarned: number;
  coinsEarned: number;
}

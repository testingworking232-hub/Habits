import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Camera, RotateCcw, Flame, CheckCircle2, ChevronRight, Sparkles, RefreshCw, Smartphone, Award, Trophy, Info } from 'lucide-react';
import SlothEnemy from './SlothEnemy';
import AnimeAvatar from './AnimeAvatar';
import { Habit, UserProfile } from '../types';

interface ArenaTabProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  triggerToast: (msg: string, type: 'success' | 'warning' | 'info') => void;
  isAdminMode: boolean;
  setIsAdminMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ArenaTab({ user, setUser, triggerToast, isAdminMode, setIsAdminMode }: ArenaTabProps) {
  const getRivalForLevel = (lvl: number) => {
    if (lvl === 1) {
      return {
        name: 'Breezy_Bee 🐝',
        bio: 'Sunset runner. Developing the daily habit loop 🌅',
        dialogue: "Hey! Let’s see if you can handle my daily sunset run consistency! I've spent positive summer energy prepping for this!",
        color: '#F7B2B7',
        habitFocus: 'Wellbeing & Steps',
        difficulty: 'Easy (★☆☆☆☆)',
        characterSettings: { skinColor: '#FFE5EC', hairColor: '#A06CD5', eyeColor: '#FF6E7F', headType: 'cute', torsoType: 'sunkissed', legsType: 'slender' },
        equipped: { accessories: 'acc_flower_crown', top: 'top_ruffled_camisole', bottom: 'bot_beach_skirt', wig: 'wig_sunset_braids' }
      };
    } else if (lvl === 2) {
      return {
        name: 'SunnyDays ☀️',
        bio: 'Retro Beach Club member. Study hard, tan under the sun!',
        dialogue: "Standard is fine, but can you match my retro beach styling? Complete your study and workout quests to keep up!",
        color: '#FFD166',
        habitFocus: 'Academics & Fitness',
        difficulty: 'Medium (★★☆☆☆)',
        characterSettings: { skinColor: '#F5C6A5', hairColor: '#8a5a36', eyeColor: '#5a8f5a', headType: 'wink', torsoType: 'sunkissed', legsType: 'classic' },
        equipped: { accessories: 'acc_straw_hat', top: 'top_tropical_shirt', bottom: 'bot_sarong_skirt', wig: 'wig_sunset_braids' }
      };
    } else if (lvl === 3) {
      return {
        name: 'Mika_Fit 🏋️‍♀️',
        bio: 'Neon Surfer Vibe 🤙 Gym motivation & beach runs daily!',
        dialogue: "Surfs up! Look at that muscle and stamina. Complete your study and workout quests to survive this high-intensity level!",
        color: '#EF4444',
        habitFocus: 'Stamina & High Study',
        difficulty: 'Hard (★★★☆☆)',
        characterSettings: { skinColor: '#FFF0E5', hairColor: '#2B2B2B', eyeColor: '#7A5C43', headType: 'cute', torsoType: 'athletic', legsType: 'slender' },
        equipped: { accessories: 'acc_starfish_clip', top: 'top_cropped_tank', bottom: 'bot_denim_shorts', wig: 'wig_beachy_dawn_wavy' }
      };
    } else if (lvl === 4) {
      return {
        name: 'Kai_Z 🔮',
        bio: 'Pastel power grandmaster! Study mode is ALWAYS activated.',
        dialogue: 'Impressive progress, challenger! You have acquired rich beach style. Let us test your pure study and wellbeing habits under pressure.',
        color: '#06D6A0',
        habitFocus: 'Full Focus & Academics',
        difficulty: 'Elite (★★★★☆)',
        characterSettings: { skinColor: '#FFF0E5', hairColor: '#1A1A1A', eyeColor: '#435e7a', headType: 'cool', torsoType: 'classic', legsType: 'active' },
        equipped: { accessories: 'acc_heart_sunglasses', top: 'top_surf_jersey', bottom: 'bot_high_shorts', wig: 'wig_starry_night_midnight' }
      };
    } else {
      return {
        name: 'Zenith Overlord Sloth & Reunion Gallery 👑🌴',
        bio: 'Absolute Monarch of the Summer Sand Beach!',
        dialogue: 'UNBELIEVABLE! You completed all rounds and reached the Level 5 peak! You have officially unlocked Clothes Trading at our Bazaar! Look at the gallery—every single competitor is cheering for your success! 🏆✨',
        color: '#A855F7',
        habitFocus: 'All-Round Mastery',
        difficulty: 'Grandmaster (★★★★★)',
        characterSettings: { skinColor: '#FFF0E5', hairColor: '#F7B2B7', eyeColor: '#7A5C43', headType: 'wink', torsoType: 'athletic', legsType: 'active' },
        equipped: { accessories: 'acc_butterfly_hairpin', top: 'top_kimono_coverup', bottom: 'bot_beach_skirt', wig: 'wig_silver_flowing' }
      };
    }
  };

  const getPersonalPaceXpReward = (minutes: number) => {
    if (minutes <= 15) return 0;
    if (minutes <= 30) return 20;
    if (minutes <= 60) return 25;
    if (minutes <= 90) return 30;
    if (minutes <= 120) return 35;
    return 40;
  };

  const getPersonalPaceStepsXpReward = (steps: number) => {
    if (steps <= 5000) return 15;
    if (steps <= 10000) return 25;
    if (steps <= 15000) return 40;
    return 50;
  };

  // Today's habit completions
  const [habits, setHabits] = useState<Habit[]>([
    { id: 'study', name: 'Study 1 hour period', category: 'Academics', xpReward: 25, coinsRewardDesc: '3-day streak bonus: +25 Coins', streak: 0, isCompletedToday: false },
    { id: 'workout', name: 'Workout from YouTube', category: 'Fitness', xpReward: 30, coinsRewardDesc: 'Every completion: +15 Coins', streak: 0, isCompletedToday: false },
    { id: 'steps', name: 'Walk 10,000 steps', category: 'Wellbeing', xpReward: 20, coinsRewardDesc: 'Every completion: +30 Coins', streak: 0, isCompletedToday: false }
  ]);

  // Daily reset countdown state
  const [timeLeft, setTimeLeft] = useState('');
  
  // Shake effect for enemy attack
  const [isEnemyShaking, setIsEnemyShaking] = useState(false);
  const [enemyAttackInfo, setEnemyAttackInfo] = useState<string | null>(null);

  // --- NEW: PERSONAL PACE MODE STATES & CONSECONQUENCE DIALOGS ---
  const [isPersonalPace, setIsPersonalPace] = useState(false);
  const [showConsequence, setShowConsequence] = useState(false);
  const [lastFailedTask, setLastFailedTask] = useState('Daily Study Period');
  const [consequenceStep, setConsequenceStep] = useState(0);

  // Cute Cartoon Sloth Jumping Consequence states
  const [isCutsceneActive, setIsCutsceneActive] = useState(false);
  const [cutscenePhase, setCutscenePhase] = useState<'none' | 'sitting' | 'angry' | 'jump' | 'impact' | 'blur'>('none');

  // Study timer and mode states
  const [studyTimerMode, setStudyTimerMode] = useState<'standard' | 'pomodoro'>('standard');
  const [isPomodoroActive, setIsPomodoroActive] = useState(false);
  const [isPomodoroRunning, setIsPomodoroRunning] = useState(false);
  
  // Pomodoro config and tracking parameters
  const [pomodoroStudyMinutes, setPomodoroStudyMinutes] = useState(25);
  const [pomodoroBreakMinutes, setPomodoroBreakMinutes] = useState(5);
  const [pomodoroTotalRounds, setPomodoroTotalRounds] = useState(4);
  const [pomodoroCurrentRound, setPomodoroCurrentRound] = useState(1);
  const [pomodoroPhase, setPomodoroPhase] = useState<'focus' | 'break'>('focus');
  const [pomodoroSecondsLeft, setPomodoroSecondsLeft] = useState(25 * 60);
  const [pomodoroHasFinished, setPomodoroHasFinished] = useState(false);

  // AI Loaders for both camera and video verification
  const [isAiLoadingStudy, setIsAiLoadingStudy] = useState(false);
  const [isAiLoadingWorkout, setIsAiLoadingWorkout] = useState(false);

  // Target timers for the 3 tasks (in seconds remaining)
  const [studyPersonalTimer, setStudyPersonalTimer] = useState(1800); // default 30 min
  const [workoutPersonalTimer, setWorkoutPersonalTimer] = useState(1200); // default 20 min
  const [stepsPersonalTimer, setStepsPersonalTimer] = useState(2400); // default 40 min

  // Is countdown currently running
  const [isStudyTimerRunning, setIsStudyTimerRunning] = useState(false);
  const [isWorkoutTimerRunning, setIsWorkoutTimerRunning] = useState(false);
  const [isStepsTimerRunning, setIsStepsTimerRunning] = useState(false);

  // Custom user inputs for minutes setting
  const [customStudyMin, setCustomStudyMin] = useState(30);
  const [customWorkoutMin, setCustomWorkoutMin] = useState(20);
  const [customStepsMin, setCustomStepsMin] = useState(40);
  const [customStepsTarget, setCustomStepsTarget] = useState(10000);

  // Trigger consequence when personal timer fails
  const triggerSlothAttack = (failedTaskName: string) => {
    // Subtract coins dynamic penalty based on level
    const coinsLost = user.level >= 5 ? 40 : user.level === 4 ? 30 : user.level === 3 ? 25 : user.level === 2 ? 20 : 15;
    setUser(prev => ({
      ...prev,
      coins: Math.max(0, prev.coins - coinsLost)
    }));
    
    // Animate Sloth hurt and flash warning
    setIsEnemyShaking(true);
    setTimeout(() => setIsEnemyShaking(false), 900);
    
    setLastFailedTask(failedTaskName);
    setConsequenceStep(0);
    
    // Initiate immersive mini cutscene first
    setCutscenePhase('sitting');
    setIsCutsceneActive(true);
    setShowConsequence(true);
    triggerToast(`💥 Personal Pace Time out! Sloth stole ${coinsLost} Gold Coins!`, 'warning');
    
    // Smooth step timeouts:
    // 1. Sloth is sitting on palm tree, looks at you lazily (duration: 1.6s)
    // 2. Sloth gets in cute anger (steam vents, eyes shake) (duration: 1.4s)
    setTimeout(() => {
      setCutscenePhase('angry');
    }, 1600);

    // 3. Cute Sloth leaps/jumps aggressively right at you! (duration: 1.0s)
    setTimeout(() => {
      setCutscenePhase('jump');
    }, 3000);

    // 4. Sloth screen impact collision flash (duration: 1.0s)
    setTimeout(() => {
      setCutscenePhase('impact');
    }, 4000);

    // 5. Blur the beach and transition to original explanatory consequence dialogue blocks
    setTimeout(() => {
      setCutscenePhase('blur');
      setIsCutsceneActive(false);
    }, 5000);
  };

  // Personal Pace Timers ticking engine
  useEffect(() => {
    if (!isPersonalPace) return;
    const interval = setInterval(() => {
      // 1. Study timer
      if (isStudyTimerRunning && !habits[0].isCompletedToday) {
        setStudyPersonalTimer(prev => {
          if (prev <= 1) {
            setIsStudyTimerRunning(false);
            triggerSlothAttack('Study 1 hour period');
            return 0;
          }
          return prev - 1;
        });
      }
      
      // 2. Workout timer
      if (isWorkoutTimerRunning && !habits[1].isCompletedToday) {
        setWorkoutPersonalTimer(prev => {
          if (prev <= 1) {
            setIsWorkoutTimerRunning(false);
            triggerSlothAttack('Workout from YouTube');
            return 0;
          }
          return prev - 1;
        });
      }
      
      // 3. Steps timer
      if (isStepsTimerRunning && !habits[2].isCompletedToday) {
        setStepsPersonalTimer(prev => {
          if (prev <= 1) {
            setIsStepsTimerRunning(false);
            triggerSlothAttack('Walk 10,000 steps');
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPersonalPace, isStudyTimerRunning, isWorkoutTimerRunning, isStepsTimerRunning, habits]);

  // Pomodoro Ticking Engine
  useEffect(() => {
    if (!isPomodoroActive || !isPomodoroRunning || pomodoroHasFinished) return;

    const interval = setInterval(() => {
      setPomodoroSecondsLeft(prev => {
        // Fast simulation skips 15s per real second to align with the rest of the study timer testing paradigm
        const step = 15;
        const nextSecs = prev - step;

        if (nextSecs <= 0) {
          if (pomodoroPhase === 'focus') {
            if (pomodoroCurrentRound >= pomodoroTotalRounds) {
              // ALL ROUNDS FINISHED!
              clearInterval(interval);
              setPomodoroHasFinished(true);
              setIsPomodoroRunning(false);
              handleHabitCompletion('study');
              triggerToast('🧠 Masterful focus! All Pomodoro Deep Study rounds are finished! +XP and Coins rewarded!', 'success');
              return 0;
            } else {
              // Switch to Break phase
              setPomodoroPhase('break');
              triggerToast(`🍅 Round ${pomodoroCurrentRound} Focus done! Starting ${pomodoroBreakMinutes}m rest period.`, 'info');
              return pomodoroBreakMinutes * 60;
            }
          } else {
            // Break is done, advance round and back to focus
            const nextRound = pomodoroCurrentRound + 1;
            setPomodoroCurrentRound(nextRound);
            setPomodoroPhase('focus');
            triggerToast(`🍅 Rest completed! Starting Round ${nextRound} Focus! Back to study!`, 'success');
            return pomodoroStudyMinutes * 60;
          }
        }
        return nextSecs;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [
    isPomodoroActive,
    isPomodoroRunning,
    pomodoroPhase,
    pomodoroCurrentRound,
    pomodoroTotalRounds,
    pomodoroStudyMinutes,
    pomodoroBreakMinutes,
    pomodoroHasFinished
  ]);
  // -------------------------------------------------------------

  // Focus Tracker states (Study)
  const [isStudying, setIsStudying] = useState(false);
  const [isStudyRunning, setIsStudyRunning] = useState(false);
  const [studyTimeLeft, setStudyTimeLeft] = useState(3600); // 1 hour (3600s)
  const [phoneDetected, setPhoneDetected] = useState(false);
  const [warningCountdown, setWarningCountdown] = useState(10);
  const [cameraActive, setCameraActive] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  // YouTube / Workout states
  const [activeVideoId, setActiveVideoId] = useState('gC_L9qAHVJ8'); // Default Cardio HIIT Workout
  const [activeCategory, setActiveCategory] = useState('cardio');
  const [youtubeCompleted, setYoutubeCompleted] = useState(false);
  const [youtubeProgress, setYoutubeProgress] = useState(0); // in percent
  const [isWorkoutChecking, setIsWorkoutChecking] = useState(false);

  // Steps counts states
  const [stepCount, setStepCount] = useState(0);
  const [isMotionListening, setIsMotionListening] = useState(false);
  const [isStepChecking, setIsStepChecking] = useState(false);

  const getBossMaxHpForLevel = (lvl: number) => {
    if (lvl >= 5) return 300;
    if (lvl === 4) return 250;
    if (lvl === 3) return 200;
    if (lvl === 2) return 150;
    return 100;
  };

  // Boss HP (calculated dynamically: starts at dynamic Max HP and drops proportionally)
  const [bossHp, setBossHp] = useState(100);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const timerIntervalRef = useRef<any>(null);
  const warningIntervalRef = useRef<any>(null);

  // Calculate Boss HP based on today's completions and user Level/Round Max HP!
  useEffect(() => {
    const maxHp = getBossMaxHpForLevel(user.level);
    const completedCount = habits.filter(h => h.isCompletedToday).length;
    
    // Higher levels have armored bosses: individual habits deal less damage!
    // Level 1: 33% per habit (0% armor/resistance)
    // Level 2: 30% per habit (9% armor/resistance)
    // Level 3: 25% per habit (24% armor/resistance)
    // Level 4: 22% per habit (33% armor/resistance)
    // Level 5+: 18% per habit (45% armor/resistance)
    let dmgPerHabit = 0.33;
    if (user.level === 2) dmgPerHabit = 0.30;
    else if (user.level === 3) dmgPerHabit = 0.25;
    else if (user.level === 4) dmgPerHabit = 0.22;
    else if (user.level >= 5) dmgPerHabit = 0.18;

    let currentHp = maxHp;
    if (completedCount > 0) {
      currentHp = Math.round(maxHp * (1 - (completedCount * dmgPerHabit)));
    }
    if (completedCount === 3) currentHp = 0; // Perfect day defeats him fully!
    
    setBossHp(Math.max(0, currentHp));
  }, [habits, user.level]);

  // Calculate simple countdown to midnight local time
  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      const diffMs = midnight.getTime() - now.getTime();
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
      );
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  // Yesterday Missed habits attack logic check on mount
  useEffect(() => {
    const checkYesterdayAttack = () => {
      const lastLogin = user.lastLoginDate;
      const todayStr = new Date().toISOString().split('T')[0];

      if (lastLogin && lastLogin !== todayStr) {
        // Yesterday check! Simulated random/calculated miss. Let's assume user missed at least 1 quest yesterday if login date is older
        let coinsLost = 0;
        let enemyName = 'The Sloth';
        
        if (user.xp >= 1500) {
          coinsLost = 70;
          enemyName = 'Fiery Sloth';
        } else if (user.xp >= 500) {
          coinsLost = 50;
          enemyName = 'Mega Sloth';
        } else {
          coinsLost = 20;
          enemyName = 'The Sloth';
        }

        // Apply coin penalty
        const newCoins = Math.max(0, user.coins - coinsLost);
        
        // Shake screens
        setIsEnemyShaking(true);
        setTimeout(() => setIsEnemyShaking(false), 1200);

        setEnemyAttackInfo(
          `⚠️ Yesterday Missed Quest Alert! ${enemyName} attacked your profile while you slept, stealing -${coinsLost} Coins!`
        );
        triggerToast(`💥 Yesterday missed habits! Stolen -${coinsLost} Coins.`, 'warning');
        
        setUser(prev => ({
          ...prev,
          coins: newCoins,
          lastLoginDate: todayStr
        }));
      }
    };
    
    checkYesterdayAttack();
  }, []);

  // AI Feature 1: Steps Motion sensing hook
  useEffect(() => {
    let shakeCount = 0;
    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;
      const totalAcc = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
      if (totalAcc > 16) {
        // Shaking detected! Add steps
        const currentTarget = isPersonalPace ? customStepsTarget : 10050;
        setStepCount(prev => {
          const next = prev + Math.floor(Math.random() * 8) + 12;
          if (next >= currentTarget) {
            handleHabitCompletion('steps');
            setIsStepChecking(false);
            return currentTarget;
          }
          return next;
        });
      }
    };

    if (isMotionListening) {
      window.addEventListener('devicemotion', handleMotion);
    }
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [isMotionListening, isPersonalPace, customStepsTarget]);

  // Pure Focus Ticking Effect without camera features
  useEffect(() => {
    let interval: any = null;
    if (isStudying && isStudyRunning) {
      interval = setInterval(() => {
        setStudyTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            completeStudyHabit();
            return 3600;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isStudying, isStudyRunning]);

  const toggleStudySession = () => {
    if (isStudying) {
      // Pause
      setIsStudyRunning(false);
    } else {
      // Start/Resume
      setIsStudying(true);
      setIsStudyRunning(true);
    }
  };

  const completeStudyHabit = () => {
    setIsStudying(false);
    setIsStudyRunning(false);
    setStudyTimeLeft(3600); // reset timer
    handleHabitCompletion('study');
    triggerToast('🧠 Fantastic focus session! You crushed your study target! +XP and Coins rewarded!', 'success');
  };

  // Common Habit reward logic
  const handleHabitCompletion = (habitId: 'study' | 'workout' | 'steps') => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        if (h.isCompletedToday) return h;
        return { ...h, isCompletedToday: true, streak: h.streak + 1 };
      }
      return h;
    }));

    // Find the completions rewards
    let xpGain = 20;
    let coinsGain = 15;
    let titleStr = '';

    if (isPersonalPace) {
      if (habitId === 'study') {
        xpGain = getPersonalPaceXpReward(customStudyMin);
        const isThreeDayStreak = true;
        coinsGain = isThreeDayStreak ? 25 : 0;
        titleStr = `Study Target reached (${customStudyMin}m)!`;
      } else if (habitId === 'workout') {
        xpGain = getPersonalPaceXpReward(customWorkoutMin);
        coinsGain = 15;
        titleStr = `Workout Target reached (${customWorkoutMin}m)!`;
      } else if (habitId === 'steps') {
        xpGain = getPersonalPaceStepsXpReward(customStepsTarget);
        coinsGain = 30;
        titleStr = `Walk Target reached (${customStepsTarget.toLocaleString()} steps)!`;
      }
    } else {
      if (habitId === 'study') {
        xpGain = 25;
        // Streak calculation for study
        const isThreeDayStreak = true; // Simulating a achieved 3-day streak for rewards
        coinsGain = isThreeDayStreak ? 25 : 0;
        titleStr = 'Hour Period Studied!';
      } else if (habitId === 'workout') {
        xpGain = 30;
        coinsGain = 15;
        titleStr = 'Daily Workout Finish!';
      } else if (habitId === 'steps') {
        xpGain = 20;
        coinsGain = 30;
        titleStr = '10,000 steps Completed!';
      }
    }

    // Apply 1.5x streak multiplier if keeping consistent levels
    const isMultiplied = user.weeklyStreakCount > 0;
    if (isMultiplied) {
      xpGain = Math.floor(xpGain * 1.5);
    }

    // Calculate level up
    let newXp = user.xp + xpGain;
     let currentLvl = user.level;
    let nextLvlThreshold = 300 + (currentLvl - 1) * 50;

    let leveledUp = false;
    let levelsGained = 0;
    while (newXp >= nextLvlThreshold) {
      if (currentLvl >= 5) {
        currentLvl = 5;
        newXp = nextLvlThreshold;
        break;
      }
      newXp -= nextLvlThreshold;
      currentLvl += 1;
      nextLvlThreshold = 300 + (currentLvl - 1) * 50;
      leveledUp = true;
      levelsGained += 1;
    }

    if (currentLvl >= 5) {
      currentLvl = 5;
      const maxLvlXp = 300 + (5 - 1) * 50;
      if (newXp > maxLvlXp) {
        newXp = maxLvlXp;
      }
    }

    const levelUpCoinsBonus = levelsGained * 200;

    triggerToast(`🎉 Completed Quest: ${titleStr}! +${xpGain} XP | +${coinsGain} Coins`, 'success');

    if (leveledUp) {
      triggerToast(`🌈 LEVEL UP! Reached Level ${currentLvl}! +${levelUpCoinsBonus} Coins!`, 'success');
    }

    // Check if Perfect Day (all 3 completed)
    const activeCompletions = habits.filter(h => h.isCompletedToday).length + 1; // including the current one
    let perfectBonus = 0;
    if (activeCompletions === 3) {
      perfectBonus = 50;
      triggerToast('🏆 PERFECT DAY BONUS UNLOCKED! All 3 habits complete: +50 Coins!', 'success');
    }

    setUser(prev => ({
      ...prev,
      xp: newXp,
      level: currentLvl,
      coins: prev.coins + coinsGain + perfectBonus + levelUpCoinsBonus,
      totalCoinsSpent: prev.totalCoinsSpent,
      perfectDaysCount: activeCompletions === 3 ? prev.perfectDaysCount + 1 : prev.perfectDaysCount
    }));
  };

  // Workout simulator helper
  const triggerWorkoutVerification = () => {
    setIsWorkoutChecking(true);
    setYoutubeProgress(0);
    setIsAiLoadingWorkout(true);
    triggerToast('🤖 AI Skeletal Positioner initiating... Calibrating body joints', 'info');

    setTimeout(() => {
      setIsAiLoadingWorkout(false);
      const interval = setInterval(() => {
        setYoutubeProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsWorkoutChecking(false);
            setYoutubeCompleted(true);
            handleHabitCompletion('workout');
            return 100;
          }
          return prev + 25; // Speeded simulation
        });
      }, 500);
    }, 1500);
  };

  // Pedometer simulator helper
  const simulateManualSteps = () => {
    setIsStepChecking(true);
    const target = isPersonalPace ? customStepsTarget : 10050;
    setStepCount(prev => {
      const next = prev + 2500;
      if (next >= target) {
        setIsStepChecking(false);
        handleHabitCompletion('steps');
        return target;
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4 pb-20">
      
      {/* Missed habits Attack warning card */}
      {enemyAttackInfo && (
        <div className="bg-red-50 border-2 border-red-300 p-3.5 rounded-2xl flex gap-3 text-red-700 relative animate-bounce z-10">
          <Smartphone className="w-6 h-6 shrink-0 stroke-red-500" />
          <div className="text-xs">
            <span className="font-bold block text-sm">Attack Triggered!</span>
            {enemyAttackInfo}
          </div>
          <button 
            className="absolute top-2 right-2 text-red-500 font-bold px-1.5 hover:bg-red-100 rounded text-sm"
            onClick={() => setEnemyAttackInfo(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Battle Arena visual */}
      <div 
        onClick={() => {
          if (isAdminMode) {
            triggerSlothAttack('Distracted Social Scrolling');
          }
        }}
        title={isAdminMode ? "Click the Sloth card to manually watch the attack consequence design animation!" : undefined}
        className={`flex flex-col gap-2 ${isAdminMode ? 'cursor-pointer group active:scale-[0.99]' : ''} transition-transform duration-150`}
      >
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block flex justify-between items-center bg-gray-50 dark:bg-slate-800/50 p-2 rounded-xl">
          <span>{isAdminMode ? 'Battle Arena (Click Sloth to watch!)' : 'Battle Arena'}</span>
          {isAdminMode && (
            <span className="text-[10px] text-[#F7B2B7] font-black animate-pulse bg-white dark:bg-slate-900 border border-[#F7B2B7]/20 px-2 py-0.5 rounded-md">
              Test animation! 👁️
            </span>
          )}
        </span>
        <SlothEnemy level={user.level} bossHp={bossHp} isHurt={isEnemyShaking} />
      </div>

      {/* Matchmaking Duel Rival Segment */}
      {(() => {
        const rival = getRivalForLevel(user.level);
        return (
          <div className="bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-2xl p-3 flex flex-col gap-2.5 shadow-sm text-slate-800 dark:text-slate-100 transition-colors">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-1.5">
              <span className="text-[10px] font-black tracking-wider uppercase flex items-center gap-1.5" style={{ color: rival.color }}>
                <span>⚔️ ROUND {user.level} RIVAL: {rival.name}</span>
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">
                Difficulty: {rival.difficulty}
              </span>
            </div>

            <div className="flex gap-3 items-center">
              {/* NPC Mini Avatar Preview */}
              <div className="w-16 h-20 rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-950 flex shadow-inner">
                <AnimeAvatar 
                  skinColor={rival.characterSettings.skinColor}
                  hairColor={rival.characterSettings.hairColor}
                  eyeColor={rival.characterSettings.eyeColor}
                  headType={rival.characterSettings.headType}
                  torsoType={rival.characterSettings.torsoType}
                  legsType={rival.characterSettings.legsType}
                  equippedAccessories={rival.equipped.accessories}
                  equippedTop={rival.equipped.top}
                  equippedBottom={rival.equipped.bottom}
                  equippedWig={rival.equipped.wig || ''}
                  level={user.level}
                  showEffects={false}
                  isMannequin={true}
                />
              </div>

              {/* Speech bubble */}
              <div className="flex-1 flex flex-col gap-1">
                <div className="relative bg-[#FFF5F8] dark:bg-slate-900/60 p-2 rounded-xl text-[10.5px] leading-normal italic border border-[#F7B2B7]/10 dark:border-slate-800 text-slate-600 dark:text-gray-200">
                  {/* Speech arrow */}
                  <div className="absolute top-4 -left-1 w-2 h-2 bg-[#FFF5F8] dark:bg-slate-100/10 border-l border-b border-[#F7B2B7]/10 dark:border-slate-800 transform rotate-45" />
                  "{rival.dialogue}"
                </div>
                
                {/* Highlight active habit focus */}
                <div className="text-[9px] text-gray-400 dark:text-gray-400 font-semibold mt-0.5 flex items-center justify-between">
                  <span>🎯 Habit Focus: <strong className="text-slate-700 dark:text-slate-200">{rival.habitFocus}</strong></span>
                  <span className="italic truncate max-w-[120px]">Bio: {rival.bio}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Play Mode Switch Option */}
      <div className="bg-gray-100 dark:bg-slate-850 p-1 rounded-2xl flex border border-gray-200 dark:border-slate-700/80 gap-1 flex-col sm:flex-row">
        <div className="flex gap-1 w-full">
          <button
            onClick={() => {
              setIsPersonalPace(false);
              triggerToast('⚔️ Back to Classic Daily Boss Challenges!', 'success');
            }}
            className={`flex-1 py-1.5 text-center text-xs font-black rounded-xl transition-all duration-150 flex items-center justify-center gap-1 ${!isPersonalPace ? 'bg-[#F7B2B7] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
          >
            ⚔️ Classic Arena
          </button>
          <button
            onClick={() => {
              setIsPersonalPace(true);
              triggerToast('⌛ Personal Pace Mode: Define custom constraints per task!', 'success');
            }}
            className={`flex-1 py-1.5 text-center text-xs font-black rounded-xl transition-all duration-150 flex items-center justify-center gap-1 ${isPersonalPace ? 'bg-amber-400 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
          >
            ⌛ Personal Pace
          </button>
        </div>
      </div>

      {/* Daily Quest Tracker Header */}
      <div className="flex justify-between items-center mt-2">
        <div className="flex flex-col">
          <h2 className="text-base font-bold text-gray-800">
            {isPersonalPace ? '⌛ Custom Deadlines' : 'Daily Quests'}
          </h2>
          <p className="text-xs text-gray-500">
            {isPersonalPace ? 'Configure and fight personal targets!' : 'Fight slouching with summer fitness and study!'}
          </p>
        </div>
        <div className="bg-[#FFF5F8] border border-[#F7B2B7]/50 rounded-xl px-3 py-1.5 text-right font-mono text-xs text-[#F7B2B7] flex items-center gap-1.5 shrink-0">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          <span>{timeLeft}</span>
        </div>
      </div>

      {/* Habit Lists Grid */}
      <div className="flex flex-col gap-3">
        {habits.map((habit) => {
          const isCompleted = habit.isCompletedToday;
          return (
            <div 
              key={habit.id}
              className={`p-3.5 rounded-2xl border transition-all relative overflow-hidden ${isCompleted ? 'bg-green-50/70 border-green-200' : 'bg-white border-gray-100 hover:border-[#F7B2B7]/40'}`}
            >
              {/* Category tag */}
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${habit.id === 'study' ? 'bg-amber-100 text-amber-700' : 'bg-[#FFF5F8] text-[#F7B2B7]'}`}>
                  {habit.category}
                </span>
                
                {/* Active streak indicators */}
                <div className="flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>{habit.streak}d streak</span>
                </div>
              </div>

              {/* Habit Details */}
              <div className="flex justify-between items-center">
                <div>
                  <h3 className={`text-sm font-semibold text-gray-800 ${isCompleted ? 'line-through text-gray-400' : ''}`}>
                    {habit.id === 'steps' && isPersonalPace ? 'Walking' : habit.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500">
                    <span className="text-pink-500 font-bold">
                      +{habit.id === 'steps' && isPersonalPace 
                        ? getPersonalPaceStepsXpReward(customStepsTarget) 
                        : (habit.id === 'study' && isPersonalPace 
                          ? getPersonalPaceXpReward(customStudyMin) 
                          : (habit.id === 'workout' && isPersonalPace 
                            ? getPersonalPaceXpReward(customWorkoutMin) 
                            : habit.xpReward))} XP
                    </span>
                    <span>•</span>
                    <span className="text-yellow-600 font-medium">
                      {habit.id === 'steps' && isPersonalPace 
                        ? `Target: ${customStepsTarget.toLocaleString()} steps` 
                        : habit.coinsRewardDesc}
                    </span>
                  </div>
                </div>

                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6 stroke-green-600 shrink-0" />
                ) : (
                  <button
                    onClick={() => {
                      if (habit.id === 'steps') {
                        setIsStepChecking(true);
                      } else if (habit.id === 'workout') {
                        setIsWorkoutChecking(true);
                      } else {
                        setIsStudying(true);
                        setIsStudyRunning(true);
                      }
                    }}
                    className="h-9 px-3.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/80 active:scale-95 duration-150 text-white rounded-xl text-xs font-bold shadow-sm"
                  >
                    Verify
                  </button>
                )}
              </div>

              {/* Personal Pace Controls inside the card */}
              {isPersonalPace && !isCompleted && (
                <div role="region" aria-label="Personal Target Controls" className="mt-3.5 pt-3.5 border-t border-dashed border-gray-100 flex flex-col gap-2 bg-amber-50/10 p-2.5 rounded-xl border border-amber-100/50">
                  {habit.id === 'study' && (
                    <div className="flex flex-col gap-3">
                      {/* Study mode dropdown switcher */}
                      <div className="flex justify-between items-center bg-amber-100/20 p-1.5 rounded-xl border border-amber-200/45">
                        <span className="text-[10.5px] font-bold text-amber-900 uppercase tracking-wider">Method Select:</span>
                        <button 
                          onClick={() => setStudyTimerMode(prev => prev === 'standard' ? 'pomodoro' : 'standard')}
                          className="flex items-center gap-1.5 text-[10.5px] bg-white hover:bg-gray-50 text-gray-700 font-extrabold border border-gray-150 px-2.5 py-1 rounded-lg shadow-sm transition-all text-left uppercase animate-pulse"
                        >
                          <span>{studyTimerMode === 'standard' ? '⏱️ Standard' : '🍅 Pomodoro'}</span>
                          <span className="text-[9px] text-gray-400 select-none">▼</span>
                        </button>
                      </div>

                      {studyTimerMode === 'standard' ? (
                        /* Standard Countdown Mode */
                        <>
                          {!isStudyTimerRunning ? (
                            <div className="flex flex-col gap-2">
                              <div className="flex justify-between items-start gap-1">
                                <div className="flex flex-col">
                                  <span className="text-[10px] text-amber-805 font-bold uppercase tracking-wider">⏱️ Target Study Timeout</span>
                                  <span className="text-[11px] text-gray-500">How many minutes do you need?</span>
                                </div>
                                <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-200/50 rounded-full px-2 py-0.5 font-bold uppercase shrink-0">
                                  💡 Rec: 30-45 m
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-amber-100/30">
                                <span className="text-[10px] font-bold text-pink-600 bg-pink-50/70 border border-pink-100/20 px-2.5 py-1 rounded-full">
                                  ⚡ Gain: <strong className="font-extrabold font-mono">{getPersonalPaceXpReward(customStudyMin)} XP</strong>
                                </span>

                                <div className="flex items-center gap-1.5">
                                  <input 
                                    type="number" 
                                    min="1" 
                                    max="180"
                                    value={customStudyMin} 
                                    onChange={(e) => setCustomStudyMin(Math.max(1, parseInt(e.target.value) || 1))}
                                    className="w-12 text-center text-xs p-1 rounded border border-gray-200 focus:border-[#F7B2B7] outline-none font-bold text-amber-900 bg-white"
                                  />
                                  <span className="text-[10px] text-gray-400 font-bold uppercase text-right">min</span>
                                  <button
                                    onClick={() => {
                                      setStudyPersonalTimer(customStudyMin * 60);
                                      setIsStudyTimerRunning(true);
                                      triggerToast(`⏱️ Study countdown started: ${customStudyMin}m!`, 'success');
                                    }}
                                    className="px-3 py-1 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white rounded-lg text-[10px] font-black active:scale-95 duration-100 transition-all uppercase"
                                  >
                                    Start
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="scale-110">⏳</span>
                                <span className="font-mono text-xs font-black text-amber-705 animate-pulse">
                                  {Math.floor(studyPersonalTimer / 60).toString().padStart(2, '0')}:{(studyPersonalTimer % 60).toString().padStart(2, '0')}
                                </span>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => {
                                    setIsStudyTimerRunning(false);
                                    triggerToast('⏱️ Study Timer paused.', 'info');
                                  }}
                                  className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-md text-[10px] font-bold"
                                >
                                  Pause
                                </button>
                                <button
                                  onClick={() => {
                                    setIsStudyTimerRunning(false);
                                    setStudyPersonalTimer(0);
                                    triggerToast('⏱️ Study Timer reset.', 'info');
                                  }}
                                  className="px-2 py-0.5 bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200 rounded-md text-[10px] font-bold active:scale-95 duration-100"
                                  title="Reset the countdown timer."
                                >
                                  Reset
                                </button>
                              </div>
                            </div>
                          )}
                        </>
                      ) : (
                        /* Pomodoro Method Configuration inputs */
                        <div className="flex flex-col gap-2.5 animate-fade-in font-sans">
                          <span className="text-[10px] text-[#F7B2B7] font-black block uppercase tracking-wide">🍅 Custom Pomodoro Setup</span>

                          <div className="grid grid-cols-3 gap-1.5">
                            {/* Focus duration */}
                            <div className="flex flex-col gap-0.5">
                              <label className="text-[8.5px] text-gray-400 font-extrabold uppercase">Focus (min)</label>
                              <input 
                                type="number" 
                                min="1" 
                                max="180"
                                value={pomodoroStudyMinutes}
                                onChange={(e) => setPomodoroStudyMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-full text-center text-xs p-1.5 rounded-lg border font-bold text-amber-900 bg-white"
                              />
                            </div>

                            {/* Break duration */}
                            <div className="flex flex-col gap-0.5">
                              <label className="text-[8.5px] text-gray-400 font-extrabold uppercase">Break (min)</label>
                              <input 
                                type="number" 
                                min="1" 
                                max="60"
                                value={pomodoroBreakMinutes}
                                onChange={(e) => setPomodoroBreakMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-full text-center text-xs p-1.5 rounded-lg border font-bold text-[#F7B2B7] bg-white"
                              />
                            </div>

                            {/* Rounds to go */}
                            <div className="flex flex-col gap-0.5">
                              <label className="text-[8.5px] text-gray-400 font-extrabold uppercase">Rounds</label>
                              <input 
                                type="number" 
                                min="1" 
                                max="20"
                                value={pomodoroTotalRounds}
                                onChange={(e) => setPomodoroTotalRounds(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-full text-center text-xs p-1.5 rounded-lg border font-bold text-amber-700 bg-white"
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-dashed border-gray-150 pt-2 flex-wrap">
                            <span className="text-[9.5px] text-gray-500 font-medium font-sans">
                              Total focus: <strong className="font-bold text-amber-850">{pomodoroStudyMinutes * pomodoroTotalRounds}m</strong>
                            </span>
                            <button
                              onClick={() => {
                                setPomodoroCurrentRound(1);
                                setPomodoroPhase('focus');
                                setPomodoroSecondsLeft(pomodoroStudyMinutes * 60);
                                setIsPomodoroActive(true);
                                setIsPomodoroRunning(true);
                                setPomodoroHasFinished(false);
                                triggerToast('🍅 Immersive Pomodoro active! Deep focus session initiated.', 'success');
                              }}
                              className="px-3.5 py-1.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/95 text-white text-[10px] font-black rounded-xl active:scale-95 duration-100 uppercase shrink-0 transition-transform shadow-sm"
                            >
                              🚀 Start Pomodoro
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {habit.id === 'workout' && (
                    <>
                      {!isWorkoutTimerRunning ? (
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-start gap-1">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">⏱️ Target Workout Timeout</span>
                              <span className="text-[11px] text-gray-500">How many minutes do you need?</span>
                            </div>
                            <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-200/50 rounded-full px-2 py-0.5 font-bold uppercase shrink-0">
                              💡 Rec: 35-45 m
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-amber-100/30">
                            <span className="text-[10px] font-bold text-pink-600 bg-pink-50/70 border border-pink-100/20 px-2.5 py-1 rounded-full">
                              ⚡ Gain: <strong className="font-extrabold font-mono">{getPersonalPaceXpReward(customWorkoutMin)} XP</strong>
                            </span>

                            <div className="flex items-center gap-1.5">
                              <input 
                                type="number" 
                                min="1" 
                                max="180"
                                value={customWorkoutMin} 
                                onChange={(e) => setCustomWorkoutMin(Math.max(1, parseInt(e.target.value) || 1))}
                                className="w-12 text-center text-xs p-1 rounded border border-gray-200 focus:border-[#F7B2B7] outline-none font-bold text-amber-900 bg-white"
                              />
                              <span className="text-[10px] text-gray-400 font-bold uppercase">min</span>
                              <button
                                onClick={() => {
                                  setWorkoutPersonalTimer(customWorkoutMin * 60);
                                  setIsWorkoutTimerRunning(true);
                                  triggerToast(`⏱️ Workout countdown started: ${customWorkoutMin}m!`, 'success');
                                }}
                                className="px-3 py-1 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white rounded-lg text-[10px] font-black active:scale-95 duration-100 transition-all uppercase"
                              >
                                Start
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="scale-110">⏳</span>
                            <span className="font-mono text-xs font-black text-amber-700 animate-pulse">
                              {Math.floor(workoutPersonalTimer / 60).toString().padStart(2, '0')}:{(workoutPersonalTimer % 60).toString().padStart(2, '0')}
                            </span>
                          </div>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => {
                                setIsWorkoutTimerRunning(false);
                                triggerToast('⏱️ Workout Timer paused.', 'info');
                              }}
                              className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-md text-[10px] font-bold"
                            >
                              Pause
                            </button>
                            <button
                              onClick={() => {
                                setIsWorkoutTimerRunning(false);
                                setWorkoutPersonalTimer(0);
                                triggerToast('⏱️ Workout Timer reset.', 'info');
                              }}
                              className="px-2 py-0.5 bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-200 rounded-md text-[10px] font-bold active:scale-95 duration-100"
                              title="Reset the countdown timer."
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {habit.id === 'steps' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-start gap-1">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">👟 Target Steps Goal</span>
                          <span className="text-[11px] text-gray-500">Choose your targeted walking steps:</span>
                        </div>
                        <span className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-200/50 rounded-full px-2 py-0.5 font-bold uppercase shrink-0">
                          💡 Difficulty Scale
                        </span>
                      </div>

                      {/* Step target presets selector */}
                      <div className="grid grid-cols-4 gap-1.5 pt-1">
                        {[5000, 10000, 15000, 20000].map((steps) => (
                          <button
                            key={steps}
                            onClick={() => {
                              setCustomStepsTarget(steps);
                              triggerToast(`🎯 Walk target updated to ${steps.toLocaleString()} steps!`, 'success');
                            }}
                            className={`py-1.5 rounded-lg text-[10px] font-black border transition-all ${
                              customStepsTarget === steps
                                ? 'bg-amber-400 text-white border-transparent shadow'
                                : 'bg-white text-gray-600 hover:border-gray-300 border-gray-100'
                            }`}
                          >
                            {(steps / 1000).toFixed(0)}k
                          </button>
                        ))}
                      </div>

                      {/* Manual step adjusting input */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-amber-100/30">
                        <span className="text-[10px] font-bold text-pink-600 bg-pink-50/70 border border-[#F7B2B7]/20 px-2.5 py-1 rounded-full">
                          ⚡ Gain: <strong className="font-extrabold font-mono">{getPersonalPaceStepsXpReward(customStepsTarget)} XP</strong>
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              const newval = Math.max(1000, customStepsTarget - 1000);
                              setCustomStepsTarget(newval);
                              triggerToast(`🎯 Walk target updated to ${newval.toLocaleString()} steps!`, 'success');
                            }}
                            className="p-1 px-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-[10px] font-bold active:scale-95 duration-100"
                          >
                            -1k
                          </button>
                          <span className="text-[11px] text-amber-900 font-black font-mono">
                            {customStepsTarget.toLocaleString()}
                          </span>
                          <button
                            onClick={() => {
                              const newval = Math.min(50000, customStepsTarget + 1000);
                              setCustomStepsTarget(newval);
                              triggerToast(`🎯 Walk target updated to ${newval.toLocaleString()} steps!`, 'success');
                            }}
                            className="p-1 px-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-[10px] font-bold active:scale-95 duration-100"
                          >
                            +1k
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-panels for individual items while active */}

              {/* WORKOUT INTERACTIVE AI JOINT ESTIMATOR INITIALIZING */}
              {habit.id === 'workout' && isAiLoadingWorkout && (
                <div className="mt-3.5 p-4 rounded-xl bg-slate-900 border border-dashed border-emerald-400 text-center flex flex-col items-center justify-center gap-3 animate-pulse shadow-md">
                  <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest block">🤖 AI SKELETAL CAMERA PROTOCOL</span>
                    <span className="text-[11px] text-white font-sans mt-1 block">Calibrating Pose Joint confidence vectors...</span>
                    <span className="text-[9px] text-gray-400 mt-0.5 block italic leading-normal">Optimizing 17-point skeletal landmark classifications.</span>
                  </div>
                </div>
              )}

              {/* WORKOUT PLAYLIST YouTube TUNER */}
              {habit.id === 'workout' && isWorkoutChecking && !isCompleted && (
                <div className="mt-3.5 p-3 rounded-xl bg-[#FFF5F8]/40 border border-[#F7B2B7]/20 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-800 flex items-center gap-1">
                      📹 AI-Workout Media Integration
                    </span>
                    <span className="text-[10px] text-pink-500">20 min workout video</span>
                  </div>

                  {/* Category Selector Tabs */}
                  <div className="flex gap-1 bg-white/70 p-1 rounded-xl border border-gray-100">
                    {[
                      { id: 'cardio', name: '🏃 Cardio' },
                      { id: 'upper', name: '💪 Upper' },
                      { id: 'lower', name: '🍑 Lower' }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          // Set default video for this cat
                          if (cat.id === 'cardio') setActiveVideoId('gC_L9qAHVJ8');
                          else if (cat.id === 'upper') setActiveVideoId('AnYl6Nk9GOA');
                          else if (cat.id === 'lower') setActiveVideoId('2OdfmAn6Z5o');
                        }}
                        className={`flex-1 py-1 px-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all ${activeCategory === cat.id ? 'bg-[#F7B2B7] text-white shadow-xs' : 'text-gray-500 hover:bg-gray-50'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>

                  {/* Video Selector list depending on activeCategory */}
                  <div className="grid grid-cols-2 gap-2 animate-fade-in">
                    {activeCategory === 'cardio' && (
                      <>
                        <button 
                          onClick={() => setActiveVideoId('gC_L9qAHVJ8')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === 'gC_L9qAHVJ8' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          🏃 Full Body Cardio HIIT
                        </button>
                        <button 
                          onClick={() => setActiveVideoId('ml6cT4AZKCg')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === 'ml6cT4AZKCg' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          🔥 Fat Burning Sweat Workout
                        </button>
                      </>
                    )}
                    {activeCategory === 'upper' && (
                      <>
                        <button 
                          onClick={() => setActiveVideoId('AnYl6Nk9GOA')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === 'AnYl6Nk9GOA' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          💪 Upper Body Sculpt & Tone
                        </button>
                        <button 
                          onClick={() => setActiveVideoId('1W9gOfH26fk')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === '1W9gOfH26fk' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          ⚡ Chloe Ting Abs Core Burn
                        </button>
                      </>
                    )}
                    {activeCategory === 'lower' && (
                      <>
                        <button 
                          onClick={() => setActiveVideoId('2OdfmAn6Z5o')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === '2OdfmAn6Z5o' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          🍑 Booty & Leg Toner
                        </button>
                        <button 
                          onClick={() => setActiveVideoId('f0dr_mbyAas')} 
                          className={`p-1.5 rounded-lg border text-[10px] font-bold text-left truncate transition-all ${activeVideoId === 'f0dr_mbyAas' ? 'bg-pink-100 border-[#F7B2B7] text-[#F7B2B7]' : 'bg-white border-gray-100 text-gray-600'}`}
                        >
                          🦵 Lifted Thigh & Glute Workout
                        </button>
                      </>
                    )}
                  </div>

                  {/* Safety YouTube video element */}
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black border border-gray-100">
                    <iframe 
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${activeVideoId}`}
                      title="Workout session video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  {/* Glowing AI Joint coordinates diagnostics HUD overlay */}
                  {youtubeProgress > 0 && youtubeProgress < 100 && (
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-left font-mono text-[9px] text-emerald-400 flex flex-col gap-1.5 shadow-inner mt-2 animate-pulse select-none">
                      <div className="flex justify-between font-bold text-pink-400 text-[9.5px]">
                        <span className="flex items-center gap-1">🤖 AI COGNITIVE SKELETON TELEMETRY</span>
                        <span className="font-mono bg-emerald-500/10 text-emerald-400 px-1 py-0.2 rounded text-[7.5px] animate-ping">PROCESSING</span>
                      </div>
                      <div className="text-gray-400 leading-normal">
                        Tracking physical pose frame landmarks (Skeletal Match Confidence: 98.2%)
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 mt-1 text-[8.5px] font-sans">
                        <div className="bg-slate-900 px-2 py-1 rounded border border-slate-850 flex justify-between">
                          <span className="text-gray-400">Head position:</span>
                          <span className="font-mono font-bold text-emerald-400">Centered</span>
                        </div>
                        <div className="bg-slate-900 px-2 py-1 rounded border border-slate-850 flex justify-between">
                          <span className="text-gray-400">Posture angle:</span>
                          <span className="font-mono font-bold text-emerald-400">Neutral (Safe)</span>
                        </div>
                        <div className="bg-slate-900 px-2 py-1 rounded border border-slate-850 flex justify-between">
                          <span className="text-gray-400">Hinge bend:</span>
                          <span className="font-mono font-bold text-yellow-500">97.8% matched</span>
                        </div>
                        <div className="bg-slate-900 px-2 py-1 rounded border border-slate-850 flex justify-between">
                          <span className="text-gray-400">Caloric Index:</span>
                          <span className="font-mono font-bold text-sky-400">~6.8 kcal/m</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Simulated tracker meter */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden border">
                      <div 
                        className="h-full bg-gradient-to-r from-pink-400 to-[#F7B2B7] transition-all duration-300"
                        style={{ width: `${youtubeProgress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 shrink-0">{youtubeProgress}% finished</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={triggerWorkoutVerification}
                      disabled={youtubeProgress > 0 && youtubeProgress < 100}
                      className="flex-1 py-2 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white font-bold text-xs rounded-xl active:scale-95 duration-100 shadow-sm transition-transform cursor-pointer"
                    >
                      {youtubeProgress > 0 ? 'Watching...' : 'Verify Workout Finish'}
                    </button>
                    <button
                      onClick={() => setIsWorkoutChecking(false)}
                      className="px-3 bg-gray-200 text-gray-600 font-bold text-xs rounded-xl hover:bg-gray-300 cursor-pointer"
                    >
                      Close Tracker
                    </button>
                  </div>
                </div>
              )}

              {/* STEPS DETECTOR MOTION SCREEN */}
              {habit.id === 'steps' && isStepChecking && !isCompleted && (
                <div className="mt-3.5 p-3 rounded-xl bg-orange-50/50 border border-orange-200 flex flex-col gap-2">
                  <span className="text-xs font-bold text-orange-800 flex items-center gap-1.5">
                    📳 Device Gyro Step Pedometer Link
                  </span>

                   <div className="p-3 bg-white rounded-xl border border-orange-200 text-center flex flex-col items-center animate-fade-in">
                    <span className="text-[11px] text-gray-500">Recorded Steps Today</span>
                    <span className="text-2xl font-black text-gray-800 font-mono my-1 tracking-wider">
                      {stepCount.toLocaleString()} / {(isPersonalPace ? customStepsTarget : 10050).toLocaleString()}
                    </span>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden border mb-2">
                      <div 
                        className="h-full bg-orange-400 transition-all duration-300" 
                        style={{ width: `${Math.min(100, (stepCount / (isPersonalPace ? customStepsTarget : 10050)) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Real action controllers */}
                  <div className="flex flex-col gap-1.5 mt-1">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsMotionListening(!isMotionListening)}
                        className={`flex-1 py-1.5 rounded-lg font-bold text-xs active:scale-95 duration-100 text-white ${isMotionListening ? 'bg-red-400' : 'bg-[#F7B2B7]'}`}
                      >
                        {isMotionListening ? '🟢 Stops Sensing' : '🎒 Turn on Gyro Sens'}
                      </button>
                      <button
                        onClick={simulateManualSteps}
                        className="flex-1 py-1.5 bg-amber-400 hover:bg-amber-500 text-white font-bold text-xs rounded-lg active:scale-95 duration-100 flex items-center justify-center gap-1"
                      >
                        👟 Steps (Emulator)
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-normal font-sans italic">
                      💡 Shaking your physical handset triggers native acceleration counters inside our browser frame!
                    </p>
                    <button
                      onClick={() => setIsStepChecking(false)}
                      className="py-1 bg-gray-200 text-gray-600 font-bold text-[11px] rounded-lg mt-1"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Dynamic Sloth Consequence Animation Screen */}
      {showConsequence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <style>{`
            @keyframes cutsceneShake {
              0%, 100% { transform: translate(0, 0) rotate(0); }
              15% { transform: translate(-6px, 5px) rotate(-2deg); }
              30% { transform: translate(6px, -5px) rotate(2deg); }
              45% { transform: translate(-5px, -3px) rotate(-1.5deg); }
              60% { transform: translate(5px, 4px) rotate(1deg); }
              75% { transform: translate(-3px, 2px) rotate(-0.5deg); }
              90% { transform: translate(2px, -1px) rotate(0.5deg); }
            }
            @keyframes cuteFloat {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-4px); }
            }
            .animate-cutscene-shake {
              animation: cutsceneShake 0.3s ease-in-out infinite;
            }
            .animate-cute-float {
              animation: cuteFloat 3s ease-in-out infinite;
            }
          `}</style>

          <div 
            className={`w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl border shadow-2xl p-5 overflow-hidden relative flex flex-col gap-4 text-center transition-all duration-700 ${
              cutscenePhase === 'impact' ? 'animate-cutscene-shake border-red-500 bg-red-100 dark:bg-red-950/40' : 'border-amber-200'
            }`}
          >
            {isCutsceneActive ? (
              /* --- CUTSCENE INTERACTIVE SCREEN --- */
              <div className="relative flex flex-col items-center w-full">
                
                {/* Skip option */}
                <button 
                  onClick={() => {
                    setIsCutsceneActive(false);
                    setCutscenePhase('blur');
                  }}
                  className="absolute right-0 top-0 text-[9px] font-black uppercase text-gray-400 bg-gray-150/50 hover:bg-gray-150 py-1 px-2.5 rounded-full z-45 cursor-pointer"
                >
                  Skip Cutscene ⏭️
                </button>

                {/* Banner alarm text depending on timing */}
                <div className="mb-2 text-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F7B2B7] animate-pulse">
                    🚨 WILLPOWER BREAKDOWN CUTSCENE 🚨
                  </span>
                  <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 mt-1">
                    {cutscenePhase === 'sitting' && "🌳 Look! A lazy Sloth rests on the Palm Tree..."}
                    {cutscenePhase === 'angry' && "💢 Oh no! Sloth woke up with extreme cuteness & anger!"}
                    {cutscenePhase === 'jump' && "🚀 WATCH OUT! SLOTH IS JUMPING AT THE SCREEN!"}
                    {cutscenePhase === 'impact' && "💥 SEVERE COLLISION! SCREEN VALUES SHAKING!"}
                  </h4>
                </div>

                {/* 3D Beach Scene Container Inside Sandbox Viewport */}
                <div className="relative w-full h-48 bg-gradient-to-b from-sky-200 to-amber-100 dark:from-indigo-950 dark:to-slate-900 rounded-2xl overflow-hidden border border-slate-150 shadow-inner flex items-center justify-center">
                  
                  {/* Sunny beach horizon backdrop */}
                  <div className="absolute inset-x-0 bottom-0 h-1/4 bg-amber-200/90 dark:bg-amber-600/20" />
                  <div className="absolute inset-x-0 bottom-1/4 h-1/5 bg-sky-300 opacity-60" />

                  {/* Cartoon Custom Drawn Palm Tree */}
                  <div className="absolute right-4 bottom-0 w-24 h-36 flex flex-col items-center">
                    {/* Trunk */}
                    <svg width="40" height="110" viewBox="0 0 40 110" className="opacity-90">
                      <path d="M5 110 Q 15 50, 30 10 Q 35 12, 10 110 Z" fill="#854d0e" />
                    </svg>
                    {/* Palms fronds */}
                    <div className="absolute top-2 w-10 h-10 pointer-events-none">
                      <svg width="40" height="40" viewBox="0 0 40 40">
                        <path d="M20 20 Q5 5, 0 12 Q10 15, 20 20 Z" fill="#22c55e" />
                        <path d="M20 20 Q35 5, 40 12 Q30 15, 20 20 Z" fill="#15803d" />
                        <path d="M20 20 Q5 30, 7 35 Q15 32, 20 20 Z" fill="#16a34a" />
                        <circle cx="20" cy="20" r="2" fill="#a16207" />
                      </svg>
                    </div>
                  </div>

                  {/* Interactive Cartoon Sloth element */}
                  <div 
                    className={`absolute transition-all duration-700 ease-in-out flex flex-col items-center justify-center ${
                      cutscenePhase === 'sitting' 
                        ? 'right-6 top-10 scale-100 rotate-0 animate-cute-float' 
                        : cutscenePhase === 'angry'
                          ? 'right-6 top-10 scale-110 rotate-12 animate-bounce'
                          : cutscenePhase === 'jump'
                            ? 'left-1/3 top-10 scale-[4.2] rotate-[24deg] z-40'
                            : 'left-1/3 top-8 scale-[5.5] rotate-[-5deg] opacity-75 z-40'
                    }`}
                  >
                    {/* The Sloth Vector Drawing */}
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="filter drop-shadow-md">
                        {/* Body round */}
                        <circle cx="24" cy="24" r="18" fill="#bc7a5c" />
                        {/* Face plate */}
                        <ellipse cx="24" cy="22" rx="14" ry="10" fill="#fdf2e9" />
                        {/* Eye patches */}
                        <ellipse cx="18" cy="21" rx="5" ry="3.5" fill="#854d0e" transform="rotate(-15 18 21)" />
                        <ellipse cx="30" cy="21" rx="5" ry="3.5" fill="#854d0e" transform="rotate(15 30 21)" />
                        {/* Cute eyes change dynamically on anger level */}
                        {cutscenePhase === 'angry' || cutscenePhase === 'jump' || cutscenePhase === 'impact' ? (
                          <>
                            {/* Angry red narrow eyes */}
                            <circle cx="17" cy="20" r="1.5" fill="#ef4444" />
                            <circle cx="31" cy="20" r="1.5" fill="#ef4444" />
                            <path d="M14 17 L20 19" stroke="#ef4444" strokeWidth="1.5" />
                            <path d="M34 17 L28 19" stroke="#ef4444" strokeWidth="1.5" />
                          </>
                        ) : (
                          <>
                            {/* Lazy shining eyes */}
                            <circle cx="18" cy="21" r="1.2" fill="#1e293b" />
                            <circle cx="30" cy="21" r="1.2" fill="#1e293b" />
                          </>
                        )}
                        {/* Snout and small pink cheeks */}
                        <ellipse cx="24" cy="26" rx="4" ry="3" fill="#bc7a5c" />
                        <circle cx="24" cy="25" r="1" fill="#000000" />
                        <circle cx="12" cy="24" r="1.5" fill="#F7B2B7" />
                        <circle cx="36" cy="24" r="1.5" fill="#F7B2B7" />
                        {/* Tiny cute sharp claws hanging out */}
                        <path d="M12 36 L10 40 M14 36 L13 41" stroke="#e1d5c9" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M36 36 L38 40 M34 36 L35 41" stroke="#e1d5c9" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>

                      {/* Angry emote markings overlays */}
                      {(cutscenePhase === 'angry' || cutscenePhase === 'jump') && (
                        <div className="absolute -top-3 -right-2 text-red-500 text-xs font-black animate-ping">
                          💢
                        </div>
                      )}
                      {(cutscenePhase === 'angry') && (
                        <div className="absolute -top-2 -left-2 text-orange-500 text-[10px] animate-bounce">
                          😤
                        </div>
                      )}
                      {cutscenePhase === 'sitting' && (
                        <div className="absolute -top-3 -right-1 text-sky-400 text-[10px] font-bold animate-pulse">
                          💤
                        </div>
                      )}
                    </div>
                    {/* Cute label under sloth */}
                    <span className="text-[7px] font-extrabold uppercase bg-amber-100 text-amber-900 border border-amber-300 px-1 py-0.2 rounded mt-0.5 whitespace-nowrap">
                      {cutscenePhase === 'sitting' && "zzzz.. leaf-chewer"}
                      {cutscenePhase === 'angry' && "willpower thief!"}
                      {cutscenePhase === 'jump' && "RAWR LEAP!"}
                      {cutscenePhase === 'impact' && "CRASH!"}
                    </span>
                  </div>

                  {/* Impact Sparks graphics overlay if reached */}
                  {cutscenePhase === 'impact' && (
                    <div className="absolute inset-0 bg-red-600/30 flex items-center justify-center animate-ping text-white font-black text-2xl z-45">
                      💥 CRASHED!
                    </div>
                  )}
                </div>

                {/* Subtitles narration beneath video scene */}
                <div className="mt-4 p-2 bg-slate-50 dark:bg-slate-950 font-sans rounded-xl border border-dashed border-slate-200">
                  <p className="text-[11px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                    {cutscenePhase === 'sitting' && "The physically dormant device triggered the countdown timer. Sloth is opening its eyes slowly..."}
                    {cutscenePhase === 'angry' && "He senses you're distracted scrolling luxury fashion and skipped: '" + lastFailedTask + "'!"}
                    {cutscenePhase === 'jump' && "The Sloth lunges straight off the tree in high speed cute cartoon rage towards your screen! duck!!"}
                    {cutscenePhase === 'impact' && `Whack! The Sloth bumped and took ${user.level >= 5 ? 40 : user.level === 4 ? 30 : user.level === 3 ? 25 : user.level === 2 ? 20 : 15} of your gold coins as a penalty! Willpower stats drained heavy!`}
                  </p>
                </div>

                {/* Micro timing dots indicator */}
                <div className="flex gap-1.5 mt-3 justify-center">
                  <span className={`w-1.5 h-1.5 rounded-full ${cutscenePhase === 'sitting' ? 'bg-amber-500' : 'bg-slate-200'}`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${cutscenePhase === 'angry' ? 'bg-amber-500' : 'bg-slate-200'}`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${cutscenePhase === 'jump' ? 'bg-amber-500' : 'bg-slate-200'}`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${cutscenePhase === 'impact' ? 'bg-red-500' : 'bg-slate-200'}`} />
                </div>
              </div>
            ) : (
              /* --- EXPLANATORY WILLPOWER SEQUENTIALLY SHOWN CONSEQUENCES (WITH BLURRED BEACH INTEGRATION) --- */
              <div className="flex flex-col gap-4 animate-in fade-in duration-500">
                
                {/* Header / Red Alert */}
                <div className="bg-red-50 dark:bg-red-950/40 p-3 rounded-2xl border border-red-200 dark:border-red-900/50 flex flex-col items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-red-600 dark:text-red-400 animate-pulse">⚠️ QUEST FAILURE TIMEOUT</span>
                  <h3 className="text-base font-black text-gray-800 dark:text-gray-100 mt-1">Willpower Drained!</h3>
                </div>

                {/* Simulated Animated Sloth & Penalty visual */}
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center overflow-hidden min-h-[140px] justify-center relative">
                  
                  {/* Blurred backdrop preview of beach scene */}
                  <div className="absolute inset-0 bg-sky-200/25 dark:bg-slate-950/30 filter blur-sm pointer-events-none z-0" />

                  <div className="relative z-10 flex flex-col items-center justify-center">
                    {consequenceStep === 0 && (
                      <div className="flex flex-col items-center gap-2 animate-bounce">
                        <span className="text-4xl animate-pulse">🦥</span>
                        <span className="text-xs font-black text-red-700 dark:text-red-400">Sloth Wakes Up With Smug Glow...</span>
                        <p className="text-[10px] text-gray-400 max-w-xs font-sans">"You spent leisure hours on social scrolling and missed: {lastFailedTask}!"</p>
                      </div>
                    )}
                    {consequenceStep === 1 && (
                      <div className="flex flex-col items-center gap-2 animate-pulse">
                        <span className="text-4xl">⚡🦥💥</span>
                        <span className="text-xs font-black text-red-600 uppercase">Sloth triggers PROCRASTINATION GRAVITY RAY!</span>
                        <p className="text-[10px] text-red-400 font-sans max-w-xs font-medium">Screen values shake brutally! Discipline stats dropped heavily!</p>
                      </div>
                    )}
                    {consequenceStep === 2 && (
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">🙇‍♀️</span>
                          <span className="text-xl">➡️</span>
                          <span className="text-3xl">🦥🪙</span>
                        </div>
                        <span className="text-xs font-black text-amber-600">STUNT PENALTY: User pocket is drained!</span>
                        <p className="text-[11px] text-[#F7B2B7] font-black animate-bounce">
                          -{user.level >= 5 ? 40 : user.level === 4 ? 30 : user.level === 3 ? 25 : user.level === 2 ? 20 : 15} Gold Coins Deducted For Lack-of-Discipline!
                        </p>
                      </div>
                    )}

                    {/* Progress dots */}
                    <div className="flex gap-1.5 mt-3 justify-center">
                      <span className={`w-2 h-2 rounded-full ${consequenceStep === 0 ? 'bg-red-500' : 'bg-gray-300'}`} />
                      <span className={`w-2 h-2 rounded-full ${consequenceStep === 1 ? 'bg-red-500' : 'bg-gray-300'}`} />
                      <span className={`w-2 h-2 rounded-full ${consequenceStep === 2 ? 'bg-red-500' : 'bg-gray-300'}`} />
                    </div>
                  </div>
                </div>

                {/* Dialogue narration */}
                <div className="text-xs text-slate-500 dark:text-slate-300 font-sans leading-relaxed px-1">
                  {consequenceStep === 0 && 'The lazy sloth senses lack-of-motion in the physical space. Clocks tick down to zero!'}
                  {consequenceStep === 1 && 'Sloth emits glowing lazylites that target your profile and drains summer willpower!'}
                  {consequenceStep === 2 && `Coins flying up! Your coin vault is lightened by ${user.level >= 5 ? 40 : user.level === 4 ? 30 : user.level === 3 ? 25 : user.level === 2 ? 20 : 15}. Your XP streak is reset. Recover your health by finishing goals soon!`}
                </div>

                {/* Stepper Buttons */}
                <div className="flex gap-2">
                  {consequenceStep < 2 ? (
                    <button
                      onClick={() => setConsequenceStep(prev => prev + 1)}
                      className="w-full py-2 bg-slate-900 hover:bg-black text-white font-black text-xs rounded-xl active:scale-95 duration-100 uppercase cursor-pointer"
                    >
                      Watch Next Attack Phase ➡️
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setShowConsequence(false);
                        setConsequenceStep(0);
                        setCutscenePhase('none');
                        triggerToast('💪 Rebuilt summer determination! Go get it!', 'success');
                      }}
                      className="w-full py-2 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 text-white font-black text-xs rounded-xl active:scale-95 duration-100 uppercase cursor-pointer"
                    >
                      I Will Repent and Work Better! 🌅
                    </button>
                  )}
                </div>
              </div>
            )}
            
          </div>
        </div>
      )}

      {/* 🍅 IMMERSIVE FULL SCREEN POMODORO METHOD TIMER OVERLAY */}
      {isPomodoroActive && (
        <div id="pomodoro-fullscreen-root" className="absolute inset-0 z-50 flex flex-col bg-slate-900 text-white font-sans p-6 overflow-hidden select-none animate-in fade-in duration-300">
          
          {/* Exit Button Top Left corner - exits and user loses ALL progress */}
          {!pomodoroHasFinished && (
            <button 
              onClick={() => {
                setIsPomodoroActive(false);
                setIsPomodoroRunning(false);
                setPomodoroHasFinished(false);
                setPomodoroCurrentRound(1);
                setPomodoroPhase('focus');
                triggerToast('⚠️ Pomodoro Session Exited! All current rounds focus progress was fully lost.', 'warning');
              }}
              className="absolute top-4 left-4 flex items-center justify-center gap-1.5 bg-red-650 hover:bg-red-700 hover:scale-105 active:scale-95 text-white border border-red-500/20 px-3.5 py-2 rounded-xl text-[10px] font-black tracking-wide shadow-md transition-all uppercase cursor-pointer z-50"
            >
              ✕ Exit (Lose All Progress)
            </button>
          )}

          {/* Core content */}
          <div className="flex-1 flex flex-col items-center justify-center gap-6 mt-8">
            
            {/* Round Tracker Indicator */}
            <div className="text-center">
              <span className="text-[10px] font-mono tracking-widest text-[#F7B2B7] font-extrabold uppercase block mb-1">POMODORO WORKPLACE CHRONO</span>
              <h2 className="text-lg font-black text-white font-sans uppercase">
                {pomodoroHasFinished ? '🌅 Session Completed!' : `Round ${pomodoroCurrentRound} of ${pomodoroTotalRounds}`}
              </h2>
              
              {/* Pomodoro/Rest progress dots or emojis */}
              {!pomodoroHasFinished && (
                <div className="flex gap-2.5 mt-2 justify-center">
                  {Array.from({ length: pomodoroTotalRounds }).map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`text-lg transition-transform duration-300 ${
                        idx < pomodoroCurrentRound - 1 
                          ? 'scale-110 filter drop-shadow opacity-100' 
                          : idx === pomodoroCurrentRound - 1 
                            ? 'scale-125 opacity-100 animate-bounce' 
                            : 'opacity-25'
                      }`}
                    >
                      {idx === pomodoroCurrentRound - 1 && pomodoroPhase === 'break' ? '🏖️' : '🍅'}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {pomodoroHasFinished ? (
              /* Success / Result View */
              <div className="flex flex-col items-center gap-4 text-center max-w-xs animate-in zoom-in-95 duration-300">
                <span className="text-5xl animate-bounce">👑🏆🍅</span>
                <div>
                  <h3 className="text-base font-black text-yellow-400">Mastery Achieved!</h3>
                  <p className="text-[10px] text-gray-300 mt-1 font-sans leading-relaxed">
                    You maintained pristine discipline through all <strong>{pomodoroTotalRounds} Focus periods</strong> ({pomodoroStudyMinutes}m each)!
                  </p>
                </div>

                <div className="w-full bg-slate-800/60 border border-slate-700/50 p-3 rounded-2xl flex flex-col gap-1.5 font-mono text-[9.5px] text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-400">XP Gained Reward:</span>
                    <span className="text-emerald-400 font-bold">+{getPersonalPaceXpReward(pomodoroStudyMinutes * pomodoroTotalRounds)} XP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Consolidated Focus:</span>
                    <span className="text-pink-400 font-bold">{pomodoroStudyMinutes * pomodoroTotalRounds} minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Verified Coins:</span>
                    <span className="text-amber-400 font-bold">+25 Coins</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setIsPomodoroActive(false);
                    setIsPomodoroRunning(false);
                    setPomodoroHasFinished(false);
                    setPomodoroCurrentRound(1);
                    setPomodoroPhase('focus');
                  }}
                  className="w-full py-2.5 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 active:scale-95 duration-100 font-black text-xs text-slate-900 rounded-xl uppercase shadow-md cursor-pointer transition-all"
                >
                  🌅 Collect Rewards & Back to Beach
                </button>
              </div>
            ) : (
              /* Ongoing ticking Focus block circle indicator style */
              <div className="flex flex-col items-center gap-5 w-full">
                <div className={`relative w-40 h-40 rounded-full flex flex-col items-center justify-center border-4 transition-colors duration-500 ${
                  pomodoroPhase === 'focus' 
                    ? 'border-pink-500/30 ring-4 ring-pink-500 bg-slate-950/70 shadow-[0_0_20px_rgba(244,63,94,0.15)]' 
                    : 'border-teal-500/30 ring-4 ring-teal-500 bg-slate-950/70 shadow-[0_0_20px_rgba(20,184,166,0.15)]'
                }`}>
                  
                  {/* Phase typography text label */}
                  <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-[#F7B2B7] animate-pulse">
                    {pomodoroPhase === 'focus' ? '🔥 Focus Block' : '💤 Rest Block'}
                  </span>

                  {/* Giant Countdown ticking readout */}
                  <span className="text-3xl font-black font-mono tracking-tight text-white my-1">
                    {Math.floor(pomodoroSecondsLeft / 60).toString().padStart(2, '0')}:{(pomodoroSecondsLeft % 60).toString().padStart(2, '0')}
                  </span>

                  <span className="text-[9px] text-slate-400 font-medium">
                    {pomodoroPhase === 'focus' ? `${pomodoroStudyMinutes}m target` : `${pomodoroBreakMinutes}m rest`}
                  </span>
                </div>

                {/* State controlling action buttons */}
                <div className="flex gap-3 justify-center items-center w-full max-w-xs mt-2">
                  <button
                    onClick={() => {
                      setIsPomodoroRunning(prev => !prev);
                      triggerToast(isPomodoroRunning ? '🍅 Pomodoro paused.' : '🍅 Pomodoro resumed! Keep focusing!', 'info');
                    }}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold active:scale-95 duration-100 transition-all uppercase cursor-pointer ${
                      isPomodoroRunning 
                        ? 'bg-slate-700 hover:bg-slate-600 text-white' 
                        : 'bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-black'
                    }`}
                  >
                    {isPomodoroRunning ? '⏸ Pause' : '▶ Play'}
                  </button>

                  <button
                    onClick={() => {
                      // Skip current phase (subtraction bypass for speedy grading/testing)
                      setPomodoroSecondsLeft(1);
                      triggerToast('🍅 Skipped current Pomodoro timer segment.', 'info');
                    }}
                    className="px-4 py-1.5 bg-slate-800 hover:bg-slate-705 text-slate-300 border border-slate-750 rounded-xl text-xs font-bold active:scale-95 duration-100 uppercase cursor-pointer"
                    title="Skip current segment."
                  >
                    ⏩ Skip
                  </button>
                </div>

                {/* Micro instructions guidance text */}
                <p className="text-[9.5px] text-slate-400 text-center max-w-xs italic leading-relaxed px-4">
                  💡 Immersive Pomodoro takes up the whole screen. Closing this tab or exiting early aborts focus state and forfeits all progress!
                </p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Compact Sandbox Level-Bypass Controls scrollable at the bottom of the Homepage */}
      <div className="mt-8 border-t border-gray-100 dark:border-slate-800/80 pt-3.5 flex flex-col gap-2.5 text-center justify-center items-center pb-4 select-none">
        <span className="text-[9.5px] font-extrabold uppercase text-gray-400 dark:text-slate-500 tracking-wider">
          🛠️ Sandbox Bypass Console
        </span>
        
        {/* Real Admin Toggle Key */}
        <button
          onClick={() => {
            setIsAdminMode(!isAdminMode);
            triggerToast(
              !isAdminMode 
                ? '🛡️ Admin Mode ON! Infinite coins shopping & round bypass unlocked.' 
                : '🛡️ Admin Mode OFF.', 
              !isAdminMode ? 'success' : 'info'
            );
          }}
          className={`px-4 py-1.5 text-[10px] font-black uppercase rounded-full tracking-wider select-none border transition-all active:scale-95 duration-150 cursor-pointer ${
            isAdminMode 
              ? 'bg-[#F7B2B7] border-[#F7B2B7] text-white shadow-md' 
              : 'bg-gray-100 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-500 hover:bg-gray-200'
          }`}
        >
          {isAdminMode ? '👑 Admin Mode: Enabled' : '🔒 Admin Mode: Disabled'}
        </button>

        <div className="flex gap-2 items-center">
          <button
            disabled={!isAdminMode}
            onClick={() => {
              if (user.level > 1) {
                setUser(prev => ({ ...prev, level: prev.level - 1 }));
                triggerToast(`⏪ Reverted back to Level/Round ${user.level - 1} manually!`, 'success');
              } else {
                triggerToast('Already at the lowest level (Level 1).', 'info');
              }
            }}
            className={`px-3 py-1 text-[9px] rounded-full border transition-all font-bold uppercase ${
              isAdminMode 
                ? 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-755 text-slate-500 border-gray-200 dark:border-slate-700 active:scale-95 cursor-pointer' 
                : 'bg-gray-100/40 dark:bg-slate-900/40 text-gray-300 dark:text-slate-650 border-gray-100 dark:border-slate-800 cursor-not-allowed opacity-50'
            }`}
          >
            Prev Level
          </button>
          
          <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-slate-500">
            Lv. {user.level}
          </span>

          <button
            disabled={!isAdminMode}
            onClick={() => {
              if (user.level < 5) {
                setUser(prev => ({ ...prev, level: prev.level + 1 }));
                triggerToast(`⏩ Advanced to Level/Round ${user.level + 1} manually!`, 'success');
              } else {
                triggerToast('Level 5 is the maximum level capped under rules.', 'warning');
              }
            }}
            className={`px-3 py-1 text-[9px] rounded-full border transition-all font-bold uppercase ${
              isAdminMode 
                ? 'bg-[#FFF5F8] dark:bg-pink-950/40 hover:bg-[#FFEBF0] dark:hover:bg-pink-900 text-[#F7B2B7] border-[#F7B2B7]/20 active:scale-95 cursor-pointer' 
                : 'bg-gray-100/40 dark:bg-slate-900/40 text-gray-300 dark:text-slate-650 border-gray-100 dark:border-slate-800 cursor-not-allowed opacity-50'
            }`}
          >
            Next Level
          </button>
        </div>
      </div>

      {/* FULL SCREEN STUDY FOCUS LOCKDOWN OVERLAY - BLOCKS WHOLE APP */}
      {isStudying && (
        <div className="fixed inset-0 z-[99999] bg-[#0c0f16]/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center select-none" id="study-focus-overlay">
          {/* Floating background blobs for Cosmic vibe */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-sm w-full bg-slate-900/60 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-2xl flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
            
            {/* Tiny banner */}
            <div className="bg-pink-500/10 border border-pink-400/20 px-3 py-1 rounded-full text-[10px] font-bold text-pink-300 tracking-wider uppercase flex items-center gap-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              Deep Study Focus Lockdown
            </div>

            {/* Main Clock */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F7B2B7] font-bold">Time Remaining</span>
              <div className="text-4xl font-black font-mono tracking-tight text-white drop-shadow-md select-none bg-black/40 px-6 py-3 rounded-2xl border border-white/5 mt-1">
                {Math.floor(studyTimeLeft / 3600).toString().padStart(2, '0')}:
                {Math.floor((studyTimeLeft % 3600) / 60).toString().padStart(2, '0')}:
                {(studyTimeLeft % 60).toString().padStart(2, '0')}
              </div>
            </div>

            {/* Info message */}
            <div className="flex flex-col items-center gap-1.5 text-center px-4">
              <h3 className="text-sm font-bold text-gray-200">🤫 App is Locked for Deep Learning</h3>
              <p className="text-[11px] text-gray-400 leading-relaxed max-w-xs">
                Your full screen is focused. Relax your mind, avoid all distractions, and read a book or study.
              </p>
            </div>

            {/* Simulation options */}
            <div className="w-full border-t border-b border-white/5 py-4 my-1 flex flex-col gap-2 bg-slate-950/20 p-4 rounded-2xl">
              <div className="flex justify-between items-center text-[9px] uppercase font-mono tracking-wide text-gray-400">
                <span>🕒 Action Mode</span>
                <span className="text-[#F7B2B7] font-bold">Demo Tools</span>
              </div>
              <div className="flex gap-1.5 w-full mt-1">
                <button
                  onClick={() => setStudyTimeLeft(prev => Math.max(0, prev - 600))}
                  className="flex-1 py-1 px-1 bg-purple-500/10 border border-purple-500/30 text-purple-200 rounded-lg text-[9px] font-bold active:scale-95 duration-100 hover:bg-purple-500/20"
                >
                  ⏩ -10 min
                </button>
                <button
                  onClick={() => setStudyTimeLeft(prev => Math.max(0, prev - 60))}
                  className="flex-1 py-1 px-1 bg-pink-500/10 border border-pink-400/30 text-pink-200 rounded-lg text-[9px] font-bold active:scale-95 duration-100 hover:bg-pink-500/20"
                >
                  ⏩ -1 min
                </button>
                <button
                  onClick={() => setStudyTimeLeft(5)}
                  className="py-1 px-2 bg-amber-500/10 border border-amber-400/30 text-amber-200 rounded-lg text-[9px] font-bold active:scale-95 duration-100 hover:bg-amber-500/20"
                >
                  ⌛ Set to 5s
                </button>
              </div>
            </div>

            {/* Core Controls: Pause/Play, Done */}
            <div className="flex gap-2 w-full">
              {/* Play/Pause */}
              <button
                onClick={() => setIsStudyRunning(!isStudyRunning)}
                className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-[11px] select-none active:scale-95 duration-100 flex items-center justify-center gap-1.5 transition-all shadow-md ${
                  isStudyRunning
                    ? 'bg-amber-500 hover:bg-amber-600 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isStudyRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-white" /> Resume
                  </>
                )}
              </button>

              {/* Complete / Done early */}
              <button
                onClick={completeStudyHabit}
                className="py-2.5 px-3 bg-[#F7B2B7] hover:bg-[#F7B2B7]/90 active:scale-95 text-slate-900 font-extrabold text-[11px] rounded-xl flex items-center justify-center gap-1 shadow-md duration-100"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" /> Complete
              </button>
            </div>

            {/* Stop / Cancel button */}
            <button
              onClick={() => {
                setIsStudying(false);
                setIsStudyRunning(false);
                setStudyTimeLeft(3600); // reset 1 hour
                triggerToast('⛔ Study focus session cancelled.', 'info');
              }}
              className="text-[10px] font-mono tracking-widest text-red-400 hover:text-red-300 hover:underline cursor-pointer uppercase transition-all mt-1"
            >
              Quit & Unlock App
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

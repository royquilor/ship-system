// Achievement system utilities
// Handles achievement checking, unlocking, and progress tracking

import { Achievement, UserProgress, Project, ACHIEVEMENTS } from '@/types';

// Initialize achievements with default progress
export const initializeAchievements = (): Achievement[] => {
  return Object.values(ACHIEVEMENTS).map(achievement => ({
    ...achievement,
    currentProgress: 0,
    unlockedAt: undefined
  }));
};

// Check and unlock achievements based on user progress
export const checkAchievements = (
  userProgress: UserProgress,
  projects: Project[],
  newXP?: number
): { unlockedAchievements: Achievement[]; updatedProgress: UserProgress } => {
  const unlockedAchievements: Achievement[] = [];
  const updatedAchievements = [...userProgress.achievements];

  // Check each achievement
  Object.values(ACHIEVEMENTS).forEach(achievementDef => {
    const existingAchievement = updatedAchievements.find(a => a.id === achievementDef.id);
    if (existingAchievement && existingAchievement.unlockedAt) return; // Already unlocked

    let shouldUnlock = false;
    let currentProgress = 0;

    switch (achievementDef.id) {
      case 'first_project':
        currentProgress = userProgress.projectsCompleted;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'project_master':
        currentProgress = userProgress.projectsCompleted;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'shipping_legend':
        currentProgress = userProgress.projectsCompleted;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'consistent_3':
      case 'consistent_7':
      case 'consistent_30':
        currentProgress = userProgress.currentStreak;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'speed_demon':
      case 'lightning_fast':
        // Check if any project was completed within the required days
        const completedProjects = projects.filter(p => p.status === 'completed' && p.completedAt);
        const speedProject = completedProjects.find(project => {
          if (!project.completedAt) return false;
          const daysToComplete = Math.ceil(
            (project.completedAt.getTime() - project.createdAt.getTime()) / (1000 * 60 * 60 * 24)
          );
          return daysToComplete <= achievementDef.requirement;
        });
        currentProgress = speedProject ? 1 : 0;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'daily_grind':
        // Check if user has worked for 7 consecutive days
        currentProgress = userProgress.currentStreak;
        shouldUnlock = currentProgress >= achievementDef.requirement;
        break;

      case 'early_bird':
      case 'night_owl':
        // These are checked when stages are completed
        currentProgress = 0; // Will be set by the calling function
        shouldUnlock = false;
        break;
    }

    // Update or create achievement
    const achievementIndex = updatedAchievements.findIndex(a => a.id === achievementDef.id);
    if (achievementIndex >= 0) {
      updatedAchievements[achievementIndex] = {
        ...updatedAchievements[achievementIndex],
        currentProgress,
        unlockedAt: shouldUnlock ? new Date().toISOString() : undefined
      };
    } else {
      updatedAchievements.push({
        ...achievementDef,
        currentProgress,
        unlockedAt: shouldUnlock ? new Date().toISOString() : undefined
      });
    }

    if (shouldUnlock) {
      unlockedAchievements.push(updatedAchievements[achievementIndex]);
    }
  });

  // Calculate total XP from unlocked achievements
  const achievementXP = unlockedAchievements.reduce((total, achievement) => total + achievement.xpReward, 0);
  const totalXP = userProgress.totalXP + achievementXP;

  return {
    unlockedAchievements,
    updatedProgress: {
      ...userProgress,
      achievements: updatedAchievements,
      totalXP,
      level: Math.floor(totalXP / 100) + 1
    }
  };
};

// Check time-based achievements (early bird, night owl)
export const checkTimeBasedAchievements = (
  userProgress: UserProgress,
  completionTime: Date
): { unlockedAchievements: Achievement[]; updatedProgress: UserProgress } => {
  const unlockedAchievements: Achievement[] = [];
  const updatedAchievements = [...userProgress.achievements];
  const hour = completionTime.getHours();

  // Check early bird (before 10 AM)
  const earlyBirdAchievement = updatedAchievements.find(a => a.id === 'early_bird');
  if (earlyBirdAchievement && !earlyBirdAchievement.unlockedAt && hour < 10) {
    earlyBirdAchievement.unlockedAt = new Date().toISOString();
    earlyBirdAchievement.currentProgress = 1;
    unlockedAchievements.push(earlyBirdAchievement);
  }

  // Check night owl (after 6 PM)
  const nightOwlAchievement = updatedAchievements.find(a => a.id === 'night_owl');
  if (nightOwlAchievement && !nightOwlAchievement.unlockedAt && hour >= 18) {
    nightOwlAchievement.unlockedAt = new Date().toISOString();
    nightOwlAchievement.currentProgress = 1;
    unlockedAchievements.push(nightOwlAchievement);
  }

  // Calculate total XP from unlocked achievements
  const achievementXP = unlockedAchievements.reduce((total, achievement) => total + achievement.xpReward, 0);
  const totalXP = userProgress.totalXP + achievementXP;

  return {
    unlockedAchievements,
    updatedProgress: {
      ...userProgress,
      achievements: updatedAchievements,
      totalXP,
      level: Math.floor(totalXP / 100) + 1
    }
  };
};

// Update streak based on activity
export const updateStreak = (userProgress: UserProgress, activityDate: Date): UserProgress => {
  const today = new Date().toDateString();
  const lastActiveDate = userProgress.lastActiveDate ? new Date(userProgress.lastActiveDate).toDateString() : null;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayString = yesterday.toDateString();

  let newStreak = userProgress.currentStreak;
  let newLongestStreak = userProgress.longestStreak;

  if (lastActiveDate === today) {
    // Already active today, no change
    return userProgress;
  } else if (lastActiveDate === yesterdayString) {
    // Consecutive day, increment streak
    newStreak = userProgress.currentStreak + 1;
    newLongestStreak = Math.max(newStreak, userProgress.longestStreak);
  } else {
    // Streak broken, reset to 1
    newStreak = 1;
  }

  return {
    ...userProgress,
    currentStreak: newStreak,
    longestStreak: newLongestStreak,
    lastActiveDate: today
  };
};

// Get achievement progress percentage
export const getAchievementProgress = (achievement: Achievement): number => {
  return Math.min((achievement.currentProgress / achievement.requirement) * 100, 100);
};

// Get achievements by category
export const getAchievementsByCategory = (achievements: Achievement[], category: string): Achievement[] => {
  return (achievements || []).filter(achievement => achievement.category === category);
};

// Get unlocked achievements
export const getUnlockedAchievements = (achievements: Achievement[]): Achievement[] => {
  return (achievements || []).filter(achievement => achievement.unlockedAt);
};

// Get locked achievements
export const getLockedAchievements = (achievements: Achievement[]): Achievement[] => {
  return (achievements || []).filter(achievement => !achievement.unlockedAt);
};

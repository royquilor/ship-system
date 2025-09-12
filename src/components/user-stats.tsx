// User Statistics Dashboard
// Comprehensive view of user progress, streaks, and achievements

'use client';

import { UserProgress, Project } from '@/types';
import { AchievementStats } from './achievement-display';

interface UserStatsProps {
  userProgress: UserProgress;
  projects: Project[];
}

export function UserStats({ userProgress, projects }: UserStatsProps) {
  const activeProjects = projects.filter(p => p.status === 'active');
  const completedProjects = projects.filter(p => p.status === 'completed');
  const archivedProjects = projects.filter(p => p.status === 'archived');

  // Calculate additional stats
  const totalProjects = projects.length;
  const completionRate = totalProjects > 0 ? (completedProjects.length / totalProjects) * 100 : 0;
  
  // Calculate average project completion time
  const completedWithDates = completedProjects.filter(p => p.completedAt);
  const avgCompletionTime = completedWithDates.length > 0 
    ? completedWithDates.reduce((sum, project) => {
        const days = Math.ceil(
          (project.completedAt!.getTime() - project.createdAt.getTime()) / (1000 * 60 * 60 * 24)
        );
        return sum + days;
      }, 0) / completedWithDates.length
    : 0;

  // Calculate weekly and monthly XP
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  // This would need to be tracked in the store, but for now we'll use the stored values
  const weeklyXP = userProgress.weeklyXP || 0;
  const monthlyXP = userProgress.monthlyXP || 0;

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-card border rounded-lg">
          <div className="text-2xl font-bold text-accent-blue">
            {userProgress.level}
          </div>
          <div className="text-xs text-muted-foreground">Level</div>
        </div>
        
        <div className="text-center p-4 bg-card border rounded-lg">
          <div className="text-2xl font-bold text-accent-green">
            {userProgress.totalXP}
          </div>
          <div className="text-xs text-muted-foreground">Total XP</div>
        </div>
        
        <div className="text-center p-4 bg-card border rounded-lg">
          <div className="text-2xl font-bold text-accent-yellow">
            {userProgress.currentStreak}
          </div>
          <div className="text-xs text-muted-foreground">Day Streak</div>
        </div>
        
        <div className="text-center p-4 bg-card border rounded-lg">
          <div className="text-2xl font-bold text-accent-red">
            {completedProjects.length}
          </div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Project Overview</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Projects</span>
              <span className="font-mono">{activeProjects.length}/3</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completed Projects</span>
              <span className="font-mono">{completedProjects.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Archived Projects</span>
              <span className="font-mono">{archivedProjects.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completion Rate</span>
              <span className="font-mono">{completionRate.toFixed(1)}%</span>
            </div>
            {avgCompletionTime > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg. Completion Time</span>
                <span className="font-mono">{avgCompletionTime.toFixed(1)} days</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Streak & Consistency</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Current Streak</span>
              <span className="font-mono">{userProgress.currentStreak} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Longest Streak</span>
              <span className="font-mono">{userProgress.longestStreak} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Weekly XP</span>
              <span className="font-mono">{weeklyXP}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Monthly XP</span>
              <span className="font-mono">{monthlyXP}</span>
            </div>
          </div>
        </div>
      </div>

      {/* XP Progress to Next Level */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Level Progress</h3>
          <span className="text-sm text-muted-foreground">
            Level {userProgress.level}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-blue to-accent-green transition-all duration-300 ease-out"
            style={{ 
              width: `${((userProgress.totalXP % 100) / 100) * 100}%` 
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{userProgress.totalXP % 100} / 100 XP</span>
          <span>Next level in {100 - (userProgress.totalXP % 100)} XP</span>
        </div>
      </div>

      {/* Achievement Stats */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Achievements</h3>
        <AchievementStats achievements={userProgress.achievements || []} />
      </div>
    </div>
  );
}

// Quick stats component for header
interface QuickStatsProps {
  userProgress: UserProgress;
  projectCount: number;
}

export function QuickStats({ userProgress, projectCount }: QuickStatsProps) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">Level</span>
        <span className="font-mono font-semibold text-accent-blue">
          {userProgress.level}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">XP</span>
        <span className="font-mono font-semibold text-accent-green">
          {userProgress.totalXP}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">Streak</span>
        <span className="font-mono font-semibold text-accent-yellow">
          {userProgress.currentStreak}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">Projects</span>
        <span className="font-mono font-semibold">
          {projectCount}/3
        </span>
      </div>
    </div>
  );
}

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { useAppStore } from '@/store/useAppStore';
import { XP_PER_LEVEL } from '@/types';

export function UserProgress() {
  const { userProgress } = useAppStore();
  
  const currentLevelXP = userProgress.totalXP % XP_PER_LEVEL;
  const progressToNextLevel = (currentLevelXP / XP_PER_LEVEL) * 100;
  const xpToNextLevel = XP_PER_LEVEL - currentLevelXP;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-mono">Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Level and XP */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Level {userProgress.level}</span>
            <span className="text-xs text-muted-foreground">
              {userProgress.totalXP} XP
            </span>
          </div>
          <ProgressIndicator 
            value={progressToNextLevel} 
            type="linear" 
            size="sm"
            showPercentage={false}
          />
          <p className="text-xs text-muted-foreground">
            {xpToNextLevel} XP to next level
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-lg font-mono font-semibold">
              {userProgress.currentStreak}
            </div>
            <div className="text-xs text-muted-foreground">
              Current Streak
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-lg font-mono font-semibold">
              {userProgress.longestStreak}
            </div>
            <div className="text-xs text-muted-foreground">
              Best Streak
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-lg font-mono font-semibold">
              {userProgress.projectsCompleted}
            </div>
            <div className="text-xs text-muted-foreground">
              Projects Shipped
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-lg font-mono font-semibold">
              {userProgress.totalXP}
            </div>
            <div className="text-xs text-muted-foreground">
              Total XP
            </div>
          </div>
        </div>

        {/* Streak Status */}
        {userProgress.currentStreak > 0 && (
          <div className="p-2 bg-accent-green/10 border border-accent-green/20 rounded text-xs text-accent-green text-center">
            🔥 {userProgress.currentStreak} day streak!
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Achievement Display Component
// Shows user's achievements with progress tracking

'use client';

import { Achievement, getAchievementsByCategory, getAchievementProgress } from '@/types';
import { getAchievementsByCategory as getAchievementsByCategoryUtil, getAchievementProgress as getAchievementProgressUtil } from '@/lib/achievement-utils';

interface AchievementDisplayProps {
  achievements: Achievement[];
  showProgress?: boolean;
  category?: string;
  maxItems?: number;
}

export function AchievementDisplay({ 
  achievements, 
  showProgress = true, 
  category,
  maxItems 
}: AchievementDisplayProps) {
  // Ensure achievements is always an array
  const safeAchievements = achievements || [];
  const filteredAchievements = category 
    ? getAchievementsByCategoryUtil(safeAchievements, category)
    : safeAchievements;

  const displayAchievements = maxItems 
    ? filteredAchievements.slice(0, maxItems)
    : filteredAchievements;

  if (displayAchievements.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-2">🏆</div>
        <p className="text-sm text-muted-foreground">
          {category ? `No ${category} achievements yet` : 'No achievements yet'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {displayAchievements.map((achievement) => {
        const progress = getAchievementProgressUtil(achievement);
        const isUnlocked = !!achievement.unlockedAt;

        return (
          <div
            key={achievement.id}
            className={`
              relative p-3 rounded-lg border transition-all duration-200
              ${isUnlocked 
                ? 'bg-accent-green/5 border-accent-green/20 shadow-sm' 
                : 'bg-muted/30 border-border'
              }
            `}
          >
            <div className="flex items-start gap-3">
              <div className={`
                text-2xl transition-all duration-200
                ${isUnlocked ? 'scale-100' : 'scale-90 opacity-60'}
              `}>
                {achievement.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={`
                    font-medium text-sm truncate
                    ${isUnlocked ? 'text-foreground' : 'text-muted-foreground'}
                  `}>
                    {achievement.title}
                  </h3>
                  {isUnlocked && (
                    <span className="text-xs text-accent-green font-mono">
                      +{achievement.xpReward} XP
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {achievement.description}
                </p>

                {showProgress && !isUnlocked && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-mono">
                        {achievement.currentProgress}/{achievement.requirement}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-accent-blue transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {isUnlocked && achievement.unlockedAt && (
                  <div className="text-xs text-muted-foreground">
                    Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Achievement stats summary
interface AchievementStatsProps {
  achievements: Achievement[];
}

export function AchievementStats({ achievements }: AchievementStatsProps) {
  // Ensure achievements is always an array
  const safeAchievements = achievements || [];
  const unlocked = safeAchievements.filter(a => a.unlockedAt);
  const totalXP = unlocked.reduce((sum, a) => sum + a.xpReward, 0);
  
  const categories = ['milestone', 'streak', 'speed', 'consistency', 'special'];
  const categoryStats = categories.map(category => ({
    category,
    unlocked: safeAchievements.filter(a => a.category === category && a.unlockedAt).length,
    total: safeAchievements.filter(a => a.category === category).length
  }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-accent-green">
            {unlocked.length}
          </div>
          <div className="text-xs text-muted-foreground">
            Achievements Unlocked
          </div>
        </div>
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="text-2xl font-bold text-accent-blue">
            {totalXP}
          </div>
          <div className="text-xs text-muted-foreground">
            XP from Achievements
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium">By Category</h4>
        <div className="grid grid-cols-2 gap-2">
          {categoryStats.map(({ category, unlocked, total }) => (
            <div key={category} className="flex items-center justify-between text-xs">
              <span className="capitalize text-muted-foreground">
                {category}
              </span>
              <span className="font-mono">
                {unlocked}/{total}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

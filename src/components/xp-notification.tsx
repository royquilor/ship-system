// XP Notification Component
// Shows animated notifications when XP is earned or achievements are unlocked

'use client';

import { useEffect, useState } from 'react';
import { Achievement } from '@/types';

interface XPNotificationProps {
  xpGained: number;
  achievement?: Achievement;
  onComplete: () => void;
}

export function XPNotification({ xpGained, achievement, onComplete }: XPNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Show notification after a brief delay
    const showTimer = setTimeout(() => {
      setIsVisible(true);
      setIsAnimating(true);
    }, 100);

    // Hide notification after animation
    const hideTimer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 300);
    }, 2000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-4 right-4 z-50 pointer-events-none">
      <div
        className={`
          bg-card border border-border rounded-lg shadow-lg p-4 max-w-sm
          transform transition-all duration-300 ease-out
          ${isAnimating 
            ? 'translate-x-0 opacity-100 scale-100' 
            : 'translate-x-full opacity-0 scale-95'
          }
        `}
      >
        {achievement ? (
          // Achievement unlocked notification
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{achievement.icon}</span>
              <div>
                <h3 className="font-semibold text-sm text-accent-green">
                  Achievement Unlocked!
                </h3>
                <p className="text-xs text-muted-foreground">
                  {achievement.title}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {achievement.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-accent-green">
                +{achievement.xpReward} XP
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(achievement.unlockedAt!).toLocaleDateString()}
              </span>
            </div>
          </div>
        ) : (
          // XP gained notification
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <div>
                <h3 className="font-semibold text-sm text-accent-blue">
                  XP Gained!
                </h3>
                <p className="text-xs text-muted-foreground">
                  Stage completed
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-mono font-bold text-accent-blue">
                +{xpGained} XP
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Achievement celebration component for major milestones
interface AchievementCelebrationProps {
  achievement: Achievement;
  onComplete: () => void;
}

export function AchievementCelebration({ achievement, onComplete }: AchievementCelebrationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
      setIsAnimating(true);
    }, 100);

    const hideTimer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 1000);
    }, 4000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <div
        className={`
          relative bg-card border-2 border-accent-green rounded-xl shadow-2xl p-8 max-w-md mx-4
          transform transition-all duration-500 ease-out
          ${isAnimating 
            ? 'scale-100 opacity-100' 
            : 'scale-75 opacity-0'
          }
        `}
      >
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce">
            {achievement.icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-accent-green mb-2">
              Achievement Unlocked!
            </h2>
            <h3 className="text-xl font-semibold mb-2">
              {achievement.title}
            </h3>
            <p className="text-muted-foreground mb-4">
              {achievement.description}
            </p>
          </div>
          <div className="bg-accent-green/10 border border-accent-green/20 rounded-lg p-3">
            <span className="text-lg font-mono font-bold text-accent-green">
              +{achievement.xpReward} XP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

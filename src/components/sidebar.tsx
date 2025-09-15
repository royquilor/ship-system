'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LockoutStatus } from '@/components/lockout-status';
import { DeadlineTracker } from '@/components/deadline-tracker';
import { UserStats } from '@/components/user-stats';
import { AchievementDisplay } from '@/components/achievement-display';
import { useAppStore } from '@/store/useAppStore';
import { 
  BarChart3, 
  Trophy, 
  ChevronLeft, 
  ChevronRight,
  Home
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { userProgress, projects } = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'achievements'>('overview');

  const activeProjects = projects.filter(p => p.status === 'active');

  return (
    <div className={`fixed left-0 top-0 h-full bg-background border-r border-border transition-all duration-300 z-40 ${
      isOpen ? 'w-80' : 'w-0'
    } overflow-hidden`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-sm font-mono font-semibold">Ship System</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="p-1"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-accent-blue text-accent-blue-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Home className="h-4 w-4" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === 'progress'
                ? 'bg-accent-blue text-accent-blue-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            Progress
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === 'achievements'
                ? 'bg-accent-blue text-accent-blue-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Trophy className="h-4 w-4" />
            Achievements
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Quick Stats */}
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-blue">{userProgress.level}</div>
                      <div className="text-xs text-muted-foreground">Level</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-green">{userProgress.totalXP}</div>
                      <div className="text-xs text-muted-foreground">Total XP</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-yellow">{userProgress.currentStreak}</div>
                      <div className="text-xs text-muted-foreground">Day Streak</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent-red">{activeProjects.length}</div>
                      <div className="text-xs text-muted-foreground">Active</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Work Status */}
              <LockoutStatus />

              {/* Upcoming Deadlines */}
              <DeadlineTracker />
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="space-y-4">
              <UserStats userProgress={userProgress} projects={projects} />
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-4">
              <AchievementDisplay 
                achievements={userProgress.achievements || []} 
                showProgress={true}
                maxItems={6}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Sidebar Toggle Button for when sidebar is closed
export function SidebarToggle({ onToggle }: { onToggle: () => void }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      className="fixed left-4 top-4 z-50"
    >
      <ChevronRight className="h-4 w-4" />
    </Button>
  );
}

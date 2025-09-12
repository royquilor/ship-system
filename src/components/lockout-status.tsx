'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { StatusLabel } from '@/components/ui/status-label';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { 
  getLockoutStatus, 
  canWorkOnProject, 
  getTimeUntilLockout,
  formatTimeUntilLockout,
  DEFAULT_CONSTRAINTS 
} from '@/lib/time-utils';

export function LockoutStatus() {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [canWork, setCanWork] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const updateStatus = () => {
      const canWorkNow = canWorkOnProject();
      setCanWork(canWorkNow);
      
      if (canWorkNow) {
        const timeRemaining = getTimeUntilLockout();
        const totalWorkTime = 19 * 60 * 60 * 1000; // 19 hours in milliseconds
        const progressPercent = Math.max(0, Math.min(100, ((totalWorkTime - timeRemaining) / totalWorkTime) * 100));
        
        setProgress(progressPercent);
        setTimeLeft(formatTimeUntilLockout());
      } else {
        setProgress(100);
        setTimeLeft('Locked out');
      }
    };

    // Update immediately
    updateStatus();
    
    // Update every minute
    const interval = setInterval(updateStatus, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className={`transition-colors ${
      canWork ? 'border-accent-green' : 'border-accent-red'
    }`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium">Work Status</h3>
            <StatusLabel status={canWork ? 'ready' : 'high-priority'}>
              {canWork ? 'Active' : 'Locked'}
            </StatusLabel>
          </div>
          <div className="text-xs text-muted-foreground">
            {timeLeft}
          </div>
        </div>
        
        <div className="space-y-2">
          <ProgressIndicator 
            value={progress} 
            type="linear" 
            size="sm"
            showPercentage={false}
          />
          <p className="text-xs text-muted-foreground">
            {canWork 
              ? `Work time remaining until ${DEFAULT_CONSTRAINTS.dailyLockoutHour}:00 PM lockout`
              : 'Work locked until tomorrow at 9:00 AM'
            }
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

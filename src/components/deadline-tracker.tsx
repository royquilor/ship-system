'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusLabel } from '@/components/ui/status-label';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { useAppStore } from '@/store/useAppStore';
import { 
  getProjectCycleStatus, 
  getDaysRemainingInStage, 
  isStageOverdue,
  getStageDeadline,
  formatDate,
  getRelativeTime
} from '@/lib/time-utils';

export function DeadlineTracker() {
  const { projects } = useAppStore();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const activeProjects = projects.filter(p => p.status === 'active');
  
  if (activeProjects.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Deadline Tracker</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No active projects</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Deadline Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeProjects.map(project => {
          const cycleStatus = getProjectCycleStatus(project.createdAt);
          const daysRemaining = getDaysRemainingInStage(project.createdAt, project.currentStage);
          const isOverdue = isStageOverdue(project.createdAt, project.currentStage);
          const stageDeadline = getStageDeadline(project.createdAt, project.currentStage);
          
          const progressPercent = Math.max(0, Math.min(100, (cycleStatus.currentDay / 10) * 100));
          
          return (
            <div key={project.id} className="space-y-3 p-3 border rounded-md">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="text-sm font-medium">{project.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    Day {cycleStatus.currentDay} of 10 • Stage {project.currentStage}
                  </p>
                </div>
                <StatusLabel status={
                  cycleStatus.isCompleted ? 'secured' :
                  isOverdue ? 'high-priority' :
                  daysRemaining <= 1 ? 'in-process' :
                  'ready'
                }>
                  {cycleStatus.isCompleted ? 'Complete' :
                   isOverdue ? 'Overdue' :
                   daysRemaining <= 1 ? 'Due Soon' :
                   'On Track'}
                </StatusLabel>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Cycle Progress</span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <ProgressIndicator value={progressPercent} type="linear" size="sm" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Days Remaining:</span>
                  <span className={`ml-1 font-mono ${
                    isOverdue ? 'text-accent-red' :
                    daysRemaining <= 1 ? 'text-accent-yellow' :
                    'text-foreground'
                  }`}>
                    {isOverdue ? 'Overdue' : daysRemaining}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Stage Deadline:</span>
                  <span className="ml-1 font-mono">
                    {formatDate(stageDeadline)}
                  </span>
                </div>
              </div>
              
              {isOverdue && (
                <div className="p-2 bg-accent-red/10 border border-accent-red/20 rounded text-xs text-accent-red">
                  ⚠️ This stage is overdue. Complete it to continue.
                </div>
              )}
              
              {daysRemaining <= 1 && !isOverdue && (
                <div className="p-2 bg-accent-yellow/10 border border-accent-yellow/20 rounded text-xs text-accent-yellow">
                  ⏰ Stage deadline approaching
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusLabel } from '@/components/ui/status-label';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { useAppStore } from '@/store/useAppStore';
import { Project } from '@/types';
import { 
  getProjectProgress, 
  getCurrentStage, 
  getProjectStatus, 
  getDaysRemainingInStage,
  isStageOverdue,
  formatProjectDuration,
  getPriorityBgColor
} from '@/lib/project-utils';
import { canWorkOnProject, isStageOverdue as isStageOverdueTime } from '@/lib/time-utils';

interface ProjectCardProps {
  project: Project;
  isActive?: boolean;
}

export function ProjectCard({ project, isActive = false }: ProjectCardProps) {
  const { 
    completeStage, 
    advanceToNextStage, 
    archiveProject, 
    setActiveProject 
  } = useAppStore();

  const progress = getProjectProgress(project);
  const currentStage = getCurrentStage(project);
  const projectStatus = getProjectStatus(project);
  const daysRemaining = getDaysRemainingInStage(project);
  const isOverdue = isStageOverdue(project);
  const canWork = canWorkOnProject();
  const isStageOverdueByTime = currentStage ? isStageOverdueTime(project.createdAt, currentStage.day) : false;

  const handleCompleteStage = () => {
    if (currentStage && !currentStage.isLocked && currentStage.status !== 'completed') {
      completeStage(project.id, currentStage.id);
    }
  };

  const handleAdvanceStage = () => {
    advanceToNextStage(project.id);
  };

  const handleArchiveProject = () => {
    archiveProject(project.id);
  };

  const handleSetActive = () => {
    setActiveProject(project.id);
  };

  const getStatusType = (): 'secured' | 'in-process' | 'ready' | 'high-priority' => {
    if (projectStatus === 'completed') return 'secured';
    if (isOverdue || isStageOverdueByTime) return 'high-priority';
    if (!canWork) return 'ready'; // Show as ready but locked
    if (projectStatus === 'in-progress') return 'in-process';
    return 'ready';
  };

  return (
    <Card 
      className={`border transition-all ${
        isActive 
          ? 'border-accent-blue shadow-sm' 
          : 'border-border hover:border-muted-foreground/50'
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-medium leading-tight">
                {project.title}
              </h3>
              <span className={`px-1.5 py-0.5 rounded text-xs ${getPriorityBgColor(project.priority)}`}>
                {project.priority}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-tight">
              {project.description}
            </p>
          </div>
          <StatusLabel status={getStatusType()}>
            {projectStatus === 'completed' ? 'Completed' : 
             isOverdue || isStageOverdueByTime ? 'Overdue' :
             !canWork ? 'Locked' :
             projectStatus === 'in-progress' ? 'In Progress' : 'Ready'}
          </StatusLabel>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <ProgressIndicator value={progress} type="linear" size="sm" />
        </div>

        {/* Current Stage */}
        {currentStage && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">
                Day {project.currentStage}: {currentStage.name}
              </span>
              <span className={`text-xs ${
                isOverdue ? 'text-accent-red' : 
                daysRemaining <= 1 ? 'text-accent-yellow' : 
                'text-muted-foreground'
              }`}>
                {isOverdue ? 'Overdue' : 
                 daysRemaining === 0 ? 'Due today' :
                 daysRemaining === 1 ? '1 day left' :
                 `${daysRemaining} days left`}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {currentStage.description}
            </p>
          </div>
        )}

        {/* Project Meta */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Started {formatProjectDuration(project)}</span>
          <span>{project.totalXP} XP</span>
        </div>

        {/* Lockout Status */}
        {!canWork && (
          <div className="p-2 bg-accent-red/10 border border-accent-red/20 rounded text-xs text-accent-red">
            🔒 Work locked until tomorrow at 9:00 AM
          </div>
        )}
        
        {isStageOverdueByTime && (
          <div className="p-2 bg-accent-red/10 border border-accent-red/20 rounded text-xs text-accent-red">
            ⚠️ Stage overdue - cannot be completed
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          {!isActive && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleSetActive}
              className="text-xs"
            >
              Focus
            </Button>
          )}
          
          {currentStage && currentStage.status === 'ready' && !currentStage.isLocked && canWork && !isStageOverdueByTime && (
            <Button
              size="sm"
              onClick={handleCompleteStage}
              className="text-xs"
            >
              Complete Stage
            </Button>
          )}
          
          {currentStage && currentStage.status === 'completed' && project.currentStage < 10 && canWork && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleAdvanceStage}
              className="text-xs"
            >
              Next Stage
            </Button>
          )}
          
          {project.status === 'active' && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleArchiveProject}
              className="text-xs text-muted-foreground"
            >
              Archive
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

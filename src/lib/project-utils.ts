import { Project, Stage, StageStatus } from '@/types';

// Calculate project progress percentage
export const getProjectProgress = (project: Project): number => {
  const completedStages = project.stages.filter(stage => stage.status === 'completed').length;
  return Math.round((completedStages / project.stages.length) * 100);
};

// Get current stage of a project
export const getCurrentStage = (project: Project): Stage | undefined => {
  return project.stages.find(stage => stage.day === project.currentStage);
};

// Get next stage of a project
export const getNextStage = (project: Project): Stage | undefined => {
  return project.stages.find(stage => stage.day === project.currentStage + 1);
};

// Check if project is completed
export const isProjectCompleted = (project: Project): boolean => {
  return project.currentStage > 10 || project.stages.every(stage => stage.status === 'completed');
};

// Get project status based on current state
export const getProjectStatus = (project: Project): 'not-started' | 'in-progress' | 'completed' => {
  if (project.currentStage === 1 && !getCurrentStage(project)?.completedAt) {
    return 'not-started';
  }
  if (isProjectCompleted(project)) {
    return 'completed';
  }
  return 'in-progress';
};

// Calculate days remaining in current stage
export const getDaysRemainingInStage = (project: Project): number => {
  const currentStage = getCurrentStage(project);
  if (!currentStage) return 0;
  
  const stageStartDate = new Date(project.createdAt);
  stageStartDate.setDate(stageStartDate.getDate() + (currentStage.day - 1));
  
  const stageEndDate = new Date(stageStartDate);
  stageEndDate.setDate(stageEndDate.getDate() + currentStage.duration);
  
  const now = new Date();
  const daysRemaining = Math.ceil((stageEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  return Math.max(0, daysRemaining);
};

// Check if stage is overdue
export const isStageOverdue = (project: Project): boolean => {
  return getDaysRemainingInStage(project) < 0;
};

// Get stage status based on time constraints
export const getStageStatus = (project: Project, stage: Stage): StageStatus => {
  if (stage.status === 'completed') return 'completed';
  
  const daysRemaining = getDaysRemainingInStage(project);
  const isOverdue = isStageOverdue(project);
  
  if (isOverdue && stage.day === project.currentStage) {
    return 'locked'; // Stage is overdue and locked
  }
  
  if (stage.day === project.currentStage) {
    return 'ready';
  }
  
  if (stage.day < project.currentStage) {
    return 'completed';
  }
  
  return 'locked';
};

// Format project duration
export const formatProjectDuration = (project: Project): string => {
  const daysSinceStart = Math.ceil(
    (new Date().getTime() - project.createdAt.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  if (daysSinceStart === 0) return 'Started today';
  if (daysSinceStart === 1) return '1 day ago';
  return `${daysSinceStart} days ago`;
};

// Get project priority color
export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'high':
      return 'text-accent-red';
    case 'medium':
      return 'text-accent-yellow';
    case 'low':
      return 'text-accent-green';
    default:
      return 'text-muted-foreground';
  }
};

// Get project priority background color
export const getPriorityBgColor = (priority: string): string => {
  switch (priority) {
    case 'high':
      return 'bg-accent-red text-white';
    case 'medium':
      return 'bg-accent-yellow text-black';
    case 'low':
      return 'bg-accent-green text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

// Reality check prompts (from PRD)
export const REALITY_CHECK_PROMPTS = [
  "Is this a product or a feature?",
  "Can this ship in 2 weeks?",
  "What's the minimum viable version?",
  "What can you remove to ship faster?",
  "What's the core problem you're solving?"
] as const;

// Get random reality check prompt
export const getRandomRealityCheck = (): string => {
  const randomIndex = Math.floor(Math.random() * REALITY_CHECK_PROMPTS.length);
  return REALITY_CHECK_PROMPTS[randomIndex];
};

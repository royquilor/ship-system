// Ship System Data Models
// Based on the PRD requirements for constraint-driven project management

export type ProjectStatus = 'active' | 'archived' | 'completed';
export type StageStatus = 'locked' | 'ready' | 'in-progress' | 'completed';
export type Priority = 'high' | 'medium' | 'low';

// Individual stage in the 10-day cycle
export interface Stage {
  id: string;
  name: string;
  description: string;
  day: number; // 1-10
  duration: number; // in days
  status: StageStatus;
  isLocked: boolean;
  completedAt?: Date;
  xpReward: number; // XP earned for completing this stage
}

// Complete project with all stages
export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  currentStage: number; // 1-10, which stage we're currently on
  stages: Stage[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  totalXP: number; // Total XP earned from this project
  archivedAt?: Date;
}

// User progress and gamification
export interface UserProgress {
  totalXP: number;
  currentStreak: number; // Days in a row completing stages
  longestStreak: number;
  projectsCompleted: number;
  level: number;
  lastActivityDate?: Date;
}

// App state for managing projects and user progress
export interface AppState {
  projects: Project[];
  userProgress: UserProgress;
  activeProjectId?: string; // Currently focused project
  isLoading: boolean;
  error?: string;
}

// Actions for the store
export interface AppActions {
  // Project management
  createProject: (title: string, description: string, priority: Priority) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  archiveProject: (id: string) => void;
  deleteProject: (id: string) => void;
  setActiveProject: (id: string) => void;
  
  // Stage management
  completeStage: (projectId: string, stageId: string) => void;
  advanceToNextStage: (projectId: string) => void;
  
  // User progress
  updateUserProgress: (progress: Partial<UserProgress>) => void;
  addXP: (amount: number) => void;
  
  // Utility
  setLoading: (loading: boolean) => void;
  setError: (error: string | undefined) => void;
  reset: () => void;
}

// Combined store type
export type AppStore = AppState & AppActions;

// Constants for the 10-day cycle
export const CYCLE_STAGES: Omit<Stage, 'id' | 'status' | 'isLocked' | 'completedAt'>[] = [
  {
    name: 'Ideation',
    description: 'Generate and refine ideas',
    day: 1,
    duration: 1,
    xpReward: 10
  },
  {
    name: 'Scope / PRD',
    description: 'Define scope and create product requirements',
    day: 2,
    duration: 1,
    xpReward: 15
  },
  {
    name: 'Prototype / Build',
    description: 'Build the core functionality',
    day: 3,
    duration: 5,
    xpReward: 50
  },
  {
    name: 'Ship & Share',
    description: 'Deploy and share with users',
    day: 8,
    duration: 2,
    xpReward: 25
  },
  {
    name: 'Review & Reflect',
    description: 'Analyze results and plan next steps',
    day: 10,
    duration: 1,
    xpReward: 10
  }
];

// Maximum number of active projects (constraint from PRD)
export const MAX_ACTIVE_PROJECTS = 3;

// XP thresholds for leveling up
export const XP_PER_LEVEL = 100;

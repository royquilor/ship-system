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

// Achievement system
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt?: string;
  category: 'milestone' | 'streak' | 'speed' | 'consistency' | 'special';
  requirement: number;
  currentProgress: number;
}

// User progress and gamification
export interface UserProgress {
  totalXP: number;
  currentStreak: number; // Days in a row completing stages
  longestStreak: number;
  projectsCompleted: number;
  level: number;
  lastActivityDate?: Date;
  achievements: Achievement[];
  weeklyXP: number;
  monthlyXP: number;
  lastActiveDate: string;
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

// Achievement definitions
export const ACHIEVEMENTS = {
  // Milestone achievements
  FIRST_PROJECT: {
    id: 'first_project',
    title: 'First Steps',
    description: 'Complete your first project',
    icon: '🚀',
    xpReward: 50,
    category: 'milestone' as const,
    requirement: 1
  },
  PROJECT_MASTER: {
    id: 'project_master',
    title: 'Project Master',
    description: 'Complete 10 projects',
    icon: '👑',
    xpReward: 200,
    category: 'milestone' as const,
    requirement: 10
  },
  SHIPPING_LEGEND: {
    id: 'shipping_legend',
    title: 'Shipping Legend',
    description: 'Complete 50 projects',
    icon: '🏆',
    xpReward: 500,
    category: 'milestone' as const,
    requirement: 50
  },
  
  // Streak achievements
  CONSISTENT_3: {
    id: 'consistent_3',
    title: 'Getting Started',
    description: '3-day work streak',
    icon: '🔥',
    xpReward: 25,
    category: 'streak' as const,
    requirement: 3
  },
  CONSISTENT_7: {
    id: 'consistent_7',
    title: 'Week Warrior',
    description: '7-day work streak',
    icon: '⚡',
    xpReward: 75,
    category: 'streak' as const,
    requirement: 7
  },
  CONSISTENT_30: {
    id: 'consistent_30',
    title: 'Month Master',
    description: '30-day work streak',
    icon: '💎',
    xpReward: 300,
    category: 'streak' as const,
    requirement: 30
  },
  
  // Speed achievements
  SPEED_DEMON: {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Complete a project in 5 days',
    icon: '⚡',
    xpReward: 100,
    category: 'speed' as const,
    requirement: 5
  },
  LIGHTNING_FAST: {
    id: 'lightning_fast',
    title: 'Lightning Fast',
    description: 'Complete a project in 3 days',
    icon: '⚡',
    xpReward: 200,
    category: 'speed' as const,
    requirement: 3
  },
  
  // Consistency achievements
  DAILY_GRIND: {
    id: 'daily_grind',
    title: 'Daily Grind',
    description: 'Work on projects for 7 consecutive days',
    icon: '💪',
    xpReward: 100,
    category: 'consistency' as const,
    requirement: 7
  },
  
  // Special achievements
  EARLY_BIRD: {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Complete a stage before 10 AM',
    icon: '🐦',
    xpReward: 25,
    category: 'special' as const,
    requirement: 1
  },
  NIGHT_OWL: {
    id: 'night_owl',
    title: 'Night Owl',
    description: 'Complete a stage after 6 PM',
    icon: '🦉',
    xpReward: 25,
    category: 'special' as const,
    requirement: 1
  }
} as const;

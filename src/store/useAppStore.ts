import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppStore, Project, UserProgress, Stage, StageStatus, ProjectStatus, Priority } from '@/types';
import { CYCLE_STAGES, MAX_ACTIVE_PROJECTS, XP_PER_LEVEL } from '@/types';
import { canWorkOnProject, isStageOverdue, getProjectCycleStatus } from '@/lib/time-utils';
import { 
  initializeAchievements, 
  checkAchievements, 
  checkTimeBasedAchievements, 
  updateStreak 
} from '@/lib/achievement-utils';

// Helper function to create a new stage
const createStage = (stageData: typeof CYCLE_STAGES[0], projectId: string): Stage => ({
  id: `${projectId}-stage-${stageData.day}`,
  name: stageData.name,
  description: stageData.description,
  day: stageData.day,
  duration: stageData.duration,
  status: stageData.day === 1 ? 'ready' : 'locked',
  isLocked: stageData.day !== 1,
  xpReward: stageData.xpReward
});

// Helper function to create a new project
const createProject = (title: string, description: string, priority: Priority): Project => {
  const now = new Date();
  const projectId = `project-${Date.now()}`;
  
  return {
    id: projectId,
    title,
    description,
    status: 'active',
    priority,
    currentStage: 1,
    stages: CYCLE_STAGES.map(stageData => createStage(stageData, projectId)),
    createdAt: now,
    updatedAt: now,
    totalXP: 0
  };
};

// Helper function to convert date strings back to Date objects
const hydrateProject = (project: any): Project => {
  return {
    ...project,
    createdAt: new Date(project.createdAt),
    updatedAt: new Date(project.updatedAt),
    completedAt: project.completedAt ? new Date(project.completedAt) : undefined,
    archivedAt: project.archivedAt ? new Date(project.archivedAt) : undefined,
    stages: project.stages.map((stage: any) => ({
      ...stage,
      completedAt: stage.completedAt ? new Date(stage.completedAt) : undefined
    }))
  };
};

// Helper function to calculate user level from XP
const calculateLevel = (totalXP: number): number => {
  return Math.floor(totalXP / XP_PER_LEVEL) + 1;
};

// Initial state
const initialState = {
  projects: [],
  userProgress: {
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    projectsCompleted: 0,
    level: 1,
    lastActivityDate: undefined,
    achievements: initializeAchievements(),
    weeklyXP: 0,
    monthlyXP: 0,
    lastActiveDate: new Date().toISOString()
  } as UserProgress,
  activeProjectId: undefined,
  isLoading: false,
  error: undefined
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Project management actions
      createProject: (title: string, description: string, priority: Priority) => {
        const state = get();
        
        // Enforce 3-project limit
        const activeProjects = state.projects.filter(p => p.status === 'active');
        if (activeProjects.length >= MAX_ACTIVE_PROJECTS) {
          set({ error: `Maximum ${MAX_ACTIVE_PROJECTS} active projects allowed. Archive a project first.` });
          return;
        }

        const newProject = createProject(title, description, priority);
        
        set(state => ({
          projects: [...state.projects, newProject],
          activeProjectId: newProject.id,
          error: undefined
        }));
      },

      updateProject: (id: string, updates: Partial<Project>) => {
        set(state => ({
          projects: state.projects.map(project =>
            project.id === id
              ? { ...project, ...updates, updatedAt: new Date() }
              : project
          )
        }));
      },

      archiveProject: (id: string) => {
        set(state => ({
          projects: state.projects.map(project =>
            project.id === id
              ? { 
                  ...project, 
                  status: 'archived' as ProjectStatus,
                  archivedAt: new Date(),
                  updatedAt: new Date()
                }
              : project
          ),
          activeProjectId: state.activeProjectId === id ? undefined : state.activeProjectId
        }));
      },

      deleteProject: (id: string) => {
        set(state => ({
          projects: state.projects.filter(project => project.id !== id),
          activeProjectId: state.activeProjectId === id ? undefined : state.activeProjectId
        }));
      },

      setActiveProject: (id: string) => {
        set({ activeProjectId: id });
      },

      // Stage management actions
      completeStage: (projectId: string, stageId: string) => {
        const state = get();
        
        // Check if user can work (not in lockout)
        if (!canWorkOnProject()) {
          set({ error: 'Work is locked until tomorrow at 9:00 AM' });
          return;
        }
        
        const project = state.projects.find(p => p.id === projectId);
        if (!project) return;

        const stage = project.stages.find(s => s.id === stageId);
        if (!stage || stage.isLocked || stage.status === 'completed') return;
        
        // Check if stage is overdue
        if (isStageOverdue(project.createdAt, stage.day)) {
          set({ error: 'This stage is overdue and cannot be completed' });
          return;
        }

        const now = new Date();
        const updatedStage: Stage = {
          ...stage,
          status: 'completed' as StageStatus,
          completedAt: now
        };

        const updatedStages = project.stages.map(s => 
          s.id === stageId ? updatedStage : s
        );

        // Calculate new total XP for project
        const newProjectXP = updatedStages
          .filter(s => s.status === 'completed')
          .reduce((total, s) => total + s.xpReward, 0);

        // Update user progress with streak tracking
        const xpGained = stage.xpReward;
        const updatedProgress = updateStreak(state.userProgress, now);
        
        // Check time-based achievements (early bird, night owl)
        const timeAchievements = checkTimeBasedAchievements(updatedProgress, now);
        
        // Check all achievements
        const achievementResult = checkAchievements(
          timeAchievements.updatedProgress,
          state.projects,
          xpGained
        );

        set(state => ({
          projects: state.projects.map(p =>
            p.id === projectId
              ? {
                  ...p,
                  stages: updatedStages,
                  totalXP: newProjectXP,
                  updatedAt: now
                }
              : p
          ),
          userProgress: {
            ...achievementResult.updatedProgress,
            weeklyXP: achievementResult.updatedProgress.weeklyXP + xpGained,
            monthlyXP: achievementResult.updatedProgress.monthlyXP + xpGained
          }
        }));
      },

      advanceToNextStage: (projectId: string) => {
        const state = get();
        
        // Check if user can work (not in lockout)
        if (!canWorkOnProject()) {
          set({ error: 'Work is locked until tomorrow at 9:00 AM' });
          return;
        }
        
        const project = state.projects.find(p => p.id === projectId);
        if (!project) return;

        const nextStageNumber = project.currentStage + 1;
        if (nextStageNumber > 10) return; // End of cycle

        const updatedStages = project.stages.map(stage => {
          if (stage.day === nextStageNumber) {
            return { ...stage, status: 'ready' as StageStatus, isLocked: false };
          }
          return stage;
        });

        set(state => ({
          projects: state.projects.map(p =>
            p.id === projectId
              ? {
                  ...p,
                  currentStage: nextStageNumber,
                  stages: updatedStages,
                  updatedAt: new Date()
                }
              : p
          )
        }));
      },

      // User progress actions
      updateUserProgress: (progress: Partial<UserProgress>) => {
        set(state => ({
          userProgress: { ...state.userProgress, ...progress }
        }));
      },

      addXP: (amount: number) => {
        set(state => {
          const newTotalXP = state.userProgress.totalXP + amount;
          const newLevel = calculateLevel(newTotalXP);
          
          return {
            userProgress: {
              ...state.userProgress,
              totalXP: newTotalXP,
              level: newLevel
            }
          };
        });
      },

      // Utility actions
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | undefined) => {
        set({ error });
      },

      reset: () => {
        set(initialState);
      }
    }),
    {
      name: 'ship-system-storage',
      version: 1,
      // Only persist essential data
      partialize: (state) => ({
        projects: state.projects,
        userProgress: state.userProgress
      }),
      // Hydrate dates when loading from storage
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.projects = state.projects.map(hydrateProject);
          // Ensure achievements are always initialized
          if (!state.userProgress.achievements) {
            state.userProgress.achievements = initializeAchievements();
          }
        }
      }
    }
  )
);

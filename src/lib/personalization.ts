// Personalization system based on user's identified pain point

export type PainPoint = 'starting' | 'middle' | 'finishing' | 'accountability';

export interface PersonalizationConfig {
  painPoint: PainPoint;
  systemFocus: string;
  constraints: {
    maxActiveProjects: number;
    stageTimeLimit: number; // hours
    lockoutTime: string; // "19:00"
    realityCheckFrequency: 'always' | 'often' | 'sometimes' | 'rarely';
  };
  ui: {
    emphasizeStage: string; // which stage to highlight
    showProgress: boolean;
    showStreaks: boolean;
    showDeadlines: boolean;
    motivationalMessages: string[];
  };
  features: {
    enableQuickStart: boolean;
    enableRealityChecks: boolean;
    enableTimeBoxing: boolean;
    enableGamification: boolean;
    enableDeadlineAlerts: boolean;
  };
}

export const personalizationConfigs: Record<PainPoint, PersonalizationConfig> = {
  starting: {
    painPoint: 'starting',
    systemFocus: 'Ideation stage emphasis, creative prompts, quick wins',
    constraints: {
      maxActiveProjects: 2, // Fewer projects to reduce overwhelm
      stageTimeLimit: 4, // Shorter time limits for ideation
      lockoutTime: '18:00', // Earlier lockout to prevent overthinking
      realityCheckFrequency: 'often'
    },
    ui: {
      emphasizeStage: 'ideation',
      showProgress: true,
      showStreaks: true,
      showDeadlines: false, // Less pressure
      motivationalMessages: [
        "Every great project starts with a single idea",
        "Don't let perfect be the enemy of good",
        "Ship the idea, not the perfect idea",
        "Done is better than perfect"
      ]
    },
    features: {
      enableQuickStart: true,
      enableRealityChecks: true,
      enableTimeBoxing: true,
      enableGamification: true,
      enableDeadlineAlerts: false
    }
  },
  middle: {
    painPoint: 'middle',
    systemFocus: 'Scope enforcement, time-boxing, momentum tracking',
    constraints: {
      maxActiveProjects: 3,
      stageTimeLimit: 6, // Longer for scope work
      lockoutTime: '19:00',
      realityCheckFrequency: 'always'
    },
    ui: {
      emphasizeStage: 'scope',
      showProgress: true,
      showStreaks: true,
      showDeadlines: true,
      motivationalMessages: [
        "Scope it down, ship it up",
        "Progress over perfection",
        "The middle is where most projects die - not yours",
        "Keep the momentum going"
      ]
    },
    features: {
      enableQuickStart: false,
      enableRealityChecks: true,
      enableTimeBoxing: true,
      enableGamification: true,
      enableDeadlineAlerts: true
    }
  },
  finishing: {
    painPoint: 'finishing',
    systemFocus: 'Ship stage focus, "good enough" mindset, celebration',
    constraints: {
      maxActiveProjects: 1, // Focus on one project at a time
      stageTimeLimit: 8, // More time for final touches
      lockoutTime: '20:00', // Later lockout for finishing work
      realityCheckFrequency: 'sometimes'
    },
    ui: {
      emphasizeStage: 'ship',
      showProgress: true,
      showStreaks: false, // Less pressure
      showDeadlines: true,
      motivationalMessages: [
        "Good enough is perfect",
        "Ship it and celebrate",
        "Done is better than perfect",
        "Your work deserves to be seen"
      ]
    },
    features: {
      enableQuickStart: false,
      enableRealityChecks: true,
      enableTimeBoxing: true,
      enableGamification: true,
      enableDeadlineAlerts: true
    }
  },
  accountability: {
    painPoint: 'accountability',
    systemFocus: 'Streaks, deadlines, progress tracking, gamification',
    constraints: {
      maxActiveProjects: 3,
      stageTimeLimit: 5,
      lockoutTime: '19:00',
      realityCheckFrequency: 'always'
    },
    ui: {
      emphasizeStage: 'all',
      showProgress: true,
      showStreaks: true,
      showDeadlines: true,
      motivationalMessages: [
        "Consistency is the key to success",
        "Every day counts",
        "Your streak is your strength",
        "Accountability leads to achievement"
      ]
    },
    features: {
      enableQuickStart: true,
      enableRealityChecks: true,
      enableTimeBoxing: true,
      enableGamification: true,
      enableDeadlineAlerts: true
    }
  }
};

export function getPersonalizationConfig(painPoint: PainPoint): PersonalizationConfig {
  return personalizationConfigs[painPoint];
}

export function applyPersonalization(painPoint: PainPoint) {
  const config = getPersonalizationConfig(painPoint);
  
  // Store personalization in localStorage
  localStorage.setItem('ship-system-personalization', JSON.stringify(config));
  
  return config;
}

export function getStoredPersonalization(): PersonalizationConfig | null {
  if (typeof window === 'undefined') return null;
  
  const stored = localStorage.getItem('ship-system-personalization');
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

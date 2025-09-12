// Time management utilities for Ship System constraints
// Implements 7pm daily lockouts and time-boxing logic

export interface TimeConstraints {
  dailyLockoutHour: number; // 7pm = 19
  timezone: string;
  workingDays: number[]; // 1-7, where 1 = Monday
}

export const DEFAULT_CONSTRAINTS: TimeConstraints = {
  dailyLockoutHour: 19, // 7pm
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  workingDays: [1, 2, 3, 4, 5, 6, 7] // All days of the week
};

// Get current time in user's timezone
export const getCurrentTime = (): Date => {
  return new Date();
};

// Check if current time is before daily lockout
export const isBeforeLockout = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): boolean => {
  const now = getCurrentTime();
  const currentHour = now.getHours();
  return currentHour < constraints.dailyLockoutHour;
};

// Check if current time is after daily lockout
export const isAfterLockout = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): boolean => {
  return !isBeforeLockout(constraints);
};

// Get time until next lockout
export const getTimeUntilLockout = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): number => {
  const now = getCurrentTime();
  const lockoutTime = new Date(now);
  lockoutTime.setHours(constraints.dailyLockoutHour, 0, 0, 0);
  
  // If lockout time has passed today, get tomorrow's lockout time
  if (now >= lockoutTime) {
    lockoutTime.setDate(lockoutTime.getDate() + 1);
  }
  
  return lockoutTime.getTime() - now.getTime();
};

// Format time remaining until lockout
export const formatTimeUntilLockout = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): string => {
  const ms = getTimeUntilLockout(constraints);
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

// Check if a date is a working day
export const isWorkingDay = (date: Date, constraints: TimeConstraints = DEFAULT_CONSTRAINTS): boolean => {
  const dayOfWeek = date.getDay() || 7; // Convert Sunday (0) to 7
  return constraints.workingDays.includes(dayOfWeek);
};

// Get the next working day
export const getNextWorkingDay = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): Date => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  while (!isWorkingDay(tomorrow, constraints)) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  
  return tomorrow;
};

// Helper function to ensure we have a Date object
const ensureDate = (date: Date | string): Date => {
  if (date instanceof Date) {
    return date;
  }
  
  if (typeof date === 'string') {
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      console.warn('Invalid date string provided:', date);
      return new Date(); // Fallback to current date
    }
    return parsedDate;
  }
  
  console.warn('Invalid date provided:', date);
  return new Date(); // Fallback to current date
};

// Calculate stage deadline based on project start date and stage day
export const getStageDeadline = (projectStartDate: Date | string, stageDay: number): Date => {
  const deadline = ensureDate(projectStartDate);
  deadline.setDate(deadline.getDate() + (stageDay - 1));
  deadline.setHours(DEFAULT_CONSTRAINTS.dailyLockoutHour, 0, 0, 0);
  return deadline;
};

// Check if a stage is overdue
export const isStageOverdue = (projectStartDate: Date | string, stageDay: number): boolean => {
  const deadline = getStageDeadline(projectStartDate, stageDay);
  const now = getCurrentTime();
  return now > deadline;
};

// Get days remaining in current stage
export const getDaysRemainingInStage = (projectStartDate: Date | string, currentStage: number): number => {
  const deadline = getStageDeadline(projectStartDate, currentStage);
  const now = getCurrentTime();
  const msRemaining = deadline.getTime() - now.getTime();
  const daysRemaining = Math.ceil(msRemaining / (1000 * 60 * 60 * 24));
  return Math.max(0, daysRemaining);
};

// Check if project is in lockout period (after 7pm)
export const isProjectInLockout = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): boolean => {
  return isAfterLockout(constraints);
};

// Get lockout status message
export const getLockoutStatus = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): string => {
  if (isBeforeLockout(constraints)) {
    const timeLeft = formatTimeUntilLockout(constraints);
    return `Work time remaining: ${timeLeft}`;
  } else {
    return 'Lockout active - work locked until tomorrow';
  }
};

// Check if user can work on a project (not in lockout)
export const canWorkOnProject = (constraints: TimeConstraints = DEFAULT_CONSTRAINTS): boolean => {
  return isBeforeLockout(constraints) && isWorkingDay(getCurrentTime(), constraints);
};

// Get project cycle status
export const getProjectCycleStatus = (projectStartDate: Date | string): {
  currentDay: number;
  isCompleted: boolean;
  isOverdue: boolean;
  daysRemaining: number;
} => {
  const now = getCurrentTime();
  const startDate = ensureDate(projectStartDate);
  const daysSinceStart = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const currentDay = Math.min(daysSinceStart + 1, 10);
  const isCompleted = currentDay > 10;
  const isOverdue = currentDay > 10;
  const daysRemaining = Math.max(0, 10 - currentDay);
  
  return {
    currentDay,
    isCompleted,
    isOverdue,
    daysRemaining
  };
};

// Format time in a user-friendly way
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

// Format date in a user-friendly way
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};

// Get relative time string (e.g., "2 hours ago", "in 3 days")
export const getRelativeTime = (date: Date): string => {
  const now = getCurrentTime();
  const diffMs = date.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  
  if (Math.abs(diffDays) > 0) {
    return diffDays > 0 ? `in ${diffDays} day${diffDays > 1 ? 's' : ''}` : `${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''} ago`;
  }
  
  if (Math.abs(diffHours) > 0) {
    return diffHours > 0 ? `in ${diffHours} hour${diffHours > 1 ? 's' : ''}` : `${Math.abs(diffHours)} hour${Math.abs(diffHours) > 1 ? 's' : ''} ago`;
  }
  
  if (Math.abs(diffMinutes) > 0) {
    return diffMinutes > 0 ? `in ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}` : `${Math.abs(diffMinutes)} minute${diffMinutes > 1 ? 's' : ''} ago`;
  }
  
  return 'now';
};

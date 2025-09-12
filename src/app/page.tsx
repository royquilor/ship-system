'use client';

import { TaskCard } from "@/components/ui/task-card";
import { StatusLabel } from "@/components/ui/status-label";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { ProjectCreateDialog } from "@/components/project-create-dialog";
import { UserProgress } from "@/components/user-progress";
import { LockoutStatus } from "@/components/lockout-status";
import { DeadlineTracker } from "@/components/deadline-tracker";
import { UserStats } from "@/components/user-stats";
import { AchievementDisplay } from "@/components/achievement-display";
import { useAppStore } from "@/store/useAppStore";
import { getCurrentStage, getProjectProgress } from "@/lib/project-utils";
import { canWorkOnProject } from "@/lib/time-utils";

export default function Home() {
  const { projects, userProgress, activeProjectId, error } = useAppStore();
  
  const activeProjects = projects.filter(p => p.status === 'active');
  const activeProject = activeProjectId ? projects.find(p => p.id === activeProjectId) : null;
  const currentStage = activeProject ? getCurrentStage(activeProject) : null;
  const projectProgress = activeProject ? getProjectProgress(activeProject) : 0;
  const canWork = canWorkOnProject();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-mono font-semibold">Ship System</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Constraint-driven tool for consistently shipping creative projects
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">
                Level {userProgress.level} • {userProgress.totalXP} XP
              </span>
              <ProjectCreateDialog>
                <Button className="text-sm" disabled={!canWork}>
                  {canWork ? 'New Project' : 'Locked'}
                </Button>
              </ProjectCreateDialog>
            </div>
          </div>
        </div>
      </header>

      {/* Error Display */}
      {error && (
        <div className="container mx-auto px-4 py-4">
          <div className="p-3 bg-accent-red/10 border border-accent-red/20 rounded-md">
            <p className="text-sm text-accent-red">{error}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Lockout Status */}
          <LockoutStatus />
          
          {/* Deadline Tracker */}
          <DeadlineTracker />
          
          {/* Active Project Focus */}
          {activeProject && (
            <section className="space-y-4">
              <h2 className="text-lg font-mono font-semibold">Current Focus</h2>
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <ProjectCard project={activeProject} isActive={true} />
                </div>
                <div className="space-y-4">
                  <UserProgress />
                  
                  {currentStage && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Current Stage</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <h4 className="text-sm font-medium">Day {activeProject.currentStage}: {currentStage.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {currentStage.description}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Stage Progress</span>
                            <span>{currentStage.status === 'completed' ? '100%' : '0%'}</span>
                          </div>
                          <ProgressIndicator 
                            value={currentStage.status === 'completed' ? 100 : 0} 
                            type="linear" 
                            size="sm" 
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Reward: {currentStage.xpReward} XP
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Projects Overview */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-mono font-semibold">Projects</h2>
              <div className="text-sm text-muted-foreground">
                {activeProjects.length}/3 active
              </div>
            </div>
            
            {activeProjects.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activeProjects.map(project => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    isActive={project.id === activeProjectId}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <div className="space-y-3">
                    <h3 className="text-base font-medium">No Active Projects</h3>
                    <p className="text-sm text-muted-foreground">
                      Create your first project to start shipping consistently
                    </p>
                    <ProjectCreateDialog>
                      <Button>Create Project</Button>
                    </ProjectCreateDialog>
                  </div>
                </CardContent>
              </Card>
            )}
          </section>

          {/* User Statistics & Achievements */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Your Progress</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <UserStats userProgress={userProgress} projects={projects} />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <AchievementDisplay 
                    achievements={userProgress.achievements || []} 
                    showProgress={true}
                    maxItems={6}
                  />
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Design System Showcase (for development) */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Design System</h2>
            
            {/* Status Labels */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Status Labels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <StatusLabel status="secured">Secured</StatusLabel>
                  <StatusLabel status="in-process">In Process</StatusLabel>
                  <StatusLabel status="ready">Ready</StatusLabel>
                  <StatusLabel status="high-priority">High Priority</StatusLabel>
                </div>
              </CardContent>
            </Card>

            {/* Progress Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Progress Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Linear Progress</p>
                  <div className="space-y-3">
                    <ProgressIndicator value={25} size="sm" />
                    <ProgressIndicator value={50} size="md" />
                    <ProgressIndicator value={75} size="lg" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Circular Progress</p>
                  <div className="flex gap-4">
                    <ProgressIndicator value={25} type="circular" size="sm" />
                    <ProgressIndicator value={50} type="circular" size="md" />
                    <ProgressIndicator value={75} type="circular" size="lg" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Task Cards */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Task Cards</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <TaskCard
                  title="Review Website Design"
                  description="Final review of the new landing page design before development"
                  status="in-process"
                  progress={65}
                  deadline="Tomorrow"
                  priority="high"
                />
                <TaskCard
                  title="User Research Analysis"
                  description="Analyze user feedback from the latest round of testing"
                  status="ready"
                  progress={100}
                  deadline="Today"
                  priority="medium"
                />
                <TaskCard
                  title="API Documentation"
                  description="Update API docs with new endpoints"
                  status="secured"
                  progress={0}
                  deadline="Next Week"
                  priority="low"
                />
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}
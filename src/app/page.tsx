'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { ProjectCreateDialog } from "@/components/project-create-dialog";
import { Sidebar, SidebarToggle } from "@/components/sidebar";
import { OnboardingFlow } from "@/components/onboarding-flow";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { useAppStore } from "@/store/useAppStore";
import { getCurrentStage } from "@/lib/project-utils";
import { canWorkOnProject } from "@/lib/time-utils";
import { getStoredPersonalization, applyPersonalization, PersonalizationConfig } from "@/lib/personalization";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function Home() {
  const { projects, userProgress, activeProjectId, error } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [personalization, setPersonalization] = useState<PersonalizationConfig | null>(null);
  
  const activeProjects = projects.filter(p => p.status === 'active');
  const activeProject = activeProjectId ? projects.find(p => p.id === activeProjectId) : null;
  const currentStage = activeProject ? getCurrentStage(activeProject) : null;
  const canWork = canWorkOnProject();

  // Check if user needs onboarding
  useEffect(() => {
    const storedPersonalization = getStoredPersonalization();
    if (!storedPersonalization) {
      setShowOnboarding(true);
    } else {
      setPersonalization(storedPersonalization);
    }
  }, []);

  const handleOnboardingComplete = (painPoint: string) => {
    const config = applyPersonalization(painPoint as 'starting' | 'middle' | 'finishing' | 'accountability');
    setPersonalization(config);
    setShowOnboarding(false);
  };

  // Show onboarding for new users
  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* Sidebar Toggle (when closed) */}
      {!sidebarOpen && <SidebarToggle onToggle={() => setSidebarOpen(true)} />}

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-80' : 'ml-0'}`}>
        {/* Header */}
        <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-sm font-mono font-semibold">Ship System</h1>
                <p className="text-sm text-muted-foreground">
                  {activeProjects.length > 0 
                    ? `${activeProjects.length} active project${activeProjects.length > 1 ? 's' : ''}`
                    : 'Ready to ship your next project'
                  }
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link 
                  href="/design-system"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Design System
                </Link>
                <Button 
                  onClick={() => setShowCreateDialog(true)}
                  disabled={!canWork || activeProjects.length >= 3}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Error Display */}
            {error && (
              <div className="bg-accent-red/10 border border-accent-red/20 rounded-lg p-4">
                <p className="text-accent-red text-sm">{error}</p>
              </div>
            )}

            {/* Personalized Status Bar */}
            <div className="p-4 bg-muted/30 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Level </span>
                    <span className="font-semibold text-accent-blue">{userProgress.level}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">XP </span>
                    <span className="font-semibold text-accent-green">{userProgress.totalXP}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">Streak </span>
                    <span className="font-semibold text-accent-yellow">{userProgress.currentStreak} days</span>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {canWork ? 'Work time active' : 'Work time locked'}
                </div>
              </div>
              
              {/* Personalized motivational message */}
              {personalization && (
                <div className="text-center">
                  <p className="text-sm text-muted-foreground italic">
                    {personalization.ui.motivationalMessages[
                      Math.floor(Math.random() * personalization.ui.motivationalMessages.length)
                    ]}
                  </p>
                </div>
              )}
            </div>

            {/* Projects Section */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-mono font-semibold">Active Projects</h2>
                <span className="text-sm text-muted-foreground">
                  {activeProjects.length}/3
                </span>
              </div>

              {activeProjects.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="text-center space-y-6">
                      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto">
                        <Plus className="w-10 h-10 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium">Ready to Ship?</h3>
                        <p className="text-sm text-muted-foreground mt-2 max-w-md">
                          Create your first project and start your journey to consistent shipping. 
                          Each project follows a structured 10-day cycle.
                        </p>
                      </div>
                      <Button 
                        onClick={() => setShowCreateDialog(true)}
                        disabled={!canWork}
                        size="lg"
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Plus className="w-5 h-5 mr-2" />
                        Create Your First Project
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeProjects.map((project) => (
                    <ProjectCard 
                      key={project.id} 
                      project={project} 
                      isActive={project.id === activeProjectId}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Current Project Focus (if there's an active project) */}
            {activeProject && currentStage && (
              <section className="space-y-4">
                <h2 className="text-sm font-mono font-semibold">Current Focus</h2>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">{activeProject.title}</CardTitle>
                      <span className="text-sm text-muted-foreground">
                        Day {currentStage.day} of 10
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>Stage Progress</span>
                        <span>{currentStage.status === 'completed' ? '100%' : '0%'}</span>
                      </div>
                      <ProgressIndicator 
                        value={currentStage.status === 'completed' ? 100 : 0} 
                        type="linear" 
                        size="sm" 
                      />
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Current Stage: </span>
                      <span className="font-medium">{currentStage.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {currentStage.description}
                    </p>
                  </CardContent>
                </Card>
              </section>
            )}

          </div>
        </main>
      </div>

      {/* Project Create Dialog */}
      <ProjectCreateDialog 
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
    </div>
  );
}
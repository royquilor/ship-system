import { TaskCard } from "@/components/ui/task-card";
import { StatusLabel } from "@/components/ui/status-label";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-mono font-semibold">Ship System</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Constraint-driven tool for consistently shipping creative projects
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Design System Showcase */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Design System</h2>
            
            {/* Typography */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Typography</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-base">Base text (16px) - Body, default text</p>
                  <p className="text-sm">Small text (14px) - Secondary labels, metadata</p>
                  <p className="text-xs">Extra small (12px) - Timestamps, captions, system info</p>
                </div>
              </CardContent>
            </Card>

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

            {/* Buttons */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Buttons</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button>Primary Action</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Ship System Preview */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Ship System Preview</h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Active Projects</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-xs text-muted-foreground">
                    Limited to 3 active ideas
                  </div>
                  <TaskCard
                    title="E-commerce Dashboard"
                    description="Build analytics dashboard for online store"
                    status="in-process"
                    progress={40}
                    deadline="Day 5 of 10"
                  />
                  <TaskCard
                    title="Mobile App Prototype"
                    description="Create wireframes and user flows"
                    status="ready"
                    progress={0}
                    deadline="Day 1 of 10"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Current Cycle</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Day 1: Ideation</span>
                      <StatusLabel status="secured">Complete</StatusLabel>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Day 2: Scope / PRD</span>
                      <StatusLabel status="secured">Complete</StatusLabel>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Days 3-7: Build</span>
                      <StatusLabel status="in-process">In Progress</StatusLabel>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Days 8-9: Ship</span>
                      <StatusLabel status="ready">Ready</StatusLabel>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Day 10: Review</span>
                      <StatusLabel status="ready">Ready</StatusLabel>
                    </div>
                  </div>
                  <ProgressIndicator value={40} type="linear" size="md" />
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
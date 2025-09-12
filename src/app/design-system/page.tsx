'use client';

import { TaskCard } from "@/components/ui/task-card";
import { StatusLabel } from "@/components/ui/status-label";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-mono font-semibold">Design System</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Functional Minimal Tech Design System
              </p>
            </div>
            <Link 
              href="/"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2"
            >
              ← Back to Ship System
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Typography */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Typography</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Font System</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-mono font-bold">Heading 1</h1>
                  <h2 className="text-3xl font-mono font-semibold">Heading 2</h2>
                  <h3 className="text-2xl font-mono font-medium">Heading 3</h3>
                  <h4 className="text-xl font-mono font-medium">Heading 4</h4>
                  <h5 className="text-lg font-mono font-medium">Heading 5</h5>
                  <h6 className="text-base font-mono font-medium">Heading 6</h6>
                </div>
                <div className="space-y-2">
                  <p className="text-base">Base text - Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  <p className="text-sm">Small text - Used for secondary information and captions.</p>
                  <p className="text-xs">Extra small text - Used for timestamps and fine print.</p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Color Palette */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Color Palette</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Base Colors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-background border border-border rounded"></div>
                      <span className="text-sm">background</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-foreground rounded"></div>
                      <span className="text-sm">foreground</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted rounded"></div>
                      <span className="text-sm">muted</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted-foreground rounded"></div>
                      <span className="text-sm">muted-foreground</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Functional Accents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent-green rounded"></div>
                      <span className="text-sm">accent-green (success)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent-blue rounded"></div>
                      <span className="text-sm">accent-blue (info)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent-yellow rounded"></div>
                      <span className="text-sm">accent-yellow (warning)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent-red rounded"></div>
                      <span className="text-sm">accent-red (error)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Status Labels */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Status Labels</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Status Indicators</CardTitle>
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
          </section>

          {/* Progress Indicators */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Progress Indicators</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Linear Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="w-full">
                      <ProgressIndicator value={25} size="sm" />
                      <div className="mt-1 text-xs text-muted font-mono">25%</div>
                    </div>
                    <div className="w-full">
                      <ProgressIndicator value={50} size="md" />
                      <div className="mt-1 text-xs text-muted font-mono">50%</div>
                    </div>
                    <div className="w-full">
                      <ProgressIndicator value={75} size="lg" />
                      <div className="mt-1 text-xs text-muted font-mono">75%</div>
                    </div>
                  </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Circular Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <ProgressIndicator value={25} type="circular" size="sm" />
                    <span className="text-xs font-mono">25%</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <ProgressIndicator value={50} type="circular" size="md" />
                    <span className="text-xs font-mono">50%</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <ProgressIndicator value={75} type="circular" size="lg" />
                    <span className="text-xs font-mono">75%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Task Cards */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Task Cards</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Task Card Examples</CardTitle>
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

          {/* Buttons */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Buttons</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Button Variants</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Cards */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Basic Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This is a basic card with header and content.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Card with Action</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Cards can contain interactive elements.
                  </p>
                  <Button size="sm">Action</Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Spacing System */}
          <section className="space-y-6">
            <h2 className="text-lg font-mono font-semibold">Spacing System</h2>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">8px Grid System</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="w-2 h-2 bg-accent-blue rounded"></div>
                    <span className="text-xs font-mono">space-xs (8px)</span>
                  </div>
                  <div className="space-y-2">
                    <div className="w-4 h-4 bg-accent-blue rounded"></div>
                    <span className="text-xs font-mono">space-sm (16px)</span>
                  </div>
                  <div className="space-y-2">
                    <div className="w-6 h-6 bg-accent-blue rounded"></div>
                    <span className="text-xs font-mono">space-md (24px)</span>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-accent-blue rounded"></div>
                    <span className="text-xs font-mono">space-lg (32px)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

        </div>
      </main>
    </div>
  );
}

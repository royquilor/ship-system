'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProgressIndicator } from '@/components/ui/progress-indicator';
import { 
  Rocket, 
  Target, 
  CheckCircle, 
  Users, 
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Clock
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (painPoint: string) => void;
}

type PainPoint = 'starting' | 'middle' | 'finishing' | 'accountability';

const painPoints = {
  starting: {
    id: 'starting',
    title: 'I struggle with starting projects',
    description: 'Ideation paralysis, perfectionism, or just getting that first idea down',
    icon: Rocket,
    color: 'text-accent-blue',
    bgColor: 'bg-accent-blue/10',
    borderColor: 'border-accent-blue/20',
    systemFocus: 'Ideation stage emphasis, creative prompts, quick wins'
  },
  middle: {
    id: 'middle', 
    title: 'I get stuck in the middle',
    description: 'Scope creep, losing momentum, or projects that drag on forever',
    icon: Target,
    color: 'text-accent-yellow',
    bgColor: 'bg-accent-yellow/10',
    borderColor: 'border-accent-yellow/20',
    systemFocus: 'Scope enforcement, time-boxing, momentum tracking'
  },
  finishing: {
    id: 'finishing',
    title: 'I have trouble finishing',
    description: 'Perfectionism, fear of shipping, or never feeling "done"',
    icon: CheckCircle,
    color: 'text-accent-green',
    bgColor: 'bg-accent-green/10',
    borderColor: 'border-accent-green/20',
    systemFocus: 'Ship stage focus, "good enough" mindset, celebration'
  },
  accountability: {
    id: 'accountability',
    title: 'I need more accountability',
    description: 'Lack of structure, external pressure, or staying consistent',
    icon: Users,
    color: 'text-accent-red',
    bgColor: 'bg-accent-red/10',
    borderColor: 'border-accent-red/20',
    systemFocus: 'Streaks, deadlines, progress tracking, gamification'
  }
};

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [selectedPainPoint, setSelectedPainPoint] = useState<PainPoint | null>(null);

  const steps = [
    {
      title: "Welcome to Ship System!",
      subtitle: "Let's personalize your experience",
      content: (
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h2 className="text-sm font-mono font-semibold mb-2">Ready to ship consistently?</h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  We&apos;ll help you identify your biggest challenge and tailor the system to help you overcome it.
                </p>
              </div>
            </div>
      )
    },
    {
      title: "What&apos;s your biggest shipping challenge?",
      subtitle: "Choose the one that resonates most with you",
      content: (
        <div className="space-y-4">
          {Object.values(painPoints).map((painPoint) => {
            const Icon = painPoint.icon;
            const isSelected = selectedPainPoint === painPoint.id;
            
            return (
              <button
                key={painPoint.id}
                onClick={() => setSelectedPainPoint(painPoint.id as PainPoint)}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  isSelected
                    ? `${painPoint.bgColor} ${painPoint.borderColor} border-2`
                    : 'border-border hover:border-muted-foreground/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${painPoint.bgColor}`}>
                    <Icon className={`w-6 h-6 ${painPoint.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-sm font-medium ${isSelected ? painPoint.color : 'text-foreground'}`}>
                      {painPoint.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {painPoint.description}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0">
                      <div className={`w-6 h-6 rounded-full ${painPoint.bgColor} flex items-center justify-center`}>
                        <div className={`w-3 h-3 rounded-full ${painPoint.color.replace('text-', 'bg-')}`} />
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )
    },
    {
      title: "Perfect! Here&apos;s how we&apos;ll help you",
      subtitle: "Your personalized Ship System experience",
      content: selectedPainPoint ? (
        <div className="space-y-6">
          <div className="text-center">
            <div className={`w-16 h-16 ${painPoints[selectedPainPoint].bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
              {(() => {
                const Icon = painPoints[selectedPainPoint].icon;
                return <Icon className={`w-8 h-8 ${painPoints[selectedPainPoint].color}`} />;
              })()}
            </div>
            <h3 className="text-sm font-mono font-semibold mb-2">
              {painPoints[selectedPainPoint].title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {painPoints[selectedPainPoint].description}
            </p>
          </div>
          
          <Card className="border-dashed">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent-yellow mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium mb-2">System Focus</h4>
                  <p className="text-sm text-muted-foreground">
                    {painPoints[selectedPainPoint].systemFocus}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent-blue" />
              <span>Personalized constraints</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-green" />
              <span>Time-boxed stages</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-accent-yellow" />
              <span>Focused workflows</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-red" />
              <span>Gamified progress</span>
            </div>
          </div>
        </div>
      ) : null
    }
  ];

  const currentStep = steps[step];
  const progress = ((step + 1) / steps.length) * 100;

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else if (selectedPainPoint) {
      onComplete(selectedPainPoint);
    }
  };

  const canProceed = step === 0 || (step === 1 && selectedPainPoint) || step === 2;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {step + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <ProgressIndicator value={progress} type="linear" size="sm" />
        </div>

        {/* Step Content */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="text-center mb-8">
            <h1 className="text-sm font-mono font-semibold mb-2">
              {currentStep.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {currentStep.subtitle}
            </p>
            </div>

            {currentStep.content}

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground">
                {step > 0 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="hover:text-foreground transition-colors"
                  >
                    ← Back
                  </button>
                )}
              </div>
              
              <Button
                onClick={handleNext}
                disabled={!canProceed}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {step === steps.length - 1 ? 'Start Shipping!' : 'Continue'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

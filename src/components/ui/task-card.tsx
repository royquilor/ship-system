import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { StatusLabel, StatusType } from "@/components/ui/status-label";
import { ProgressIndicator } from "@/components/ui/progress-indicator";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  title: string;
  description?: string;
  status: StatusType;
  progress?: number;
  deadline?: string;
  priority?: "high" | "medium" | "low";
  className?: string;
  children?: React.ReactNode;
}

export function TaskCard({
  title,
  description,
  status,
  progress,
  deadline,
  priority,
  className,
  children
}: TaskCardProps) {
  return (
    <Card className={cn("border border-border", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="text-base font-medium leading-tight">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-muted-foreground leading-tight">
                {description}
              </p>
            )}
          </div>
          <StatusLabel status={status}>
            {status === 'secured' ? 'Secured' :
             status === 'in-process' ? 'In Process' :
             status === 'ready' ? 'Ready' :
             status === 'high-priority' ? 'High Priority' : status}
          </StatusLabel>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-3">
        {/* Progress indicator */}
        {progress !== undefined && (
          <ProgressIndicator 
            value={progress} 
            type="linear" 
            size="sm"
            showPercentage={true}
          />
        )}
        
        {/* Meta information */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-3">
            {deadline && (
              <span>Due: {deadline}</span>
            )}
            {priority && (
              <span className={cn(
                "px-1.5 py-0.5 rounded text-xs",
                priority === "high" && "bg-accent-red text-white",
                priority === "medium" && "bg-accent-yellow text-black",
                priority === "low" && "bg-accent-green text-white"
              )}>
                {priority}
              </span>
            )}
          </div>
        </div>
        
        {/* Custom content */}
        {children}
      </CardContent>
    </Card>
  );
}

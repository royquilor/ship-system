import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  value: number; // 0-100
  type?: "circular" | "linear";
  size?: "sm" | "md" | "lg";
  showPercentage?: boolean;
  className?: string;
}

export function ProgressIndicator({ 
  value, 
  type = "linear", 
  size = "md",
  showPercentage = true,
  className 
}: ProgressIndicatorProps) {
  const clampedValue = Math.max(0, Math.min(100, value));
  
  if (type === "circular") {
    const sizeClasses = {
      sm: "w-8 h-8",
      md: "w-12 h-12", 
      lg: "w-16 h-16"
    };
    
    const strokeWidth = size === "sm" ? 2 : size === "md" ? 3 : 4;
    const radius = size === "sm" ? 12 : size === "md" ? 18 : 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (clampedValue / 100) * circumference;
    
    return (
      <div className={cn("relative inline-flex items-center justify-center", sizeClasses[size], className)}>
        <svg
          className="transform -rotate-90"
          width={size === "sm" ? 24 : size === "md" ? 36 : 48}
          height={size === "sm" ? 24 : size === "md" ? 36 : 48}
        >
          {/* Background circle */}
          <circle
            cx={size === "sm" ? 12 : size === "md" ? 18 : 24}
            cy={size === "sm" ? 12 : size === "md" ? 18 : 24}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-muted opacity-20"
          />
          {/* Progress circle */}
          <circle
            cx={size === "sm" ? 12 : size === "md" ? 18 : 24}
            cy={size === "sm" ? 12 : size === "md" ? 18 : 24}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="text-accent-blue transition-all duration-300"
          />
        </svg>
        {showPercentage && (
          <span className="absolute text-xs font-mono">
            {Math.round(clampedValue)}%
          </span>
        )}
      </div>
    );
  }
  
  // Linear progress
  const heightClasses = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3"
  };
  
  return (
    <div className={cn("w-full", className)}>
      <div className={cn("w-full bg-muted rounded-full overflow-hidden", heightClasses[size])}>
        <div
          className="h-full bg-accent-blue transition-all duration-300 ease-out"
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      {showPercentage && (
        <div className="mt-1 text-xs text-muted font-mono">
          {Math.round(clampedValue)}%
        </div>
      )}
    </div>
  );
}

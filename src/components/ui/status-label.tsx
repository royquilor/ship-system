import { cn } from "@/lib/utils";

export type StatusType = "secured" | "in-process" | "ready" | "high-priority";

interface StatusLabelProps {
  status: StatusType;
  children: React.ReactNode;
  className?: string;
}

const statusConfig = {
  secured: {
    color: "text-accent-green",
    bg: "bg-accent-green",
    label: "Secured"
  },
  "in-process": {
    color: "text-accent-yellow", 
    bg: "bg-accent-yellow",
    label: "In Process"
  },
  ready: {
    color: "text-accent-blue",
    bg: "bg-accent-blue", 
    label: "Ready"
  },
  "high-priority": {
    color: "text-accent-red",
    bg: "bg-accent-red",
    label: "High Priority"
  }
};

export function StatusLabel({ status, children, className }: StatusLabelProps) {
  const config = statusConfig[status];
  
  // Safety check to prevent undefined config
  if (!config) {
    console.warn(`StatusLabel: Unknown status "${status}"`);
    return (
      <span
        className={cn(
          "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
          "border border-current text-muted-foreground",
          className
        )}
      >
        {children || "Unknown"}
      </span>
    );
  }
  
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium",
        "border border-current",
        config.color,
        className
      )}
    >
      {children || config.label}
    </span>
  );
}

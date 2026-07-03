import { cn } from "@/lib/utils";

interface StepLabelProps {
  children: React.ReactNode;
  className?: string;
}

/** Shared eyebrow / step label (uppercase, tracked, accent). */
export function StepLabel({ children, className }: StepLabelProps) {
  return <div className={cn("step-label", className)}>{children}</div>;
}

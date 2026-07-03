import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../lib/utils";

interface PrecisionButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "ghost" | "link";
  isFullWidth?: boolean;
}

export function PrecisionButton({
  children,
  className,
  variant = "primary",
  isFullWidth = true,
  ...props
}: PrecisionButtonProps) {
  const baseStyles = "relative flex items-center justify-center rounded-[var(--radius-md)] px-6 py-4 text-[15px] font-semibold tracking-[0.01em] transition-colors duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";

  const variants = {
    primary: "bg-gold text-ink hover:bg-gold-hover",
    ghost: "bg-transparent border border-border text-fg-secondary hover:bg-bg-raised hover:text-fg",
    link: "bg-transparent text-fg-muted hover:text-fg underline underline-offset-4"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], isFullWidth && "w-full", className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}


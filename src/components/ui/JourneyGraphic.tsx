import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

interface JourneyGraphicProps {
  className?: string;
}

/**
 * FARM -> ESCROW -> SOLD trade-journey graphic.
 * Pure SVG/CSS (no image assets), themed from brand tokens.
 * Draws in with restrained motion; static under prefers-reduced-motion.
 */
export function JourneyGraphic({ className }: JourneyGraphicProps) {
  const reduce = useReducedMotion();

  const nodes = [
    { cx: 40, cy: 250, label: "FARM", labelX: 40, labelY: 278, filled: false },
    { cx: 210, cy: 150, label: "ESCROW", labelX: 210, labelY: 122, filled: false },
    { cx: 370, cy: 70, label: "SOLD", labelX: 372, labelY: 44, filled: true },
  ];

  const path = "M40 250 C 120 250, 130 175, 210 150 S 300 90, 370 70";

  return (
    <svg
      viewBox="0 0 400 300"
      className={cn("h-full w-full", className)}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="flockr-orb" cx="30%" cy="25%" r="70%">
          <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.28" />
          <stop offset="60%" stopColor="var(--color-brand)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric orb */}
      <circle cx="120" cy="80" r="150" fill="url(#flockr-orb)" />

      {/* Dashed trade path */}
      <motion.path
        d={path}
        stroke="var(--color-fg-secondary)"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
        initial={reduce ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{ duration: reduce ? 0 : 1.1, ease: EASE_OUT, delay: 0.1 }}
      />

      {/* Nodes */}
      {nodes.map((n, i) => (
        <motion.g
          key={n.label}
          initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: EASE_OUT, delay: reduce ? 0 : 0.4 + i * 0.3 }}
          style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
        >
          <circle
            cx={n.cx}
            cy={n.cy}
            r={n.filled ? 9 : 7}
            fill={n.filled ? "var(--color-gold)" : "var(--color-fg)"}
            stroke={n.filled ? "var(--color-gold)" : "var(--color-fg)"}
            strokeWidth="2"
          />
          <text
            x={n.labelX}
            y={n.labelY}
            textAnchor="middle"
            className="font-sans"
            fill={n.filled ? "var(--color-gold)" : "var(--color-fg-secondary)"}
            style={{
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.12em",
            }}
          >
            {n.label}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

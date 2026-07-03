import React from "react";

interface ContextStat {
  num: string;
  label: string;
}

interface ContextBandProps {
  stats: ContextStat[];
}

export function ContextBand({ stats }: ContextBandProps) {
  return (
    <div className="mx-6 mt-5 flex items-center gap-3 rounded-[var(--radius-md)] border border-brand/20 bg-brand/10 p-3">
      {stats.map((stat, i) => (
        <React.Fragment key={stat.label}>
          <div className="flex flex-1 flex-col items-center text-center">
            <div className="font-display text-[20px] font-bold tracking-[-0.01em] text-accent tabular-nums">
              {stat.num}
            </div>
            <div className="mt-1 text-[9px] font-medium uppercase tracking-[0.08em] text-fg-muted">
              {stat.label}
            </div>
          </div>
          {i < stats.length - 1 && (
            <div className="h-8 w-[1px] bg-brand/25" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

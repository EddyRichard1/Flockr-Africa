import React from "react";
import { Info } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

interface ContextGuideProps {
  title: string;
  text: string;
  items?: { title: string; text: string }[];
}

export const ContextGuide: React.FC<ContextGuideProps> = ({ title, text, items }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.15, ease: EASE_OUT }}
      className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-accent/20 bg-accent/5 p-4"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent/20 text-accent">
          <Info size={16} />
        </div>
        <div className="flex flex-col">
          <div className="text-[13px] font-bold leading-tight text-fg">
            {title}
          </div>
          <div className="mt-0.5 text-[11px] font-normal leading-normal text-fg-secondary">
            {text}
          </div>
        </div>
      </div>

      {items && items.length > 0 && (
        <div className="grid gap-3 pt-2 border-t border-border-subtle">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col gap-0.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                {item.title}
              </div>
              <div className="text-[11px] font-medium text-fg-muted">
                {item.text}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

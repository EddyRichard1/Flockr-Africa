import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Download } from "lucide-react";
import { PrecisionButton } from "@/components/ui/PrecisionButton";
import { ScreenHeadline } from "@/components/ui/screen-headline";
import { StepLabel } from "@/components/ui/StepLabel";
import { EASE_OUT } from "@/lib/motion";
import { CONFIG } from "@/lib/config";
import type { FlowState } from "@/types/flow";

interface SuccessScreenProps {
  flow: FlowState;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ flow }) => {
  const screen = flow.currentScreen;
  const reduce = useReducedMotion();
  const firstName = flow.formData.name ? (flow.formData.name as string).split(" ")[0] : "";
  const productListScreen = flow.screens.find(s => s.id === "product_list");

  const selectedOptions = productListScreen?.content.options?.filter(o =>
    flow.selectedProductIds.includes(o.id)
  ) || [];

  const isSkipped = selectedOptions.length === 0;
  const isMulti = selectedOptions.length > 1;

  let displaySubtext = screen.content.subtext || "";
  if (isSkipped) {
    displaySubtext = (screen.content as any).skip_subtext || displaySubtext;
  } else if (isMulti) {
    displaySubtext = (screen.content as any).multi_subtext || displaySubtext;
  } else {
    displaySubtext = selectedOptions[0].feedback?.subtext || displaySubtext;
  }

  const tags = isSkipped
    ? [(screen.content as any).tag_fallback || "Flockr"]
    : selectedOptions.map(o => o.feedback?.tag || o.label);

  const steps = screen.content.next_steps || [];

  return (
    <div className="flex flex-1 flex-col items-center px-8 pt-4 text-center pb-24">
      <motion.div
        initial={reduce ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green mb-4"
      >
        <Check size={28} className="text-fg" strokeWidth={3} />
      </motion.div>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {tags.map((tag, i) => (
          <motion.div
            key={tag}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.06, duration: 0.2, ease: EASE_OUT }}
            className="rounded-full bg-fg/5 border border-border-subtle px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent"
          >
            {tag}
          </motion.div>
        ))}
      </div>

      <ScreenHeadline
        screenKey="screen-success"
        full={flow.interpolate(screen.content.headline)}
        name={firstName}
        subtext={flow.interpolate(displaySubtext)}
      />

      {/* Escrow timeline */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.5, ease: EASE_OUT }}
        className="mt-6 w-full rounded-[var(--radius-lg)] border border-border-subtle bg-fg/[0.02] p-5 text-left"
      >
        <StepLabel className="mb-4">How escrow protects the trade</StepLabel>
        <ol className="flex flex-col">
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            return (
              <li key={i} className="flex gap-4">
                {/* Node + connector */}
                <div className="flex flex-col items-center">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-[11px] font-bold text-gold tabular-nums">
                    {i + 1}
                  </div>
                  {!isLast && <div className="w-px flex-1 bg-border-subtle" />}
                </div>
                <div className={`text-[13px] font-normal leading-[1.5] text-fg-secondary ${isLast ? "" : "pb-4"}`}>
                  {step}
                </div>
              </li>
            );
          })}
        </ol>
      </motion.div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-20 flex items-center gap-3 px-6 pb-4 pt-4 bg-bg-base/90 backdrop-blur-md border-t border-border-subtle">
        <PrecisionButton
          className="flex-1"
          isFullWidth={false}
          onClick={() => {
            window.open(CONFIG.PUBLIC_URL, "_blank");
          }}
        >
          {screen.content.cta}
        </PrecisionButton>
        <a
          href="/docs/Flockr_Product_Brief.pdf"
          download="Flockr_Product_Brief.pdf"
          className="flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border px-5 py-4 text-[15px] font-semibold text-fg-secondary transition-colors hover:border-gold hover:text-fg active:scale-[0.98]"
        >
          <Download size={16} /> PDF
        </a>
      </div>
    </div>
  );
};

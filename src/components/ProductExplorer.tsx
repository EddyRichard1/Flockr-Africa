import { PrecisionButton } from "@/components/ui/PrecisionButton";
import type { FlowState } from "@/types/flow";
import { ChevronLeft, QrCode } from "lucide-react";
import { ScreenHeadline } from "@/components/ui/screen-headline";
import { StepLabel } from "@/components/ui/StepLabel";
import { cn } from "@/lib/utils";

interface ProductExplorerProps {
  flow: FlowState;
  onFinish: () => void;
}

export function ProductExplorer({ flow, onFinish }: ProductExplorerProps) {
  const isDetail = flow.currentScreen.id === "product_detail";
  const screen = flow.currentScreen;
  const firstName = flow.formData.name ? (flow.formData.name as string).split(" ")[0] : "";

  if (isDetail) {
    return (
      <div className="flex flex-1 flex-col px-6 pt-4 pb-24">
        <div className="mb-6">
          <StepLabel>SOLUTION PREVIEW</StepLabel>
        </div>

        <div className="flex flex-col gap-6">
          <div className="aspect-[16/10] w-full rounded-[var(--radius-lg)] bg-bg-overlay border border-border-subtle flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 opacity-20">
              <QrCode size={40} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Solution Overview</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] leading-[1.15] text-fg">
              {flow.interpolate(screen.content.header)}
            </h2>
            <p className="text-[16px] leading-[1.6] text-fg-secondary">
              {screen.content.overview}
            </p>
          </div>
        </div>

        <div className="mt-auto pb-10 flex flex-col gap-3">
          <PrecisionButton onClick={() => {
            const productId = flow.screens.find(s => s.id === "product_list")?.content.options?.find(o => o.label === flow.interpolate(screen.content.header))?.id;
            if (productId && !flow.selectedProductIds.includes(productId)) {
              flow.toggleProductSelect(productId);
            }
            onFinish();
          }}>
            {screen.content.primary_cta}
          </PrecisionButton>
          <PrecisionButton
            variant="ghost"
            onClick={() => flow.goToStep("product_list")}
            className="w-full"
          >
            <ChevronLeft size={18} className="mr-1" /> Back
          </PrecisionButton>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-1 flex-col px-6 pt-4 pb-24">
      <div className="flex flex-col gap-0">
        <div className="mb-4">
          <StepLabel>{screen.content.step_label}</StepLabel>
        </div>
        <ScreenHeadline
          screenKey="screen-products"
          full={flow.interpolate(screen.content.question || screen.content.headline)}
          name={firstName}
          subtext={screen.content.subtext || "Select one or more. We'll tailor your access around them."}
        />
      </div>

      {/* Numbered selection rows */}
      <div className="mt-8 flex flex-col gap-3 pb-32">
        {screen.content.options?.map((opt, i) => {
          const isSelected = flow.selectedProductIds.includes(opt.id);
          const num = String(i + 1).padStart(2, "0");

          return (
            <button
              key={opt.id}
              onClick={() => flow.toggleProductSelect(opt.id)}
              className={cn(
                "flex w-full items-center gap-4 rounded-[var(--radius-lg)] border p-4 text-left transition-colors duration-150",
                isSelected
                  ? "border-gold bg-gold/10"
                  : "border-border-subtle bg-fg/[0.03] hover:border-border hover:bg-fg/[0.05]"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[13px] font-bold tabular-nums transition-colors",
                  isSelected
                    ? "border-gold bg-gold text-ink"
                    : "border-border bg-transparent text-fg-secondary"
                )}
              >
                {num}
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold leading-[1.2] text-fg">
                  {opt.label}
                </span>
                <span className="text-[12px] font-normal leading-[1.4] text-fg-muted">
                  {opt.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-20 px-6 pb-4 pt-4 bg-bg-base/90 backdrop-blur-md border-t border-border-subtle flex flex-col gap-3">
        {flow.selectedProductIds.length > 0 ? (
          <PrecisionButton className="w-full" onClick={onFinish}>
            {flow.selectedProductIds.length > 1
              ? "Prepare my selected access →"
              : (screen.content.options?.find(o => o.id === flow.selectedProductIds[0])?.cta_label || "Prepare my access →")}
          </PrecisionButton>
        ) : (
          <button
            className="w-full text-center text-[11px] font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-colors py-4"
            onClick={onFinish}
          >
            {screen.content.skip_cta}
          </button>
        )}
        {!flow.isFirstStep && (
          <PrecisionButton
            variant="ghost"
            onClick={() => flow.goBack()}
            className="w-full"
          >
            <ChevronLeft size={18} className="mr-1" /> Back
          </PrecisionButton>
        )}
      </div>
    </div>
  );
}

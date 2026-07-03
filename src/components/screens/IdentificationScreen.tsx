import React from "react";
import { ChevronLeft } from "lucide-react";
import { PrecisionInput } from "@/components/ui/PrecisionInput";
import { PrecisionButton } from "@/components/ui/PrecisionButton";
import { ScreenHeadline } from "@/components/ui/screen-headline";
import { StepLabel } from "@/components/ui/StepLabel";
import type { FlowState } from "@/types/flow";

interface IdentificationScreenProps {
  flow: FlowState;
}

export const IdentificationScreen: React.FC<IdentificationScreenProps> = ({ flow }) => {
  const screen = flow.currentScreen;
  const id = screen.id;
  const firstName = flow.formData.name ? (flow.formData.name as string).split(" ")[0] : "";

  return (
    <div className="flex flex-1 flex-col px-6 pt-4">
      <div className="flex flex-col gap-0">
        <div className="mb-4">
          <StepLabel>{screen.content.step_label}</StepLabel>
        </div>
        
        {id === "name" ? (
          <ScreenHeadline
            screenKey="screen-name"
            full={flow.interpolate(screen.content.question || screen.content.headline)}
            subtext={screen.content.subtext || ""}
          />
        ) : (
          <ScreenHeadline
            screenKey="screen-org"
            full={flow.interpolate(screen.content.question || screen.content.headline)}
            name={firstName}
            subtext={screen.content.subtext || ""}
          />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <StepLabel>{screen.content.label}</StepLabel>
          <PrecisionInput
            placeholder={screen.content.placeholder}
            value={(flow.formData[id] as string) || ""}
            onChange={(e) => flow.updateFormData({ [id]: e.target.value })}
            autoFocus={id === "name"}
            className="text-[18px] font-normal text-fg placeholder:text-fg-muted"
            onKeyDown={(e) => {
              if (e.key === "Enter" && flow.formData[id]) {
                flow.goToNext();
              }
            }}
          />
        </div>

        {/* Proof Points for Organisation Step */}
        {id === "organisation" && screen.content.proof_points && (
          <div className="flex flex-col gap-3">
            {screen.content.proof_points.map((pt) => (
              <div key={pt.title} className="flex flex-col gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-fg/[0.02] p-3">
                <div className="text-[13px] font-bold leading-[1.2] text-fg">
                  {pt.title}
                </div>
                <div className="text-[11px] font-normal leading-[1.45] text-fg-muted">
                  {pt.text}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      <div className="mt-auto pt-4 pb-10 flex flex-col gap-3">
        <PrecisionButton 
          disabled={!flow.formData[id]}
          onClick={() => flow.goToNext()}
          className="w-full"
        >
          {screen.content.cta}
        </PrecisionButton>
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
};

import React from "react";
import { useFunnelContext, useFunnelNavigation } from "../../src/context/FunnelContext";

/**
 * FunnelProgress displays a progress indicator for step-based funnels.
 * Automatically calculates progress based on current step.
 */
export interface FunnelProgressProps {
  showStepNumbers?: boolean;
  className?: string;
}

export function FunnelProgress({
  showStepNumbers = true,
  className,
}: FunnelProgressProps) {
  const { funnel } = useFunnelContext();
  const { currentPage } = useFunnelNavigation();

  // Only show progress for step pages
  if (currentPage?.pageType !== "step" || !currentPage.stepNum) {
    return null;
  }

  const currentStep = currentPage.stepNum;
  // TODO: Get total steps from CMS config
  const totalSteps = 3; // Mock value
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={className} style={{ width: "100%" }}>
      {showStepNumbers && (
        <div style={{
          fontSize: "14px",
          color: "#666",
          marginBottom: "8px",
          fontWeight: "500",
        }}>
          Step {currentStep} of {totalSteps}
        </div>
      )}
      
      <div style={{
        height: "8px",
        background: "#e5e5e5",
        borderRadius: "4px",
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          background: "#0066cc",
          width: `${progress}%`,
          transition: "width 0.3s ease",
        }} />
      </div>
    </div>
  );
}

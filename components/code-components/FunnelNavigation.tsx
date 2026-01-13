import React from "react";
import { useFunnelNavigation } from "../../src/context/FunnelContext";

/**
 * FunnelNavigation provides navigation controls for funnel pages.
 * Designers can drop this into Plasmic Studio and customize the appearance.
 * 
 * Props allow customization of button labels and which buttons to show.
 */
export interface FunnelNavigationProps {
  showBack?: boolean;
  showNext?: boolean;
  backLabel?: React.ReactNode;
  nextLabel?: React.ReactNode;
  backDisabled?: boolean;
  nextDisabled?: boolean;
  className?: string;
}

export function FunnelNavigation({
  showBack = true,
  showNext = true,
  backLabel = "← Back",
  nextLabel = "Next →",
  backDisabled = false,
  nextDisabled = false,
  className,
}: FunnelNavigationProps) {
  const { goNext, goBack, currentPage } = useFunnelNavigation();

  const hasBack = currentPage?.prevPageType && showBack;
  const hasNext = currentPage?.nextPageType && showNext;

  if (!hasBack && !hasNext) {
    return null;
  }

  return (
    <div 
      className={className}
      style={{
        display: "flex",
        gap: "16px",
        alignItems: "center",
      }}
    >
      {hasBack && (
        <button
          onClick={goBack}
          disabled={backDisabled}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "white",
            cursor: backDisabled ? "not-allowed" : "pointer",
            opacity: backDisabled ? 0.5 : 1,
          }}
        >
          {backLabel}
        </button>
      )}
      
      {hasNext && (
        <button
          onClick={goNext}
          disabled={nextDisabled}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            background: nextDisabled ? "#ccc" : "#0066cc",
            color: "white",
            cursor: nextDisabled ? "not-allowed" : "pointer",
            fontWeight: "600",
          }}
        >
          {nextLabel}
        </button>
      )}
    </div>
  );
}

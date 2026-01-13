import React, { useMemo } from "react";
import { useFunnelContext } from "../../src/context/FunnelContext";

/**
 * ExperimentDebug shows A/B experiment assignments for debugging.
 * Only visible when ?debug=1 is in the URL.
 */
export interface ExperimentDebugProps {
  className?: string;
}

export function ExperimentDebug({ className }: ExperimentDebugProps) {
  const { experiments } = useFunnelContext();
  
  // Only show if debug param is present
  const isDebugMode = useMemo(() => {
    return new URLSearchParams(window.location.search).has("debug");
  }, []);

  const hasExperiments = Object.keys(experiments).length > 0;

  if (!isDebugMode || !hasExperiments) {
    return null;
  }

  return (
    <div
      className={className}
      style={{
        position: "fixed",
        bottom: "16px",
        left: "16px",
        background: "rgba(0, 0, 0, 0.9)",
        color: "white",
        padding: "16px",
        borderRadius: "8px",
        fontSize: "12px",
        fontFamily: "monospace",
        maxWidth: "300px",
        zIndex: 9999,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
        A/B Experiments
      </div>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {Object.entries(experiments).map(([key, variant]) => (
          <div key={key}>
            <span style={{ color: "#999" }}>{key}:</span> {variant}
          </div>
        ))}
      </div>
    </div>
  );
}

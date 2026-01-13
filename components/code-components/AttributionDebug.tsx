import React, { useMemo } from "react";
import { useFunnelContext } from "../../src/context/FunnelContext";

/**
 * AttributionDebug shows attribution data for debugging.
 * Only visible when ?debug=1 is in the URL.
 */
export interface AttributionDebugProps {
  className?: string;
}

export function AttributionDebug({ className }: AttributionDebugProps) {
  const { attribution } = useFunnelContext();
  
  // Only show if debug param is present
  const isDebugMode = useMemo(() => {
    return new URLSearchParams(window.location.search).has("debug");
  }, []);

  if (!isDebugMode || !attribution) {
    return null;
  }

  return (
    <div
      className={className}
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        background: "rgba(0, 0, 0, 0.9)",
        color: "white",
        padding: "16px",
        borderRadius: "8px",
        fontSize: "12px",
        fontFamily: "monospace",
        maxWidth: "400px",
        zIndex: 9999,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
        Attribution Data
      </div>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {attribution.utm_source && (
          <div>
            <span style={{ color: "#999" }}>utm_source:</span> {attribution.utm_source}
          </div>
        )}
        {attribution.utm_medium && (
          <div>
            <span style={{ color: "#999" }}>utm_medium:</span> {attribution.utm_medium}
          </div>
        )}
        {attribution.utm_campaign && (
          <div>
            <span style={{ color: "#999" }}>utm_campaign:</span> {attribution.utm_campaign}
          </div>
        )}
        {attribution.referrer && (
          <div>
            <span style={{ color: "#999" }}>referrer:</span> {attribution.referrer}
          </div>
        )}
        {attribution.landingPage && (
          <div>
            <span style={{ color: "#999" }}>landing:</span> {attribution.landingPage}
          </div>
        )}
      </div>
    </div>
  );
}

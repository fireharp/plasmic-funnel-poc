import { useEffect } from "react";
import type { AttributionData } from "../context/FunnelContext";

/**
 * Capture attribution data (UTMs, referrer) on first funnel entry.
 * Data is persisted to sessionStorage to survive page reloads.
 * 
 * This hook should be called in FunnelLayout to capture attribution
 * when the user first enters any funnel.
 * 
 * Returns the attribution data that was captured or loaded.
 */
export function useCaptureAttributionOnce(): AttributionData | null {
  useEffect(() => {
    // Check if attribution was already captured
    const stored = sessionStorage.getItem("funnel_attribution");
    if (stored) {
      // Already captured
      return;
    }

    // Capture attribution on first entry
    const params = new URLSearchParams(window.location.search);
    const attribution = {
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      utm_content: params.get("utm_content"),
      utm_term: params.get("utm_term"),
      referrer: document.referrer || undefined,
      landingPage: window.location.pathname,
      timestamp: Date.now(),
    };

    // Store attribution
    sessionStorage.setItem("funnel_attribution", JSON.stringify(attribution));

    // Optional: Log attribution capture for debugging
    if (import.meta.env.DEV || new URLSearchParams(window.location.search).has("debug")) {
      console.log("[Attribution] Captured:", attribution);
    }
  }, []);

  // Return stored attribution
  const stored = sessionStorage.getItem("funnel_attribution");
  return stored ? JSON.parse(stored) : null;
}

/**
 * Get the current attribution data without the full context.
 * Useful for components that need to read attribution but aren't in FunnelProvider.
 */
export function getAttribution() {
  const stored = sessionStorage.getItem("funnel_attribution");
  return stored ? JSON.parse(stored) : null;
}

/**
 * Clear attribution data (useful for testing or logout scenarios)
 */
export function clearAttribution() {
  sessionStorage.removeItem("funnel_attribution");
}

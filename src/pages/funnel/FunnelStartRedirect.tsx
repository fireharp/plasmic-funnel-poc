import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFunnelContext } from "../../context/FunnelContext";

/**
 * FunnelStartRedirect handles the index route (/:funnelSlug)
 * 
 * Redirects to the configured start page based on funnel config.
 * This allows each funnel to define where users should land first.
 */
export function FunnelStartRedirect() {
  const { funnelSlug } = useParams<{ funnelSlug: string }>();
  const { funnel } = useFunnelContext();
  const navigate = useNavigate();

  useEffect(() => {
    // Build the start path based on funnel config
    const startPath = buildStartPath(funnelSlug!, funnel.startPageType, funnel.startIdentifier);
    
    // Redirect to start page, replacing history so back button works correctly
    navigate(startPath, { replace: true });
  }, [funnelSlug, funnel, navigate]);

  return (
    <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
      Redirecting...
    </div>
  );
}

/**
 * Build the start path based on page type and identifier
 */
function buildStartPath(
  funnelSlug: string,
  pageType: string,
  identifier: string
): string {
  switch (pageType) {
    case "step":
      return `/${funnelSlug}/step/${identifier}`;
    case "checkout":
      return `/${funnelSlug}/checkout`;
    case "order":
      return `/${funnelSlug}/order`;
    case "interstitial":
      return `/${funnelSlug}/interstitial/${identifier}`;
    default:
      // Fallback to step 1
      return `/${funnelSlug}/step/1`;
  }
}

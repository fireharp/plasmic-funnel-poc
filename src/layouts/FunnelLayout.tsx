import { Outlet, useParams } from "react-router-dom";
import { DataProvider } from "@plasmicapp/react-web/lib/host";
import { FunnelProvider } from "../context/FunnelContext";
import { useFunnelConfig } from "../hooks/useFunnelConfig";
import { useCaptureAttributionOnce } from "../hooks/useCaptureAttributionOnce";
import { useAssignExperimentsOnce } from "../hooks/useAssignExperimentsOnce";

/**
 * FunnelLayout is the parent route component for all funnel pages.
 * 
 * Responsibilities:
 * - Fetch funnel configuration from Plasmic CMS (cached)
 * - Capture attribution (UTMs, referrer) on first entry
 * - Assign A/B test experiments on first entry
 * - Provide FunnelContext to all child pages
 * - Wrap children with Plasmic DataProvider for dynamic values
 */
export function FunnelLayout() {
  const { funnelSlug } = useParams<{ funnelSlug: string }>();
  const { data: funnel, loading, error } = useFunnelConfig(funnelSlug);

  // Capture attribution and experiments (these hooks return the data)
  const attribution = useCaptureAttributionOnce();
  const experiments = useAssignExperimentsOnce();

  if (loading) {
    return <LoadingScreen />;
  }

  if (error || !funnel) {
    return <NotFoundScreen />;
  }

  return (
    <FunnelProvider funnelSlug={funnelSlug!} funnel={funnel}>
      <DataProvider name="funnel" data={funnel}>
        <Outlet />
      </DataProvider>
    </FunnelProvider>
  );
}

/**
 * Loading screen while funnel config is being fetched
 */
function LoadingScreen() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontSize: "18px",
      color: "#666",
    }}>
      Loading...
    </div>
  );
}

/**
 * Not found screen for invalid funnel slugs
 */
function NotFoundScreen() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      padding: "40px",
      textAlign: "center",
    }}>
      <h1 style={{ fontSize: "48px", fontWeight: "bold", marginBottom: "16px" }}>
        404
      </h1>
      <p style={{ fontSize: "18px", color: "#666", marginBottom: "24px" }}>
        Funnel not found
      </p>
      <a
        href="/"
        style={{
          color: "#0066cc",
          textDecoration: "none",
          fontSize: "16px",
        }}
      >
        ← Back to home
      </a>
    </div>
  );
}

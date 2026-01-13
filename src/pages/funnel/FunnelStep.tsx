import React, { Suspense, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFunnelPage } from "../../hooks/useFunnelPage";
import { useFunnelNavigation, FunnelNavigationProvider } from "../../context/FunnelContext";
import { loadSyncedComponent } from "../../funnel/componentRegistry";

/**
 * FunnelStep handles step pages (/:funnelSlug/step/:stepNum)
 * 
 * Loads the appropriate Plasmic component based on FunnelPages CMS config.
 */
export function FunnelStep() {
  const { funnelSlug, stepNum } = useParams<{ funnelSlug: string; stepNum: string }>();
  const navigate = useNavigate();
  const { data: page, loading, error } = useFunnelPage(funnelSlug, "step", stepNum);

  if (loading) {
    return <LoadingPage />;
  }

  if (error || !page || !page.enabled) {
    return <PageNotFound />;
  }

  return (
    <FunnelNavigationProvider navigate={navigate}>
      <StepPageContent key={stepNum} page={page} />
    </FunnelNavigationProvider>
  );
}

/**
 * Inner component that loads and renders the Plasmic component
 */
function StepPageContent({ page }: { page: any }) {
  const { setCurrentPage } = useFunnelNavigation();

  // Set current page for navigation context
  useEffect(() => {
    setCurrentPage(page);
  }, [page, setCurrentPage]);

  // Create lazy component
  const LazyComponent = React.lazy(async () => {
    const Comp = await loadSyncedComponent(page.componentName);
    if (!Comp) {
      throw new Error(`Component not found: ${page.componentName}`);
    }
    return { default: Comp };
  });

  return (
    <Suspense fallback={<LoadingPage />}>
      <LazyComponent />
    </Suspense>
  );
}

function LoadingPage() {
  return (
    <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
      Loading...
    </div>
  );
}

function PageNotFound() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>
        Page Not Found
      </h2>
      <p style={{ color: "#666" }}>This step doesn't exist or is disabled.</p>
    </div>
  );
}

import React, { Suspense, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFunnelPage } from "../../hooks/useFunnelPage";
import { useFunnelNavigation, FunnelNavigationProvider } from "../../context/FunnelContext";
import { loadSyncedComponent } from "../../funnel/componentRegistry";

/**
 * FunnelResults handles the results route (/:funnelSlug/results)
 * 
 * Shows quiz results and presents the offer.
 */
export function FunnelResults() {
  const { funnelSlug } = useParams<{ funnelSlug: string }>();
  const navigate = useNavigate();
  const { data: page, loading, error } = useFunnelPage(funnelSlug, "results", "results");

  if (loading) {
    return <LoadingPage />;
  }

  if (error || !page || !page.enabled) {
    return <PageNotFound />;
  }

  return (
    <FunnelNavigationProvider navigate={navigate}>
      <ResultsPageContent page={page} />
    </FunnelNavigationProvider>
  );
}

function ResultsPageContent({ page }: { page: any }) {
  const { setCurrentPage } = useFunnelNavigation();

  useEffect(() => {
    setCurrentPage(page);
  }, [page, setCurrentPage]);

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
      <p style={{ color: "#666" }}>Results page is not available.</p>
    </div>
  );
}

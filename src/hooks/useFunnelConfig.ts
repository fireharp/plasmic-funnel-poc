import { useState, useEffect } from "react";
import { FunnelConfig } from "../context/FunnelContext";

/**
 * Hook to fetch funnel configuration from Plasmic CMS.
 * Results are cached to avoid redundant fetches.
 * 
 * @param funnelSlug - The funnel identifier
 * @returns Loading state and funnel data
 */
export function useFunnelConfig(funnelSlug: string | undefined) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<FunnelConfig | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!funnelSlug) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchFunnel() {
      try {
        setLoading(true);
        
        // Check cache first
        const cacheKey = `funnel_config_${funnelSlug}`;
        const cached = sessionStorage.getItem(cacheKey);
        
        if (cached) {
          const parsed = JSON.parse(cached);
          if (!cancelled) {
            setData(parsed);
            setLoading(false);
          }
          return;
        }

        // TODO: Replace with actual Plasmic CMS fetch
        // For now, using a mock implementation
        const funnel = await fetchFunnelFromCMS(funnelSlug);
        
        if (!cancelled) {
          setData(funnel);
          sessionStorage.setItem(cacheKey, JSON.stringify(funnel));
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error("Failed to fetch funnel"));
          setLoading(false);
        }
      }
    }

    fetchFunnel();

    return () => {
      cancelled = true;
    };
  }, [funnelSlug]);

  return { data, loading, error };
}

/**
 * Fetch funnel configuration from Plasmic CMS.
 * This is a placeholder that should be replaced with actual Plasmic CMS integration.
 */
async function fetchFunnelFromCMS(slug: string): Promise<FunnelConfig> {
  // TODO: Implement actual Plasmic CMS fetch using:
  // - Plasmic Data Fetcher API
  // - Or direct CMS API calls
  // 
  // Example using Plasmic CMS:
  // const api = new Api({ projects: [{ id: PROJECT_ID, token: API_TOKEN }] });
  // const data = await api.fetchLoaderData(...);
  // const funnel = data.entryData.find(entry => entry.slug === slug);
  
  // Mock implementation with multiple funnels
  await new Promise(resolve => setTimeout(resolve, 100));
  
  const funnelConfigs: Record<string, { name: string }> = {
    "test-funnel": { name: "Test Funnel" },
    "elias-funnel": { name: "Elias Funnel" },
    "john-funnel": { name: "John Funnel" },
    "luke-funnel": { name: "Luke Funnel" },
  };

  const config = funnelConfigs[slug];
  if (!config) {
    throw new Error(`Funnel not found: ${slug}`);
  }
  
  return {
    slug,
    name: config.name,
    startPageType: "step",
    startIdentifier: "1",
  };
}

import React, { createContext, useContext, useState, ReactNode } from "react";

/**
 * Attribution data captured on funnel entry
 */
export interface AttributionData {
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  referrer?: string;
  landingPage?: string;
  timestamp?: number;
}

/**
 * Funnel configuration from Plasmic CMS
 */
export interface FunnelConfig {
  slug: string;
  name: string;
  startPageType: string;
  startIdentifier: string;
}

/**
 * Page configuration from FunnelPages CMS collection
 */
export interface FunnelPage {
  funnel: string;
  pageType: "step" | "email" | "results" | "checkout" | "order" | "interstitial";
  stepNum?: number;
  slug?: string;
  componentName: string;
  nextPageType?: string;
  nextIdentifier?: string;
  prevPageType?: string;
  prevIdentifier?: string;
  enabled: boolean;
  experimentKey?: string;
  variants?: Array<{
    componentName: string;
    weight: number;
    variantId: string;
  }>;
  // Quiz question config (for step pages)
  questionType?: "single-select" | "multi-select" | "text";
  question?: string;
  options?: string[];
  placeholder?: string;
  required?: boolean;
}

/**
 * Main funnel context value
 */
export interface FunnelContextValue {
  funnelSlug: string;
  funnel: FunnelConfig;
  formData: Record<string, any>;
  setFormData: (key: string, value: any) => void;
  clearFormData: () => void;
  attribution: AttributionData | null;
  setAttribution: (data: AttributionData) => void;
  experiments: Record<string, string>;
  setExperiment: (key: string, variantId: string) => void;
}

/**
 * Navigation-specific context value
 */
export interface FunnelNavigationValue {
  currentPage: FunnelPage | null;
  setCurrentPage: (page: FunnelPage | null) => void;
  goNext: () => void;
  goBack: () => void;
  goTo: (pageType: string, identifier?: string) => void;
}

const FunnelContext = createContext<FunnelContextValue | undefined>(undefined);
const FunnelNavigationContext = createContext<FunnelNavigationValue | undefined>(undefined);

/**
 * Main funnel provider - wraps the entire funnel
 */
export function FunnelProvider({
  children,
  funnelSlug,
  funnel,
}: {
  children: ReactNode;
  funnelSlug: string;
  funnel: FunnelConfig;
}) {
  const [formData, setFormDataState] = useState<Record<string, any>>(() => {
    // Load from sessionStorage on init
    const stored = sessionStorage.getItem(`funnel_${funnelSlug}_data`);
    return stored ? JSON.parse(stored) : {};
  });

  const [attribution, setAttributionState] = useState<AttributionData | null>(() => {
    const stored = sessionStorage.getItem("funnel_attribution");
    return stored ? JSON.parse(stored) : null;
  });

  const [experiments, setExperimentsState] = useState<Record<string, string>>(() => {
    const stored = sessionStorage.getItem("funnel_experiments");
    return stored ? JSON.parse(stored) : {};
  });

  const setFormData = (key: string, value: any) => {
    setFormDataState(prev => {
      const updated = { ...prev, [key]: value };
      sessionStorage.setItem(`funnel_${funnelSlug}_data`, JSON.stringify(updated));
      return updated;
    });
  };

  const clearFormData = () => {
    setFormDataState({});
    sessionStorage.removeItem(`funnel_${funnelSlug}_data`);
  };

  const setAttribution = (data: AttributionData) => {
    setAttributionState(data);
    sessionStorage.setItem("funnel_attribution", JSON.stringify(data));
  };

  const setExperiment = (key: string, variantId: string) => {
    setExperimentsState(prev => {
      const updated = { ...prev, [key]: variantId };
      sessionStorage.setItem("funnel_experiments", JSON.stringify(updated));
      return updated;
    });
  };

  const value: FunnelContextValue = {
    funnelSlug,
    funnel,
    formData,
    setFormData,
    clearFormData,
    attribution,
    setAttribution,
    experiments,
    setExperiment,
  };

  return <FunnelContext.Provider value={value}>{children}</FunnelContext.Provider>;
}

/**
 * Navigation provider - wraps individual pages
 */
export function FunnelNavigationProvider({
  children,
  navigate,
}: {
  children: ReactNode;
  navigate: (path: string) => void;
}) {
  const [currentPage, setCurrentPage] = useState<FunnelPage | null>(null);
  const { funnelSlug } = useFunnelContext();

  const goNext = () => {
    if (!currentPage?.nextPageType) return;
    
    const path = buildPath(funnelSlug, currentPage.nextPageType, currentPage.nextIdentifier);
    navigate(path);
  };

  const goBack = () => {
    if (!currentPage?.prevPageType) return;
    
    const path = buildPath(funnelSlug, currentPage.prevPageType, currentPage.prevIdentifier);
    navigate(path);
  };

  const goTo = (pageType: string, identifier?: string) => {
    const path = buildPath(funnelSlug, pageType, identifier);
    navigate(path);
  };

  const value: FunnelNavigationValue = {
    currentPage,
    setCurrentPage,
    goNext,
    goBack,
    goTo,
  };

  return (
    <FunnelNavigationContext.Provider value={value}>
      {children}
    </FunnelNavigationContext.Provider>
  );
}

/**
 * Hook to access funnel context
 */
export function useFunnelContext(): FunnelContextValue {
  const context = useContext(FunnelContext);
  if (!context) {
    throw new Error("useFunnelContext must be used within FunnelProvider");
  }
  return context;
}

/**
 * Hook to access navigation context
 */
export function useFunnelNavigation(): FunnelNavigationValue {
  const context = useContext(FunnelNavigationContext);
  if (!context) {
    throw new Error("useFunnelNavigation must be used within FunnelNavigationProvider");
  }
  return context;
}

/**
 * Helper to build funnel paths
 */
function buildPath(funnelSlug: string, pageType: string, identifier?: string): string {
  switch (pageType) {
    case "step":
      return `/${funnelSlug}/step/${identifier}`;
    case "email":
      return `/${funnelSlug}/email`;
    case "results":
      return `/${funnelSlug}/results`;
    case "checkout":
      return `/${funnelSlug}/checkout`;
    case "order":
      return `/${funnelSlug}/order`;
    case "interstitial":
      return `/${funnelSlug}/interstitial/${identifier}`;
    default:
      return `/${funnelSlug}`;
  }
}

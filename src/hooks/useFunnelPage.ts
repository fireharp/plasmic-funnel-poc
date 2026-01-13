import { useState, useEffect } from "react";
import { FunnelPage } from "../context/FunnelContext";

/**
 * Hook to fetch a specific funnel page configuration from Plasmic CMS.
 * 
 * @param funnelSlug - The funnel identifier
 * @param pageType - The page type (step, checkout, order, interstitial)
 * @param identifier - The page identifier (step number or slug)
 * @returns Loading state and page data
 */
export function useFunnelPage(
  funnelSlug: string | undefined,
  pageType: string,
  identifier: string | undefined
) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<FunnelPage | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!funnelSlug || !identifier) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchPage() {
      try {
        setLoading(true);
        
        // Check cache first (add version to invalidate old cache)
        const cacheKey = `funnel_page_v2_${funnelSlug}_${pageType}_${identifier}`;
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
        const page = await fetchPageFromCMS(funnelSlug, pageType, identifier);
        
        if (!cancelled) {
          setData(page);
          sessionStorage.setItem(cacheKey, JSON.stringify(page));
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error("Failed to fetch page"));
          setLoading(false);
        }
      }
    }

    fetchPage();

    return () => {
      cancelled = true;
    };
  }, [funnelSlug, pageType, identifier]);

  return { data, loading, error };
}

/**
 * Fetch page configuration from Plasmic CMS.
 * This is a placeholder that should be replaced with actual Plasmic CMS integration.
 */
async function fetchPageFromCMS(
  funnelSlug: string,
  pageType: string,
  identifier: string
): Promise<FunnelPage> {
  // TODO: Implement actual Plasmic CMS fetch
  // Query FunnelPages collection where:
  // - funnel.slug === funnelSlug
  // - pageType === pageType
  // - stepNum === identifier (for steps) OR slug === identifier (for interstitials)
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // Generate component name using naming convention as fallback
  const componentName = generateComponentName(funnelSlug, pageType, identifier);
  
  // Return mock page config with question data for steps
  const config: any = {
    funnel: funnelSlug,
    pageType: pageType as any,
    stepNum: pageType === "step" ? parseInt(identifier) : undefined,
    slug: pageType === "interstitial" ? identifier : undefined,
    componentName,
    nextPageType: getNextPageType(pageType, identifier),
    nextIdentifier: getNextIdentifier(pageType, identifier),
    prevPageType: getPrevPageType(pageType, identifier),
    prevIdentifier: getPrevIdentifier(pageType, identifier),
    enabled: true,
  };

  // Add question config for quiz steps based on funnel
  if (pageType === "step") {
    const stepNum = parseInt(identifier);
    const questions = getQuestionsForFunnel(funnelSlug, stepNum);
    Object.assign(config, questions);
  }

  return config;
}

/**
 * Generate component name using naming convention.
 * This serves as a fallback when CMS doesn't provide explicit componentName.
 */
function generateComponentName(
  funnelSlug: string,
  pageType: string,
  identifier: string
): string {
  // For testing, all funnels share the same TestFunnel_* components
  // In production, each funnel would have its own components from Plasmic
  // Convert slug to PascalCase for actual funnel-specific components
  const pascalSlug = funnelSlug
    .split("-")
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  
  // For now, use TestFunnel_ prefix for all test funnels
  // In production, use actual funnel slug: ${pascalSlug}_...
  const prefix = "TestFunnel";
  
  switch (pageType) {
    case "step":
      // All steps use the same QuizStep component
      return `${prefix}_QuizStep`;
    case "email":
      return `${prefix}_EmailCapture`;
    case "results":
      return `${prefix}_Results`;
    case "checkout":
      return `${prefix}_Checkout`;
    case "order":
      return `${prefix}_Order`;
    case "interstitial":
      const pascalIdentifier = identifier
        .split("-")
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join("");
      return `${prefix}_Interstitial_${pascalIdentifier}`;
    default:
      return `${prefix}_${pageType}`;
  }
}

/**
 * Mock navigation logic for complete funnel flow:
 * step 1 → step 2 → email → results → checkout → order
 */
function getNextPageType(pageType: string, identifier: string): string | undefined {
  if (pageType === "step") {
    const stepNum = parseInt(identifier);
    if (stepNum === 1) return "step";
    if (stepNum === 2) return "email";
  }
  if (pageType === "email") return "results";
  if (pageType === "results") return "checkout";
  if (pageType === "checkout") return "order";
  return undefined;
}

function getNextIdentifier(pageType: string, identifier: string): string | undefined {
  if (pageType === "step") {
    const stepNum = parseInt(identifier);
    if (stepNum === 1) return "2";
  }
  // email, results, checkout, order don't need identifiers
  return undefined;
}

function getPrevPageType(pageType: string, identifier: string): string | undefined {
  if (pageType === "step") {
    const stepNum = parseInt(identifier);
    if (stepNum === 2) return "step";
    // step 1 has no prev
  }
  if (pageType === "email") return "step";
  if (pageType === "results") return "email";
  if (pageType === "checkout") return "results";
  if (pageType === "order") return "checkout";
  return undefined;
}

function getPrevIdentifier(pageType: string, identifier: string): string | undefined {
  if (pageType === "step") {
    const stepNum = parseInt(identifier);
    if (stepNum === 2) return "1";
  }
  if (pageType === "email") return "2"; // Go back to step 2
  // results, checkout, order go back to pages without identifiers
  return undefined;
}

/**
 * Get question configuration for a specific funnel and step
 */
function getQuestionsForFunnel(funnelSlug: string, stepNum: number) {
  const questions: Record<string, Record<number, any>> = {
    "test-funnel": {
      1: {
        questionType: "single-select",
        question: "What is your main goal?",
        options: ["Lose weight", "Build muscle", "Stay healthy", "Improve endurance"],
        required: true,
      },
      2: {
        questionType: "multi-select",
        question: "What activities do you enjoy?",
        options: ["Running", "Weightlifting", "Yoga", "Swimming", "Cycling"],
        required: false,
      },
    },
    "elias-funnel": {
      1: {
        questionType: "single-select",
        question: "What's your current fitness level?",
        options: ["Beginner", "Intermediate", "Advanced", "Professional"],
        required: true,
      },
      2: {
        questionType: "multi-select",
        question: "Which muscle groups do you want to focus on?",
        options: ["Chest", "Back", "Legs", "Arms", "Core", "Shoulders"],
        required: false,
      },
    },
    "john-funnel": {
      1: {
        questionType: "single-select",
        question: "What's your primary dietary goal?",
        options: ["Weight loss", "Muscle gain", "Maintenance", "Athletic performance"],
        required: true,
      },
      2: {
        questionType: "multi-select",
        question: "Which dietary restrictions do you have?",
        options: ["Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "None"],
        required: false,
      },
    },
    "luke-funnel": {
      1: {
        questionType: "single-select",
        question: "What aspect of wellness matters most to you?",
        options: ["Stress management", "Better sleep", "Mental clarity", "Energy levels"],
        required: true,
      },
      2: {
        questionType: "multi-select",
        question: "Which practices interest you?",
        options: ["Meditation", "Yoga", "Breathing exercises", "Journaling", "Mindfulness"],
        required: false,
      },
    },
  };

  return questions[funnelSlug]?.[stepNum] || {
    questionType: "single-select",
    question: "Question not configured for this funnel",
    options: ["Option 1", "Option 2"],
    required: true,
  };
}

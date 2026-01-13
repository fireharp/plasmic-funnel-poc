import { useEffect } from "react";

/**
 * Assign A/B test experiments on first funnel entry.
 * Assignments are persisted to sessionStorage for consistency across pages.
 * 
 * This hook should be called in FunnelLayout to assign experiments
 * when the user first enters any funnel.
 * 
 * Returns the experiments object.
 */
export function useAssignExperimentsOnce(): Record<string, string> {
  useEffect(() => {
    // Check if experiments were already assigned
    const stored = sessionStorage.getItem("funnel_experiments");
    if (stored) {
      // Already assigned
      return;
    }

    // TODO: Fetch active experiments from CMS or config
    // For now, using a mock implementation
    const activeExperiments = getActiveExperiments();

    const experiments: Record<string, string> = {};
    
    // Assign each experiment
    activeExperiments.forEach(experiment => {
      const variantId = assignVariant(experiment.variants);
      experiments[experiment.key] = variantId;

      // Optional: Log experiment assignment for debugging
      if (import.meta.env.DEV || new URLSearchParams(window.location.search).has("debug")) {
        console.log(`[Experiment] ${experiment.key} → ${variantId}`);
      }
    });

    // Store all experiments
    sessionStorage.setItem("funnel_experiments", JSON.stringify(experiments));
  }, []);

  // Return stored experiments
  const stored = sessionStorage.getItem("funnel_experiments");
  return stored ? JSON.parse(stored) : {};
}

/**
 * Get active experiments configuration.
 * This should be replaced with actual CMS fetch or config.
 */
function getActiveExperiments(): Array<{
  key: string;
  variants: Array<{ id: string; weight: number }>;
}> {
  // TODO: Fetch from Plasmic CMS or environment config
  // For now, return empty array (no active experiments)
  return [];
  
  // Example experiment structure:
  // return [
  //   {
  //     key: "checkout_layout",
  //     variants: [
  //       { id: "control", weight: 0.5 },
  //       { id: "variant_a", weight: 0.5 },
  //     ],
  //   },
  // ];
}

/**
 * Assign a variant based on weighted random selection.
 * 
 * @param variants - Array of variants with weights (should sum to 1.0)
 * @returns Selected variant ID
 */
function assignVariant(
  variants: Array<{ id: string; weight: number }>
): string {
  const random = Math.random();
  let cumulative = 0;

  for (const variant of variants) {
    cumulative += variant.weight;
    if (random <= cumulative) {
      return variant.id;
    }
  }

  // Fallback to first variant if weights don't sum to 1.0
  return variants[0]?.id || "control";
}

/**
 * Get the assigned variant for a specific experiment.
 * Useful for components that need to check experiment assignment.
 */
export function getExperimentVariant(experimentKey: string): string | null {
  const stored = sessionStorage.getItem("funnel_experiments");
  if (!stored) return null;

  const experiments = JSON.parse(stored);
  return experiments[experimentKey] || null;
}

/**
 * Clear all experiment assignments (useful for testing)
 */
export function clearExperiments() {
  sessionStorage.removeItem("funnel_experiments");
}

/**
 * Plasmic code component registrations for CODEGEN mode.
 * 
 * For codegen, components are registered via the Plasmic CLI and plasmic.json.
 * This file simply imports and exports the components for use in your app.
 * 
 * To register these components in Plasmic Studio:
 * 1. Add them to plasmic.json under codeComponents
 * 2. Run `plasmic sync` to update the configuration
 * 3. Components will appear in Plasmic Studio's component panel
 * 
 * Example plasmic.json entry:
 * {
 *   "codeComponents": [
 *     {
 *       "name": "FunnelNavigation",
 *       "displayName": "Funnel Navigation",
 *       "componentImportPath": "./code-components/FunnelNavigation"
 *     }
 *   ]
 * }
 */

import { FunnelNavigation } from "../components/code-components/FunnelNavigation";
import { FunnelProgress } from "../components/code-components/FunnelProgress";
import { FunnelFormField } from "../components/code-components/FunnelFormField";
import { FunnelGuard } from "../components/code-components/FunnelGuard";
import { AttributionDebug } from "../components/code-components/AttributionDebug";
import { ExperimentDebug } from "../components/code-components/ExperimentDebug";

/**
 * Export all funnel code components.
 * These are available for use in the app and can be registered in Plasmic Studio.
 */
export const FunnelComponents = {
  FunnelNavigation,
  FunnelProgress,
  FunnelFormField,
  FunnelGuard,
  AttributionDebug,
  ExperimentDebug,
};

/**
 * Component metadata for Plasmic registration.
 * This can be used to generate plasmic.json entries or for documentation.
 */
export const COMPONENT_METADATA = {
  FunnelNavigation: {
    name: "FunnelNavigation",
    displayName: "Funnel Navigation",
    description: "Navigation controls for funnel pages (Next/Back buttons)",
    importPath: "./code-components/FunnelNavigation",
    props: {
      showBack: { type: "boolean", defaultValue: true },
      showNext: { type: "boolean", defaultValue: true },
      backLabel: { type: "string", defaultValue: "← Back" },
      nextLabel: { type: "string", defaultValue: "Next →" },
      backDisabled: { type: "boolean", defaultValue: false },
      nextDisabled: { type: "boolean", defaultValue: false },
    },
  },
  FunnelProgress: {
    name: "FunnelProgress",
    displayName: "Funnel Progress",
    description: "Progress bar showing current step in funnel",
    importPath: "./code-components/FunnelProgress",
    props: {
      showStepNumbers: { type: "boolean", defaultValue: true },
    },
  },
  FunnelFormField: {
    name: "FunnelFormField",
    displayName: "Funnel Form Field",
    description: "Form input that automatically saves to funnel context",
    importPath: "./code-components/FunnelFormField",
    props: {
      fieldKey: { type: "string", required: true },
      label: { type: "string" },
      placeholder: { type: "string" },
      type: { type: "string", defaultValue: "text" },
      required: { type: "boolean", defaultValue: false },
    },
  },
  FunnelGuard: {
    name: "FunnelGuard",
    displayName: "Funnel Guard",
    description: "Conditionally render children based on form data",
    importPath: "./code-components/FunnelGuard",
    props: {
      requiredFields: { type: "array" },
    },
  },
  AttributionDebug: {
    name: "AttributionDebug",
    displayName: "Attribution Debug",
    description: "Shows attribution data when ?debug=1 is in URL",
    importPath: "./code-components/AttributionDebug",
  },
  ExperimentDebug: {
    name: "ExperimentDebug",
    displayName: "Experiment Debug",
    description: "Shows A/B experiment assignments when ?debug=1 is in URL",
    importPath: "./code-components/ExperimentDebug",
  },
};

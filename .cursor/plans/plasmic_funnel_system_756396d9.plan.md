---
name: Plasmic Funnel System
overview: Set up a dynamic funnel routing system where each funnel has unique Plasmic-designed pages, with configuration stored in Plasmic CMS. Routes follow the pattern `/:funnelSlug/step-N`, `/:funnelSlug/checkout`, etc.
todos:
  - id: context
    content: Create FunnelContext provider with state management for form data, navigation
    status: pending
  - id: routes
    content: Update App.tsx with dynamic funnel routes
    status: completed
  - id: step-handler
    content: Create FunnelStep page handler with dynamic Plasmic component loading
    status: pending
  - id: checkout-handler
    content: Create FunnelCheckout page handler
    status: pending
  - id: order-handler
    content: Create FunnelOrder page handler
    status: pending
  - id: interstitial-handler
    content: Create FunnelInterstitial page handler
    status: pending
  - id: code-components
    content: "Create code components: FunnelNavigation, FunnelProgress, FunnelFormField"
    status: completed
  - id: plasmic-init
    content: Set up plasmic-init.ts to register code components
    status: completed
  - id: loader-util
    content: Create loadPlasmicComponent utility for dynamic imports
    status: pending
  - id: cms-setup
    content: Document Plasmic CMS collection schema for Funnels
    status: pending
---

# Plasmic Funnel System

## Architecture Overview

```mermaid
flowchart TB
    subgraph routing [React Router]
        R1["/:funnelSlug/step-:stepNum"]
        R2["/:funnelSlug/checkout"]
        R3["/:funnelSlug/order"]
        R4["/:funnelSlug/interstitial-:slug"]
    end

    subgraph pages [Page Handlers]
        FunnelStep
        FunnelCheckout
        FunnelOrder
        FunnelInterstitial
    end

    subgraph plasmic [Plasmic Components]
        P1["MyFunnel1_Step1"]
        P2["MyFunnel1_Checkout"]
        P3["AnotherFunnel_Step1"]
        P4["..."]
    end

    subgraph cms [Plasmic CMS]
        Funnels["Funnels Collection"]
    end

    R1 --> FunnelStep
    R2 --> FunnelCheckout
    R3 --> FunnelOrder
    R4 --> FunnelInterstitial

    FunnelStep --> |"dynamic import"| plasmic
    FunnelCheckout --> |"dynamic import"| plasmic

    pages --> |"fetch config"| cms
```

## 1. Route Structure

Update [src/App.tsx](src/App.tsx) with dynamic routes:

```tsx
<Routes>
  <Route path="/" element={<Homepage />} />
  <Route path="/:funnelSlug">
    <Route path="step-:stepNum" element={<FunnelStep />} />
    <Route path="checkout" element={<FunnelCheckout />} />
    <Route path="order" element={<FunnelOrder />} />
    <Route
      path="interstitial-:interstitialSlug"
      element={<FunnelInterstitial />}
    />
  </Route>
</Routes>
```

## 2. Plasmic CMS Setup

Create a **Funnels** collection in Plasmic CMS with fields:

- `slug` (text) - URL identifier (e.g., "my-funnel-1")
- `name` (text) - Display name
- `stepsCount` (number) - Total steps in funnel
- `interstitials` (list of text) - Available interstitial slugs
- `hasCheckout` (boolean)
- `hasOrder` (boolean)

## 3. Plasmic Component Naming Convention

In Plasmic Studio, create components following this pattern:

- `{FunnelSlug}_Step{N}` → e.g., `MyFunnel1_Step1`, `MyFunnel1_Step2`
- `{FunnelSlug}_Checkout`
- `{FunnelSlug}_Order`
- `{FunnelSlug}_Interstitial_{Slug}` → e.g., `MyFunnel1_Interstitial_Upsell`

## 4. Page Handler Components

Create page handler components in `src/pages/funnel/`:

**FunnelStep.tsx** - Handles step pages:

- Gets `funnelSlug` and `stepNum` from URL params
- Fetches funnel config from Plasmic CMS
- Dynamically imports `components/{FunnelSlug}_Step{N}`
- Provides step navigation logic (next/back)
- Tracks progress via `FunnelContext`

**FunnelCheckout.tsx** - Handles checkout:

- Gets `funnelSlug` from URL params
- Dynamically imports `components/{FunnelSlug}_Checkout`
- Provides checkout-specific logic (cart, payment)

**FunnelOrder.tsx** and **FunnelInterstitial.tsx** - Similar pattern

## 5. Funnel Context Provider

Create `src/context/FunnelContext.tsx`:

```tsx
interface FunnelContextValue {
  funnelSlug: string;
  currentStep: number;
  totalSteps: number;
  formData: Record<string, any>;
  setFormData: (key: string, value: any) => void;
  goToStep: (step: number) => void;
  goNext: () => void;
  goBack: () => void;
}
```

## 6. Code Components for Plasmic

Register code components that designers can use in Plasmic Studio:

- **FunnelNavigation** - Back/Next buttons with automatic routing
- **FunnelProgress** - Progress bar showing current step
- **FunnelFormField** - Input that auto-saves to FunnelContext
- **FunnelDataDisplay** - Shows collected form data

These go in `components/code-components/` and get registered in `plasmic-init.ts`.

## 7. Dynamic Component Loading

Create a utility in `src/utils/loadPlasmicComponent.ts`:

```tsx
export async function loadFunnelComponent(
  funnelSlug: string,
  pageType: "Step" | "Checkout" | "Order" | "Interstitial",
  identifier?: string | number
): Promise<React.ComponentType | null> {
  const componentName = buildComponentName(funnelSlug, pageType, identifier);
  try {
    const module = await import(`../components/${componentName}`);
    return module.default;
  } catch {
    return null; // Component doesn't exist
  }
}
```

## File Structuresrc/

├── App.tsx # Updated routes
├── context/
│ └── FunnelContext.tsx # Shared funnel state
├── pages/
│ └── funnel/
│ ├── FunnelStep.tsx
│ ├── FunnelCheckout.tsx
│ ├── FunnelOrder.tsx
│ └── FunnelInterstitial.tsx
├── utils/
│ └── loadPlasmicComponent.ts
└── plasmic-init.ts # Register code components

components/
├── code-components/
│ ├── FunnelNavigation.tsx
│ ├── FunnelProgress.tsx
│ └── FunnelFormField.tsx
├── MyFunnel1_Step1.tsx # Generated by Plasmic
├── MyFunnel1_Step2.tsx
├── MyFunnel1_Checkout.tsx
└── ...

## Creating a New Funnel (Designer Workflow)

1. Add entry in Plasmic CMS "Funnels" collection with slug, steps count
2. In Plasmic Studio, create components: `{Slug}_Step1`, `{Slug}_Step2`, etc.
3. Use code components (FunnelNavigation, FunnelProgress) for consistent behavior
4. Run `plasmic sync` to pull components to codebase
5. Funnel is live at `/{slug}/step-1`

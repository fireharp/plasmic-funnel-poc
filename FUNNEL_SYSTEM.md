# Plasmic Funnel System Documentation

## Overview

This project implements a dynamic, CMS-driven funnel system using **Plasmic codegen** and **React Router v6**. Funnels are configured in Plasmic CMS, and each funnel can have unique designs while sharing common logic and navigation patterns.

## Architecture

### Route Structure

```
/:funnelSlug                    → FunnelLayout (parent)
  /                             → FunnelStartRedirect (redirects to start page)
  /step/:stepNum                → FunnelStep
  /checkout                     → FunnelCheckout
  /order                        → FunnelOrder
  /interstitial/:slug           → FunnelInterstitial
  /*                            → FunnelNotFound
```

### Key Components

1. **FunnelLayout** (`src/layouts/FunnelLayout.tsx`)
   - Parent route component
   - Fetches funnel config from CMS
   - Captures attribution (UTMs, referrer)
   - Assigns A/B experiments
   - Provides FunnelContext to children

2. **Page Handlers** (`src/pages/funnel/`)
   - FunnelStep, FunnelCheckout, FunnelOrder, FunnelInterstitial
   - Load Plasmic components dynamically based on CMS config
   - Provide navigation context

3. **Component Registry** (`src/funnel/componentRegistry.ts`)
   - Uses Vite's `import.meta.glob` for reliable dynamic imports
   - Enables code-splitting per component

4. **Code Components** (`components/code-components/`)
   - FunnelNavigation - Back/Next buttons
   - FunnelProgress - Progress indicator
   - FunnelFormField - Form inputs that auto-save
   - FunnelGuard - Conditional rendering
   - AttributionDebug - Debug attribution data
   - ExperimentDebug - Debug A/B assignments

## Creating a New Funnel

### Step 1: Design in Plasmic Studio

Create components following the naming convention:
```
{FunnelSlug}_Step1.tsx
{FunnelSlug}_Step2.tsx
{FunnelSlug}_Checkout.tsx
{FunnelSlug}_Order.tsx
{FunnelSlug}_Interstitial_{Slug}.tsx
```

Example:
- `MyFunnel1_Step1`
- `MyFunnel1_Step2`
- `MyFunnel1_Checkout`

### Step 2: Configure in Plasmic CMS

#### Funnels Collection

| Field | Type | Example |
|-------|------|---------|
| slug | text | "my-funnel-1" |
| name | text | "My First Funnel" |
| startPageType | enum | "step" |
| startIdentifier | text | "1" |

#### FunnelPages Collection

| Field | Type | Example |
|-------|------|---------|
| funnel | ref | → Funnels.my-funnel-1 |
| pageType | enum | "step" |
| stepNum | number | 1 |
| componentName | text | "MyFunnel1_Step1" |
| nextPageType | enum | "step" |
| nextIdentifier | text | "2" |
| prevPageType | enum | null |
| prevIdentifier | text | null |
| enabled | boolean | true |

### Step 3: Sync Components

```bash
plasmic sync
```

This pulls your Plasmic components into the codebase.

### Step 4: Test

Navigate to `http://localhost:5173/my-funnel-1`

The funnel will:
1. Redirect to the start page (step 1)
2. Capture attribution data (UTMs, referrer)
3. Load the appropriate Plasmic component
4. Provide navigation controls

## Using Code Components in Plasmic

### FunnelNavigation

Automatically wires up Next/Back buttons based on FunnelPages config.

```tsx
<FunnelNavigation 
  showBack={true}
  showNext={true}
  backLabel="← Previous"
  nextLabel="Continue →"
/>
```

### FunnelProgress

Shows current step and progress bar.

```tsx
<FunnelProgress showStepNumbers={true} />
```

### FunnelFormField

Form input that auto-saves to funnel context.

```tsx
<FunnelFormField 
  fieldKey="email"
  label="Email Address"
  type="email"
  required={true}
/>
```

### FunnelGuard

Conditionally show content based on form data.

```tsx
<FunnelGuard requiredFields={["email", "name"]}>
  <div>This shows only when email and name are filled</div>
</FunnelGuard>
```

## Attribution Tracking

Attribution data is automatically captured on funnel entry:
- UTM parameters (source, medium, campaign, content, term)
- Referrer URL
- Landing page
- Timestamp

Access in context:
```tsx
const { attribution } = useFunnelContext();
console.log(attribution.utm_source);
```

Debug with `?debug=1` in URL to see AttributionDebug panel.

## A/B Testing

### Configuring Experiments

In FunnelPages CMS:
```json
{
  "experimentKey": "checkout_layout",
  "variants": [
    { "componentName": "MyFunnel1_Checkout", "weight": 0.5, "variantId": "control" },
    { "componentName": "MyFunnel1_CheckoutV2", "weight": 0.5, "variantId": "variant_a" }
  ]
}
```

Experiments are assigned once per session and persisted.

### Using in Code

```tsx
const { experiments } = useFunnelContext();
const variant = experiments["checkout_layout"]; // "control" or "variant_a"
```

## Form Data Persistence

All data entered in FunnelFormField components is:
1. Stored in FunnelContext
2. Persisted to sessionStorage
3. Available across all pages in the funnel

```tsx
const { formData, setFormData } = useFunnelContext();
console.log(formData.email);
setFormData("phone", "555-1234");
```

## CMS Integration

Currently using mock implementations in:
- `src/hooks/useFunnelConfig.ts`
- `src/hooks/useFunnelPage.ts`

To connect to Plasmic CMS:

```typescript
// Install Plasmic data fetcher if not already installed
// pnpm add @plasmicapp/loader-fetcher

import { Api } from '@plasmicapp/loader-fetcher';

const api = new Api({
  projects: [{
    id: 'PROJECT_ID',
    token: 'API_TOKEN'
  }]
});

const data = await api.fetchLoaderData(['PROJECT_ID'], {
  platform: 'react',
  preview: true
});

// Query Funnels and FunnelPages collections
const funnel = data.entryData.find(e => e.slug === funnelSlug);
```

## File Structure

```
src/
├── App.tsx                           # Routes
├── main.tsx                          # Entry point
├── plasmic-init.ts                   # Code component exports
├── layouts/
│   └── FunnelLayout.tsx              # Parent layout
├── pages/funnel/
│   ├── FunnelStep.tsx
│   ├── FunnelCheckout.tsx
│   ├── FunnelOrder.tsx
│   ├── FunnelInterstitial.tsx
│   ├── FunnelStartRedirect.tsx
│   └── FunnelNotFound.tsx
├── context/
│   └── FunnelContext.tsx             # State management
├── hooks/
│   ├── useFunnelConfig.ts            # Fetch funnel config
│   ├── useFunnelPage.ts              # Fetch page config
│   ├── useCaptureAttributionOnce.ts  # Attribution tracking
│   └── useAssignExperimentsOnce.ts   # A/B testing
└── funnel/
    └── componentRegistry.ts          # Dynamic imports

components/
├── code-components/                  # Plasmic code components
│   ├── FunnelNavigation.tsx
│   ├── FunnelProgress.tsx
│   ├── FunnelFormField.tsx
│   ├── FunnelGuard.tsx
│   ├── AttributionDebug.tsx
│   └── ExperimentDebug.tsx
├── MyFunnel1_Step1.tsx               # Synced from Plasmic
├── MyFunnel1_Step2.tsx
└── plasmic/                          # Generated files
```

## Workflows

### Change Funnel Flow

Edit FunnelPages in CMS (no code changes needed):
- Reorder steps
- Add/remove pages
- Change navigation logic
- Enable/disable pages

### Add New Design

1. Create component in Plasmic Studio
2. Add FunnelPages entry with new componentName
3. Run `plasmic sync`

### A/B Test a Page

1. Create variant component in Plasmic
2. Add `experimentKey` and `variants` to FunnelPages
3. Run `plasmic sync`
4. System automatically assigns variants

### Attribution Analysis

All attribution data is stored in sessionStorage and can be:
- Sent with form submissions
- Posted to analytics
- Logged to backend

## Debugging

Add `?debug=1` to any funnel URL to see:
- AttributionDebug panel (bottom right)
- ExperimentDebug panel (bottom left)

## Next Steps

1. **Connect to Plasmic CMS**: Replace mock implementations in hooks
2. **Add Analytics**: Send attribution/conversion events
3. **Backend Integration**: Post form data to API
4. **Error Handling**: Add error boundaries
5. **Testing**: Add unit/integration tests

## Resources

- [Plasmic Codegen Docs](https://docs.plasmic.app/learn/codegen-guide/)
- [React Router v6 Docs](https://reactrouter.com/)
- [Vite import.meta.glob](https://vitejs.dev/guide/features.html#glob-import)

---
name: Plasmic Funnel System v2
overview: Dynamic funnel routing with RRv6 + Plasmic codegen. FunnelPages CMS collection drives rendering and navigation. Registry-based component loading via Vite glob. Attribution and experiment assignment in FunnelLayout.
todos:
  - id: component-registry
    content: Create componentRegistry.ts with Vite import.meta.glob for reliable dynamic loading
    status: pending
  - id: funnel-layout
    content: Create FunnelLayout with DataProvider from @plasmicapp/react-web/lib/host, attribution, experiments
    status: pending
  - id: funnel-context
    content: Create FunnelContext with formData, attribution, experiments state
    status: pending
  - id: cms-hooks
    content: Create useFunnelConfig and useFunnelPage hooks to fetch from Plasmic CMS
    status: pending
  - id: attribution-hook
    content: Create useCaptureAttributionOnce for UTM/referrer capture
    status: pending
  - id: experiment-hook
    content: Create useAssignExperimentsOnce for A/B assignment
    status: pending
  - id: page-handlers
    content: Create FunnelStep, FunnelCheckout, FunnelOrder, FunnelInterstitial handlers using registry
    status: pending
  - id: start-redirect
    content: Create FunnelStartRedirect to redirect index to configured start page
    status: pending
  - id: routes
    content: Update App.tsx with nested routes including index and catch-all
    status: pending
  - id: code-components
    content: Create FunnelNavigation, FunnelProgress, FunnelFormField, FunnelGuard code components
    status: pending
  - id: plasmic-init
    content: Set up plasmic-init.ts with code component registrations
    status: pending
---

# Plasmic Funnel System (Codegen, Workflow-Ready)

## Architecture

```mermaid
flowchart TB
    subgraph router [React Router v6]
        R0["/:funnelSlug"]
        R1["index → FunnelStartRedirect"]
        R2["step/:stepNum"]
        R3["checkout"]
        R4["order"]
        R5["interstitial/:slug"]
        R6["* → NotFound"]
    end

    subgraph layout [FunnelLayout]
        CMS["useFunnelConfig"]
        ATTR["useCaptureAttributionOnce"]
        EXP["useAssignExperimentsOnce"]
        CTX["FunnelProvider"]
        DP["DataProvider"]
        OUT["Outlet"]
    end

    subgraph handlers [Page Handlers]
        FunnelStep
        FunnelCheckout
        FunnelOrder
        FunnelInterstitial
    end

    subgraph registry [Component Registry]
        GLOB["import.meta.glob"]
        LOAD["loadSyncedComponent"]
    end

    subgraph cms [Plasmic CMS]
        Funnels
        FunnelPages
    end

    R0 --> layout
    layout --> handlers
    handlers --> |"page.componentName"| registry
    registry --> |"React.lazy"| codegen

    subgraph codegen [Synced Components]
        C1["MyFunnel1_Step1"]
        C2["MyFunnel1_Checkout"]
    end

    Funnels --> CMS
    FunnelPages --> handlers
```

## Route Structure

[src/App.tsx](src/App.tsx):

```tsx
<Routes>
  <Route path="/" element={<Homepage />} />

  <Route path="/:funnelSlug" element={<FunnelLayout />}>
    <Route index element={<FunnelStartRedirect />} />
    <Route path="step/:stepNum" element={<FunnelStep />} />
    <Route path="checkout" element={<FunnelCheckout />} />
    <Route path="order" element={<FunnelOrder />} />
    <Route path="interstitial/:slug" element={<FunnelInterstitial />} />
    <Route path="*" element={<FunnelNotFound />} />
  </Route>
</Routes>
```

- **Index route**: redirects to configured start page (step 1, landing, etc.)
- **Catch-all**: funnel-scoped 404

## 1. FunnelLayout

[src/layouts/FunnelLayout.tsx](src/layouts/FunnelLayout.tsx):

```tsx
import { DataProvider } from "@plasmicapp/react-web/lib/host";
import { Outlet, useParams } from "react-router-dom";

export function FunnelLayout() {
  const { funnelSlug } = useParams();
  const funnel = useFunnelConfig(funnelSlug);

  useCaptureAttributionOnce(); // UTMs, referrer -> context + storage
  useAssignExperimentsOnce(); // experiment assignments -> context + storage

  if (funnel.loading) return <Loading />;
  if (!funnel.data) return <NotFound />;

  return (
    <FunnelProvider value={{ funnel: funnel.data, funnelSlug: funnelSlug! }}>
      <DataProvider name="funnel" data={funnel.data}>
        <Outlet />
      </DataProvider>
    </FunnelProvider>
  );
}
```

**Responsibilities:**

- Fetch funnel config from CMS (cached)
- Capture attribution (UTMs, referrer) on first entry
- Assign experiments on first entry
- Provide FunnelContext to children
- Wrap with DataProvider for Plasmic dynamic values

## 2. Component Registry (Vite Glob)

[src/funnel/componentRegistry.ts](src/funnel/componentRegistry.ts):

```ts
// Glob all wrapper components at build time
const modules = import.meta.glob("../../components/*.tsx");

export async function loadSyncedComponent(
  componentName: string
): Promise<React.ComponentType<any> | null> {
  const key = `../../components/${componentName}.tsx`;
  const importer = modules[key];
  if (!importer) return null;

  const mod: any = await importer();
  return mod.default ?? null;
}
```

**Why registry over raw dynamic import:**

- Bundler reliably resolves glob patterns
- Good code-splitting (each component = chunk)
- No alias resolution issues

## 3. Page Handler Pattern

[src/pages/funnel/FunnelStep.tsx](src/pages/funnel/FunnelStep.tsx):

```tsx
export function FunnelStep() {
  const { funnelSlug, stepNum } = useParams();
  const { funnel } = useFunnelContext();

  // Get page config from CMS (not derived from naming convention)
  const page = useFunnelPage(funnelSlug, "step", stepNum);

  if (!page) return <NotFound />;

  const LazyComponent = React.lazy(async () => {
    const Comp = await loadSyncedComponent(page.componentName);
    if (!Comp) throw new Error(`Missing: ${page.componentName}`);
    return { default: Comp };
  });

  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  );
}
```

**Key change:** Read `page.componentName` from CMS instead of deriving `${slug}_Step${n}`. Naming convention becomes fallback only.

## 4. CMS Schema

### Funnels Collection

| Field | Type | Description |

| --------------- | ---- | ----------------------------------- |

| slug | text | URL identifier |

| name | text | Display name |

| startPageType | enum | step, checkout, interstitial |

| startIdentifier | text | "1" for step, slug for interstitial |

### FunnelPages Collection (Required)

| Field | Type | Description |

| -------------- | ------- | ------------------------------------------------ |

| funnel | ref | Reference to Funnels |

| pageType | enum | step, checkout, order, interstitial |

| stepNum | number | For step pages (nullable) |

| slug | text | For interstitial pages (nullable) |

| componentName | text | Exact wrapper component name |

| nextPageType | enum | Navigation target type |

| nextIdentifier | text | Navigation target identifier |

| prevPageType | enum | Back navigation type |

| prevIdentifier | text | Back navigation identifier |

| enabled | boolean | Toggle page on/off |

| experimentKey | text | Optional A/B experiment key |

| variants | list | Optional: `[{componentName, weight, variantId}]` |

**FunnelPages drives:**

- Which component to render
- Navigation (next/prev)
- Branching rules
- A/B variants

## 5. FunnelContext

[src/context/FunnelContext.tsx](src/context/FunnelContext.tsx):

```tsx
interface FunnelContextValue {
  funnelSlug: string;
  funnel: FunnelConfig;
  formData: Record<string, any>;
  setFormData: (key: string, value: any) => void;
  attribution: AttributionData;
  experiments: Record<string, string>; // experimentKey -> variantId
}

interface FunnelNavigationValue {
  currentPage: FunnelPage;
  goNext: () => void;
  goBack: () => void;
  goTo: (pageType: string, identifier?: string) => void;
}
```

## 6. Code Components for Plasmic

Register in [src/plasmic-init.ts](src/plasmic-init.ts):

- **FunnelNavigation** - Next/Back/GoTo buttons, reads context
- **FunnelProgress** - Progress indicator from context
- **FunnelFormField** - Input that persists to FunnelContext
- **FunnelGuard** - Blocks navigation until conditions met
- **AttributionDebug** - Shows UTMs/referrer (with `?debug=1`)
- **ExperimentDebug** - Shows assigned variants (with `?debug=1`)

## 7. Attribution and Experiments

[src/hooks/useCaptureAttributionOnce.ts](src/hooks/useCaptureAttributionOnce.ts):

```tsx
export function useCaptureAttributionOnce() {
  const { setAttribution } = useFunnelContext();

  useEffect(() => {
    const stored = sessionStorage.getItem("funnel_attribution");
    if (stored) return; // Already captured

    const params = new URLSearchParams(window.location.search);
    const attribution = {
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      referrer: document.referrer,
      landingPage: window.location.pathname,
      timestamp: Date.now(),
    };

    sessionStorage.setItem("funnel_attribution", JSON.stringify(attribution));
    setAttribution(attribution);
  }, []);
}
```

## File Structure

```
src/
├── App.tsx
├── plasmic-init.ts                    # Code component registrations
├── layouts/
│   └── FunnelLayout.tsx
├── pages/funnel/
│   ├── FunnelStep.tsx
│   ├── FunnelCheckout.tsx
│   ├── FunnelOrder.tsx
│   ├── FunnelInterstitial.tsx
│   ├── FunnelStartRedirect.tsx
│   └── FunnelNotFound.tsx
├── context/
│   └── FunnelContext.tsx
├── hooks/
│   ├── useFunnelConfig.ts
│   ├── useFunnelPage.ts
│   ├── useFunnelNavigation.ts
│   ├── useCaptureAttributionOnce.ts
│   └── useAssignExperimentsOnce.ts
├── funnel/
│   └── componentRegistry.ts           # Vite glob registry

components/
├── code-components/
│   ├── FunnelNavigation.tsx
│   ├── FunnelProgress.tsx
│   ├── FunnelFormField.tsx
│   └── FunnelGuard.tsx
├── MyFunnel1_Step1.tsx                # Synced wrappers
├── MyFunnel1_Step2.tsx
└── plasmic/                           # Generated Plasmic files
```

##

# How to Connect to Real Plasmic CMS

Currently the system uses mock data. Here's how to connect to real Plasmic CMS:

## Step 1: Understand the Mock Data

### Current Mock in `useFunnelConfig.ts`

```typescript
return {
  slug: "test-funnel",
  name: "Funnel: test-funnel",
  startPageType: "step",
  startIdentifier: "1",
};
```

### Current Mock in `useFunnelPage.ts`

```typescript
return {
  funnel: funnelSlug,
  pageType: "step",
  stepNum: 1,
  componentName: "TestFunnel_Step1",
  nextPageType: "step",
  nextIdentifier: "2",
  prevPageType: undefined,
  prevIdentifier: undefined,
  enabled: true,
};
```

## Step 2: Set Up Plasmic CMS Collections

### In Plasmic Studio:

1. **Create "Funnels" Collection:**
   - Go to CMS → New Collection
   - Name: "Funnels"
   - Fields:
     - `slug` (Text, required, unique)
     - `name` (Text, required)
     - `startPageType` (Single Option: step, checkout, order, interstitial)
     - `startIdentifier` (Text, default: "1")

2. **Create "FunnelPages" Collection:**
   - Go to CMS → New Collection
   - Name: "FunnelPages"
   - Fields:
     - `funnel` (Reference to Funnels, required)
     - `pageType` (Single Option: step, checkout, order, interstitial)
     - `stepNum` (Number, nullable)
     - `slug` (Text, for interstitials, nullable)
     - `componentName` (Text, required) - exact component name
     - `nextPageType` (Single Option: step, checkout, order, interstitial)
     - `nextIdentifier` (Text)
     - `prevPageType` (Single Option: step, checkout, order, interstitial)
     - `prevIdentifier` (Text)
     - `enabled` (Boolean, default: true)

3. **Add Test Data:**
   
   **Funnels entry:**
   ```
   slug: "test-funnel"
   name: "Test Funnel"
   startPageType: "step"
   startIdentifier: "1"
   ```

   **FunnelPages entries:**
   ```
   Entry 1:
   funnel: → test-funnel
   pageType: "step"
   stepNum: 1
   componentName: "TestFunnel_Step1"
   nextPageType: "step"
   nextIdentifier: "2"
   enabled: true
   
   Entry 2:
   funnel: → test-funnel
   pageType: "step"
   stepNum: 2
   componentName: "TestFunnel_Step2"
   nextPageType: "checkout"
   prevPageType: "step"
   prevIdentifier: "1"
   enabled: true
   ```

## Step 3: Get Your Project Credentials

You already have these in `plasmic.json`:

```json
{
  "projectId": "2r6upDtrPWzrofZWXo8kj5",
  "projectApiToken": "2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw"
}
```

## Step 4: Install Required Package

```bash
pnpm add @plasmicapp/loader-fetcher
```

## Step 5: Update `useFunnelConfig.ts`

Replace the mock implementation:

```typescript
import { Api } from '@plasmicapp/loader-fetcher';

// Initialize API client
const api = new Api({
  projects: [{
    id: '2r6upDtrPWzrofZWXo8kj5',
    token: '2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw'
  }]
});

async function fetchFunnelFromCMS(slug: string): Promise<FunnelConfig> {
  // Fetch from Plasmic CMS
  const data = await api.fetchLoaderData(['2r6upDtrPWzrofZWXo8kj5'], {
    platform: 'react',
    preview: true // Use true during development
  });

  // Query Funnels collection
  const funnel = data.entryData?.find(entry => 
    entry.collectionName === 'Funnels' && 
    entry.data?.slug === slug
  );

  if (!funnel) {
    throw new Error(`Funnel not found: ${slug}`);
  }

  return {
    slug: funnel.data.slug,
    name: funnel.data.name,
    startPageType: funnel.data.startPageType,
    startIdentifier: funnel.data.startIdentifier,
  };
}
```

## Step 6: Update `useFunnelPage.ts`

Replace the mock implementation:

```typescript
async function fetchPageFromCMS(
  funnelSlug: string,
  pageType: string,
  identifier: string
): Promise<FunnelPage> {
  const data = await api.fetchLoaderData(['2r6upDtrPWzrofZWXo8kj5'], {
    platform: 'react',
    preview: true
  });

  // Query FunnelPages collection
  const pages = data.entryData?.filter(entry => 
    entry.collectionName === 'FunnelPages'
  );

  // Find the matching page
  const page = pages?.find(p => {
    if (p.data.funnel?.data?.slug !== funnelSlug) return false;
    if (p.data.pageType !== pageType) return false;
    
    if (pageType === 'step') {
      return p.data.stepNum === parseInt(identifier);
    } else if (pageType === 'interstitial') {
      return p.data.slug === identifier;
    } else {
      return true; // checkout, order have no identifier
    }
  });

  if (!page) {
    throw new Error(`Page not found: ${funnelSlug}/${pageType}/${identifier}`);
  }

  return {
    funnel: funnelSlug,
    pageType: page.data.pageType,
    stepNum: page.data.stepNum,
    slug: page.data.slug,
    componentName: page.data.componentName,
    nextPageType: page.data.nextPageType,
    nextIdentifier: page.data.nextIdentifier,
    prevPageType: page.data.prevPageType,
    prevIdentifier: page.data.prevIdentifier,
    enabled: page.data.enabled,
  };
}
```

## Step 7: Test

1. Add CMS entries in Plasmic Studio
2. Restart dev server: `pnpm dev`
3. Navigate to `http://localhost:5173/test-funnel`
4. Check console - should see real data from CMS
5. Verify componentName matches your actual component files

## Troubleshooting

### Issue: "Funnel not found"
- Check `slug` in CMS matches URL
- Ensure CMS collection is named exactly "Funnels"
- Verify API token has access

### Issue: "Component not found"
- Ensure `componentName` in CMS matches actual file name
- Run `plasmic sync` if using Plasmic-designed components
- Check component exists at `components/{ComponentName}.tsx`

### Issue: Preview mode not working
- Set `preview: true` in API calls during development
- Publish your CMS content in Plasmic Studio for production
- Check that collections are published

## Performance Note

The current implementation fetches ALL CMS data on each page load. For production, consider:

1. **Caching strategy:**
   ```typescript
   const cache = new Map();
   if (cache.has(slug)) return cache.get(slug);
   ```

2. **Incremental Static Regeneration (ISR)** if using Next.js

3. **GraphQL queries** for more efficient data fetching

4. **Edge caching** via CDN for published content

## Example: Complete Working Implementation

See the full example in `examples/plasmic-cms-integration.ts` (create this file with complete code).

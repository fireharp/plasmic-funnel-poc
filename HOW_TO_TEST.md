# How to Test the Funnel System

## Quick Start

1. **Start the dev server:**
   ```bash
   cd /Users/fireharp/Prog/Playgrounds/plasmic-funnels
   pnpm dev
   ```

2. **Open in browser:**
   ```
   http://localhost:5173/test-funnel?utm_source=google&utm_campaign=test
   ```

3. **Open DevTools (F12)** and check the Console tab

## What You'll See

### Step 1 - Verbose Data Display

The page shows:
- ✅ Success indicator
- **Funnel Config** (JSON from mock CMS)
- **Current Page Config** (navigation, component name)
- **Attribution Data** (UTM params, referrer)
- **Form Data** test input
- **Next Step button** (blue, bottom of page)

### Browser Console Output

Open Console (F12) and you'll see:

```
🔍 Test Funnel Step 1 - Verbose Output
  Funnel Slug: "test-funnel"
  Funnel Config: {
    slug: "test-funnel",
    name: "Funnel: test-funnel",
    startPageType: "step",
    startIdentifier: "1"
  }
  Current Page: {
    funnel: "test-funnel",
    pageType: "step",
    stepNum: 1,
    componentName: "TestFunnel_Step1",
    nextPageType: "step",
    nextIdentifier: "2",
    prevPageType: undefined,
    prevIdentifier: undefined,
    enabled: true
  }
  Form Data: {}
  Attribution: {
    utm_source: "google",
    utm_campaign: "test",
    referrer: "",
    landingPage: "/test-funnel",
    timestamp: 1768319326769
  }
  Experiments: {}
  Session Storage: {
    attribution: "{...}",
    experiments: "{}",
    formData: "{}"
  }
```

## Test Navigation

1. **Go to Step 1:**
   ```
   http://localhost:5173/test-funnel/step/1
   ```

2. **Click "Next Step →" button**
   - URL changes to `/test-funnel/step/2`
   - Page shows "Test Funnel - Step 2"
   - Green box: "✅ Navigation Working"
   - Back button appears

3. **Click "← Back to Step 1"**
   - Returns to step 1
   - All your data is still there (persisted)

## Test Form Data Persistence

1. On Step 1, type something in the input field
2. Click Next Step
3. On Step 2, you'll see your data in the "Data from Previous Steps" section
4. Add more data in Step 2
5. Click Back - your Step 1 data is still there
6. All data persists in sessionStorage

## Check Session Storage

Open DevTools → Application tab → Storage → Session Storage → `http://localhost:5173`

You'll see 3 items:

1. **`funnel_attribution`:**
   ```json
   {
     "utm_source": "google",
     "utm_campaign": "test",
     "referrer": "",
     "landingPage": "/test-funnel",
     "timestamp": 1768319326769
   }
   ```

2. **`funnel_test-funnel_data`:**
   ```json
   {
     "someField": "value you typed"
   }
   ```

3. **`funnel_experiments`:**
   ```json
   {}
   ```

## Test Attribution Tracking

Add UTM parameters to see them captured:

```
http://localhost:5173/test-funnel?utm_source=facebook&utm_medium=cpc&utm_campaign=summer_sale&utm_content=ad_variant_a
```

Check console - you'll see all parameters logged.

## Mock Data Locations

### Funnel Config Mock
**File:** `src/hooks/useFunnelConfig.ts`
**Function:** `fetchFunnelFromCMS()`
**Returns:**
```typescript
{
  slug: "test-funnel",
  name: "Funnel: test-funnel",
  startPageType: "step",
  startIdentifier: "1",
}
```

### Page Config Mock
**File:** `src/hooks/useFunnelPage.ts`
**Function:** `fetchPageFromCMS()`
**Logic:**
```typescript
// Generates component name: {FunnelSlug}_Step{N}
// Calculates next/prev based on step number
// Returns full page config with navigation
```

**For Step 1:**
```typescript
{
  componentName: "TestFunnel_Step1",
  nextPageType: "step",
  nextIdentifier: "2",
  prevPageType: undefined,
  // ... etc
}
```

**For Step 2:**
```typescript
{
  componentName: "TestFunnel_Step2",
  nextPageType: "step",  // Would be "checkout" if > 3 steps
  nextIdentifier: "3",
  prevPageType: "step",
  prevIdentifier: "1",
  // ... etc
}
```

## To Connect Real Plasmic CMS

See `CMS_INTEGRATION.md` for detailed instructions.

**Quick summary:**
1. Create "Funnels" and "FunnelPages" collections in Plasmic Studio
2. Add your test data
3. Edit `src/hooks/useFunnelConfig.ts` - replace `fetchFunnelFromCMS()` 
4. Edit `src/hooks/useFunnelPage.ts` - replace `fetchPageFromCMS()`
5. Use `@plasmicapp/loader-fetcher` to query CMS

## Available Test Routes

```
/                              → Homepage
/test-funnel                   → Redirects to /test-funnel/step/1
/test-funnel/step/1            → Test step 1 (verbose)
/test-funnel/step/2            → Test step 2 (shows navigation working)
/test-funnel/step/3            → 404 (component doesn't exist yet)
/another-funnel                → Shows loading (no config)
```

## Expected Console Messages

**No errors** (only warnings are OK):
- ✅ `[Attribution] Captured: {...}` - Attribution working
- ✅ `🔍 Test Funnel Step 1` - Logging group
- ✅ DevTools suggestion - Ignore this
- ✅ Peer dependency warnings - Ignore these

**If you see errors:**
- ❌ "useFunnelContext must be used within FunnelProvider" - Context issue (shouldn't happen)
- ❌ "Component not found: TestFunnel_StepN" - Component doesn't exist yet (expected for Step 3+)

## Next Steps

Want to expand the test?

1. **Create Step 3:**
   - Copy `TestFunnel_Step2.tsx`
   - Rename to `TestFunnel_Step3.tsx`
   - Change heading and messages
   - Mock will automatically handle navigation

2. **Create Checkout:**
   - Create `TestFunnel_Checkout.tsx`
   - Update mock in `useFunnelPage.ts` to point step 3 → checkout

3. **Test Code Components:**
   - Import FunnelProgress, FunnelNavigation
   - Use them in your test components
   - See them in action

## Troubleshooting

### "Can't resolve '@plasmicapp/react-web/lib/host'"
- Run `pnpm install`
- Package should already be installed

### Navigation not working
- Check console for errors
- Verify `currentPage` has `nextPageType` and `nextIdentifier`
- Check mock logic in `useFunnelPage.ts`

### Form data not persisting
- Check sessionStorage in DevTools
- Look for `funnel_test-funnel_data` key
- Should update when you type in inputs

### Attribution not captured
- Must have UTM params in URL
- Check console for `[Attribution] Captured` message
- Check sessionStorage for `funnel_attribution` key

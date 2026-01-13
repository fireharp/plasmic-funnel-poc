---
name: Complete Funnel Test Flow
overview: Create a complete test funnel with CMS-configured quiz steps (generic component), separate lead capture route (/email), results, checkout with card form, and thank you page.
todos:
  - id: add-routes
    content: Add /email and /results routes to App.tsx
    status: completed
  - id: email-handler
    content: Create FunnelEmail.tsx page handler
    status: completed
  - id: results-handler
    content: Create FunnelResults.tsx page handler
    status: completed
  - id: quiz-step
    content: Create TestFunnel_QuizStep.tsx - generic quiz component with single/multi-select
    status: completed
  - id: email-capture
    content: Create TestFunnel_EmailCapture.tsx - email form (identification point)
    status: completed
  - id: results-page
    content: Create TestFunnel_Results.tsx - show results and offer
    status: completed
  - id: checkout-page
    content: Create TestFunnel_Checkout.tsx - mock payment form
    status: completed
  - id: order-page
    content: Create TestFunnel_Order.tsx - thank you page
    status: completed
  - id: update-mocks
    content: Update useFunnelPage.ts mock with full flow and question config
    status: completed
  - id: update-types
    content: Add questionType, question, options to FunnelPage type
    status: completed
  - id: test-flow
    content: Test complete flow from step 1 to thank you
    status: in_progress
---

# Complete Funnel Test Flow

## Route Structure

```mermaid
flowchart LR
    Step1["/step/1"] --> Step2["/step/2"]
    Step2 --> Email["/email"]
    Email --> Results["/results"]
    Results --> Checkout["/checkout"]
    Checkout --> Order["/order"]
```

| Route | Type | Component | Purpose |

| ---------------- | -------- | ------------------------ | ------------------------------- |

| `/step/:stepNum` | step | Generic `FunnelQuizStep` | Quiz questions (CMS-configured) |

| `/email` | email | `FunnelEmailCapture` | Lead capture (identification) |

| `/results` | results | `FunnelResults` | Show results + offer |

| `/checkout` | checkout | `FunnelCheckout` | Payment form |

| `/order` | order | `FunnelOrder` | Thank you |

**Key insight:** Steps share ONE component design. Question type (multi-select, single-select, etc.) comes from CMS config.

## 1. Add New Routes

Update [src/App.tsx](src/App.tsx):

```tsx
<Route path="/:funnelSlug" element={<FunnelLayout />}>
  <Route index element={<FunnelStartRedirect />} />
  <Route path="step/:stepNum" element={<FunnelStep />} />
  <Route path="email" element={<FunnelEmail />} /> // NEW
  <Route path="results" element={<FunnelResults />} /> // NEW
  <Route path="checkout" element={<FunnelCheckout />} />
  <Route path="order" element={<FunnelOrder />} />
  <Route path="interstitial/:slug" element={<FunnelInterstitial />} />
  <Route path="*" element={<FunnelNotFound />} />
</Route>
```

## 2. Generic Quiz Step Component

Create ONE component that renders based on CMS config:

**CMS FunnelPages entry for a step:**

```json
{
  "pageType": "step",
  "stepNum": 1,
  "componentName": "TestFunnel_QuizStep",
  "questionType": "single-select",
  "question": "What is your main goal?",
  "options": ["Lose weight", "Build muscle", "Stay healthy"],
  "nextPageType": "step",
  "nextIdentifier": "2"
}
```

**Component renders based on `questionType`:**

- `single-select` - Radio buttons
- `multi-select` - Checkboxes
- `text` - Text input

Same design, different content.

## 3. Components to Create

### Page Handlers (src/pages/funnel/)

- `FunnelEmail.tsx` - Handler for `/email` route
- `FunnelResults.tsx` - Handler for `/results` route
- Update existing handlers to support new page types

### Test Components (components/)

- `TestFunnel_QuizStep.tsx` - Generic quiz step (reads config from context)
- `TestFunnel_EmailCapture.tsx` - Email form
- `TestFunnel_Results.tsx` - Results display + offer
- `TestFunnel_Checkout.tsx` - Mock payment form
- `TestFunnel_Order.tsx` - Thank you page

## 4. CMS Schema for Steps

**FunnelPages collection - Step fields:**

- `questionType` (enum: single-select, multi-select, text)
- `question` (text) - The question text
- `options` (list of text) - For select types
- `placeholder` (text) - For text type
- `required` (boolean)

This allows designers to:

1. Create ONE step design in Plasmic
2. Configure each step's content in CMS
3. No code changes needed for new steps

## 5. Mock Data Updates

Update [src/hooks/useFunnelPage.ts](src/hooks/useFunnelPage.ts):

```typescript
// For steps: return question config
{
  pageType: "step",
  stepNum: 1,
  componentName: "TestFunnel_QuizStep",
  questionType: "single-select",
  question: "What is your main goal?",
  options: ["Option A", "Option B", "Option C"],
  nextPageType: "step",
  nextIdentifier: "2"
}

// Step 2 → email
{
  stepNum: 2,
  nextPageType: "email",
  nextIdentifier: undefined
}

// Email → results
{
  pageType: "email",
  nextPageType: "results"
}

// Results → checkout
{
  pageType: "results",
  nextPageType: "checkout"
}

// Checkout → order
{
  pageType: "checkout",
  nextPageType: "order"
}
```

## 6. How to Design in Plasmic

### For Quiz Steps (generic):

1. Create `TestFunnel_QuizStep` component in Plasmic
2. Use dynamic text for question (bind to `$ctx.page.question`)
3. Use repeater for options (bind to `$ctx.page.options`)
4. Use FunnelNavigation code component for Next button
5. Component adapts based on CMS data

### For Email Capture:

1. Create `TestFunnel_EmailCapture` component
2. Use FunnelFormField with `fieldKey="email"`
3. Custom design for this page

### For Results, Checkout, Order:

1. Each gets its own component design
2. Use FunnelFormField for inputs
3. Use FunnelNavigation for buttons
4. Bind to context data for display

## Test Flow

```
http://localhost:5173/test-funnel
```

1. `/step/1` - Quiz question (single-select)
2. `/step/2` - Quiz question (multi-select)
3. `/email` - Enter email (identification point)
4. `/results` - See results based on answers
5. `/checkout` - Enter card details
6. `/order` - Thank you + summary

## Files to Create/Update

### New Files

- `src/pages/funnel/FunnelEmail.tsx` - Email route handler
- `src/pages/funnel/FunnelResults.tsx` - Results route handler
- `components/TestFunnel_QuizStep.tsx` - Generic quiz component
- `components/TestFunnel_EmailCapture.tsx` - Email form
- `components/TestFunnel_Results.tsx` - Results page
- `components/TestFunnel_Checkout.tsx` - Payment form
- `components/TestFunnel_Order.tsx` - Thank you

### Update Files

- `src/App.tsx` - Add /email and /results routes
- `src/hooks/useFunnelPage.ts` - Extended mock with full flow
- `src/context/FunnelContext.tsx` - Add question config to FunnelPage type

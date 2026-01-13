# Plasmic Funnels

Simple, blazing-fast funnel flow built with **Plasmic + Vite + React Router**.

## Features

- ⚡️ **Instant loads** - Vite dev + static build
- 🎨 **Plasmic codegen** - Visual design meets code control
- 🧭 **React Router** - Client-side routing
- 📱 **Responsive** - Mobile-first Plasmic components
- ✅ **Form state** - Session storage for multi-step data

## Funnel Flow

```
Homepage (/) 
  ↓ Start Funnel →
Step 1 (/step-1) - Name & Email
  ↓ Next →
Step 2 (/step-2) - Interests (checkboxes)
  ↓ Next →
Step 3 (/step-3) - Experience + Budget
  ↓ Continue →
Checkout (/checkout) - Review data
  ↓ Complete →
Thank You (/thank-you) 🎉
```

## Commands

```bash
pnpm dev       # Dev server at http://localhost:5174
pnpm build     # Production build to dist/
pnpm preview   # Preview production build
plasmic sync   # Sync Plasmic components
```

## Adding New Funnel Steps

1. **Design in Plasmic Studio**
   - Create new page component
   - Design with React Aria components

2. **Sync to codebase**
   ```bash
   plasmic sync -p 2r6upDtrPWzrofZWXo8kj5
   ```

3. **Create page wrapper**
   ```tsx
   // src/pages/Step4.tsx
   import { useNavigate } from "react-router-dom";
   import MyNewComponent from "@components/MyNewComponent";

   export default function Step4() {
     const navigate = useNavigate();
     // Add your logic
     return <MyNewComponent />;
   }
   ```

4. **Add route**
   ```tsx
   // src/App.tsx
   <Route path="/step-4" element={<Step4 />} />
   ```

## Project Structure

```
src/
  main.tsx         # Entry with BrowserRouter
  App.tsx          # Routes definition
  pages/           # Funnel step pages
    Step1.tsx
    Step2.tsx
    Step3.tsx
    Checkout.tsx
    ThankYou.tsx

components/        # Plasmic components (synced)
  Homepage.tsx
  Button2.tsx
  TextField2.tsx
  CheckboxGroup2.tsx
  ...
  plasmic/         # Auto-generated (don't edit)
    starter_project_mobile_first/
      PlasmicHomepage.tsx
      ...
```

## Tech Stack

- **[Plasmic](https://www.plasmic.app/)** - Visual builder with codegen
- **[Vite](https://vitejs.dev/)** - Build tool
- **[React Router](https://reactrouter.com/)** - Client routing
- **[React Aria](https://react-spectrum.adobe.com/react-aria/)** - Accessible components

## Notes

- Form data stored in `sessionStorage` (simple demo)
- For production: replace with proper state management
- Use `pnpm` as package manager (configured in package.json)

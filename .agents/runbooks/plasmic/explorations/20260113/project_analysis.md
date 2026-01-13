# Plasmic Project Analysis Report

## Overview

**Project Name:** Starter project (mobile first)  
**Project ID:** `2r6upDtrPWzrofZWXo8kj5`  
**Status:** Unpublished (accessed via preview mode)  
**Version:** latest  
**Platform:** React with TypeScript  

## Project Configuration

### Code Settings
- **Language:** TypeScript
- **Scheme:** Blackbox (components managed by Plasmic)
- **React Runtime:** Classic
- **Code Directory:** `components/`

### Style Settings
- **Scheme:** CSS Modules
- **Default Style File:** `plasmic/plasmic__default_style.module.css`

### Dependencies (Library Projects)

The project uses 5 external Plasmic library projects:

1. **[PlasmicKit] Animations** (v0.0.3)
   - Project ID: `axVArpcqgHCPMKB2yUGsW3`

2. **[Library] Tailwind 3.4 Number Tokens** (v2.0.0)
   - Project ID: `4vjRXvnb4XuY6J15w9oRcQ`

3. **[Library] Tailwind 3.4 Color Tokens** (v0.0.2)
   - Project ID: `5ZtnypMovRHeeP3YTdPCYL`

4. **[Library] Tabler 3.2 Icons** (v1.0.1)
   - Project ID: `d2Pfbr6bN5UwJ4ss7Fh3HB`

5. **react-aria** (v18.29.0)
   - Project ID: `gmeH6XgPaBtkt51HunAo4g`
   - Provides accessible UI components

## Components

### Total: 41 Components

### Pages (2)

1. **Homepage** (`/`)
   - ID: `zNBOo4fBTkuB`
   - **Uses 10 components:**
     - CheckboxGroup2
     - MenuSection2
     - Slider2
     - MenuItem2
     - SliderThumb2
     - Switch2
     - Select2
     - TextField2
     - Checkbox2
     - Button2

2. **QuizQuestion** (`/quiz-question`)
   - ID: `gfQ1KKi5VBwA`
   - No nested components (basic page)

### UI Components (39)

**Form Controls:**
- Button, Button2
- Checkbox, Checkbox2
- CheckboxGroup, CheckboxGroup2
- Radio, RadioGroup
- Switch, Switch2
- TextField, TextField2
- TextInput, TextInput2
- TextAreaInput, TextAreaInput2
- Select, Select2
- Slider, Slider2, RangeSlider
- SliderThumb, SliderThumb2
- Combobox

**Form Labels & Descriptions:**
- Label, Label2
- Description, Description2

**Menus:**
- MenuItem, MenuItem2
- MenuSection, MenuSection2
- MenuPopover, MenuPopover2

**Overlays:**
- Modal
- Drawer
- Popover
- Tooltip
- OverlayArrow

## Global Variants

The project has **5 Global Screen Variant Groups** for responsive design:
- All are of type `global-screen`
- Likely used for breakpoints across different library projects

## Module Statistics

- **Server Modules:** 153
- **Browser Modules:** 153
- **Total Code Files:** 306

The modules include:
- Component render files
- Component skeleton files
- CSS module files
- Style token providers
- Global context providers
- Chunk files for code splitting

## Project Structure in Repository

```
components/
├── plasmic/
│   ├── plasmic__default_style.module.css
│   ├── plasmic_kit_animations/
│   ├── library_tailwind_3_4_number_tokens/
│   ├── library_tailwind_3_4_color_tokens/
│   ├── library_tabler_3_2_icons/
│   └── starter_project_mobile_first/
│       ├── PlasmicHomepage.tsx
│       ├── PlasmicQuizQuestion.tsx
│       ├── PlasmicButton.tsx
│       ├── PlasmicButton2.tsx
│       ├── PlasmicCheckbox.tsx
│       ├── PlasmicCheckbox2.tsx
│       ├── PlasmicCheckboxGroup2.tsx
│       └── ... (other component files)
└── [Your custom component wrappers]
```

## API Access Details

**Base API Host:** `https://codegen.plasmic.app`

**Authentication:**
- Header: `x-plasmic-api-project-tokens`
- Format: `{projectId}:{apiToken}`

**Available Endpoints:**
- Loader Data API (for fetching component bundles)
- HTML Render API (for SSR)
- Model API (for JSON representation)

## Key Findings

1. **Project is Unpublished:** The project hasn't been published yet, so preview mode must be enabled to fetch data via API.

2. **Mobile-First Design:** The project is named "mobile first" and uses screen variants for responsive behavior.

3. **React Aria Integration:** Heavily uses react-aria for accessible, production-ready UI components.

4. **Tailwind Token System:** Integrates Tailwind 3.4 color and number tokens for consistent design system.

5. **Icon Library:** Uses Tabler 3.2 Icons library for iconography.

6. **Blackbox Components:** All components are managed by Plasmic (blackbox scheme), meaning the design is controlled in Plasmic Studio.

7. **Two Routes:** The app currently has two pages:
   - Homepage at `/`
   - Quiz Question page at `/quiz-question`

8. **Rich UI Library:** Contains a comprehensive set of 39 reusable UI components, primarily focused on forms and overlays.

## Code Generation

The project uses Plasmic's code generation to create:
- React components with TypeScript
- CSS modules for styling
- Server and browser bundles for SSR/SSG support
- Code splitting with chunk files

## Next Steps / Recommendations

1. **Publish the Project:** Consider publishing the project in Plasmic Studio to enable faster production builds.

2. **Custom Component Wrappers:** Create custom wrapper components in `components/` directory to add business logic to Plasmic components.

3. **Routing Setup:** Ensure React Router (already in package.json) is configured to handle the two page routes.

4. **State Management:** Consider adding state management if building a multi-step funnel (the project name suggests it's for funnels).

5. **Data Integration:** Connect the form components to actual data handling/API endpoints.

---

*Generated on: January 13, 2026*
*API Exploration performed using @plasmicapp/loader-fetcher v1.0.58*

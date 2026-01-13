# Plasmic API Guide

Complete guide for exploring and using the Plasmic API.

---

## Quick Start

### 1. Run Exploration Script

```bash
# From project root
node .agents/runbooks/plasmic/explore-plasmic-api.mjs

# Output: plasmic-api-data.json
```

### 2. Query Results

```bash
# List components
node -e "require('./plasmic-api-data.json').components.forEach(c=>console.log(c.name))"

# List pages
node -e "require('./plasmic-api-data.json').components.filter(c=>c.isPage).forEach(p=>console.log(\`\${p.name} → \${p.path}\`))"
```

---

## Current Project

**Name:** Starter project (mobile first)  
**ID:** `2r6upDtrPWzrofZWXo8kj5`  
**Status:** Unpublished (requires `preview: true`)

**Components:** 41 total
- 2 pages: `/`, `/quiz-question`
- 39 UI components (forms, menus, overlays)

**Libraries:**
- React Aria v18.29.0
- Tailwind 3.4 Tokens
- Tabler 3.2 Icons

---

## Finding Project Credentials

### From plasmic.json

```bash
# Find main project (indirect: false)
grep -B 5 '"indirect": false' plasmic.json

# Extract project ID
node -p "JSON.parse(require('fs').readFileSync('plasmic.json')).projects.find(p=>!p.indirect).projectId"

# Extract API token
node -p "JSON.parse(require('fs').readFileSync('plasmic.json')).projects.find(p=>!p.indirect).projectApiToken"
```

### Structure in plasmic.json

```json
{
  "projects": [
    {
      "projectId": "xxx",
      "projectApiToken": "yyy",
      "projectName": "My Project",
      "indirect": false    // ← Main project
    }
  ]
}
```

---

## API Setup

### Install Package

```bash
pnpm add @plasmicapp/loader-fetcher
```

### Initialize Client

```javascript
import { Api } from '@plasmicapp/loader-fetcher';

const api = new Api({
  projects: [{
    id: 'PROJECT_ID',
    token: 'API_TOKEN'
  }]
});
```

### Fetch Project Data

```javascript
const data = await api.fetchLoaderData(['PROJECT_ID'], {
  platform: 'react',
  preview: true  // Required for unpublished projects
});
```

---

## Understanding the Response

### Top-Level Structure

```javascript
{
  projects: [],        // All projects (main + libraries)
  components: [],      // All components
  modules: {
    server: [],        // Server-side modules
    browser: []        // Client-side modules
  },
  globalGroups: [],    // Global variants
  external: {},
  bundleKey: string
}
```

### Component Object

```javascript
{
  id: "zNBOo4fBTkuB",
  name: "Homepage",
  projectId: "2r6upDtrPWzrofZWXo8kj5",
  path: "/",              // Route (if page)
  isPage: true,           // Page vs component
  isCode: false,          // Code-managed?
  usedComponents: [],     // Nested component IDs
  renderFile: "render__xyz.js",
  cssFile: "css__xyz.css"
}
```

---

## Common Use Cases

### List All Components

```javascript
const components = data.components.map(c => ({
  name: c.name,
  type: c.isPage ? 'page' : 'component',
  path: c.path || 'N/A'
}));

console.table(components);
```

### Find Component Dependencies

```javascript
function getDependencies(componentId, allComponents) {
  const comp = allComponents.find(c => c.id === componentId);
  if (!comp) return [];
  
  return comp.usedComponents.map(id => {
    const dep = allComponents.find(c => c.id === id);
    return dep ? dep.name : id;
  });
}

// Usage
const deps = getDependencies('zNBOo4fBTkuB', data.components);
console.log('Homepage uses:', deps);
```

### Filter by Project

```javascript
const myComponents = data.components.filter(c => 
  c.projectId === 'YOUR_PROJECT_ID'
);

const pages = myComponents.filter(c => c.isPage);
const uiComponents = myComponents.filter(c => !c.isPage);
```

### Export Component List

```javascript
const inventory = {
  project: mainProject.name,
  generated: new Date().toISOString(),
  components: data.components
    .filter(c => c.projectId === PROJECT_ID)
    .map(c => ({
      name: c.name,
      type: c.isPage ? 'page' : 'component',
      path: c.path,
      dependencies: c.usedComponents.length
    }))
};

fs.writeFileSync('inventory.json', JSON.stringify(inventory, null, 2));
```

---

## API Methods

### fetchLoaderData (Most Common)

Fetches complete project bundle.

```javascript
await api.fetchLoaderData(
  ['projectId1', 'projectId2'],  // Array of project IDs
  {
    platform: 'react' | 'nextjs' | 'gatsby',
    platformOptions: {
      nextjs: { appDir: boolean }
    },
    preview: boolean,        // Use true for unpublished
    browserOnly: boolean,
    i18nKeyScheme: 'content' | 'hash' | 'path',
    skipHead: boolean
  }
)
```

### fetchHtmlData (SSR)

Fetches rendered HTML for a component.

```javascript
await api.fetchHtmlData({
  projectId: 'xxx',
  component: 'Homepage',    // Component name
  hydrate: boolean,
  embedHydrate: boolean
})
```

---

## Troubleshooting

### "Project has not been published yet"

**Solution:** Use `preview: true`

```javascript
const data = await api.fetchLoaderData([projectId], {
  platform: 'react',
  preview: true  // ← Add this
});
```

### "401 Unauthorized"

**Causes:**
- Invalid API token
- Token doesn't match project ID
- Token regenerated in Plasmic Studio

**Check:**
```bash
grep projectApiToken plasmic.json
```

### "404 Not Found"

**Causes:**
- Invalid project ID
- Wrong endpoint

**Verify:**
```bash
grep projectId plasmic.json | grep -v indirect
```

### Empty Components Array

**Causes:**
- No components in project
- Wrong project ID (using library ID)

**Solution:** Ensure using main project ID where `indirect: false`

---

## File Structure

```
.agents/runbooks/plasmic/
├── README.md                          # This guide
├── quick_reference.md                 # Command snippets
├── explore-plasmic-api.mjs           # Working script
└── explorations/
    └── 20260113/
        ├── exploration_log.md         # Session details
        └── project_analysis.md        # Full analysis
```

---

## Additional Resources

- [Plasmic Docs](https://docs.plasmic.app/)
- [Loader API](https://docs.plasmic.app/learn/loader-quickstart/)
- [GitHub](https://github.com/plasmicapp/plasmic)

---

**Updated:** 2026-01-13

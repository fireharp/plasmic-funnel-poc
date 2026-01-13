# Plasmic API Quick Reference

Quick commands and snippets for working with Plasmic projects.

## Project Credentials

### Find Main Project
```bash
grep -B 5 '"indirect": false' plasmic.json | grep -E "(projectId|projectApiToken|projectName)"
```

### Extract Values
```bash
# Project ID
node -p "JSON.parse(require('fs').readFileSync('plasmic.json')).projects.find(p => !p.indirect).projectId"

# API Token
node -p "JSON.parse(require('fs').readFileSync('plasmic.json')).projects.find(p => !p.indirect).projectApiToken"

# Project Name
node -p "JSON.parse(require('fs').readFileSync('plasmic.json')).projects.find(p => !p.indirect).projectName"
```

## One-Liner Exploration

```bash
node -e "import('@plasmicapp/loader-fetcher').then(({Api})=>{const api=new Api({projects:[{id:'2r6upDtrPWzrofZWXo8kj5',token:'2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw'}]});api.fetchLoaderData(['2r6upDtrPWzrofZWXo8kj5'],{platform:'react',preview:true}).then(d=>{require('fs').writeFileSync('plasmic.json',JSON.stringify(d,null,2));console.log('✓ Saved to plasmic.json');})})"
```

## Minimal Exploration Script

Save as `explore.mjs`:

```javascript
import { Api } from '@plasmicapp/loader-fetcher';
import fs from 'fs';

const api = new Api({
  projects: [{
    id: '2r6upDtrPWzrofZWXo8kj5',
    token: '2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw'
  }]
});

const data = await api.fetchLoaderData(['2r6upDtrPWzrofZWXo8kj5'], {
  platform: 'react',
  preview: true
});

fs.writeFileSync('plasmic-data.json', JSON.stringify(data, null, 2));
console.log(`✓ Components: ${data.components.length}`);
console.log(`✓ Pages: ${data.components.filter(c => c.isPage).length}`);
```

Run: `node explore.mjs`

## Data Queries

After fetching data (assumes `plasmic-data.json` exists):

### List All Components
```bash
node -e "const d=require('./plasmic-data.json'); d.components.forEach(c => console.log(c.name))"
```

### List Pages Only
```bash
node -e "const d=require('./plasmic-data.json'); d.components.filter(c=>c.isPage).forEach(p=>console.log(\`\${p.name} → \${p.path}\`))"
```

### List UI Components Only
```bash
node -e "const d=require('./plasmic-data.json'); d.components.filter(c=>!c.isPage && c.projectId==='2r6upDtrPWzrofZWXo8kj5').forEach(c=>console.log(c.name))"
```

### Component Count by Type
```bash
node -e "const d=require('./plasmic-data.json'); const pages=d.components.filter(c=>c.isPage).length; const ui=d.components.filter(c=>!c.isPage).length; console.log(\`Pages: \${pages}, UI: \${ui}, Total: \${pages+ui}\`)"
```

### Show Component Dependencies
```bash
node -e "const d=require('./plasmic-data.json'); const c=d.components.find(c=>c.name==='Homepage'); console.log('Homepage uses:'); c.usedComponents.forEach(id=>{const dep=d.components.find(x=>x.id===id); console.log(\`  - \${dep.name}\`)})"
```

### List All Libraries
```bash
node -e "const d=require('./plasmic-data.json'); d.projects.filter(p=>p.id!=='2r6upDtrPWzrofZWXo8kj5').forEach(p=>console.log(\`\${p.name} (v\${p.version})\`))"
```

### Module Statistics
```bash
node -e "const d=require('./plasmic-data.json'); console.log(\`Server: \${d.modules.server.length}, Browser: \${d.modules.browser.length}, Total: \${d.modules.server.length + d.modules.browser.length}\`)"
```

### Export Component List to CSV
```bash
node -e "const d=require('./plasmic-data.json'); console.log('Name,Type,Path,Dependencies'); d.components.forEach(c=>console.log(\`\${c.name},\${c.isPage?'page':'component'},\${c.path||''},\${c.usedComponents.length}\`))" > components.csv
```

### Find Component by ID
```bash
node -e "const d=require('./plasmic-data.json'); const c=d.components.find(x=>x.id==='zNBOo4fBTkuB'); console.log(JSON.stringify(c,null,2))"
```

## Environment Variables

Set these for reusable scripts:

```bash
export PLASMIC_PROJECT_ID="2r6upDtrPWzrofZWXo8kj5"
export PLASMIC_API_TOKEN="2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw"
```

Then use in scripts:
```javascript
const PROJECT_ID = process.env.PLASMIC_PROJECT_ID;
const API_TOKEN = process.env.PLASMIC_API_TOKEN;
```

## API Methods

### fetchLoaderData (Most Common)
```javascript
api.fetchLoaderData([projectId], {
  platform: 'react',
  preview: true
})
```

### fetchHtmlData (SSR)
```javascript
api.fetchHtmlData({
  projectId: 'xxx',
  component: 'Homepage',
  hydrate: true
})
```

## Error Solutions

### "Project has not been published"
```javascript
// Add preview: true
preview: true
```

### "401 Unauthorized"
```bash
# Verify token in plasmic.json
grep projectApiToken plasmic.json
```

### "404 Not Found"
```bash
# Verify project ID
grep projectId plasmic.json | grep -v indirect
```

## Useful jq Queries

If you have `jq` installed:

### Pretty print component names
```bash
cat plasmic-data.json | jq -r '.components[].name'
```

### Get pages with paths
```bash
cat plasmic-data.json | jq '.components[] | select(.isPage) | {name, path}'
```

### Count components by project
```bash
cat plasmic-data.json | jq '.components | group_by(.projectId) | map({project: .[0].projectId, count: length})'
```

### Find components without dependencies
```bash
cat plasmic-data.json | jq '.components[] | select(.usedComponents | length == 0) | .name'
```

## Common Patterns

### Safe Property Access
```javascript
// Check if property exists before accessing
const pageCount = data.components?.filter(c => c.isPage).length || 0;
```

### Find Main Project
```javascript
const mainProjectId = '2r6upDtrPWzrofZWXo8kj5';
const mainProject = data.projects.find(p => p.id === mainProjectId);
```

### Filter by Project
```javascript
const myComponents = data.components.filter(c => c.projectId === mainProjectId);
```

### Build Dependency Tree
```javascript
function getDependencies(componentId, allComponents, visited = new Set()) {
  if (visited.has(componentId)) return [];
  visited.add(componentId);
  
  const component = allComponents.find(c => c.id === componentId);
  if (!component) return [];
  
  const direct = component.usedComponents.map(id => {
    const dep = allComponents.find(c => c.id === id);
    return dep ? dep.name : id;
  });
  
  const nested = component.usedComponents.flatMap(id => 
    getDependencies(id, allComponents, visited)
  );
  
  return [...direct, ...nested];
}
```

---

**Tip:** Bookmark this file for quick access to common commands!

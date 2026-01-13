// Exploring Plasmic API to fetch project data
import { Api } from '@plasmicapp/loader-fetcher';
import fs from 'fs';

const projectId = '2r6upDtrPWzrofZWXo8kj5';
const apiToken = '2ShjP6gd07fTzo7lSYaYL7D0QnaoY3hBx3p2X6GwqozxxgPF5iHpZIMMG99AE4GOaNo0z25AjG8fcQLLwOHEw';

// Initialize Plasmic API client
const api = new Api({
  projects: [
    {
      id: projectId,
      token: apiToken
    }
  ]
});

async function main() {
  try {
    console.log('===================================');
    console.log('PLASMIC PROJECT EXPLORATION');
    console.log('===================================');
    console.log(`Project ID: ${projectId}`);
    console.log(`Project Name: Starter project (mobile first)`);
    console.log('===================================\n');

    // Fetch loader bundle data
    console.log('>>> Fetching Loader Bundle (with preview mode)...');
    const loaderData = await api.fetchLoaderData([projectId], {
      platform: 'react',
      preview: true
    });
    
    console.log('\n--- PROJECT STRUCTURE ---');
    console.log(`Projects in bundle: ${loaderData.projects?.length || 0}`);
    
    if (loaderData.projects && loaderData.projects.length > 0) {
      const mainProject = loaderData.projects.find(p => p.id === projectId);
      if (mainProject) {
        console.log(`\nMain Project: ${mainProject.name}`);
        console.log(`Version: ${mainProject.version}`);
        console.log(`Components: ${mainProject.components?.length || 0}`);
        console.log(`Icons: ${mainProject.icons?.length || 0}`);
        console.log(`Images: ${mainProject.images?.length || 0}`);
        
        if (mainProject.components && mainProject.components.length > 0) {
          console.log('\n--- COMPONENTS ---');
          mainProject.components.forEach((comp, idx) => {
            console.log(`${idx + 1}. ${comp.name} (${comp.type || 'component'})`);
            if (comp.path) console.log(`   Path: ${comp.path}`);
            console.log(`   ID: ${comp.id}`);
            if (comp.metadata) {
              console.log(`   Metadata:`, JSON.stringify(comp.metadata, null, 2));
            }
          });
        }
        
        if (mainProject.globalVariants && mainProject.globalVariants.length > 0) {
          console.log('\n--- GLOBAL VARIANTS ---');
          mainProject.globalVariants.forEach((variant, idx) => {
            console.log(`${idx + 1}. ${variant.name}`);
            console.log(`   Options:`, variant.variants?.map(v => v.name).join(', ') || 'none');
          });
        }
        
        if (mainProject.styleTokens && Object.keys(mainProject.styleTokens).length > 0) {
          console.log('\n--- STYLE TOKENS ---');
          Object.entries(mainProject.styleTokens).forEach(([key, value]) => {
            console.log(`${key}:`, typeof value === 'object' ? JSON.stringify(value).substring(0, 100) + '...' : value);
          });
        }
      }
    }
    
    console.log('\n--- MODULES ---');
    console.log(`Total modules: ${loaderData.modules?.length || 0}`);
    if (loaderData.modules && loaderData.modules.length > 0) {
      const moduleTypes = {};
      loaderData.modules.forEach(mod => {
        const type = mod.type || 'unknown';
        moduleTypes[type] = (moduleTypes[type] || 0) + 1;
      });
      console.log('Module types:', moduleTypes);
    }
    
    console.log('\n--- BUNDLE SUMMARY ---');
    console.log('Bundle keys:', Object.keys(loaderData).join(', '));
    
    // Save full data to file for inspection
    fs.writeFileSync('plasmic-api-data.json', JSON.stringify(loaderData, null, 2));
    console.log('\nFull API response saved to: plasmic-api-data.json');
    
    console.log('\n===================================');
    console.log('EXPLORATION COMPLETE');
    console.log('===================================\n');
    
  } catch (error) {
    console.error('Error exploring Plasmic API:', error);
    process.exit(1);
  }
}

main();

/**
 * Component registry using Vite's import.meta.glob for reliable dynamic loading.
 * 
 * This approach:
 * - Allows bundler to resolve all components at build time
 * - Enables proper code-splitting (each component = separate chunk)
 * - Avoids alias resolution issues with fully dynamic imports
 */

// Glob all wrapper components in the components directory
const modules = import.meta.glob("../../components/*.tsx");

/**
 * Dynamically load a synced Plasmic component by name.
 * 
 * @param componentName - The exact component name (e.g., "MyFunnel1_Step1")
 * @returns The component or null if not found
 */
export async function loadSyncedComponent(
  componentName: string
): Promise<React.ComponentType<any> | null> {
  const key = `../../components/${componentName}.tsx`;
  const importer = modules[key];
  
  if (!importer) {
    console.warn(`Component not found: ${componentName}`);
    return null;
  }

  const mod: any = await importer();
  return mod.default ?? null;
}

/**
 * Check if a component exists in the registry without loading it.
 */
export function hasComponent(componentName: string): boolean {
  const key = `../../components/${componentName}.tsx`;
  return key in modules;
}

/**
 * Get all registered component names.
 */
export function getRegisteredComponents(): string[] {
  return Object.keys(modules).map(key => {
    const match = key.match(/\/([^/]+)\.tsx$/);
    return match ? match[1] : "";
  }).filter(Boolean);
}

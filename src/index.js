import Resolver from '@forge/resolver';

const resolver = new Resolver();

resolver.define('getText', (req) => {
  console.log('getText called');
  return { success: true };
});

resolver.define('getProjects', async (req) => {
  console.log('getProjects called');
  return { success: true, projects: [] };
});

export const handler = resolver.getDefinitions();

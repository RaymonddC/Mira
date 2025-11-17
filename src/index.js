import { handler as aiHandler } from './ai-handler';
import { handler as jiraHandler } from './jira-handler';

// Merge all resolver definitions
export const handler = {
  ...aiHandler,
  ...jiraHandler
};
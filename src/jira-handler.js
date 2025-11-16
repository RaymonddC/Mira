import api from '@forge/api';
import Resolver from '@forge/resolver';

const resolver = new Resolver();

/**
 * Create a Jira issue with the generated ticket data
 */
resolver.define('createIssue', async ({ payload, context }) => {
  console.log('createIssue called with payload:', payload);

  const { ticketData, projectKey, issueTypeId } = payload;

  if (!ticketData || !projectKey) {
    return {
      success: false,
      error: 'Ticket data and project key are required'
    };
  }

  try {
    // Format acceptance criteria as description section
    const acceptanceCriteria = ticketData.acceptanceCriteria || [];
    const criteriaText = acceptanceCriteria.length > 0
      ? '\n\nh3. Acceptance Criteria\n' + acceptanceCriteria.map(c => `* ${c}`).join('\n')
      : '';

    const fullDescription = `${ticketData.description}${criteriaText}`;

    // Map priority names to Jira priority IDs
    const priorityMap = {
      'Highest': '1',
      'High': '2',
      'Medium': '3',
      'Low': '4',
      'Lowest': '5'
    };

    const issuePayload = {
      fields: {
        project: {
          key: projectKey
        },
        summary: ticketData.title,
        description: fullDescription,
        issuetype: {
          id: issueTypeId || '10001' // Default to Story
        }
      }
    };

    // Add optional fields
    if (ticketData.priority && priorityMap[ticketData.priority]) {
      issuePayload.fields.priority = {
        id: priorityMap[ticketData.priority]
      };
    }

    if (ticketData.labels && ticketData.labels.length > 0) {
      issuePayload.fields.labels = ticketData.labels;
    }

    // Add story points if available (custom field - adjust field ID as needed)
    if (ticketData.estimatedStoryPoints) {
      issuePayload.fields.customfield_10016 = ticketData.estimatedStoryPoints;
    }

    console.log('Creating issue with payload:', JSON.stringify(issuePayload, null, 2));

    const response = await api.asApp().requestJira('/rest/api/3/issue', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(issuePayload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create issue: ${response.status} - ${errorText}`);
    }

    const createdIssue = await response.json();

    return {
      success: true,
      issueKey: createdIssue.key,
      issueId: createdIssue.id,
      issueUrl: `${context.siteUrl}/browse/${createdIssue.key}`
    };
  } catch (error) {
    console.error('Error creating issue:', error);
    return {
      success: false,
      error: error.message
    };
  }
});

/**
 * Get available projects for the current user
 */
resolver.define('getProjects', async () => {
  try {
    const response = await api.asApp().requestJira('/rest/api/3/project', {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`);
    }

    const projects = await response.json();

    return {
      success: true,
      projects: projects.map(p => ({
        key: p.key,
        name: p.name,
        id: p.id
      }))
    };
  } catch (error) {
    console.error('Error fetching projects:', error);
    return {
      success: false,
      error: error.message,
      projects: []
    };
  }
});

/**
 * Get issue types for a specific project
 */
resolver.define('getIssueTypes', async ({ payload }) => {
  const { projectKey } = payload;

  try {
    const response = await api.asApp().requestJira(`/rest/api/3/project/${projectKey}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch issue types: ${response.status}`);
    }

    const project = await response.json();

    return {
      success: true,
      issueTypes: project.issueTypes.map(it => ({
        id: it.id,
        name: it.name,
        iconUrl: it.iconUrl
      }))
    };
  } catch (error) {
    console.error('Error fetching issue types:', error);
    return {
      success: false,
      error: error.message,
      issueTypes: []
    };
  }
});

export const createIssue = resolver.getDefinitions();

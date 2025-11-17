import api, { fetch } from '@forge/api';
import Resolver from '@forge/resolver';

const resolver = new Resolver();

/**
 * Generate ticket details using AI from unstructured text
 * Supports both OpenAI GPT-4 and Claude API
 */
resolver.define('generateTicket', async ({ payload }) => {
  console.log('generateTicket called with payload:', payload);

  const { inputText, aiProvider = 'openai' } = payload;

  if (!inputText || inputText.trim().length === 0) {
    return {
      success: false,
      error: 'Input text is required',
    };
  }

  try {
    let ticketData;

    if (aiProvider === 'claude') {
      ticketData = await generateWithClaude(inputText);
    } else {
      ticketData = await generateWithOpenAI(inputText);
    }

    return {
      success: true,
      data: ticketData,
    };
  } catch (error) {
    console.error('Error generating ticket:', error);
    return {
      success: false,
      error: error.message,
    };
  }
});

/**
 * Generate ticket using OpenAI GPT-4
 */
async function generateWithOpenAI(inputText) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OpenAI API key not configured. Please set OPENAI_API_KEY environment variable.');
  }

  const prompt = `You are a Jira ticket creation assistant. Analyze the following unstructured text and extract structured information to create a Jira ticket.

Input text:
"""
${inputText}
"""

Please provide a JSON response with the following structure:
{
  "title": "A clear, concise ticket title (max 100 chars)",
  "description": "Detailed description in Jira markdown format",
  "acceptanceCriteria": ["List of", "acceptance criteria", "as bullet points"],
  "priority": "Highest|High|Medium|Low|Lowest",
  "issueType": "Story|Task|Bug|Epic",
  "labels": ["relevant", "labels"],
  "estimatedStoryPoints": 1-13,
  "suggestedAssignee": "role or team if mentioned, otherwise null"
}

Ensure the response is valid JSON only, no additional text.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that converts unstructured text into structured Jira tickets. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${errorData}`);
  }

  const data = await response.json();
  const content = data.choices[0].message.content;

  // Parse JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to extract JSON from AI response');
  }

  const ticketData = JSON.parse(jsonMatch[0]);
  return ticketData;
}

/**
 * Generate ticket using Claude API
 */
async function generateWithClaude(inputText) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('Anthropic API key not configured. Please set ANTHROPIC_API_KEY environment variable.');
  }

  const prompt = `Analyze the following unstructured text and extract structured information to create a Jira ticket.

Input text:
"""
${inputText}
"""

Provide a JSON response with this structure:
{
  "title": "A clear, concise ticket title (max 100 chars)",
  "description": "Detailed description in Jira markdown format",
  "acceptanceCriteria": ["List of", "acceptance criteria", "as bullet points"],
  "priority": "Highest|High|Medium|Low|Lowest",
  "issueType": "Story|Task|Bug|Epic",
  "labels": ["relevant", "labels"],
  "estimatedStoryPoints": 1-13,
  "suggestedAssignee": "role or team if mentioned, otherwise null"
}

Return only valid JSON, no additional text.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`Claude API error: ${response.status} - ${errorData}`);
  }

  const data = await response.json();
  const content = data.content[0].text;

  // Parse JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to extract JSON from AI response');
  }

  const ticketData = JSON.parse(jsonMatch[0]);
  return ticketData;
}

export const handler = resolver.getDefinitions();

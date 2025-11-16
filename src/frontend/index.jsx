import React, { useState, useEffect } from 'react';
import ForgeReconciler, { Text, Form, TextArea, Select, Button, Strong, Em, Code, Fragment, useProductContext, invoke } from '@forge/react';
import { view } from '@forge/bridge';

const App = () => {
  const context = useProductContext();
  const [inputText, setInputText] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedIssueType, setSelectedIssueType] = useState('');
  const [aiProvider, setAiProvider] = useState('openai');
  const [projects, setProjects] = useState([]);
  const [issueTypes, setIssueTypes] = useState([]);
  const [generatedTicket, setGeneratedTicket] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Load projects on mount
  useEffect(() => {
    loadProjects();
  }, []);

  // Load issue types when project changes
  useEffect(() => {
    if (selectedProject) {
      loadIssueTypes(selectedProject);
    }
  }, [selectedProject]);

  const loadProjects = async () => {
    try {
      const result = await invoke('getProjects', {});
      if (result.success && result.projects) {
        setProjects(result.projects);
        if (result.projects.length > 0) {
          setSelectedProject(result.projects[0].key);
        }
      }
    } catch (err) {
      console.error('Error loading projects:', err);
      setError('Failed to load projects');
    }
  };

  const loadIssueTypes = async (projectKey) => {
    try {
      const result = await invoke('getIssueTypes', { projectKey });
      if (result.success && result.issueTypes) {
        setIssueTypes(result.issueTypes);
        if (result.issueTypes.length > 0) {
          setSelectedIssueType(result.issueTypes[0].id);
        }
      }
    } catch (err) {
      console.error('Error loading issue types:', err);
    }
  };

  const handleGenerateTicket = async () => {
    setError(null);
    setSuccess(null);
    setGeneratedTicket(null);

    if (!inputText.trim()) {
      setError('Please enter some text to generate a ticket');
      return;
    }

    setIsGenerating(true);

    try {
      const result = await invoke('generateTicket', {
        inputText,
        aiProvider
      });

      if (result.success) {
        setGeneratedTicket(result.data);
        setSuccess('Ticket generated successfully! Review and create below.');
      } else {
        setError(result.error || 'Failed to generate ticket');
      }
    } catch (err) {
      console.error('Error generating ticket:', err);
      setError('An error occurred while generating the ticket');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateIssue = async () => {
    setError(null);
    setSuccess(null);

    if (!generatedTicket) {
      setError('No ticket data to create');
      return;
    }

    if (!selectedProject || !selectedIssueType) {
      setError('Please select a project and issue type');
      return;
    }

    setIsCreating(true);

    try {
      const result = await invoke('createIssue', {
        ticketData: generatedTicket,
        projectKey: selectedProject,
        issueTypeId: selectedIssueType
      });

      if (result.success) {
        setSuccess(`Issue ${result.issueKey} created successfully!`);
        // Clear the form
        setInputText('');
        setGeneratedTicket(null);
      } else {
        setError(result.error || 'Failed to create issue');
      }
    } catch (err) {
      console.error('Error creating issue:', err);
      setError('An error occurred while creating the issue');
    } finally {
      setIsCreating(false);
    }
  };

  const sampleTexts = {
    meeting: `Meeting Notes - Sprint Planning
Date: 2025-11-12
Attendees: Product Team

Discussion:
- Users are complaining about slow page load times on the dashboard
- Performance metrics show average load time of 8 seconds
- Need to optimize database queries and implement caching
- Should be completed before next release
- Testing required on staging environment`,

    chat: `[11:23 AM] Sarah: Hey team, we got another bug report
[11:24 AM] Sarah: Users can't upload files larger than 5MB
[11:25 AM] Mike: That's because of the nginx config
[11:26 AM] Mike: We need to update the client_max_body_size setting
[11:27 AM] Sarah: Can someone pick this up today? It's blocking customers
[11:28 AM] Mike: I'll take it, should be a quick fix`,

    email: `Subject: Feature Request - Dark Mode Support

Hi Team,

Several enterprise customers have requested dark mode support for the application. This would improve usability for users working in low-light environments and align with modern UI standards.

Requirements:
- Toggle switch in user settings
- Persist preference across sessions
- Apply to all screens and components
- Maintain accessibility standards (WCAG AA)

Priority: Medium
Target: Q1 2026

Best regards,
Product Manager`
  };

  return (
    <Fragment>
      <Text>
        <Strong>AI Ticket Generator</Strong>
      </Text>
      <Text>
        <Em>Transform unstructured text into structured Jira tickets using AI</Em>
      </Text>

      <Form onSubmit={handleGenerateTicket}>
        <Select
          label="AI Provider"
          name="aiProvider"
          value={aiProvider}
          onChange={(value) => setAiProvider(value)}
        >
          <option value="openai">OpenAI GPT-4</option>
          <option value="claude">Claude 3.5 Sonnet</option>
        </Select>

        <TextArea
          label="Input Text"
          name="inputText"
          placeholder="Paste meeting notes, chat logs, emails, or any unstructured text here..."
          value={inputText}
          onChange={(value) => setInputText(value)}
          isRequired
        />

        <Text>
          <Strong>Try sample text:</Strong>
        </Text>
        <Button
          text="Meeting Notes"
          onClick={() => setInputText(sampleTexts.meeting)}
        />
        <Button
          text="Chat Log"
          onClick={() => setInputText(sampleTexts.chat)}
        />
        <Button
          text="Email"
          onClick={() => setInputText(sampleTexts.email)}
        />

        <Button
          text={isGenerating ? 'Generating...' : 'Generate Ticket with AI'}
          appearance="primary"
          isDisabled={isGenerating || !inputText.trim()}
        />
      </Form>

      {error && (
        <Text>
          <Strong>Error: </Strong>{error}
        </Text>
      )}

      {success && (
        <Text>
          <Strong>Success: </Strong>{success}
        </Text>
      )}

      {generatedTicket && (
        <Fragment>
          <Text>
            <Strong>Generated Ticket Preview</Strong>
          </Text>

          <Text>
            <Strong>Title:</Strong> {generatedTicket.title}
          </Text>

          <Text>
            <Strong>Issue Type:</Strong> {generatedTicket.issueType}
          </Text>

          <Text>
            <Strong>Priority:</Strong> {generatedTicket.priority}
          </Text>

          <Text>
            <Strong>Description:</Strong>
          </Text>
          <Code text={generatedTicket.description} />

          {generatedTicket.acceptanceCriteria && generatedTicket.acceptanceCriteria.length > 0 && (
            <Fragment>
              <Text>
                <Strong>Acceptance Criteria:</Strong>
              </Text>
              {generatedTicket.acceptanceCriteria.map((criteria, index) => (
                <Text key={index}>• {criteria}</Text>
              ))}
            </Fragment>
          )}

          {generatedTicket.labels && generatedTicket.labels.length > 0 && (
            <Text>
              <Strong>Labels:</Strong> {generatedTicket.labels.join(', ')}
            </Text>
          )}

          {generatedTicket.estimatedStoryPoints && (
            <Text>
              <Strong>Estimated Story Points:</Strong> {generatedTicket.estimatedStoryPoints}
            </Text>
          )}

          <Form onSubmit={handleCreateIssue}>
            <Select
              label="Project"
              name="project"
              value={selectedProject}
              onChange={(value) => setSelectedProject(value)}
              isRequired
            >
              {projects.map(project => (
                <option key={project.key} value={project.key}>
                  {project.name} ({project.key})
                </option>
              ))}
            </Select>

            <Select
              label="Issue Type"
              name="issueType"
              value={selectedIssueType}
              onChange={(value) => setSelectedIssueType(value)}
              isRequired
            >
              {issueTypes.map(issueType => (
                <option key={issueType.id} value={issueType.id}>
                  {issueType.name}
                </option>
              ))}
            </Select>

            <Button
              text={isCreating ? 'Creating...' : 'Create Jira Issue'}
              appearance="primary"
              isDisabled={isCreating || !selectedProject || !selectedIssueType}
            />
          </Form>
        </Fragment>
      )}
    </Fragment>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

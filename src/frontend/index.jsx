import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { invoke } from '@forge/bridge';

const App = () => {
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

  const handleGenerateTicket = async (e) => {
    e.preventDefault();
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

  const handleCreateIssue = async (e) => {
    e.preventDefault();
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
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>AI Ticket Generator</h2>
      <p style={{ fontStyle: 'italic', color: '#666' }}>
        Transform unstructured text into structured Jira tickets using AI
      </p>

      <form onSubmit={handleGenerateTicket}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            AI Provider
          </label>
          <select
            value={aiProvider}
            onChange={(e) => setAiProvider(e.target.value)}
            style={{ width: '100%', padding: '8px', fontSize: '14px' }}
          >
            <option value="openai">OpenAI GPT-4</option>
            <option value="claude">Claude 3.5 Sonnet</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Input Text *
          </label>
          <textarea
            placeholder="Paste meeting notes, chat logs, emails, or any unstructured text here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            required
            style={{
              width: '100%',
              minHeight: '150px',
              padding: '8px',
              fontSize: '14px',
              fontFamily: 'monospace'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <strong>Try sample text:</strong>
          <div style={{ marginTop: '5px' }}>
            <button
              type="button"
              onClick={() => setInputText(sampleTexts.meeting)}
              style={{ marginRight: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Meeting Notes
            </button>
            <button
              type="button"
              onClick={() => setInputText(sampleTexts.chat)}
              style={{ marginRight: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Chat Log
            </button>
            <button
              type="button"
              onClick={() => setInputText(sampleTexts.email)}
              style={{ padding: '5px 10px', cursor: 'pointer' }}
            >
              Email
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGenerating || !inputText.trim()}
          style={{
            padding: '10px 20px',
            backgroundColor: isGenerating || !inputText.trim() ? '#ccc' : '#0052CC',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: isGenerating || !inputText.trim() ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          {isGenerating ? 'Generating...' : 'Generate Ticket with AI'}
        </button>
      </form>

      {error && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#ffebee', border: '1px solid #f44336', borderRadius: '3px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {success && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e8f5e9', border: '1px solid #4caf50', borderRadius: '3px' }}>
          <strong>Success:</strong> {success}
        </div>
      )}

      {generatedTicket && (
        <div style={{ marginTop: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '3px', backgroundColor: '#f9f9f9' }}>
          <h3>Generated Ticket Preview</h3>

          <div style={{ marginBottom: '10px' }}>
            <strong>Title:</strong> {generatedTicket.title}
          </div>

          <div style={{ marginBottom: '10px' }}>
            <strong>Issue Type:</strong> {generatedTicket.issueType}
          </div>

          <div style={{ marginBottom: '10px' }}>
            <strong>Priority:</strong> {generatedTicket.priority}
          </div>

          <div style={{ marginBottom: '10px' }}>
            <strong>Description:</strong>
            <pre style={{ backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '3px', overflow: 'auto' }}>
              {generatedTicket.description}
            </pre>
          </div>

          {generatedTicket.acceptanceCriteria && generatedTicket.acceptanceCriteria.length > 0 && (
            <div style={{ marginBottom: '10px' }}>
              <strong>Acceptance Criteria:</strong>
              <ul>
                {generatedTicket.acceptanceCriteria.map((criteria, index) => (
                  <li key={index}>{criteria}</li>
                ))}
              </ul>
            </div>
          )}

          {generatedTicket.labels && generatedTicket.labels.length > 0 && (
            <div style={{ marginBottom: '10px' }}>
              <strong>Labels:</strong> {generatedTicket.labels.join(', ')}
            </div>
          )}

          {generatedTicket.estimatedStoryPoints && (
            <div style={{ marginBottom: '10px' }}>
              <strong>Estimated Story Points:</strong> {generatedTicket.estimatedStoryPoints}
            </div>
          )}

          <form onSubmit={handleCreateIssue} style={{ marginTop: '20px', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Project *
              </label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', fontSize: '14px' }}
              >
                {projects.map(project => (
                  <option key={project.key} value={project.key}>
                    {project.name} ({project.key})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Issue Type *
              </label>
              <select
                value={selectedIssueType}
                onChange={(e) => setSelectedIssueType(e.target.value)}
                required
                style={{ width: '100%', padding: '8px', fontSize: '14px' }}
              >
                {issueTypes.map(issueType => (
                  <option key={issueType.id} value={issueType.id}>
                    {issueType.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={isCreating || !selectedProject || !selectedIssueType}
              style={{
                padding: '10px 20px',
                backgroundColor: isCreating || !selectedProject || !selectedIssueType ? '#ccc' : '#0052CC',
                color: 'white',
                border: 'none',
                borderRadius: '3px',
                cursor: isCreating || !selectedProject || !selectedIssueType ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              {isCreating ? 'Creating...' : 'Create Jira Issue'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);

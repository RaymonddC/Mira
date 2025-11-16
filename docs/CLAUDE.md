# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AI Ticket Generator** is an Atlassian Forge app built for Codegeist 2025 Hackathon. It uses AI (OpenAI GPT-4 or Claude 3.5 Sonnet) to convert unstructured text (meeting notes, chat logs, emails) into structured Jira tickets with automatic field population.

## Development Commands

### Initial Setup
```bash
# Install dependencies
npm install

# Login to Forge (first time only)
forge login

# Configure API keys (choose one or both)
forge variables set --encrypt OPENAI_API_KEY your_openai_key_here
forge variables set --encrypt ANTHROPIC_API_KEY your_anthropic_key_here
```

### Build & Deploy
```bash
# Build the app
npm run build
# or
forge build

# Deploy to Forge
npm run deploy
# or
forge deploy

# Install on Jira site
npm run install
# or
forge install
```

### Development Mode
```bash
# Run with hot reloading (faster development)
npm run tunnel
# or
forge tunnel

# View logs
forge logs
```

### Linting
```bash
npm run lint
```

## Architecture

### Module Structure

**Forge Modules (manifest.yml)**
- `jira:issuePanel` - Panel shown on issue view pages
- `jira:globalPage` - Standalone page accessible from Apps menu
- `function` resolvers - Backend handlers for UI and business logic

**Backend Functions (src/)**

1. **index.js** - Main resolver
   - Entry point for Forge UI communication
   - Handles basic UI resolver methods

2. **ai-handler.js** - AI Integration
   - `generateTicket()` - Main AI processing function
   - `generateWithOpenAI()` - OpenAI GPT-4 integration
   - `generateWithClaude()` - Claude 3.5 Sonnet integration
   - Accepts unstructured text, returns structured JSON with:
     - title, description, acceptanceCriteria
     - priority, issueType, labels, estimatedStoryPoints

3. **jira-handler.js** - Jira API Operations
   - `createIssue()` - Creates Jira issue with generated data
   - `getProjects()` - Fetches available projects
   - `getIssueTypes()` - Fetches issue types for selected project
   - Uses `api.asApp()` for authenticated Jira requests

**Frontend (src/frontend/)**

- **index.jsx** - React UI component
  - Uses Forge UI Kit (@forge/react)
  - Manages state for input, AI provider selection, generated tickets
  - Handles project/issue type selection
  - Includes sample text templates for quick testing

### Data Flow

```
User Input (Text)
  → Frontend (index.jsx)
  → invoke('generateTicket')
  → ai-handler.js (calls OpenAI/Claude API)
  → Returns structured ticket data
  → Frontend displays preview
  → User selects project/issue type
  → invoke('createIssue')
  → jira-handler.js (calls Jira API)
  → Issue created in Jira
```

### Key Technical Decisions

**Dual AI Provider Support**
- Both OpenAI and Claude supported
- Abstracted behind common interface
- User can choose based on preference
- API keys stored as encrypted Forge variables

**Security**
- API keys never exposed to frontend
- All external calls through Forge secure fetch
- Input validation on all user inputs
- Proper error handling with no information leakage

**UI/UX**
- Forge UI Kit components for native Jira look
- Loading states during async operations
- Clear error messages
- Sample templates to reduce friction
- Preview before creation (review step)

## Common Development Tasks

### Adding a New AI Provider

1. Add API endpoint to `manifest.yml` external fetch permissions
2. Create new function in `ai-handler.js` (e.g., `generateWithNewAI()`)
3. Add logic to `generateTicket()` resolver to route based on provider
4. Update frontend dropdown in `src/frontend/index.jsx`
5. Document API key setup in README.md

### Adding New Fields to Ticket Generation

1. Update AI prompt in `ai-handler.js` to request new field
2. Update JSON parsing to extract new field
3. Update `createIssue()` in `jira-handler.js` to include field
4. Update frontend preview in `index.jsx` to display field
5. Test with sample data

### Modifying UI

1. Edit `src/frontend/index.jsx`
2. Use Forge UI Kit components (@forge/react)
3. Test with `forge tunnel` for hot reloading
4. Follow Forge UI Kit documentation: https://developer.atlassian.com/platform/forge/ui-kit/

### Debugging

**View Logs**
```bash
forge logs --follow
```

**Common Issues**
- API key not set: Check with `forge variables list`
- Permission denied: Verify manifest.yml scopes and reinstall
- Module not rendering: Check manifest.yml module configuration
- Function not found: Ensure function is exported and defined in manifest

### Testing

**Manual Testing Checklist**
1. Test with OpenAI provider
2. Test with Claude provider
3. Test all three sample templates
4. Test custom input (various lengths)
5. Test error scenarios (invalid API key)
6. Test in different Jira projects
7. Test with different issue types

**Edge Cases**
- Empty input
- Very long input (>5000 chars)
- Special characters and formatting
- Network failures
- API rate limits

## Important Files

- `manifest.yml` - Forge app configuration (modules, permissions)
- `package.json` - Dependencies and scripts
- `src/index.js` - Main resolver entry point
- `src/ai-handler.js` - AI integration logic
- `src/jira-handler.js` - Jira API operations
- `src/frontend/index.jsx` - React UI component
- `README.md` - Installation and usage guide
- `CODEGEIST_SUBMISSION.md` - Hackathon submission details
- `DEMO_VIDEO_SCRIPT.md` - Video recording guide
- `JUDGING_CRITERIA.md` - Scoring strategy

## API Integration Notes

### OpenAI Integration
- Model: `gpt-4-turbo-preview`
- Endpoint: `https://api.openai.com/v1/chat/completions`
- Authentication: Bearer token in header
- Response: JSON with `choices[0].message.content`

### Claude Integration
- Model: `claude-3-5-sonnet-20241022`
- Endpoint: `https://api.anthropic.com/v1/messages`
- Authentication: `x-api-key` header
- Response: JSON with `content[0].text`

### Jira API
- Base: `/rest/api/3/`
- Authentication: Via `api.asApp()` (Forge handles OAuth)
- Key endpoints:
  - `POST /issue` - Create issue
  - `GET /project` - List projects
  - `GET /project/{key}` - Get project details with issue types

## Forge-Specific Considerations

**Environment Variables**
- Set with `forge variables set --encrypt KEY value`
- Access with `process.env.KEY` in backend
- Never accessible from frontend (security)

**Async/Await**
- All Forge API calls are async
- Use try-catch for error handling
- Return structured responses: `{ success: boolean, data/error: any }`

**Frontend-Backend Communication**
- Use `invoke('functionName', payload)` from frontend
- Define resolvers in backend with `resolver.define()`
- Export with `resolver.getDefinitions()`

**Permissions**
- Define in `manifest.yml` under `permissions.scopes`
- Changes require reinstall: `forge install --upgrade`
- Test with minimum required permissions

**External Fetch**
- Whitelist domains in `manifest.yml` under `permissions.external.fetch`
- Use Forge's `fetch` function (imported from `@forge/api`)
- CORS handled by Forge platform

## Code Style Guidelines

- Use TypeScript-style JSDoc comments
- Export functions explicitly
- Use async/await over promises
- Validate all user inputs
- Return consistent response structure: `{ success, data/error }`
- Log errors with context: `console.error('Context:', error)`
- Use descriptive variable names
- Keep functions focused (single responsibility)

## Deployment Checklist

Before deploying:
- [ ] All functions have error handling
- [ ] API keys are set via forge variables
- [ ] Manifest permissions are minimal but sufficient
- [ ] Frontend has loading states
- [ ] Error messages are user-friendly
- [ ] README is up to date
- [ ] Sample data works correctly
- [ ] Tested in clean Jira instance

## Resources

- Forge Documentation: https://developer.atlassian.com/platform/forge/
- Forge UI Kit: https://developer.atlassian.com/platform/forge/ui-kit/
- Jira REST API: https://developer.atlassian.com/cloud/jira/platform/rest/v3/
- OpenAI API: https://platform.openai.com/docs
- Claude API: https://docs.anthropic.com/claude/reference
- Codegeist: https://codegeist.devpost.com/

## Support

For questions or issues:
- Check README.md troubleshooting section
- View Forge logs: `forge logs`
- Atlassian Community: https://community.developer.atlassian.com/
- GitHub Issues: [Your Repo URL]

# Complete Guide - Mira AI Ticket Generator

**Version:** 2.1.0
**Status:** ✅ Deployed and Ready
**Last Updated:** 2025-11-13

---

## 📊 Current Status

- **App Name:** Mira - AI Ticket Generator
- **App ID:** ari:cloud:ecosystem::app/6cfd37fe-81cb-431f-9489-a41a1995da5e
- **Version:** 2.1.0
- **Environment:** Development
- **Forge CLI:** 12.8.0
- **Runtime:** Node.js 20.x
- **OpenAI API:** ✅ Configured
- **Deployment:** ✅ Complete
- **Next Step:** Install on Jira

---

## 🚀 Quick Install (App Already Deployed!)

Run these commands in your terminal:

```bash
cd /mnt/d/raymond/Documents/DESKTOP/Projects/Mira

export FORGE_EMAIL="your-email@example.com"
export FORGE_API_TOKEN="your-atlassian-api-token"

forge install
```

Select your Jira Cloud site when prompted. **That's it!**

---

## 📖 Table of Contents

1. [Installation](#installation)
2. [Usage](#usage)
3. [Common Commands](#common-commands)
4. [Troubleshooting](#troubleshooting)
5. [Development](#development)
6. [Architecture](#architecture)

---

## 🔧 Installation

### Prerequisites

- Node.js 18.x or 20.x
- Forge CLI 12.8.0+
- Atlassian account with Jira Cloud
- OpenAI or Anthropic API key

### First-Time Setup (If Not Deployed)

#### 1. Install Forge CLI

```bash
npm install -g @forge/cli@latest
forge --version  # Should be 12.8.0+
```

#### 2. Set Authentication

```bash
export FORGE_EMAIL="your-email@example.com"
export FORGE_API_TOKEN="your-api-token"
forge whoami  # Verify authentication
```

Get token from: https://id.atlassian.com/manage-profile/security/api-tokens

#### 3. Install Dependencies

```bash
cd /mnt/d/raymond/Documents/DESKTOP/Projects/Mira
npm install
```

#### 4. Configure AI Provider

```bash
# For OpenAI (recommended)
forge variables set --encrypt OPENAI_API_KEY "sk-..."

# Or for Claude
forge variables set --encrypt ANTHROPIC_API_KEY "sk-ant-..."
```

#### 5. Deploy

```bash
forge deploy
```

#### 6. Install on Jira

```bash
forge install
```

---

## 💡 Usage

### In Jira Issues

1. Open any Jira issue
2. Look for "AI Ticket Generator" in the right sidebar
3. Choose a sample template or enter custom text
4. Select AI provider (OpenAI or Claude)
5. Click "Generate Ticket with AI"
6. Review the generated content
7. Click "Create Jira Issue"

### From Global Page

1. Go to Apps → AI Ticket Generator
2. Follow the same workflow

### Example Input

```
Meeting Notes - Sprint Planning
Date: 2025-11-12

Discussion:
- Dashboard performance is slow (8 second load time)
- Need to optimize database queries
- Implement caching layer
- Target: <2 seconds load time
- Priority: High
```

### Generated Output

- **Title:** "Optimize dashboard performance - reduce load time to <2s"
- **Description:** Formatted issue description
- **Acceptance Criteria:**
  - Database queries optimized
  - Caching implemented
  - Load time under 2 seconds
- **Priority:** High
- **Issue Type:** Task
- **Labels:** performance, optimization, dashboard
- **Story Points:** 5

---

## 📝 Common Commands

### Authentication

```bash
# Set environment (do this first in every terminal session)
export FORGE_EMAIL="your-email@example.com"
export FORGE_API_TOKEN="your-atlassian-api-token"

# Verify authentication
forge whoami
```

### Deployment

```bash
# Deploy app (includes automatic build)
forge deploy

# Install on Jira site
forge install

# Upgrade existing installation
forge install --upgrade
```

### Variables

```bash
# List all environment variables
forge variables list

# Set OpenAI key
forge variables set --encrypt OPENAI_API_KEY "sk-..."

# Set Anthropic key
forge variables set --encrypt ANTHROPIC_API_KEY "sk-ant-..."

# Delete a variable
forge variables delete VARIABLE_NAME
```

### Development

```bash
# Run with hot reloading
forge tunnel

# View logs in real-time
forge logs --follow

# View recent logs
forge logs

# Check installed apps
forge install list
```

### Cleanup

```bash
# Uninstall from Jira
forge uninstall

# Remove deployment (careful!)
forge undeploy
```

---

## 🔍 Troubleshooting

### "Not logged in" error

```bash
# Re-export environment variables
export FORGE_EMAIL="your-email@example.com"
export FORGE_API_TOKEN="your-atlassian-api-token"
forge whoami
```

### App not showing in Jira

```bash
# Check if installed
forge install list

# Reinstall
forge install

# Or upgrade
forge install --upgrade

# Wait 2-3 minutes, then hard refresh Jira (Ctrl+Shift+R)
```

### AI generation fails

```bash
# Check logs for errors
forge logs --follow

# Verify API key is set
forge variables list

# Test if key is valid (check OpenAI/Anthropic dashboard)
```

### Deployment errors

```bash
# Verify authentication
forge whoami

# Check Forge CLI version
forge --version  # Should be 12.8.0+

# Lint manifest
forge lint

# Deploy with verbose output
forge deploy --verbose
```

### "Prompts can not be meaningfully rendered"

This error occurs when running interactive commands (`forge register`, `forge install`) through automation. Run these commands in a regular terminal.

---

## 🛠️ Development

### Project Structure

```
Mira/
├── src/
│   ├── index.js              # Main resolver
│   ├── ai-handler.js         # AI integration
│   ├── jira-handler.js       # Jira operations
│   └── frontend/
│       ├── index.html        # UI entry point
│       ├── index.jsx         # React component
│       └── package.json      # Frontend dependencies
├── docs/                     # Documentation
├── manifest.yml              # Forge configuration
├── package.json              # Backend dependencies
└── .env                      # Environment variables (template)
```

### Making Changes

1. Edit code in `src/` directory
2. Deploy changes: `forge deploy`
3. Test in Jira (hard refresh browser)
4. Check logs: `forge logs --follow`

### Local Development

```bash
# Run locally with hot reloading
forge tunnel

# This allows you to test changes without deploying
# Changes reflect in real-time
```

### Adding New Features

1. Modify source files
2. Test locally with `forge tunnel`
3. Deploy: `forge deploy`
4. Verify in Jira

---

## 🏗️ Architecture

### Backend Functions

- **index.handler** - Main resolver, routes frontend requests
- **ai-handler.generateTicket** - Communicates with AI APIs
- **jira-handler.createIssue** - Creates Jira issues

### Frontend

- Custom UI built with React and Forge UI Kit
- Provides template selection and ticket preview
- Handles AI provider selection

### AI Integration

- **OpenAI GPT-4:** Chat completions API
- **Claude 3.5 Sonnet:** Messages API
- Temperature: 0.7
- Max tokens: 2000-4000

### Jira Integration

- Uses Forge API (`api.asApp()`)
- Read/write permissions for Jira work
- Supports all standard Jira issue types

---

## 🎯 Key Features

- **Dual AI Provider Support** - OpenAI GPT-4 and Claude 3.5 Sonnet
- **Smart Field Extraction** - Title, description, acceptance criteria, priority
- **Multiple Input Formats** - Meeting notes, chat logs, emails
- **Sample Templates** - Pre-built examples for quick testing
- **Real-time Preview** - Review before creating
- **One-Click Creation** - Direct Jira integration

---

## 📌 Quick Reference

### I want to...

**Install the app now**
→ Run `forge install` (see Quick Install section)

**See app logs**
→ `forge logs --follow`

**Make code changes**
→ Edit files, then `forge deploy`

**Test locally**
→ `forge tunnel`

**Check if installed**
→ `forge install list`

**Update API key**
→ `forge variables set --encrypt KEY_NAME "value"` then `forge deploy`

---

## 🆘 Support

For issues:
1. Check this guide
2. Run `forge logs` to see errors
3. Verify authentication with `forge whoami`
4. Check API keys with `forge variables list`
5. Contact: raymondchrisandy@gmail.com

---

## 🎉 You're Ready!

The app is deployed at version 2.1.0. Just run `forge install` and start using it in Jira!

**Good luck with Codegeist 2025!** 🚀

# Mira - AI Ticket Generator

Transform unstructured text into structured Jira tickets using AI.

**Codegeist 2025 Hackathon Submission**

[![Version](https://img.shields.io/badge/version-2.1.0-blue.svg)](https://github.com)
[![Status](https://img.shields.io/badge/status-deployed-success.svg)](https://github.com)
[![Forge](https://img.shields.io/badge/forge-12.8.0-orange.svg)](https://developer.atlassian.com/platform/forge/)

---

## ✅ Current Status

**The app is deployed and ready to install!**

- **Version:** 2.1.0
- **Environment:** Development
- **App ID:** ari:cloud:ecosystem::app/6cfd37fe-81cb-431f-9489-a41a1995da5e
- **Runtime:** Node.js 20.x
- **OpenAI API:** Configured ✅

---

## 🚀 Quick Install

```bash
cd /mnt/d/raymond/Documents/DESKTOP/Projects/Mira

export FORGE_EMAIL="your-email@example.com"
export FORGE_API_TOKEN="your-atlassian-api-token"

forge install
```

**That's it!** Select your Jira site when prompted.

---

## 📖 Documentation

All documentation is organized in the [`docs/`](./docs) folder:

### Essential Docs
- **[docs/GUIDE.md](./docs/GUIDE.md)** - Complete setup, usage, and troubleshooting guide (START HERE!)

### For Codegeist 2025
- **[docs/CODEGEIST_SUBMISSION.md](./docs/CODEGEIST_SUBMISSION.md)** - Submission materials
- **[docs/DEMO_VIDEO_SCRIPT.md](./docs/DEMO_VIDEO_SCRIPT.md)** - Demo recording guide
- **[docs/JUDGING_CRITERIA.md](./docs/JUDGING_CRITERIA.md)** - Scoring strategy
- **[docs/QUICK_START_JUDGES.md](./docs/QUICK_START_JUDGES.md)** - Judge evaluation guide

### For Developers
- **[docs/CLAUDE.md](./docs/CLAUDE.md)** - Development notes and architecture
- **[docs/PROJECT_SUMMARY.md](./docs/PROJECT_SUMMARY.md)** - Project overview

---

## ⭐ Features

- 🤖 **Dual AI Support** - OpenAI GPT-4 and Anthropic Claude 3.5 Sonnet
- ✨ **Smart Extraction** - Auto-generates title, description, acceptance criteria, priority
- 📝 **Multiple Formats** - Meeting notes, chat logs, emails, free-form text
- 🎯 **Sample Templates** - Pre-built examples for quick testing
- 👀 **Real-time Preview** - Review before creating
- ⚡ **One-Click Creation** - Direct Jira integration

---

## 🎯 Quick Start

### 1. Install the App

See [Quick Install](#-quick-install) section above.

### 2. Use in Jira

1. Open any Jira issue
2. Look for "AI Ticket Generator" in the right sidebar
3. Try the "Meeting Notes" template
4. Click "Generate Ticket with AI"
5. Review and create!

### 3. Example

**Input:**
```
Meeting Notes - Sprint Planning
Discussion: Dashboard is slow (8s load time)
Need to optimize queries and add caching
Priority: High
```

**Output:**
- Title: "Optimize dashboard performance - reduce load time to <2s"
- Description, acceptance criteria, labels automatically generated
- Priority: High
- Story points: 5

---

## 🛠️ Project Structure

```
Mira/
├── README.md                  # This file
├── docs/                      # All documentation
│   ├── GUIDE.md               # Complete guide (START HERE!)
│   ├── CODEGEIST_SUBMISSION.md
│   ├── DEMO_VIDEO_SCRIPT.md
│   ├── JUDGING_CRITERIA.md
│   ├── QUICK_START_JUDGES.md
│   ├── CLAUDE.md
│   └── PROJECT_SUMMARY.md
├── src/                       # Source code
│   ├── index.js               # Main resolver
│   ├── ai-handler.js          # AI integration
│   ├── jira-handler.js        # Jira operations
│   └── frontend/              # React UI
│       ├── index.html
│       ├── index.jsx
│       └── package.json
├── manifest.yml               # Forge configuration
├── package.json               # Dependencies
├── setup-wsl.sh               # WSL setup script
├── load-env.sh                # Environment loader
└── .env                       # Env variables template
```

---

## 📝 Common Commands

```bash
# Install on Jira
forge install

# View logs
forge logs --follow

# Deploy changes
forge deploy

# Run locally
forge tunnel

# Check status
forge whoami
forge install list
```

**See [docs/GUIDE.md](./docs/GUIDE.md) for complete command reference.**

---

## 🔧 Development

### Prerequisites

- Node.js 18.x or 20.x
- Forge CLI 12.8.0+
- Atlassian API token

### Setup

```bash
# Install dependencies
npm install

# Set authentication
export FORGE_EMAIL="your-email"
export FORGE_API_TOKEN="your-token"

# Deploy
forge deploy

# Install on Jira
forge install
```

### Making Changes

1. Edit code in `src/`
2. Run `forge deploy`
3. Test in Jira
4. Check logs with `forge logs`

**See [docs/GUIDE.md](./docs/GUIDE.md) and [docs/CLAUDE.md](./docs/CLAUDE.md) for details.**

---

## 🎓 For Judges

**5-Minute Quick Start:** [docs/QUICK_START_JUDGES.md](./docs/QUICK_START_JUDGES.md)

Key highlights:
- 💡 **Innovation:** AI-powered ticket generation from unstructured text
- ⚙️ **Execution:** Dual AI providers, proper architecture, error handling
- ✨ **Polish:** Clean UI, sample templates, real-time preview
- 💼 **Value:** Saves time, improves ticket quality, accessible to all

---

## 🆘 Troubleshooting

### App not showing?
```bash
forge install list   # Check if installed
forge install       # Reinstall
```

### Authentication failed?
```bash
export FORGE_EMAIL="your-email"
export FORGE_API_TOKEN="your-token"
forge whoami
```

### AI generation fails?
```bash
forge logs --follow  # Check logs
forge variables list # Verify API key
```

**See [docs/GUIDE.md](./docs/GUIDE.md) for complete troubleshooting.**

---

## 📚 Tech Stack

- **Platform:** Atlassian Forge
- **Runtime:** Node.js 20.x
- **Frontend:** React + Forge UI Kit
- **AI:** OpenAI GPT-4 / Anthropic Claude 3.5 Sonnet
- **Integration:** Jira Cloud API

---

## 🤝 Contributing

Built for Codegeist 2025. For questions:
- Email: raymondchrisandy@gmail.com
- Documentation: [docs/](./docs)

---

## 📄 License

MIT License - Built for Codegeist 2025 Hackathon

---

## 🎉 Get Started

**Read the complete guide:** [docs/GUIDE.md](./docs/GUIDE.md)

**Or just install it:**
```bash
forge install
```

Good luck with Codegeist 2025! 🚀

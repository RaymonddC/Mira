#!/bin/bash

# =============================================================================
# Mira AI Ticket Generator - Simple Setup Script
# Reads all configuration from .env file
# =============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Helper functions
print_success() { echo -e "${GREEN}✓ $1${NC}"; }
print_error() { echo -e "${RED}✗ $1${NC}"; }
print_warning() { echo -e "${YELLOW}⚠ $1${NC}"; }
print_info() { echo -e "${BLUE}ℹ $1${NC}"; }
print_header() {
    echo ""
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
}

# =============================================================================
# Load Environment Variables from .env
# =============================================================================

print_header "Loading Environment Variables"

if [ ! -f ".env" ]; then
    print_error ".env file not found!"
    echo ""
    echo "Please create a .env file with the following variables:"
    echo "  FORGE_EMAIL=your-email@example.com"
    echo "  FORGE_API_TOKEN=your-atlassian-api-token"
    echo "  OPENAI_API_KEY=sk-..."
    echo "  ANTHROPIC_API_KEY=sk-ant-... (optional)"
    echo ""
    echo "Get Atlassian API token from:"
    echo "  https://id.atlassian.com/manage-profile/security/api-tokens"
    exit 1
fi

print_info "Loading from .env file..."

# Load variables
export FORGE_EMAIL=$(grep "^FORGE_EMAIL=" .env | cut -d '=' -f2-)
export FORGE_API_TOKEN=$(grep "^FORGE_API_TOKEN=" .env | cut -d '=' -f2-)
export OPENAI_API_KEY=$(grep "^OPENAI_API_KEY=" .env | cut -d '=' -f2-)
export ANTHROPIC_API_KEY=$(grep "^ANTHROPIC_API_KEY=" .env | cut -d '=' -f2-)

# Verify required variables
if [ -z "$FORGE_EMAIL" ] || [ -z "$FORGE_API_TOKEN" ]; then
    print_error "FORGE_EMAIL or FORGE_API_TOKEN not set in .env"
    exit 1
fi

print_success "Environment variables loaded"

# =============================================================================
# Check Prerequisites
# =============================================================================

print_header "Checking Prerequisites"

# Check Node.js
if command -v node >/dev/null 2>&1; then
    print_success "Node.js: $(node --version)"
else
    print_error "Node.js not installed"
    echo "Install from: https://nodejs.org/"
    exit 1
fi

# Check npm
if command -v npm >/dev/null 2>&1; then
    print_success "npm: $(npm --version)"
else
    print_error "npm not installed"
    exit 1
fi

# Check Forge CLI
if command -v forge >/dev/null 2>&1; then
    print_success "Forge CLI: $(forge --version)"
else
    print_warning "Forge CLI not found"
    read -p "Install Forge CLI globally? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install -g @forge/cli@latest
        print_success "Forge CLI installed"
    else
        print_error "Forge CLI required. Exiting."
        exit 1
    fi
fi

# =============================================================================
# Verify Authentication
# =============================================================================

print_header "Verifying Authentication"

if forge whoami >/dev/null 2>&1; then
    FORGE_USER=$(forge whoami)
    print_success "Authenticated as: $FORGE_USER"
else
    print_error "Authentication failed"
    echo "Please check your FORGE_EMAIL and FORGE_API_TOKEN in .env"
    exit 1
fi

# =============================================================================
# Install Dependencies
# =============================================================================

print_header "Installing Dependencies"

if [ -f "package.json" ]; then
    print_info "Installing npm packages..."
    npm install
    print_success "Dependencies installed"
else
    print_error "package.json not found"
    exit 1
fi

# =============================================================================
# Configure API Keys
# =============================================================================

print_header "Configuring AI Provider API Keys"

# Check existing variables
EXISTING_VARS=$(forge variables list 2>/dev/null || echo "")

# Configure OpenAI
if [ ! -z "$OPENAI_API_KEY" ]; then
    if echo "$EXISTING_VARS" | grep -q "OPENAI_API_KEY"; then
        print_success "OpenAI API key already configured"
    else
        print_info "Setting OpenAI API key from .env..."
        forge variables set --encrypt OPENAI_API_KEY "$OPENAI_API_KEY"
        print_success "OpenAI API key configured"
    fi
fi

# Configure Anthropic (if provided)
if [ ! -z "$ANTHROPIC_API_KEY" ]; then
    if echo "$EXISTING_VARS" | grep -q "ANTHROPIC_API_KEY"; then
        print_success "Anthropic API key already configured"
    else
        print_info "Setting Anthropic API key from .env..."
        forge variables set --encrypt ANTHROPIC_API_KEY "$ANTHROPIC_API_KEY"
        print_success "Anthropic API key configured"
    fi
fi

# Show configured variables
print_info "Configured variables:"
forge variables list

# =============================================================================
# Deploy
# =============================================================================

print_header "Deploying to Forge"

read -p "Deploy the app now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Deploying (this may take 1-2 minutes)..."
    forge deploy

    if [ $? -eq 0 ]; then
        print_success "App deployed successfully"
    else
        print_error "Deployment failed"
        exit 1
    fi
else
    print_warning "Skipping deployment"
    echo "Deploy later with: forge deploy"
fi

# =============================================================================
# Install on Jira
# =============================================================================

print_header "Install on Jira Site"

read -p "Install the app on your Jira site now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Installing on Jira..."
    print_warning "You will be prompted to select your Jira site"
    forge install

    if [ $? -eq 0 ]; then
        print_success "App installed successfully"
    else
        print_error "Installation failed"
        exit 1
    fi
else
    print_warning "Skipping installation"
    echo "Install later with: forge install"
fi

# =============================================================================
# Success
# =============================================================================

print_header "Setup Complete! 🎉"

echo ""
echo -e "${GREEN}Your Mira AI Ticket Generator is ready!${NC}"
echo ""
echo "Next steps:"
echo "  1. Open your Jira site"
echo "  2. Go to any issue"
echo "  3. Look for 'AI Ticket Generator' in the right sidebar"
echo "  4. Try the sample templates!"
echo ""
echo "Useful commands:"
echo "  forge tunnel         - Run locally with hot reloading"
echo "  forge logs --follow  - View logs in real-time"
echo "  forge deploy         - Deploy changes"
echo "  forge install list   - Check installed apps"
echo ""
echo "Documentation: docs/GUIDE.md"
echo ""
print_success "Good luck with Codegeist 2025! 🚀"
echo ""

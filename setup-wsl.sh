#!/bin/bash

# =============================================================================
# AI Ticket Generator - WSL/Linux Setup Script (API Token Method)
# For systems without GUI keychain (WSL, Linux servers, etc.)
# =============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_header() {
    echo ""
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# =============================================================================
# Welcome
# =============================================================================

print_header "AI Ticket Generator Setup (WSL/Linux)"
echo "This script uses Atlassian API tokens for authentication"
echo "(Works on WSL, Linux servers, and systems without GUI keychain)"
echo ""

# =============================================================================
# Check Prerequisites
# =============================================================================

print_header "Checking Prerequisites"

if command_exists node; then
    NODE_VERSION=$(node --version)
    print_success "Node.js installed: $NODE_VERSION"
else
    print_error "Node.js is not installed"
    echo "Install from: https://nodejs.org/"
    exit 1
fi

if command_exists npm; then
    NPM_VERSION=$(npm --version)
    print_success "npm installed: $NPM_VERSION"
else
    print_error "npm is not installed"
    exit 1
fi

if command_exists forge; then
    FORGE_VERSION=$(forge --version 2>/dev/null || echo "unknown")
    print_success "Forge CLI installed: $FORGE_VERSION"
else
    print_warning "Forge CLI not found"
    read -p "Install Forge CLI globally? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Installing Forge CLI..."
        npm install -g @forge/cli
        print_success "Forge CLI installed"
    else
        print_error "Forge CLI required. Exiting."
        exit 1
    fi
fi

# =============================================================================
# Forge Authentication with API Token
# =============================================================================

print_header "Forge Authentication (API Token Method)"

echo "Since you're on WSL/Linux without a keychain, we'll use API tokens."
echo ""
print_info "Step 1: Create an Atlassian API token"
echo ""
echo "  1. Open: https://id.atlassian.com/manage-profile/security/api-tokens"
echo "  2. Click 'Create API token'"
echo "  3. Label it 'Forge CLI' or 'Development'"
echo "  4. Copy the token (starts with ATATT3x...)"
echo ""
read -p "Press Enter once you have your API token ready..."

# Try to load from .env first
if [ -f ".env" ]; then
    print_info "Loading credentials from .env file..."
    # Extract values from .env
    FORGE_EMAIL=$(grep "^FORGE_EMAIL=" .env | cut -d '=' -f2)
    FORGE_API_TOKEN=$(grep "^FORGE_API_TOKEN=" .env | cut -d '=' -f2)

    if [ ! -z "$FORGE_EMAIL" ] && [ ! -z "$FORGE_API_TOKEN" ]; then
        print_success "Credentials loaded from .env"
        export FORGE_EMAIL="$FORGE_EMAIL"
        export FORGE_API_TOKEN="$FORGE_API_TOKEN"
    else
        print_warning ".env file exists but credentials not found"
        # Get Atlassian credentials
        echo ""
        read -p "Enter your Atlassian email: " FORGE_EMAIL
        read -sp "Enter your API token: " FORGE_API_TOKEN
        echo ""

        if [ -z "$FORGE_EMAIL" ] || [ -z "$FORGE_API_TOKEN" ]; then
            print_error "Email and token are required"
            exit 1
        fi

        export FORGE_EMAIL="$FORGE_EMAIL"
        export FORGE_API_TOKEN="$FORGE_API_TOKEN"
    fi
else
    # Get Atlassian credentials
    echo ""
    read -p "Enter your Atlassian email: " FORGE_EMAIL
    read -sp "Enter your API token: " FORGE_API_TOKEN
    echo ""

    if [ -z "$FORGE_EMAIL" ] || [ -z "$FORGE_API_TOKEN" ]; then
        print_error "Email and token are required"
        exit 1
    fi

    export FORGE_EMAIL="$FORGE_EMAIL"
    export FORGE_API_TOKEN="$FORGE_API_TOKEN"
fi

# Verify authentication
print_info "Verifying authentication..."
if forge whoami >/dev/null 2>&1; then
    FORGE_USER=$(forge whoami)
    print_success "Successfully authenticated as: $FORGE_USER"
else
    print_error "Authentication failed. Please check your email and token."
    exit 1
fi

# Offer to save permanently
echo ""
read -p "Save credentials to ~/.bashrc for future sessions? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    # Check if already in bashrc
    if grep -q "FORGE_EMAIL" ~/.bashrc 2>/dev/null; then
        print_warning "Forge credentials already in ~/.bashrc"
        read -p "Overwrite existing credentials? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            # Remove old entries
            sed -i '/FORGE_EMAIL/d' ~/.bashrc
            sed -i '/FORGE_API_TOKEN/d' ~/.bashrc
        else
            print_info "Keeping existing credentials"
        fi
    fi

    if ! grep -q "FORGE_EMAIL" ~/.bashrc 2>/dev/null; then
        echo "" >> ~/.bashrc
        echo "# Atlassian Forge CLI credentials" >> ~/.bashrc
        echo "export FORGE_EMAIL=\"$FORGE_EMAIL\"" >> ~/.bashrc
        echo "export FORGE_API_TOKEN=\"$FORGE_API_TOKEN\"" >> ~/.bashrc
        print_success "Credentials saved to ~/.bashrc"
        print_info "They will be loaded automatically in new terminal sessions"
    fi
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
    print_error "package.json not found. Are you in the correct directory?"
    exit 1
fi

# =============================================================================
# Configure AI API Keys
# =============================================================================

print_header "Configure AI Provider API Keys"

echo "You need at least one AI provider API key."
echo ""
echo "  OpenAI: https://platform.openai.com/api-keys"
echo "  Claude: https://console.anthropic.com/account/keys"
echo ""

# Check existing
print_info "Checking for existing API keys..."
EXISTING_VARS=$(forge variables list 2>/dev/null || echo "")

OPENAI_CONFIGURED=false
ANTHROPIC_CONFIGURED=false

if echo "$EXISTING_VARS" | grep -q "OPENAI_API_KEY"; then
    print_success "OpenAI API key already configured"
    OPENAI_CONFIGURED=true
fi

if echo "$EXISTING_VARS" | grep -q "ANTHROPIC_API_KEY"; then
    print_success "Anthropic API key already configured"
    ANTHROPIC_CONFIGURED=true
fi

# Configure OpenAI
if [ "$OPENAI_CONFIGURED" = false ]; then
    read -p "Configure OpenAI API key? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter OpenAI API key (sk-...): " OPENAI_KEY
        if [ ! -z "$OPENAI_KEY" ]; then
            forge variables set --encrypt OPENAI_API_KEY "$OPENAI_KEY"
            print_success "OpenAI API key configured"
            OPENAI_CONFIGURED=true
        fi
    fi
fi

# Configure Anthropic
if [ "$ANTHROPIC_CONFIGURED" = false ]; then
    read -p "Configure Anthropic (Claude) API key? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter Anthropic API key (sk-ant-...): " ANTHROPIC_KEY
        if [ ! -z "$ANTHROPIC_KEY" ]; then
            forge variables set --encrypt ANTHROPIC_API_KEY "$ANTHROPIC_KEY"
            print_success "Anthropic API key configured"
            ANTHROPIC_CONFIGURED=true
        fi
    fi
fi

if [ "$OPENAI_CONFIGURED" = false ] && [ "$ANTHROPIC_CONFIGURED" = false ]; then
    print_warning "No API keys configured. Configure later with:"
    echo "  forge variables set --encrypt OPENAI_API_KEY your_key"
    echo "  forge variables set --encrypt ANTHROPIC_API_KEY your_key"
fi

print_info "Current variables:"
forge variables list

# =============================================================================
# Build
# =============================================================================

print_header "Building the App"

print_info "Running build..."
npm run build

if [ $? -eq 0 ]; then
    print_success "Build completed"
else
    print_error "Build failed"
    exit 1
fi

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
    print_warning "Skipped deployment. Deploy later with: forge deploy"
fi

# =============================================================================
# Install
# =============================================================================

print_header "Install on Jira Site"

read -p "Install the app on your Jira site now? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Installing app on Jira..."
    print_warning "You will be prompted to select your Jira site"
    forge install

    if [ $? -eq 0 ]; then
        print_success "App installed successfully"
    else
        print_error "Installation failed"
        exit 1
    fi
else
    print_warning "Skipped installation. Install later with: forge install"
fi

# =============================================================================
# Success
# =============================================================================

print_header "Setup Complete! 🎉"

echo ""
echo -e "${GREEN}Your AI Ticket Generator app is ready!${NC}"
echo ""
echo "Next steps:"
echo "  1. Open your Jira site in a browser"
echo "  2. Navigate to any issue"
echo "  3. Look for 'AI Ticket Generator' in the right sidebar"
echo "  4. Try the sample templates"
echo ""
echo "Useful commands:"
echo "  forge tunnel       - Run locally with hot reloading"
echo "  forge logs         - View app logs"
echo "  forge deploy       - Deploy changes"
echo "  forge whoami       - Check authentication"
echo ""
echo "Note: Your Forge credentials are${GREEN} set for this session${NC}"
if grep -q "FORGE_EMAIL" ~/.bashrc 2>/dev/null; then
    echo "      They are also${GREEN} saved in ~/.bashrc${NC} for future sessions"
else
    echo "      To save permanently, add to ~/.bashrc:"
    echo "        export FORGE_EMAIL=\"$FORGE_EMAIL\""
    echo "        export FORGE_API_TOKEN=\"your_token\""
fi
echo ""
print_success "Good luck with Codegeist 2025! 🚀"
echo ""

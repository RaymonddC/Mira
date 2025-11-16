#!/bin/bash

# Complete deployment script for AI Ticket Generator
# Reads all configuration from .env file

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}=== AI Ticket Generator - Complete Deployment ===${NC}"
echo ""

# Check for .env file
if [ ! -f ".env" ]; then
    echo -e "${RED}✗ .env file not found!${NC}"
    echo ""
    echo "Please create a .env file with the following variables:"
    echo "  FORGE_EMAIL=your-email@example.com"
    echo "  FORGE_API_TOKEN=your-atlassian-api-token"
    echo "  OPENAI_API_KEY=sk-..."
    echo ""
    exit 1
fi

# Step 1: Load environment variables from .env
echo "Step 1: Loading environment variables from .env..."
export FORGE_EMAIL=$(grep "^FORGE_EMAIL=" .env | cut -d '=' -f2-)
export FORGE_API_TOKEN=$(grep "^FORGE_API_TOKEN=" .env | cut -d '=' -f2-)
export OPENAI_API_KEY=$(grep "^OPENAI_API_KEY=" .env | cut -d '=' -f2-)
export ANTHROPIC_API_KEY=$(grep "^ANTHROPIC_API_KEY=" .env | cut -d '=' -f2-)

# Verify required variables
if [ -z "$FORGE_EMAIL" ] || [ -z "$FORGE_API_TOKEN" ]; then
    echo -e "${RED}✗ FORGE_EMAIL or FORGE_API_TOKEN not set in .env${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Environment variables loaded${NC}"
echo ""

# Step 2: Verify authentication
echo "Step 2: Verifying authentication..."
forge whoami
echo ""

# Step 3: Deploy
echo "Step 3: Deploying to Forge..."
echo "This will create the app and deploy it (may take 1-2 minutes)..."
forge deploy --non-interactive || {
    echo "Non-interactive deploy failed, trying regular deploy..."
    forge deploy
}
echo -e "${GREEN}✓ Deployed successfully${NC}"
echo ""

# Step 4: Set AI Provider API keys from .env
echo "Step 4: Setting AI Provider API keys..."

# Check existing variables to avoid overwriting
EXISTING_VARS=$(forge variables list 2>/dev/null || echo "")

# Configure OpenAI (if provided)
if [ ! -z "$OPENAI_API_KEY" ]; then
    if echo "$EXISTING_VARS" | grep -q "OPENAI_API_KEY"; then
        echo -e "${GREEN}✓ OpenAI API key already configured${NC}"
    else
        forge variables set --encrypt OPENAI_API_KEY "$OPENAI_API_KEY"
        echo -e "${GREEN}✓ OpenAI API key set${NC}"
    fi
fi

# Configure Anthropic (if provided)
if [ ! -z "$ANTHROPIC_API_KEY" ]; then
    if echo "$EXISTING_VARS" | grep -q "ANTHROPIC_API_KEY"; then
        echo -e "${GREEN}✓ Anthropic API key already configured${NC}"
    else
        forge variables set --encrypt ANTHROPIC_API_KEY "$ANTHROPIC_API_KEY"
        echo -e "${GREEN}✓ Anthropic API key set${NC}"
    fi
fi

echo ""

# Step 5: List variables
echo "Step 5: Verifying environment variables..."
forge variables list
echo ""

echo -e "${GREEN}=== Deployment Complete! ===${NC}"
echo ""
echo "Next step: Install on your Jira site"
echo "Run: forge install"
echo ""

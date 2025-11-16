#!/bin/bash

# =============================================================================
# Load Environment Variables from .env file
# Usage: source load-env.sh
# =============================================================================

if [ -f .env ]; then
    echo "Loading environment variables from .env..."

    # Extract and export specific variables we need
    export FORGE_EMAIL=$(grep "^FORGE_EMAIL=" .env | cut -d '=' -f2)
    export FORGE_API_TOKEN=$(grep "^FORGE_API_TOKEN=" .env | cut -d '=' -f2)
    export OPENAI_API_KEY=$(grep "^OPENAI_API_KEY=" .env | cut -d '=' -f2)
    export ANTHROPIC_API_KEY=$(grep "^ANTHROPIC_API_KEY=" .env | cut -d '=' -f2)

    echo "✓ Environment variables loaded from .env"

    # Verify Forge authentication if credentials are set
    if [ ! -z "$FORGE_EMAIL" ] && [ ! -z "$FORGE_API_TOKEN" ]; then
        if forge whoami >/dev/null 2>&1; then
            echo "✓ Forge authenticated as: $(forge whoami)"
        else
            echo "✗ Forge authentication failed. Check your credentials."
        fi
    else
        echo "⚠ FORGE_EMAIL or FORGE_API_TOKEN not set in .env"
        echo "  Make sure .env has values set (not just empty)"
        echo "  Get token from: https://id.atlassian.com/manage-profile/security/api-tokens"
    fi
else
    echo "✗ .env file not found"
    exit 1
fi

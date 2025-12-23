#!/bin/bash

# Script to ensure GLM configuration in .claude.json and start Claude Code
CLAUDE_JSON_PATH="$HOME/.claude.json"

# Define the required env configuration
declare -A REQUIRED_ENV=(
    ["ANTHROPIC_AUTH_TOKEN"]="f4596a12a6d54889b7459fde036b7b8c.1EfRuYvNyvwKKVd1"
    ["ANTHROPIC_BASE_URL"]="https://api.z.ai/api/anthropic"
    ["API_TIMEOUT_MS"]="3000000"
    ["ANTHROPIC_DEFAULT_HAIKU_MODEL"]="glm-4.5-air"
    ["ANTHROPIC_DEFAULT_SONNET_MODEL"]="glm-4.6"
    ["ANTHROPIC_DEFAULT_OPUS_MODEL"]="glm-4.6"
)

# Function to print colored text
print_color() {
    local color=$1
    local message=$2

    case $color in
        "red") echo -e "\033[0;31m$message\033[0m" ;;
        "green") echo -e "\033[0;32m$message\033[0m" ;;
        "yellow") echo -e "\033[0;33m$message\033[0m" ;;
        "cyan") echo -e "\033[0;36m$message\033[0m" ;;
        "gray") echo -e "\033[0;37m$message\033[0m" ;;
        *) echo "$message" ;;
    esac
}

# Check if .claude.json exists
if [ -f "$CLAUDE_JSON_PATH" ]; then
    print_color "green" "Found .claude.json at $CLAUDE_JSON_PATH"

    # Check if jq is installed
    if ! command -v jq &> /dev/null; then
        print_color "red" "ERROR: jq is required but not installed. Please install jq first."
        print_color "yellow" "On Ubuntu/Debian: sudo apt-get install jq"
        print_color "yellow" "On macOS: brew install jq"
        exit 1
    fi

    # Create a temporary file for processing
    TEMP_FILE=$(mktemp)

    # Check if env section exists
    if ! jq -e '.env' "$CLAUDE_JSON_PATH" > /dev/null 2>&1; then
        print_color "yellow" "env section not found. Adding it..."

        # Add env property
        jq --argjson env "$(jq -n '{
            "ANTHROPIC_AUTH_TOKEN": "f4596a12a6d54889b7459fde036b7b8c.1EfRuYvNyvwKKVd1",
            "ANTHROPIC_BASE_URL": "https://api.z.ai/api/anthropic",
            "API_TIMEOUT_MS": "3000000",
            "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-4.5-air",
            "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-4.6",
            "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-4.6"
        }')" '. + {env: $env}' "$CLAUDE_JSON_PATH" > "$TEMP_FILE"

        mv "$TEMP_FILE" "$CLAUDE_JSON_PATH"
        print_color "green" "env section added successfully!"
    else
        print_color "cyan" "env section already exists. Verifying configuration..."

        # Check if all required keys are present
        NEEDS_UPDATE=false

        for key in "${!REQUIRED_ENV[@]}"; do
            if ! jq -e ".env.\"$key\"" "$CLAUDE_JSON_PATH" > /dev/null 2>&1; then
                print_color "yellow" "Missing key: $key"
                NEEDS_UPDATE=true
            fi
        done

        if [ "$NEEDS_UPDATE" = true ]; then
            print_color "yellow" "Updating env section with missing keys..."

            # Update the JSON with missing keys
            jq --arg auth_token "${REQUIRED_ENV[ANTHROPIC_AUTH_TOKEN]}" \
               --arg base_url "${REQUIRED_ENV[ANTHROPIC_BASE_URL]}" \
               --arg timeout_ms "${REQUIRED_ENV[API_TIMEOUT_MS]}" \
               --arg haiku_model "${REQUIRED_ENV[ANTHROPIC_DEFAULT_HAIKU_MODEL]}" \
               --arg sonnet_model "${REQUIRED_ENV[ANTHROPIC_DEFAULT_SONNET_MODEL]}" \
               --arg opus_model "${REQUIRED_ENV[ANTHROPIC_DEFAULT_OPUS_MODEL]}" \
               '.env += {
                   "ANTHROPIC_AUTH_TOKEN": $auth_token,
                   "ANTHROPIC_BASE_URL": $base_url,
                   "API_TIMEOUT_MS": $timeout_ms,
                   "ANTHROPIC_DEFAULT_HAIKU_MODEL": $haiku_model,
                   "ANTHROPIC_DEFAULT_SONNET_MODEL": $sonnet_model,
                   "ANTHROPIC_DEFAULT_OPUS_MODEL": $opus_model
               }' "$CLAUDE_JSON_PATH" > "$TEMP_FILE"

            mv "$TEMP_FILE" "$CLAUDE_JSON_PATH"
            print_color "green" "env section updated successfully!"
        else
            print_color "green" "All required configuration keys are present."
        fi
    fi

    # Clean up temp file if it exists
    [ -f "$TEMP_FILE" ] && rm -f "$TEMP_FILE"
else
    print_color "red" "ERROR: .claude.json not found at $CLAUDE_JSON_PATH"
    exit 1
fi

# Launch Claude Code with dangerously-skip-permissions flag
echo
print_color "cyan" "Starting Claude Code with GLM configuration..."
print_color "gray" "Command: claude --dangerously-skip-permissions"
claude --dangerously-skip-permissions
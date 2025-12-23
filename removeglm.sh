#!/bin/bash

# Script to remove env section from .claude.json
CLAUDE_JSON_PATH="$HOME/.claude.json"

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

    # Check if env section exists
    if jq -e '.env' "$CLAUDE_JSON_PATH" > /dev/null 2>&1; then
        print_color "yellow" "env section found. Removing it..."

        # Remove env property using jq
        jq 'del(.env)' "$CLAUDE_JSON_PATH" > "${CLAUDE_JSON_PATH}.tmp" && mv "${CLAUDE_JSON_PATH}.tmp" "$CLAUDE_JSON_PATH"

        print_color "green" "env section removed successfully!"
    else
        print_color "cyan" "env section not found. Nothing to remove."
    fi
else
    print_color "red" "ERROR: .claude.json not found at $CLAUDE_JSON_PATH"
    exit 1
fi

echo
print_color "gray" "Operation completed. Press any key to exit..."
read -n 1 -s
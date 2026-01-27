#!/bin/bash
# MCP Server Launcher for Claude Desktop
# This script loads environment variables before starting the server

# Change to the project directory
cd "$(dirname "$0")"

# Source the environment variables directly (avoiding dotenv's output)
set -a
source .env.local
set +a

# Start the MCP server directly
exec node dist/src/index.js
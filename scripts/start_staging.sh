#!/usr/bin/env bash
# SGC Printing Solutions - Staging Server Launcher
set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

echo "=== SGC Printing Solutions Staging Environment ==="
echo "Port: 3003"
echo "Env: staging"

# Ensure clean build if not already built
if [ ! -d ".next" ]; then
  echo "Building Next.js for staging..."
  npm run build
fi

echo "Starting Next.js staging server on port 3003..."
export PORT=3003
export NEXT_PUBLIC_APP_ENV=staging
npx next start -p 3003

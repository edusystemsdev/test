#!/bin/bash

# Kill any existing Next.js processes
echo "Killing existing Next.js processes..."
pkill -f "next dev" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true

# Get port from environment variable
FRONTEND_PORT=${NEXT_PUBLIC_FRONTEND_PORT:-3000}

# Kill any processes using the frontend port
echo "Freeing up port ${FRONTEND_PORT}..."
lsof -ti:${FRONTEND_PORT} | xargs kill -9 2>/dev/null || true

# Wait a moment for processes to fully terminate
sleep 2

# Start the development server on the configured port
echo "Starting Next.js development server on port ${FRONTEND_PORT}..."
PORT=${FRONTEND_PORT} npm run dev

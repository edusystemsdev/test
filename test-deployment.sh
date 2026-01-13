#!/bin/bash

# This script simulates the Vercel deployment process
# It mimics exactly what Vercel does when deploying your app

echo "=========================================="
echo "Simulating Vercel Deployment Process"
echo "=========================================="
echo ""

# Step 1: Clean install (what Vercel does)
echo "Step 1: Installing dependencies (npm ci)..."
echo "------------------------------------------"
npm ci
if [ $? -ne 0 ]; then
    echo ""
    echo "❌ DEPLOYMENT FAILED: Dependency installation failed"
    echo "This is the same error you'd see on Vercel"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully"
echo ""

# Step 2: Build the project (what Vercel runs)
echo "Step 2: Building the project (npm run build)..."
echo "------------------------------------------------"
npm run build
if [ $? -ne 0 ]; then
    echo ""
    echo "❌ DEPLOYMENT FAILED: Build failed"
    echo "This is the same error you'd see on Vercel"
    exit 1
fi

echo ""
echo "✅ Build completed successfully"
echo ""

echo "=========================================="
echo "🎉 Deployment Simulation PASSED!"
echo "Your app should deploy successfully to Vercel"
echo "=========================================="

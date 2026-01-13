#!/bin/bash

echo "🧹 Clearing all frontend caches..."

# Clear Next.js cache
echo "1. Clearing .next cache..."
rm -rf .next
echo "   ✅ Cleared .next cache"

# Clear node_modules cache
echo "2. Clearing node_modules cache..."
rm -rf node_modules/.cache
echo "   ✅ Cleared node_modules cache"

# Clear Turbo cache
echo "3. Clearing Turbo cache..."
find . -type d -name ".turbo" -exec rm -rf {} + 2>/dev/null
echo "   ✅ Cleared Turbo cache"

# Clear any build artifacts
echo "4. Clearing build artifacts..."
rm -rf out
rm -rf dist
echo "   ✅ Cleared build artifacts"

# Clear TypeScript cache
echo "5. Clearing TypeScript cache..."
rm -rf .tsbuildinfo
find . -name "*.tsbuildinfo" -delete 2>/dev/null
echo "   ✅ Cleared TypeScript cache"

echo ""
echo "✅ All caches cleared!"
echo ""
echo "📝 Next steps:"
echo "   1. Hard refresh your browser:"
echo "      - Chrome/Edge: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)"
echo "      - Firefox: Cmd+Shift+R (Mac) or Ctrl+F5 (Windows)"
echo "      - Safari: Cmd+Option+R"
echo ""
echo "   2. Or clear browser cache completely:"
echo "      - Open DevTools (F12)"
echo "      - Right-click the refresh button"
echo "      - Select 'Empty Cache and Hard Reload'"
echo ""
echo "   3. Restart your dev server:"
echo "      npm run dev"
echo ""


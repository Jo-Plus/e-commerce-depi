#!/bin/bash

echo "🚀 Forever E-commerce Pre-Deployment Checks"
echo "=========================================="

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ node_modules not found. Running npm install..."
    npm install
fi

echo "✅ Dependencies installed"

# Type check
echo "🔍 Running TypeScript type check..."
npm run type-check
if [ $? -eq 0 ]; then
    echo "✅ TypeScript check passed"
else
    echo "❌ TypeScript errors found. Please fix them before deployment."
    exit 1
fi

# Build check
echo "🏗️ Testing production build..."
npm run build:vercel
if [ $? -eq 0 ]; then
    echo "✅ Build successful"
else
    echo "❌ Build failed. Please fix the errors."
    exit 1
fi

# Check if dist folder was created
if [ -d "dist" ]; then
    echo "✅ Dist folder created"
    echo "📁 Build size:"
    du -sh dist/
else
    echo "❌ Dist folder not found"
    exit 1
fi

echo ""
echo "🎉 All checks passed! Ready for deployment!"
echo "📝 To deploy:"
echo "   1. Push to GitHub"
echo "   2. Connect repository to Vercel"
echo "   3. Deploy automatically"
echo ""
echo "🔗 Or use Vercel CLI:"
echo "   vercel --prod"
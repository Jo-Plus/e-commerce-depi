# Forever E-commerce Pre-Deployment Checks
Write-Host "🚀 Forever E-commerce Pre-Deployment Checks" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green

# Check if node_modules exists
if (!(Test-Path "node_modules")) {
    Write-Host "❌ node_modules not found. Running npm install..." -ForegroundColor Red
    npm install
}

Write-Host "✅ Dependencies installed" -ForegroundColor Green

# Type check
Write-Host "🔍 Running TypeScript type check..." -ForegroundColor Yellow
npm run type-check
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ TypeScript check passed" -ForegroundColor Green
} else {
    Write-Host "❌ TypeScript errors found. Please fix them before deployment." -ForegroundColor Red
    exit 1
}

# Build check
Write-Host "🏗️ Testing production build..." -ForegroundColor Yellow
npm run build:vercel
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful" -ForegroundColor Green
} else {
    Write-Host "❌ Build failed. Please fix the errors." -ForegroundColor Red
    exit 1
}

# Check if dist folder was created
if (Test-Path "dist") {
    Write-Host "✅ Dist folder created" -ForegroundColor Green
    $distSize = (Get-ChildItem -Path "dist" -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host "📁 Build size: $([math]::Round($distSize, 2)) MB" -ForegroundColor Cyan
} else {
    Write-Host "❌ Dist folder not found" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎉 All checks passed! Ready for deployment!" -ForegroundColor Green
Write-Host "📝 To deploy:" -ForegroundColor Yellow
Write-Host "   1. Push to GitHub" -ForegroundColor White
Write-Host "   2. Connect repository to Vercel" -ForegroundColor White
Write-Host "   3. Deploy automatically" -ForegroundColor White
Write-Host ""
Write-Host "🔗 Or use Vercel CLI:" -ForegroundColor Yellow
Write-Host "   vercel --prod" -ForegroundColor White
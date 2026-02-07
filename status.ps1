# VoxDirector AI - Status Check Script
# This script verifies that everything is set up correctly

Write-Host "`n🔍 VoxDirector AI - System Status Check`n" -ForegroundColor Cyan

$allGood = $true

# Check Node.js
Write-Host "Checking Node.js..." -NoNewline
try {
    $nodeVersion = node --version
    if ($nodeVersion -match "v(\d+)\.") {
        $majorVersion = [int]$matches[1]
        if ($majorVersion -ge 18) {
            Write-Host " ✓ $nodeVersion" -ForegroundColor Green
        } else {
            Write-Host " ✗ Version $nodeVersion (Need v18+)" -ForegroundColor Red
            $allGood = $false
        }
    }
} catch {
    Write-Host " ✗ Not installed" -ForegroundColor Red
    $allGood = $false
}

# Check npm
Write-Host "Checking npm..." -NoNewline
try {
    $npmVersion = npm --version
    Write-Host " ✓ v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host " ✗ Not installed" -ForegroundColor Red
    $allGood = $false
}

# Check node_modules
Write-Host "Checking dependencies..." -NoNewline
if (Test-Path "node_modules") {
    $packageCount = (Get-ChildItem "node_modules" -Directory).Count
    Write-Host " ✓ $packageCount packages installed" -ForegroundColor Green
} else {
    Write-Host " ✗ Not installed (run 'npm install')" -ForegroundColor Red
    $allGood = $false
}

# Check .env.local
Write-Host "Checking environment..." -NoNewline
if (Test-Path ".env.local") {
    $envContent = Get-Content ".env.local" -Raw
    if ($envContent -match "GEMINI_API_KEY=(.+)") {
        $apiKey = $matches[1].Trim()
        if ($apiKey -eq "your_api_key_here" -or $apiKey -eq "") {
            Write-Host " ⚠ API key not configured" -ForegroundColor Yellow
            Write-Host "   Run 'npm run setup' to configure your API key" -ForegroundColor Yellow
        } else {
            $maskedKey = $apiKey.Substring(0, [Math]::Min(10, $apiKey.Length)) + "..."
            Write-Host " ✓ API key configured ($maskedKey)" -ForegroundColor Green
        }
    } else {
        Write-Host " ✗ Invalid .env.local format" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host " ✗ .env.local not found" -ForegroundColor Red
    Write-Host "   Run 'npm run setup' to create it" -ForegroundColor Yellow
    $allGood = $false
}

# Check TypeScript
Write-Host "Checking TypeScript..." -NoNewline
if (Test-Path "tsconfig.json") {
    Write-Host " ✓ Configuration found" -ForegroundColor Green
} else {
    Write-Host " ✗ tsconfig.json missing" -ForegroundColor Red
    $allGood = $false
}

# Check Vite config
Write-Host "Checking Vite..." -NoNewline
if (Test-Path "vite.config.ts") {
    Write-Host " ✓ Configuration found" -ForegroundColor Green
} else {
    Write-Host " ✗ vite.config.ts missing" -ForegroundColor Red
    $allGood = $false
}

# Check components
Write-Host "Checking components..." -NoNewline
$requiredComponents = @("CaptureStep.tsx", "Layout.tsx", "PluginMode.tsx", "Studio.tsx")
$missingComponents = @()
foreach ($component in $requiredComponents) {
    if (-not (Test-Path "components\$component")) {
        $missingComponents += $component
    }
}
if ($missingComponents.Count -eq 0) {
    Write-Host " ✓ All 4 components present" -ForegroundColor Green
} else {
    Write-Host " ✗ Missing: $($missingComponents -join ', ')" -ForegroundColor Red
    $allGood = $false
}

# Check services
Write-Host "Checking services..." -NoNewline
if (Test-Path "services\geminiService.ts") {
    Write-Host " ✓ Gemini service found" -ForegroundColor Green
} else {
    Write-Host " ✗ geminiService.ts missing" -ForegroundColor Red
    $allGood = $false
}

# Check documentation
Write-Host "Checking documentation..." -NoNewline
$docs = @("README.md", "QUICKSTART.md", "DEPLOYMENT.md", "CONTRIBUTING.md")
$foundDocs = ($docs | Where-Object { Test-Path $_ }).Count
Write-Host " ✓ $foundDocs/$($docs.Count) files present" -ForegroundColor Green

# Check build
Write-Host "Checking build..." -NoNewline
if (Test-Path "dist") {
    $buildSize = (Get-ChildItem "dist" -Recurse | Measure-Object -Property Length -Sum).Sum / 1KB
    Write-Host " ✓ Build exists ($([Math]::Round($buildSize, 2)) KB)" -ForegroundColor Green
} else {
    Write-Host " ⚠ No build found (run 'npm run build')" -ForegroundColor Yellow
}

# Summary
Write-Host "`n" + "="*60 -ForegroundColor Cyan
if ($allGood) {
    Write-Host "✓ All systems operational!" -ForegroundColor Green
    Write-Host "`nYou're ready to start:" -ForegroundColor Cyan
    Write-Host "   npm run dev" -ForegroundColor White
    Write-Host "`nThen visit: http://localhost:3000`n" -ForegroundColor White
} else {
    Write-Host "⚠ Some issues detected" -ForegroundColor Yellow
    Write-Host "`nTo fix issues:" -ForegroundColor Cyan
    Write-Host "   1. Run 'npm install' to install dependencies" -ForegroundColor White
    Write-Host "   2. Run 'npm run setup' to configure API key" -ForegroundColor White
    Write-Host "   3. Run this script again to verify`n" -ForegroundColor White
}
Write-Host "="*60 + "`n" -ForegroundColor Cyan

# Additional info
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "   README.md       - Main documentation" -ForegroundColor White
Write-Host "   QUICKSTART.md   - Quick start guide" -ForegroundColor White
Write-Host "   DEPLOYMENT.md   - Deployment guide" -ForegroundColor White
Write-Host "`n💡 Useful commands:" -ForegroundColor Cyan
Write-Host "   npm run dev     - Start development server" -ForegroundColor White
Write-Host "   npm run build   - Build for production" -ForegroundColor White
Write-Host "   npm run preview - Preview production build" -ForegroundColor White
Write-Host "   npm run setup   - Run setup wizard`n" -ForegroundColor White

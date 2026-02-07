# VoxDirector AI - Setup Script
# This script helps you configure your Gemini API key

Write-Host "`n🎙️  VoxDirector AI - Setup Wizard`n" -ForegroundColor Cyan

# Check if .env.local exists
if (Test-Path ".env.local") {
    Write-Host "✓ Found existing .env.local file" -ForegroundColor Green
    $content = Get-Content ".env.local" -Raw
    
    if ($content -match "GEMINI_API_KEY=(.+)") {
        $currentKey = $matches[1].Trim()
        if ($currentKey -ne "your_api_key_here" -and $currentKey -ne "") {
            Write-Host "✓ API key is already configured" -ForegroundColor Green
            $update = Read-Host "`nDo you want to update it? (y/N)"
            if ($update -ne "y" -and $update -ne "Y") {
                Write-Host "`n✓ Setup complete! Run 'npm run dev' to start the app.`n" -ForegroundColor Green
                exit 0
            }
        }
    }
} else {
    Write-Host "⚠ .env.local file not found. Creating one..." -ForegroundColor Yellow
    Copy-Item ".env.local.example" ".env.local" -ErrorAction SilentlyContinue
    if (-not (Test-Path ".env.local")) {
        @"
# Gemini API Key
# Get your API key from: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_api_key_here
"@ | Out-File -FilePath ".env.local" -Encoding UTF8
    }
}

Write-Host "`n📝 To get your Gemini API key:" -ForegroundColor Cyan
Write-Host "   1. Visit: https://aistudio.google.com/app/apikey" -ForegroundColor White
Write-Host "   2. Sign in with your Google account" -ForegroundColor White
Write-Host "   3. Click 'Create API Key'" -ForegroundColor White
Write-Host "   4. Copy the generated key`n" -ForegroundColor White

$apiKey = Read-Host "Enter your Gemini API key"

if ([string]::IsNullOrWhiteSpace($apiKey)) {
    Write-Host "`n❌ No API key provided. Setup cancelled.`n" -ForegroundColor Red
    exit 1
}

# Update .env.local
$envContent = @"
# Gemini API Key
# Get your API key from: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=$apiKey
"@

$envContent | Out-File -FilePath ".env.local" -Encoding UTF8 -NoNewline

Write-Host "`n✓ API key configured successfully!" -ForegroundColor Green

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "`n📦 Installing dependencies..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Dependencies installed successfully!" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install dependencies. Please run 'npm install' manually." -ForegroundColor Red
        exit 1
    }
}

Write-Host "`n🚀 Setup complete!" -ForegroundColor Green
Write-Host "`nTo start the development server, run:" -ForegroundColor Cyan
Write-Host "   npm run dev`n" -ForegroundColor White

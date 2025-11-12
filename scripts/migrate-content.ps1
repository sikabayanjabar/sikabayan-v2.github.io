# =====================================================
# SIKABAYAN V2 - Content Migration Script
# =====================================================
# Copy audio, video, and images from V1 to V2
# Author: GitHub Copilot
# Date: November 9, 2025
# =====================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SIKABAYAN V2 - Content Migration" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Paths
$V1_PATH = "D:\Project\laragon\www\public_html\frontend"
$V2_PATH = "D:\Project\laragon\www\sikabayan-v2\frontend\public\assets"

# Check if V1 path exists
if (-not (Test-Path $V1_PATH)) {
    Write-Host "❌ ERROR: V1 path not found: $V1_PATH" -ForegroundColor Red
    Write-Host "Please update the V1_PATH variable in this script" -ForegroundColor Yellow
    exit 1
}

# Check if V2 path exists
if (-not (Test-Path $V2_PATH)) {
    Write-Host "❌ ERROR: V2 path not found: $V2_PATH" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Source (V1): $V1_PATH" -ForegroundColor Green
Write-Host "✅ Target (V2): $V2_PATH" -ForegroundColor Green
Write-Host ""

# Function to copy with progress
function Copy-WithProgress {
    param(
        [string]$Source,
        [string]$Destination,
        [string]$Type
    )
    
    if (Test-Path $Source) {
        Write-Host "📁 Copying $Type files..." -ForegroundColor Yellow
        $files = Get-ChildItem -Path $Source -Recurse -File
        $totalFiles = $files.Count
        
        if ($totalFiles -eq 0) {
            Write-Host "   ⚠️  No files found in $Source" -ForegroundColor DarkYellow
            return
        }
        
        $copied = 0
        $totalSize = 0
        
        foreach ($file in $files) {
            $copied++
            $totalSize += $file.Length
            
            # Create destination directory structure
            $relativePath = $file.FullName.Substring($Source.Length)
            $destPath = Join-Path $Destination $relativePath
            $destDir = Split-Path $destPath -Parent
            
            if (-not (Test-Path $destDir)) {
                New-Item -Path $destDir -ItemType Directory -Force | Out-Null
            }
            
            # Copy file
            Copy-Item -Path $file.FullName -Destination $destPath -Force
            
            # Show progress
            $percent = [math]::Round(($copied / $totalFiles) * 100, 1)
            Write-Progress -Activity "Copying $Type" -Status "$copied/$totalFiles files" -PercentComplete $percent
        }
        
        Write-Progress -Activity "Copying $Type" -Completed
        
        $sizeMB = [math]::Round($totalSize / 1MB, 2)
        Write-Host "   ✅ Copied $copied files ($sizeMB MB)" -ForegroundColor Green
    } else {
        Write-Host "   ⚠️  Source not found: $Source" -ForegroundColor DarkYellow
    }
}

# Copy Audio Files
Write-Host ""
Write-Host "1️⃣  AUDIO FILES" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Copy-WithProgress -Source "$V1_PATH\audio" -Destination "$V2_PATH\audio" -Type "Audio"

# Copy Video Files
Write-Host ""
Write-Host "2️⃣  VIDEO FILES" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Copy-WithProgress -Source "$V1_PATH\video" -Destination "$V2_PATH\video" -Type "Video"

# Copy Image Files
Write-Host ""
Write-Host "3️⃣  IMAGE FILES" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Copy-WithProgress -Source "$V1_PATH\img" -Destination "$V2_PATH\images" -Type "Images"
Copy-WithProgress -Source "$V1_PATH\images" -Destination "$V2_PATH\images" -Type "Images (alt)"

# Summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MIGRATION SUMMARY" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$audioCount = (Get-ChildItem -Path "$V2_PATH\audio" -Recurse -File -ErrorAction SilentlyContinue).Count
$videoCount = (Get-ChildItem -Path "$V2_PATH\video" -Recurse -File -ErrorAction SilentlyContinue).Count
$imageCount = (Get-ChildItem -Path "$V2_PATH\images" -Recurse -File -ErrorAction SilentlyContinue).Count

Write-Host "📊 Audio Files: $audioCount" -ForegroundColor Green
Write-Host "📊 Video Files: $videoCount" -ForegroundColor Green
Write-Host "📊 Image Files: $imageCount" -ForegroundColor Green
Write-Host "📊 Total Files: $($audioCount + $videoCount + $imageCount)" -ForegroundColor Green

Write-Host ""
Write-Host "✅ Content migration completed!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Yellow
Write-Host "   1. Verify files in: $V2_PATH" -ForegroundColor White
Write-Host "   2. Run media seeder to populate database" -ForegroundColor White
Write-Host "   3. Test media access from frontend" -ForegroundColor White
Write-Host ""

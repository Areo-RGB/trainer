# Script to remove env section from .claude.json
$claudeJsonPath = "$env:USERPROFILE\.claude.json"

# Check if .claude.json exists
if (Test-Path $claudeJsonPath) {
    Write-Host "Found .claude.json at $claudeJsonPath" -ForegroundColor Green
    
    # Read and parse JSON
    $jsonContent = Get-Content $claudeJsonPath -Raw | ConvertFrom-Json
    
    # Check if env section exists
    if ($jsonContent.env) {
        Write-Host "env section found. Removing it..." -ForegroundColor Yellow
        
        # Remove env property
        $jsonContent.PSObject.Properties.Remove('env')
        
        # Save back to file with proper formatting
        $jsonContent | ConvertTo-Json -Depth 100 | Set-Content $claudeJsonPath -Encoding UTF8
        Write-Host "env section removed successfully!" -ForegroundColor Green
    } else {
        Write-Host "env section not found. Nothing to remove." -ForegroundColor Cyan
    }
} else {
    Write-Host "ERROR: .claude.json not found at $claudeJsonPath" -ForegroundColor Red
    exit 1
}

Write-Host "`nOperation completed. Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')

# Script to ensure GLM configuration in .claude.json and start Claude Code
$claudeJsonPath = "$env:USERPROFILE\.claude.json"

# Define the required env configuration
$requiredEnv = @{
    "ANTHROPIC_AUTH_TOKEN" = "f4596a12a6d54889b7459fde036b7b8c.1EfRuYvNyvwKKVd1"
    "ANTHROPIC_BASE_URL" = "https://api.z.ai/api/anthropic"
    "API_TIMEOUT_MS" = "3000000"
    "ANTHROPIC_DEFAULT_HAIKU_MODEL" = "glm-4.5-air"
    "ANTHROPIC_DEFAULT_SONNET_MODEL" = "glm-4.6"
    "ANTHROPIC_DEFAULT_OPUS_MODEL" = "glm-4.6"
}

# Check if .claude.json exists
if (Test-Path $claudeJsonPath) {
    Write-Host "Found .claude.json at $claudeJsonPath" -ForegroundColor Green
    
    # Read and parse JSON
    $jsonContent = Get-Content $claudeJsonPath -Raw | ConvertFrom-Json
    
    # Check if env section exists
    if (-not $jsonContent.env) {
        Write-Host "env section not found. Adding it..." -ForegroundColor Yellow
        
        # Add env property
        $jsonContent | Add-Member -NotePropertyName "env" -NotePropertyValue $requiredEnv -Force
        
        # Save back to file with proper formatting
        $jsonContent | ConvertTo-Json -Depth 100 | Set-Content $claudeJsonPath -Encoding UTF8
        Write-Host "env section added successfully!" -ForegroundColor Green
    } else {
        Write-Host "env section already exists. Verifying configuration..." -ForegroundColor Cyan
        
        # Check if all required keys are present
        $needsUpdate = $false
        foreach ($key in $requiredEnv.Keys) {
            if (-not $jsonContent.env.$key) {
                Write-Host "Missing key: $key" -ForegroundColor Yellow
                $needsUpdate = $true
            }
        }
        
        if ($needsUpdate) {
            Write-Host "Updating env section with missing keys..." -ForegroundColor Yellow
            foreach ($key in $requiredEnv.Keys) {
                $jsonContent.env | Add-Member -NotePropertyName $key -NotePropertyValue $requiredEnv[$key] -Force
            }
            $jsonContent | ConvertTo-Json -Depth 100 | Set-Content $claudeJsonPath -Encoding UTF8
            Write-Host "env section updated successfully!" -ForegroundColor Green
        } else {
            Write-Host "All required configuration keys are present." -ForegroundColor Green
        }
    }
} else {
    Write-Host "ERROR: .claude.json not found at $claudeJsonPath" -ForegroundColor Red
    exit 1
}

# Launch Claude Code with dangerously-skip-permissions flag
Write-Host "`nStarting Claude Code with GLM configuration..." -ForegroundColor Cyan
Write-Host "Command: claude --dangerously-skip-permissions" -ForegroundColor Gray
claude --dangerously-skip-permissions

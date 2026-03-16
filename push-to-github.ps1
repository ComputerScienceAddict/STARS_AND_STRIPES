# Load .env and push to GitHub. Requires GITHUB_TOKEN in .env
$envPath = Join-Path $PSScriptRoot ".env"
if (-not (Test-Path $envPath)) {
    Write-Error ".env not found. Create it with: GITHUB_TOKEN=your_github_token"
    exit 1
}
$content = Get-Content $envPath -Raw
if ([string]::IsNullOrWhiteSpace($content)) {
    Write-Error ".env is empty. Add a line: GITHUB_TOKEN=your_github_token"
    exit 1
}
$token = $null
foreach ($line in ($content -split "`r?`n")) {
    if ($line -match '^\s*GITHUB_TOKEN\s*=\s*(.+)\s*$') {
        $token = $matches[1].Trim()
        break
    }
}
if (-not $token) {
    Write-Error ".env must contain: GITHUB_TOKEN=your_github_token"
    exit 1
}

$headers = @{ Authorization = "Bearer $token" }
try {
    $user = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $headers
} catch {
    Write-Error "GitHub API failed (check token): $_"
    exit 1
}
$login = $user.login
$repoName = "stars-and-stripes-building"

# Create repo if it doesn't exist
try {
    $existing = Invoke-RestMethod -Uri "https://api.github.com/repos/$login/$repoName" -Headers $headers
} catch {
    $body = @{ name = $repoName; description = "Stars & Stripes Building Co. website"; private = $false } | ConvertTo-Json
    Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json" | Out-Null
    Write-Host "Created repo: $login/$repoName"
}

$remoteUrl = "https://${token}@github.com/$login/$repoName.git"
Set-Location $PSScriptRoot
$existingRemote = git remote get-url origin 2>$null
if ($existingRemote) {
    git remote set-url origin $remoteUrl
} else {
    git remote add origin $remoteUrl
}
git branch -M main 2>$null; if (-not $?) { git branch -M master main }
git push -u origin main
Write-Host "Pushed to https://github.com/$login/$repoName"

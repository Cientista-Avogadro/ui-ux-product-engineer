param(
    [switch]$Force,
    [string]$ClaudeHome = (Join-Path $HOME ".claude")
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$SkillSource = Join-Path $Root "skill\ui-ux-product-engineer"
$AgentsSource = Join-Path $Root "agents"
$SkillTarget = Join-Path $ClaudeHome "skills\ui-ux-product-engineer"
$AgentTarget = Join-Path $ClaudeHome "agents"

if (-not (Test-Path (Join-Path $SkillSource "SKILL.md"))) {
    throw "skill\ui-ux-product-engineer\SKILL.md was not found. Extract the whole ZIP before running."
}

$AgentFiles = Get-ChildItem -Path $AgentsSource -Filter "*.md" -File
$Targets = @($SkillTarget) + @($AgentFiles | ForEach-Object { Join-Path $AgentTarget $_.Name })
$Conflicts = @($Targets | Where-Object { Test-Path $_ })

if ($Conflicts.Count -gt 0 -and -not $Force) {
    throw "Nothing was installed because these targets already exist:`n$($Conflicts -join "`n")`nBack them up, or run again with -Force to replace them."
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $SkillTarget) | Out-Null
New-Item -ItemType Directory -Force -Path $AgentTarget | Out-Null

if (Test-Path $SkillTarget) {
    Remove-Item -Recurse -Force $SkillTarget
}

Copy-Item -Recurse -Force $SkillSource $SkillTarget

foreach ($Agent in $AgentFiles) {
    Copy-Item -Force $Agent.FullName (Join-Path $AgentTarget $Agent.Name)
}

Write-Host ""
Write-Host "Installation complete." -ForegroundColor Green
Write-Host "Skill: $SkillTarget"
Write-Host "Agents: $AgentTarget"
Write-Host ""
Write-Host "Restart Claude Code and run: /ui-ux-product-engineer"

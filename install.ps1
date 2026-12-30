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
    throw "Não foi encontrado skill\ui-ux-product-engineer\SKILL.md. Extrai o ZIP completo antes de executar."
}

$AgentFiles = Get-ChildItem -Path $AgentsSource -Filter "*.md" -File
$Targets = @($SkillTarget) + @($AgentFiles | ForEach-Object { Join-Path $AgentTarget $_.Name })
$Conflicts = @($Targets | Where-Object { Test-Path $_ })

if ($Conflicts.Count -gt 0 -and -not $Force) {
    throw "Nada foi instalado porque estes destinos já existem:`n$($Conflicts -join "`n")`nFaz backup ou executa novamente com -Force para substituir."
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
Write-Host "Instalação concluída." -ForegroundColor Green
Write-Host "Skill: $SkillTarget"
Write-Host "Agentes: $AgentTarget"
Write-Host ""
Write-Host "Reinicia o Claude Code e executa: /ui-ux-product-engineer"

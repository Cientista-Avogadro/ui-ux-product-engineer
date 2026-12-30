param(
    [switch]$Force
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ClaudeHome = Join-Path $HOME ".claude"
$SkillSource = Join-Path $Root "skill\ui-ux-product-engineer"
$AgentsSource = Join-Path $Root "agents"
$SkillTarget = Join-Path $ClaudeHome "skills\ui-ux-product-engineer"
$AgentTarget = Join-Path $ClaudeHome "agents"

if (-not (Test-Path (Join-Path $SkillSource "SKILL.md"))) {
    throw "Não foi encontrado skill\ui-ux-product-engineer\SKILL.md. Extrai o ZIP completo antes de executar."
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $SkillTarget) | Out-Null
New-Item -ItemType Directory -Force -Path $AgentTarget | Out-Null

if ((Test-Path $SkillTarget) -and -not $Force) {
    throw "A Skill já existe em $SkillTarget. Faz backup ou executa novamente com -Force para substituir."
}

if ($Force -and (Test-Path $SkillTarget)) {
    Remove-Item -Recurse -Force $SkillTarget
}

Copy-Item -Recurse -Force $SkillSource $SkillTarget

$AgentFiles = Get-ChildItem -Path $AgentsSource -Filter "*.md" -File
foreach ($Agent in $AgentFiles) {
    $Destination = Join-Path $AgentTarget $Agent.Name
    if ((Test-Path $Destination) -and -not $Force) {
        throw "O agente já existe: $Destination. Usa -Force para substituir."
    }
    Copy-Item -Force $Agent.FullName $Destination
}

Write-Host ""
Write-Host "Instalação concluída." -ForegroundColor Green
Write-Host "Skill: $SkillTarget"
Write-Host "Agentes: $AgentTarget"
Write-Host ""
Write-Host "Reinicia o Claude Code e executa: /ui-ux-overhaul"

param(
  [Parameter(Mandatory=$false)]
  [string]$Title = "run",

  [Parameter(Mandatory=$false)]
  [string]$RunId = ""
)

$ErrorActionPreference = "Stop"

function New-RunId {
  $ts = Get-Date -Format "yyyyMMdd-HHmmss"
  return "$ts-$Title"
}

if ([string]::IsNullOrWhiteSpace($RunId)) {
  $RunId = New-RunId
}

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$runRoot = Join-Path $root "agents\runs\$RunId"

$roles = @("frontend","backend","qa","docs","devops")

New-Item -ItemType Directory -Force -Path $runRoot | Out-Null
foreach ($r in $roles) {
  New-Item -ItemType Directory -Force -Path (Join-Path $runRoot $r) | Out-Null
  Copy-Item -Force -Path (Join-Path $root "agents\templates\handoff.md") -Destination (Join-Path $runRoot "$r\handoff.md")
}

$summaryPath = Join-Path $runRoot "RUN_SUMMARY.md"
if (-not (Test-Path $summaryPath)) {
@"
## Run summary: $RunId

### Scope
- $Title

### Assumptions
- (fill)

### Decisions
- (fill)

### Status
- **in-progress**:
  - frontend:
  - backend:
  - qa:
  - docs:
  - devops:
- **blocked**:
- **done**:

"@ | Set-Content -Encoding UTF8 -Path $summaryPath
}

Write-Host ""
Write-Host "Created run folder:" -ForegroundColor Cyan
Write-Host "  $runRoot"
Write-Host ""

Write-Host "Open parallel agent chats and paste prompts below." -ForegroundColor Cyan
Write-Host "Each role must update its handoff file under:" -ForegroundColor DarkCyan
Write-Host "  agents/runs/$RunId/<role>/handoff.md"
Write-Host ""

function Print-RolePrompt([string]$roleName, [string]$roleBriefPath) {
  $handoff = "agents/runs/$RunId/$roleName/handoff.md"
  Write-Host "====================" -ForegroundColor DarkGray
  Write-Host ("ROLE: " + $roleName.ToUpper()) -ForegroundColor Yellow
  Write-Host "Paste this into a separate agent chat:" -ForegroundColor DarkYellow
@"
You are the $roleName role agent.

Read:
- $roleBriefPath
- agents/templates/handoff.md
- agents/runs/$RunId/RUN_SUMMARY.md

Then do work for your scope. As you make changes, keep a short log in:
- agents/runs/$RunId/$roleName/notes.md (create if needed)

When finished, complete:
- $handoff

Constraints:
- Stay within your role boundaries unless the orchestrator explicitly expands scope.
- If you need another role, write a clear request into RUN_SUMMARY.md (under blocked).
"@ | Write-Host
  Write-Host ""
}

Print-RolePrompt -roleName "frontend" -roleBriefPath "agents/roles/frontend.md"
Print-RolePrompt -roleName "backend" -roleBriefPath "agents/roles/backend.md"
Print-RolePrompt -roleName "qa" -roleBriefPath "agents/roles/qa.md"
Print-RolePrompt -roleName "docs" -roleBriefPath "agents/roles/docs.md"
Print-RolePrompt -roleName "devops" -roleBriefPath "agents/roles/devops.md"

Write-Host "Orchestrator should read:" -ForegroundColor Cyan
Write-Host "  agents/orchestrator/ORCHESTRATOR.md"
Write-Host "  agents/runs/$RunId/RUN_SUMMARY.md"
Write-Host ""

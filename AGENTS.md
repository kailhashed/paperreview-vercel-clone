## Multi-agent workflow (parallel roles + orchestrator)

This repository is set up to run **multiple agents in parallel** with a single **orchestrator agent** coordinating work, reviews, and integration.

### Goals
- **Parallelize**: frontend/backend/QA/docs/devops work can proceed concurrently.
- **Reduce merge pain**: each agent writes outputs into its own run folder and proposes explicit patches/steps.
- **Make progress visible**: the orchestrator keeps a single source of truth for scope, decisions, and integration steps.

### Folder layout
- `agents/orchestrator/ORCHESTRATOR.md`: orchestrator responsibilities + operating procedure
- `agents/roles/*.md`: role briefs (what to do, what not to do, what to output)
- `agents/templates/handoff.md`: standard handoff format every agent must follow
- `agents/runs/<run-id>/...`: per-run workspace where role agents drop artifacts
- `scripts/orchestrate.ps1`: creates a new run and prints copy/paste prompts for each role agent
- `.cursor/rules/multi-agent.mdc`: optional Cursor rules to keep agent behavior consistent

### How to run parallel agents in Cursor (recommended)
1. Start a new run:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\orchestrate.ps1 -Title "initial-setup"
```

2. In Cursor, open multiple agent chats (one per role) and paste each role’s **prompt** printed by the script.
3. Each role agent should:
   - Work only on its assigned scope
   - Drop outputs under `agents/runs/<run-id>/<role>/`
   - End with a completed `handoff.md`
4. The orchestrator agent integrates:
   - Applies changes, resolves conflicts, runs checks, updates run summary

### What “done” looks like for each run
- `agents/runs/<run-id>/RUN_SUMMARY.md` exists and is up to date
- Each role has `agents/runs/<run-id>/<role>/handoff.md`
- The orchestrator has either integrated changes or listed a precise integration TODO list


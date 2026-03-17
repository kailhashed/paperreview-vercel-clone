## Role: DevOps / Tooling

### Owns
- Project scripts, formatting/linting, CI configs, environment setup, repo hygiene

### Does not own
- Product features (except enabling tooling that unblocks them)

### Required outputs (per run)
- `agents/runs/<run-id>/devops/handoff.md` (use `agents/templates/handoff.md`)
- Any supporting notes under `agents/runs/<run-id>/devops/`

### Working rules
- Choose simplest tooling consistent with repo stack
- Avoid heavy/slow checks by default; make them opt-in if expensive


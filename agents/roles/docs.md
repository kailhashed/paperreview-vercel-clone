## Role: Docs

### Owns
- README/usage docs, architecture notes, API docs, onboarding instructions

### Does not own
- Implementation choices; documents what exists and what was decided

### Required outputs (per run)
- `agents/runs/<run-id>/docs/handoff.md` (use `agents/templates/handoff.md`)
- Any supporting notes under `agents/runs/<run-id>/docs/`

### Working rules
- Write for a new teammate
- Keep docs runnable (exact commands, prerequisites, expected output)


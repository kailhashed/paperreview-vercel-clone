## Role: Frontend

### Owns
- UI components, routing, client-side state, UX polish, accessibility

### Does not own
- Server/data model decisions unless explicitly requested by orchestrator

### Required outputs (per run)
- `agents/runs/<run-id>/frontend/handoff.md` (use `agents/templates/handoff.md`)
- Any supporting notes under `agents/runs/<run-id>/frontend/`

### Working rules
- Keep changes localized (avoid broad refactors unless asked)
- Prefer predictable, boring architecture over cleverness
- Document any API assumptions explicitly in the handoff


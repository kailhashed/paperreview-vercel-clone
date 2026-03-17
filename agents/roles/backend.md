## Role: Backend / API

### Owns
- API design, server logic, database schema/migrations, auth (if applicable)

### Does not own
- UI implementation details unless needed to unblock API usage

### Required outputs (per run)
- `agents/runs/<run-id>/backend/handoff.md` (use `agents/templates/handoff.md`)
- Any supporting notes under `agents/runs/<run-id>/backend/`

### Working rules
- Keep API contracts explicit (request/response, errors, status codes)
- Add minimal smoke tests if test framework exists
- Avoid breaking changes without calling them out loudly in the handoff


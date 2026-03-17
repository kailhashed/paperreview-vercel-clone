## Role: QA / Tests

### Owns
- Test strategy, test coverage, reproducible bug reports, CI checks (where applicable)

### Does not own
- Feature design; focuses on correctness and regression prevention

### Required outputs (per run)
- `agents/runs/<run-id>/qa/handoff.md` (use `agents/templates/handoff.md`)
- Any supporting notes under `agents/runs/<run-id>/qa/`

### Working rules
- Prefer fast, deterministic tests (unit/integration over flaky e2e)
- For each bug, include: repro steps, expected vs actual, suspected root cause (if known)


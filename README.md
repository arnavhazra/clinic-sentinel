# Clinic Sentinel

Runtime guardrails for clinical voice and CRM agents across budget, payload, external state, and outbound host control.

![Sentinel operations console](docs/assets/hero.png)

## Run locally in under 2 minutes

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No API keys or login are required. The app runs in deterministic demo mode: payloads are local clinical-like examples, and provider calls are represented by gate inputs rather than live external accounts.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run smoke
```

`npm test` executes the deterministic self-check suite in `scripts/selfcheck.ts`. It currently contains 71 assertions across budget downgrades, handoff diffs, external-state verification, hostname denial, and the exported n8n workflow artifact.

## Why this exists

Clinical automation can overspend, invent patient details, report a booking that never reached the calendar, or send data to an unapproved host. Sentinel demonstrates four controls that decide whether model output is allowed to become patient-facing action.

The repository does not attempt to be a CRM, a clinical decision system, or a compliance product. Its scope is the control layer around agent output.

## System architecture

```mermaid
flowchart LR
  UI[Operator console] --> API[Thin route handlers]
  API --> Budget[Budget gate]
  API --> Diff[Payload diff gate]
  API --> State[External state gate]
  API --> Hosts[Exact host allowlist]
  Budget --> Audit[Audit rows]
  Diff --> Writer[Blocked or released writer]
  State --> Status[Verified status]
  Hosts --> Decision[Allow or deny]
```

See `docs/ARCHITECTURE.md` and `docs/adr/` for boundaries and tradeoffs.

## Configuration

| Variable | Required | Default | Purpose |
|---|---:|---|---|
| `SENTINEL_ALLOWED_ORIGINS` | No | empty | Comma-separated origins allowed to call JSON endpoints. Empty means same-origin browser use only. |
| `SMOKE_PORT` | No | `3197` | Port used by `npm run smoke`. |

## Layout

| Path | Purpose |
|---|---|
| `lib/` | Pure gate logic and deterministic verification rules |
| `app/` | Next.js routes, health endpoints, and pages |
| `components/` | Operator consoles for each gate |
| `scripts/selfcheck.ts` | Deterministic verification suite |
| `scripts/smoke.mjs` | Boot-and-route smoke check |
| `public/sentinel-n8n-guardrails.json` | Exported workflow artifact |
| `docs/` | Architecture notes, ADRs, and visual proof |

# Architecture

Sentinel is a deterministic demonstration of four runtime controls for clinical voice and CRM automation. The browser console exercises the same pure TypeScript gate functions that the small route handlers expose.

```mermaid
flowchart LR
  operator[Operator console] --> routes[Next.js route handlers]
  routes --> budget[Budget gate]
  routes --> handoff[Payload diff gate]
  routes --> state[External state gate]
  routes --> egress[Hostname allowlist]
  budget --> audit[Deterministic audit rows]
  handoff --> blocked[Blocked or released writer input]
  state --> status[Verified task status]
  egress --> decision[Allow or deny decision]
  artifact[n8n workflow JSON] -.mirrors gate order.-> routes
```

## Boundaries

- `lib/` contains pure gate logic. It does not import React or Next.js APIs, so it can be tested without a browser or network service.
- `app/api/` is a thin transport layer for interactive checks. It performs no live provider calls.
- `components/` renders operator evidence and keeps raw payloads behind inspector-style panels.
- `public/sentinel-n8n-guardrails.json` is the exportable workflow artifact checked by the self-check suite.

## Failure handling

A failed gate returns a visible denial or halt state instead of a partial success. Missing raw payload data stops the writer path. Revoked or missing external state prevents a booking status change. Unknown outbound hosts are denied because exact host matching is the default.

## Live-system boundary

This repository intentionally uses deterministic local payloads. A production deployment would need authenticated operator access, tenant-scoped persistence, provider secret storage, append-only audit storage, and real provider verification before handling clinical data.

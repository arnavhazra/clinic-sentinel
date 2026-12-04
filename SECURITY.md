# Security policy

## Reporting

Email security concerns to work.arvhaz@gmail.com. Include the affected route, a reproduction, and whether patient-like data was involved. Do not attach real patient data.

## Scope

This repository is a deterministic local demonstration of runtime guardrails. It ships no provider credentials and does not require a live EHR, CRM, or telephony account. Any live deployment must replace demo payloads with tenant-scoped persistence, authenticated operator access, secret management, and provider audit logging before handling real clinical data.

## Boundary

The allowlist, budget, payload-diff, and state-verification gates are defense-in-depth examples. They are not a compliance certification and do not make an unreviewed clinical workflow safe by themselves.

# ADR 0001: Keep the public demo deterministic

## Decision

The console ships with deterministic clinical-like payloads and local gate functions instead of requiring live EHR, CRM, telephony, or model-provider accounts.

## Consequences

A reviewer can run every gate without secrets. Cost figures are reproducible demonstration arithmetic, not production provider measurements. Live execution is a separate integration concern and must not be implied by the demo.

## Alternatives rejected

A live-provider-first demo was rejected because it would hide the control logic behind credential setup and make verification depend on external state the reviewer cannot control.

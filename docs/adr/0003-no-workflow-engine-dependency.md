# ADR 0003: Model gates as small pure functions

## Decision

The four controls are plain TypeScript functions rather than a workflow engine, queue system, or external policy service.

## Consequences

The logic is easy to test and inspect, and the demo stays small. The tradeoff is that production orchestration, retries, persistence, and multi-tenant control planes are outside this repository's scope.

## Alternatives rejected

A durable workflow engine was deliberately not added because the demonstrated invariant is the gate behavior, not queue operations.

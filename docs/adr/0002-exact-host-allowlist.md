# ADR 0002: Use exact host allowlisting

## Decision

Outbound checks use a hand-maintained exact hostname list. Wildcards and suffix matching are rejected.

## Consequences

Operators must add each new provider host explicitly. This creates friction, but it prevents lookalike suffixes and broad subdomain trust from silently expanding egress.

## Alternatives rejected

Wildcard domain rules were rejected because `*.example.com` style rules are easy to misuse and obscure which service paths an agent can reach.

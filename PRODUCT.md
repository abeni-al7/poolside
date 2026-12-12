# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the owner's brief ("use the default choices"; the owner is away and asked for the work to continue without them); no interview was run. Facts marked (inferred) are open to correction.

## Platform

web

## Stack

delegated: a TypeScript core package (setup reader with line numbers, connection budget per service and scene, PgBouncer modes, Little's law and Erlang C per pool, findings) that runs in the browser, in a Node CLI and in tests. React + Vite frontend, static, no backend: a shared link carries the setup compressed in the URL fragment. Gemini is called from the browser with the user's own key.

## Users

Backend and platform engineers sizing connection pools; reviewers of a change that adds a service or raises a replica count; anyone debugging "too many clients" or requests that wait on a pool. They know their services' settings; they do not multiply them out across processes, autoscale ceilings and deploy surges, and they size pools by habit rather than traffic. (inferred)

## Product Purpose

Poolside adds up every pool that reaches one Postgres database (now, at the autoscale maximum, and during the worst rolling deploy) against max_connections, with PgBouncer modelled when it sits in front. For each pool it uses the request rate and how long a request holds a connection to estimate how busy the pool is, how often requests wait, and the smallest pool that keeps waits rare. Success: the engineer knows whether the database will refuse connections, which service to trim, and what pool size the traffic needs.

## Positioning

Pool sizes are set one service at a time. Poolside adds them up the way Postgres sees them, in the moment that matters: the scale-up and the deploy.

## Operating Context

A browser tab beside the services' configuration. The setup is a short YAML file; a shared link goes into a review. In CI the same check runs as `poolside check pools.yaml`.

## Capabilities and Constraints

- One Postgres database, with or without one PgBouncer.
- A steady-state estimate with a standard queueing model, for comparing settings; not a load test.
- The setup never leaves the tab unless shared (URL fragment) or explained (computed numbers only).
- Examples use made-up services.
- AI is optional and uses the user's own Gemini key.

## Evidence on Hand

No users or testimonials. Behaviour is fixed by tests: Erlang C matches textbook values; Little's law gives the busy count; an overloaded pool is reported as unbounded; totals per scene for the shop example are 108, 276 and 324 against 197; a transaction-mode PgBouncer counts only its server pool; LISTEN behind it is reported as broken.

## Product Principles

1. Count connections the way Postgres sees them.
2. Size the worst moment, not the average day.
3. Every finding carries the number that shows it.
4. Nothing leaves the tab unless the user asks.

## Accessibility & Inclusion

WCAG 2.2 AA. Over, broken, waiting and fits are told by words, never colour alone. Reduced motion respected. Keyboard reachable throughout.

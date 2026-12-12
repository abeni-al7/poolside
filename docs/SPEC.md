# Poolside: spec

## Problem

"FATAL: sorry, too many clients already" is how most teams learn their connection math. Every service sets its own pool size, every pool is multiplied by workers per instance and by instances, autoscaling raises the instance count under exactly the load that needs the database most, and a rolling deploy runs old and new instances side by side for a minute. Nobody adds it up until the database refuses connections. The opposite mistake is just as common: a pool smaller than the work it serves, so requests queue for a connection while the database sits idle.

## What it does

Poolside takes the services that talk to one Postgres database and the database's limits, and answers two questions.

1. **Does everything fit?** For each service: pool size × processes per instance × instances, at normal scale, at maximum autoscale, and during a rolling deploy (surge instances added on top). The total is drawn against `max_connections` minus reserved superuser slots, with headroom for migrations, consoles and monitoring. A PgBouncer in front changes the picture: clients connect to the pooler, and only its server pool reaches Postgres. Poolside models session and transaction mode.
2. **Is each pool big enough?** From the request rate and how long each request holds a connection, Little's law gives the average number of connections in use. A queueing estimate (Erlang C) gives the chance a request waits for a connection and the average wait at that pool size, and the smallest pool that keeps waiting rare.

Findings, each with the number that shows it and a fix:
- the total at peak autoscale or during a deploy exceeds the limit (which service pushes it over, and by how much);
- a pool larger than the threads or event-loop concurrency that can use it (connections that can never be busy);
- a pool too small for its traffic (waits, with the size that fixes it);
- PgBouncer in transaction mode with a service that relies on session features (prepared statements without protocol-level support, `SET`, advisory locks, `LISTEN`);
- PgBouncer's server pool larger than what Postgres allows;
- no headroom left for migrations and admin sessions.

## Users

Backend and platform engineers sizing pools, reviewers of a change that adds a service or raises a replica count, and anyone debugging "too many clients" or slow requests that wait on a pool.

## Scope

- One Postgres database (or one PgBouncer in front of it).
- Steady-state math and a standard queueing model: an estimate to compare settings, not a load test.
- Runs entirely in the browser; a link carries the setup in the URL fragment; a CLI checks a setup file in CI.
- Gemini explain with the user's key, sending the computed numbers only.

## Success

On the example "shop" setup a reviewer sees within a minute that the API fits at 4 instances but goes over the limit at its autoscale maximum of 12, that a rolling deploy at maximum scale needs 30 more connections than exist, that the worker's pool of 20 is used by 4 threads, and that putting PgBouncer in transaction mode fixes the total but breaks the reporting service that uses `LISTEN`.

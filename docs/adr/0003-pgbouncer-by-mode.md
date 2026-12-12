# 3. Count PgBouncer by its mode

Putting PgBouncer in front is the usual fix for "too many clients", and it changes what Postgres counts. In transaction mode, client connections are only borrowed for a transaction, so Postgres sees at most the pooler's server pool, however many clients there are. In session mode a client keeps its server connection until it disconnects, and application pools almost never disconnect, so the pooler does little for the total.

Transaction mode has a cost: anything that lives on the session (`LISTEN`, `SET`, advisory locks, temporary tables, named prepared statements on older PgBouncer versions) breaks, usually without an error. Poolside asks each service to list the session features it uses. It reports those behind a transaction-mode pooler as a broken feature, a separate verdict from running out of connections.

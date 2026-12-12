# Poolside

See whether your connection pools fit in Postgres.

Every service sets its own pool size. Postgres sees the product: pool × processes per instance × instances, for every service at once. Autoscaling raises the instance count during exactly the traffic spike that needs the database most, and a rolling deploy runs extra instances on top for a minute. Teams usually find the total when Postgres answers "sorry, too many clients already".

Poolside adds the pools up the way Postgres counts them, in three situations: running now, at the autoscale maximum, and during the worst rolling deploy at that maximum. It draws the database as a theatre with one seat per connection. Each service books a block, superuser slots and the headroom you keep for migrations sit at the back, and every connection past the last seat is printed outside the wall. With PgBouncer in front, it counts only the pooler's server connections, in session or transaction mode.

It also checks each pool against its traffic. From the request rate and how long a request holds a connection, Little's law gives the number of connections busy on average, and the Erlang C queueing model gives how often a request waits and the smallest pool that keeps that under 1%.

Findings, each with the number behind it and a fix:
- more connections than Postgres accepts, in which situation, and which service to trim;
- pools larger than the threads that can use them (connections open for nothing);
- pools too small for their traffic;
- `LISTEN`, `SET`, advisory locks, temporary tables or named prepared statements behind a transaction-mode pooler;
- session mode holding more clients than server connections;
- no room left for the headroom you asked to keep.

**Live:** https://poolside-pg.vercel.app (open an example, or write your own; nothing leaves the tab)

![Poolside on a shop that autoscales](docs/media/poolside-demo.gif)

## Examples

| Setup | What Poolside finds |
| --- | --- |
| A shop that autoscales | 108 connections on a normal day, against 197 seats. At the API's autoscale maximum it is 276, and a rolling deploy of the API at that scale needs 324. The worker opens 20 connections per process for 4 threads. |
| The shop behind PgBouncer | Transaction mode brings Postgres down to 60 server connections, and quietly breaks the reporting service, which uses `LISTEN`. |
| A pool too small for its traffic | Plenty of seats, but each process has 2 connections for 16 threads at 200 requests a second, so checkout requests queue. Poolside gives the pool size that stops it. |
| Sized from traffic | Pools match threads and traffic, with room for a deploy at peak and a migration. Nothing to report. |

## Use it

In the browser, write the setup or open an example. Switch the house between the three situations. Findings link to the line in the setup. Share makes a link with the setup compressed into the part after `#`, which browsers never send to a server. Explain asks Gemini with your own key and sends the computed numbers and findings, never the setup file.

In CI:

```sh
npx poolside check pools.yaml                     # fails when Postgres would refuse connections or a pooler breaks a feature
npx poolside check pools.yaml --fail-on strained  # also fails on waiting or idle pools
```

The setup format is described at the top of [core/src/config.ts](core/src/config.ts).

## What it does not do

- It is a steady-state estimate. Real traffic is burstier than the model assumes, so treat waits as a lower bound and keep headroom.
- It counts one database. Read replicas and other databases on the same server are not added in.
- It does not read your configuration files; the numbers come from the setup you write.

## Run it locally

```sh
npm install
npm run dev -w web        # http://localhost:5260
npm test -w core && npm test -w web
```

## Docs

- [Spec](docs/SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- Decisions: [1. Size the worst moment](docs/adr/0001-size-the-worst-moment.md), [2. Erlang C for pool waits](docs/adr/0002-erlang-c.md), [3. Count PgBouncer by mode](docs/adr/0003-pgbouncer-by-mode.md)

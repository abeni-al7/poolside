# Architecture

Poolside is a TypeScript library with two front ends: a static web app and a command-line tool. There is no server.

```
core/src
  config.ts    read the YAML setup with line numbers: database, optional pgbouncer, services
  queue.ts     Little's law, Erlang C, the smallest pool under a wait target
  budget.ts    connections per service and scene, what reaches Postgres, PgBouncer, load per pool
  findings.ts  what the numbers mean, with the line and a fix
  report.ts    budget plus findings plus a verdict; text output
  share.ts     pack the setup into a URL fragment and unpack it, with limits
  examples.ts  four made-up setups
  cli.ts       poolside check
web/src
  App.tsx                 state: the setup text, the scene, the share/explain tab
  components/House.tsx    the seating chart and the scene coupons
  components/Services.tsx, Findings.tsx, Verdict.tsx, Setup.tsx, Panels.tsx
  lib/view.ts             seats from a budget: booked, free, kept free, superuser, outside
  lib/explain.ts          the Gemini prompt and its citation check
```

## The numbers

For each service, connections = pool × processes × instances.

- **Running now** uses `instances`.
- **At autoscale maximum** uses `max_instances` for every service at once.
- **Deploying at maximum** adds the surge instances of one service on top. It picks the service whose surge adds the most connections, because deploys usually go one service at a time.

Services behind PgBouncer do not count against Postgres directly. The pooler opens at most `pool_size × users` server connections. In transaction mode that is what Postgres sees. In session mode each client holds a server connection for its whole life, so Postgres sees the smaller of the clients and the server pool, and the clients past it wait.

Postgres accepts `max_connections − reserved`. The headroom is subtracted from that only to warn, not to refuse.

For the load on one process's pool:
- The service's request rate is split evenly across its processes at the current instance count.
- Busy connections = rate × hold time (Little's law).
- The pool can only use as many connections as there are threads, so the model uses the smaller of pool and threads as the number of servers.
- Erlang C gives the chance a request waits and the average wait.
- The suggested size is the smallest pool where under 1% of requests wait.

## Limits

- The setup is capped at 100 KB and 40 services. The house draws at most 600 seats; above that, each seat stands for several connections and the chart says how many.
- Shared links over 8,000 characters are refused with a message. When a link is opened, the unpacked data is capped at 400 KB and must have the expected shape.
- Explain sends the computed numbers and findings only.

## Security

The site serves a strict Content Security Policy (`vercel.json`): scripts, styles and fonts from the site only, and network requests only to the site and Google's Gemini endpoint. Numbers from the setup are clamped when read (instances, pools and threads have upper bounds), so a pasted setup cannot make the page draw millions of seats or loop for long.

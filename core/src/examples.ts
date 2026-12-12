// Example setups with made-up services. Each is a common way connection budgets go wrong.

export interface Example {
  id: string
  title: string
  story: string
  text: string
}

const shop = `# A shop on one Postgres: an API that autoscales, a job worker and a reporting service.
database:
  max_connections: 200
  reserved: 3
  headroom: 10

services:
  - name: api
    instances: 4
    max_instances: 12
    surge: 25%
    processes: 2
    threads: 8
    pool: 8
    rps: 600
    hold_ms: 18

  - name: worker
    instances: 2
    max_instances: 4
    surge: 1
    processes: 1
    threads: 4
    pool: 20
    rps: 40
    hold_ms: 60

  - name: reports
    instances: 1
    max_instances: 1
    surge: 1
    processes: 1
    threads: 4
    pool: 4
    rps: 2
    hold_ms: 400
    uses: [listen]
`

const bouncer = `# The same shop with PgBouncer in transaction mode in front of everything.
database:
  max_connections: 200
  reserved: 3
  headroom: 10

pgbouncer:
  mode: transaction
  pool_size: 60
  users: 1

services:
  - name: api
    instances: 4
    max_instances: 12
    surge: 25%
    processes: 2
    threads: 8
    pool: 8
    rps: 600
    hold_ms: 18

  - name: worker
    instances: 2
    max_instances: 4
    surge: 1
    processes: 1
    threads: 4
    pool: 4
    rps: 40
    hold_ms: 60

  - name: reports
    instances: 1
    max_instances: 1
    surge: 1
    processes: 1
    threads: 4
    pool: 4
    rps: 2
    hold_ms: 400
    uses: [listen]
`

const starved = `# A small API whose pool is smaller than its traffic.
database:
  max_connections: 100
  reserved: 3
  headroom: 10

services:
  - name: checkout
    instances: 3
    max_instances: 3
    surge: 1
    processes: 4
    threads: 16
    pool: 2
    rps: 2400
    hold_ms: 9
`

const fits = `# A service sized from its traffic, with room to deploy.
database:
  max_connections: 100
  reserved: 3
  headroom: 15

services:
  - name: api
    instances: 3
    max_instances: 6
    surge: 1
    processes: 2
    threads: 4
    pool: 4
    rps: 400
    hold_ms: 6

  - name: worker
    instances: 1
    max_instances: 2
    surge: 1
    processes: 1
    threads: 2
    pool: 2
    rps: 4
    hold_ms: 50
`

export const EXAMPLES: Example[] = [
  { id: 'shop', title: 'A shop that autoscales', story: 'Fits on a normal day, goes over during a scale-up and a deploy; the worker holds 20 connections for 4 threads.', text: shop },
  { id: 'bouncer', title: 'The shop behind PgBouncer', story: 'Transaction mode fixes the total, and silently breaks the reporting service that listens for notifications.', text: bouncer },
  { id: 'starved', title: 'A pool too small for its traffic', story: 'Plenty of room in Postgres, but each process has 2 connections for 16 threads, so checkout requests queue.', text: starved },
  { id: 'fits', title: 'Sized from traffic', story: 'Pools match threads and traffic, and there is room for a deploy at peak and a migration.', text: fits },
]

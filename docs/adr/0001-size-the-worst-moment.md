# 1. Size the worst moment, not the average day

A connection budget that fits on a normal Tuesday tells you nothing. The database runs out at the autoscale maximum, because more instances each bring a full set of pools, and during a deploy, because old and new instances overlap.

Poolside therefore reports three totals and judges the setup by the worst one. Running everything at its maximum at once is pessimistic, since services rarely peak together. But the services that autoscale usually do so for the same traffic, and a budget that only works when they don't is a budget that fails during an incident. The deploy scene adds one service's surge, not all of them, because deploys are normally one service at a time.

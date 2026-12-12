# 2. Use Erlang C to estimate waits on a pool

Rules of thumb for pool size ("cores × 2 + 1", "match the thread count") ignore traffic. The question that matters is whether a request finds a free connection. A pool behaves like a group of servers with a queue in front of it, which is the textbook M/M/c model: requests arrive at random, each holds a connection for some time, and a request that finds all connections busy waits.

Erlang C gives the chance of waiting and the average wait for that model, from two numbers people know or can measure: requests per second and the time a request holds a connection. It assumes random arrivals and exponential hold times. Real traffic is burstier, so the estimate is a lower bound, which is why the suggested size aims for under 1% waiting rather than an average.

The calculation runs Erlang B by recurrence and converts it to C, which stays numerically stable for pools in the thousands.

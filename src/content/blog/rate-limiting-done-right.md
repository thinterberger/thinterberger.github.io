---
title: Rate limiting, done right
description: Token bucket vs. sliding window — what actually holds up when real traffic hits your API.
date: 2026-11-28
tags: [backend, go, redis, api]
---

## The problem

Every public API eventually meets a client that sends ten thousand requests in a second. A fixed window counter is the first thing most people reach for — and it breaks right at the window boundary.

The fix is to smooth the limit over time. In Go, a token bucket per API key takes about twenty lines with `golang.org/x/time/rate`:

```go
func Middleware(next http.Handler) http.Handler {
  return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
    key := r.Header.Get("X-API-Key")
    if !limiterFor(key).Allow() {
      http.Error(w, "rate limited", 429) // tell clients to back off
      return
    }
    next.ServeHTTP(w, r)
  })
}
```

> **Tip:** always return a `Retry-After` header — well-behaved clients will use it.

## Going distributed

Once you run more than one instance, in-memory buckets stop being accurate. That's where Redis comes in: a small Lua script keeps the check-and-decrement atomic across instances.

## Takeaways

Start with a token bucket per key, return proper headers, and only go distributed when you actually run more than one instance.

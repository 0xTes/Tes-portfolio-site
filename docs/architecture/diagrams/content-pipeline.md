# Content Pipeline

## Purpose

Shows how Substack articles reach the native listing and article routes.

---

```text
Substack RSS
    │
    ▼
Vercel /api/substack-feed
(server fetch + shared cache)
    │
    ▼
Browser fetches same-origin endpoint
    │
    ▼
Parse → Map → Validate
    │
    ▼
Shared canonical article collection
    ├──────────────┐
    ▼              ▼
/blog listing   /blog/:slug
```

---

## Key Points

- Browser code never requests Substack directly.
- The endpoint caches the upstream RSS response for five minutes and may serve stale content while refreshing.
- Listing and detail pages share the same in-memory, mapped, validated collection.
- Unavailable or invalid feeds produce a controlled status state; invalid articles are not rendered.
- The endpoint defaults to the Teslim Digital Substack feed. `SUBSTACK_RSS_URL` is an optional server-only override.

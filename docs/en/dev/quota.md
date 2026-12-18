---
title: Quotas and Rate Limits
---

# Quotas and Rate Limits

AWMC API applies both **personal** and **global** quotas to billable (`cost > 0`, active-subscription) endpoints. Windows are **15 minutes, 1 hour, and 5 hours**, and each window starts at its first **successful** request. Usage is counted in **successful requests** — failed requests, timeouts, and `410 UPSTREAM_CAPABILITY_MISSING` responses from 2027 endpoints before upstream upgrade immediately release their reservation and do not consume quota:

- **Read (`read`)**: user data, full account snapshot (`/v1/user/account-info`), scores, tickets, items, Festa / Circle / friends / cards / recommendations / rankings / score ranking / chart benchmarks, game events, Gate open status, local resource & cross-category search (`/v1/select/*`, including `/v1/select/unlock-plan`), and existing sessionless rival reads (`/v1/rival/data`, `/v1/rival/music`). Read limits are higher by default.
- **Third-party sync (`read`)**: `POST /v1/update-lx` and `POST /v1/update-fish` read and synchronize scores to external services, so they count against the **read** quota.
- **Write (`write`)**: all session-based writes and state-changing endpoints — score upsert/fuzzy/delete (`/v1/music/*`), general & single-kind item writes (`/v1/item/upsert` and `/v1/item/upsert-{music,master,remaster,icon,title,plate,frame,partner}`), combined writes (`/v1/user/upsert-all`), ticket purchase (`/v1/charge`), ticket clear (`/v1/ticket/clear`), Gate edits (`/v1/kaleidx-scope/upsert` and aliases), version reset (`/v1/version/reset`), profile writes (`/v1/user/{play-count,maimile,map-stock,rating,course-rank,class-rank,chara-slot,character,intimate,map-complete,map-challenge,login-bonus,favorite-music}` and `/v1/profile/*` aliases), joining a place circle (`/v1/circle/join`), and Circle Points (`/v1/circle/point`).
- **Quota-exempt (`cost = 0`)**: `/v1/health`, `/v1/user/ping`, `/v1/charge/queue`, `/v1/upsert/continue`, `/v1/upsert/check`, `/me/*`, `/usage/failure-rate`, and public read-only collection catalog `/api/collection/*`.
- **Aliases**: compatibility aliases always share the exact same quota category as their canonical path.

## Default baseline limits (successful requests)

| Scope | Category | 15-Minute | 1-Hour | 5-Hour |
|---|---|---|---|---|
| Personal | `read` | 20 | 60 | 240 |
| Personal | `write` | 8 | 24 | 80 |
| Global | `read` | 100 | 300 | 1000 |
| Global | `write` | 40 | 120 | 400 |

## Quota exceeded

An exceeded quota returns HTTP `429`, with `Retry-After` (seconds) and `X-Quota-Reset` (ISO timestamp) headers:

```json
{
  "error": "quota_exceeded",
  "msg": "Reached Personal 1-Hour Quota Limit for Read requests. You may continue request after 2026-08-06 23:06:26 Beijing Time (UTC+8). If you want a higher quota, please get in touch on us https://bbs.wmc.pub.",
  "retryAfterSeconds": 1800,
  "quota": {
    "scope": "Personal",
    "category": "read",
    "window": "1h",
    "limit": 60,
    "used": 60,
    "requested": 1,
    "resetAt": "2026-08-06T15:06:26.000Z",
    "retryAtBeijing": "2026-08-06 23:06:26",
    "timeZone": "Asia/Shanghai"
  }
}
```

Wait until `retryAfterSeconds` or `quota.resetAt` before retrying.

## Query quota status

Authenticated users can call `GET /me/quota` (`GET /quota` is a compatibility alias):

```bash
curl https://api.wmc.pub/me/quota -H 'Authorization: Bearer <JWT or gw_token>'
```

The response contains `windows.read` and `windows.write`, with `scope`, `window`, `limit`, `used`, `remaining`, `startedAt`, and `resetAt`.

## Administrator controls

The dashboard's **Quotas & errors** page supports conservative, normal, loose, adaptive, and custom modes — the conservative / normal / loose multipliers are 50% / 100% / 150% of baseline — plus per-category/window request-count baselines, a global switch, and a global window multiplier. User editing supports six personal `read`/`write` overrides and a bypass-global switch. Personal limits always remain active.

The same page shows a 7-day, 30-minute chart of server internal errors. `httpStatus = 0` (forwarding failures) and HTTP `>= 500` are included.

---
apiBaseUrl: https://api.wmc.pub
---
# AWMC Gateway Public API (Billing)

For **end users**: how to call open endpoints, how subscriptions and quotas apply, and each route's request contract. This page does not cover upstream wire encoding.

::: tip Platform
Platform: https://api.wmc.pub

Docs: https://wiki.awmc.team/en/dev/awmc-api

Sign in with an **AWMC passport (forum account)**, then create a `gw_` token or use the login JWT.
:::

::: warning Auth & Subscription
Send:

`Authorization: Bearer <token>`

- Session JWT after browser login, or a long-lived **`gw_` token** from the console (keep secret).
- Endpoints with `cost > 0` require an **active subscription** (`403 SUBSCRIPTION_EXPIRED` when inactive/expired); redeem a card code in the console or via `POST /redeem` to extend subscription days.
:::

::: tip Buy Subscription Cards
Extend subscription days with **card codes** from the [AWMC Shop](https://m.tb.cn/h.jpNMC2W).  
Redeem in the console or via `POST /redeem`.
:::

::: info Machine Credentials, Privacy & Single-Use QR Codes
- All machine credentials are managed strictly on the gateway server. Callers must **never** send machine identifier fields (any such fields are stripped recursively from inputs and never returned in responses). Provide business fields only (e.g. `qrcode`).
- Arcade QR codes are single-use: the gateway **never auto-retries** any request carrying `qrcode`, and `/v1/charge` no longer pre-calls other endpoints with the QR code.
- Integers larger than JS `Number.MAX_SAFE_INTEGER` (`2^53 - 1`, such as `circleId`) are returned as strings; send large IDs as strings in request bodies too (unsafe JS numbers return `400`).
:::

::: danger High-risk operations (read first)
These actions **may cause irreversible, severe damage to an account**. Do not call them casually:

1. **Gate edits**: `POST /v1/kaleidx-scope/upsert` (aliases `/v1/kaleidx-gate/upsert`, `/v1/profile/kaleidx-gate`).
2. **Unverified collectibles**: writing **`itemKind` `4` / `8` / `15` and other poorly verified collectible types** via `POST /v1/item/upsert` or `POST /v1/user/upsert-all`.
3. **Map progress writes**: `POST /v1/user/map-complete`, `POST /v1/user/map-challenge`.

The gateway does **not** block these requests; you accept the risk by calling them.
:::

## 1. Base URL & path compatibility

All business paths are under **`/v1`** on the gateway.

- Upstream supports **AWMC API v2 / v2-3 / 2027 progressive compatibility**; **legacy public paths stay unchanged**, and Bot-aligned compatibility aliases (`/v1/profile/*`, `/v1/kaleidx-gate/upsert`, `/v1/select/unlock-plan`) are supported.
- The gateway **auto-detects** the upstream generation (~60s cache): `GET /v1/health` responds with `upstreamVersion` (`v2` or `v2-3`) and `sessionApi` (whether writes are session-based); pass `?refresh=1` to force a fresh probe.
- **2027 progressive fallback**: routes marked **2027** degrade cleanly to HTTP **`410`** (`code: UPSTREAM_CAPABILITY_MISSING`, `returnCode: 1301`) with **zero billing and zero quota usage** until the upstream upgrades, then activate automatically with no path changes.
- **POST** with **plain JSON** (`Content-Type: application/json`). zlib/Base64 is handled by the gateway.
- Responses include:
  - Upstream: `returnCode`, `returnMessage` (and sanitized `businessData` when applicable)
  - Compatibility: **`code === 0`** on business success; `msg` often JSON-parseable

**Success (settlement & quota)**

| Endpoint | Upstream success |
|----------|------------------|
| `GET /v1/health` | `returnCode === 0` (ping) |
| Other business | `returnCode === 1` |
| Session-based writes (v2-3 / 2027 upstream) | See [§2.3 billing timing](#_2-3-billing-timing-for-session-based-writes-v2-3-upstream) |

Prefer `returnCode` in new clients; legacy clients may use `code === 0`.

## 2. Subscription, pricing & quota rules

- Endpoints with `cost > 0` require an **active subscription** (`403 SUBSCRIPTION_EXPIRED` when expired) and count as 1 successful request against the `read` or `write` quota window on business success (see [Quotas and Rate Limits](/en/dev/quota)). `0` means free and quota-exempt.
- Suggest **30s** client timeout for normal reads and **180s** for writes or `/v1/user/account-info` (200s with `?sync=1`).
- **Session-based write endpoints** (all writes on a v2-3 / 2027 upstream): **creation is free**; settlement timing is in [§2.3](#_2-3-billing-timing-for-session-based-writes-v2-3-upstream). On a legacy v2 upstream they settle immediately on success.

### 2.1 Legacy-compatible paths

| Method | Path | Cost | Notes |
|--------|------|------|-------|
| GET | `/v1/health` | 0 | Connectivity (ping; `?refresh=1` forces version re-probe) |
| POST | `/v1/user/data` | 2 | User data |
| POST | `/v1/user/region` | 2 | Region records |
| POST | `/v1/user/music` | 4 | All scores |
| POST | `/v1/user/charge` | 2 | Owned Charges (read-only) |
| GET | `/v1/charge/queue` | 0 | **Stub**: no real queue; empty `tasks` |
| POST | `/v1/charge` | 10 / 15 / 25 | Buy one Charge (`chargeId`/`charge` = **2 / 3 / 5** → **10 / 15 / 25**; QR is no longer pre-spent on `get-data`) |
| POST | `/v1/update-lx` | 5 | LXNS sync (`key`+`qrcode`; legacy `type` ignored) |
| POST | `/v1/update-fish` | 5 | Diving-Fish sync (`token`+`qrcode`) |

### 2.2 New & extended paths

#### Basic reads/writes (v2 / v2-3 / 2027)

| Method | Path | Aliases | Cost | Notes |
|--------|------|---------|------|-------|
| POST | `/v1/user/preview` | — | 1 | Preview |
| POST | `/v1/user/item-list` | — | 2 | Items |
| POST | `/v1/user/game-event` | — | 2 | Game events (**2027 restored**; 410 free before upgrade) |
| POST | `/v1/user/kaleidx-scope` | — | 2 | Global Kaleidx Scope open state (**2027 restored**; personal progress is in `/v1/user/account-info`) |
| POST | `/v1/music/upsert` | — | 15 | Upsert scores (v2: 1–4 sync; v2-3/2027: **1–20, session-based**, see §2.3) |
| POST | `/v1/music/delete` | — | 10 | Delete scores (session-based, keeps play counts) |
| POST | `/v1/item/upsert` | — | 20 | General item write (**high risk**; supports **batch `itemList`**, legacy style auto-converted) |
| POST | `/v1/music/unlock` | `/v1/music/unlock-all` | 20 | One-shot unlock of songs + MASTER + Re:MASTER (**2027**, session-based); omit `musicIds?` to select all regular DX songs upstream; `unlockMaster?` / `unlockRemaster?` default true |
| POST | `/v1/ticket/clear` | — | 5 | Consume one held ticket (session-based; on 1.60 it is consumed through a legal ticket play, play count +1, one per call; optional `chargeId`). While a ticket is held, other profile writes are rejected (4007) |
| POST | `/v1/circle/point` | — | 5 | Set (`point`) or add (`add`, may be negative) this period's Circle Points, one of the two (session-based); the account must be in a circle; the server caps per-call gains (about 12 for a non-first play) and returns 5006 beyond that |
| POST | `/v1/kaleidx-scope/upsert` | `/v1/kaleidx-gate/upsert`, `/v1/profile/kaleidx-gate` | 30 | Gate edit (**high risk**; `gateId` limited to **1–6**) |
| POST | `/v1/user/upsert-all` | — | 25 | Combined write (**2027 restored**, session-based, ≤4 tracks total, exact-only, rejects `clearTicket`, **high risk**) |

#### Single-kind item batch writes (v2-3 / 2027; session-based, write quota)

Each of these 8 routes targets a single `itemKind` so callers omit `itemKind` from `itemList` entries (`[{ itemId, stock, isValid }]`, with legacy `operation: "add" | "del"` auto-converted):

| Method | Path | Cost | Notes |
|--------|------|------|-------|
| POST | `/v1/item/upsert-music` | 20 | Batch add/remove songs |
| POST | `/v1/item/upsert-master` | 20 | Batch add/remove MASTER charts |
| POST | `/v1/item/upsert-remaster` | 20 | Batch add/remove Re:MASTER charts |
| POST | `/v1/item/upsert-icon` | 20 | Batch add/remove icons |
| POST | `/v1/item/upsert-title` | 20 | Batch add/remove titles |
| POST | `/v1/item/upsert-plate` | 20 | Batch add/remove name plates |
| POST | `/v1/item/upsert-frame` | 20 | Batch add/remove frames |
| POST | `/v1/item/upsert-partner` | 20 | Batch add/remove partners |

#### 2027 new read endpoints (sync, read quota; 410 free before upstream upgrade)

| Method | Path | Cost | Params | Notes |
|--------|------|------|--------|-------|
| POST | `/v1/user/account-info` | 6 | `qrcode`, `music?`, `extras?` | Single-login full account snapshot (profile, scores, items, friends, circle, Festa; missing extras listed in `unavailable`; long timeout) |
| POST | `/v1/user/festa` | 2 | `qrcode` | Own circle's Festa points, rank, and reward status |
| POST | `/v1/game/festa` | 2 | `qrcode` | Active Festa event and faction standings (arcade chosen by gateway) |
| POST | `/v1/user/circle` | 2 | `qrcode` | Own circle profile and member leaderboard (member `userId` stripped) |
| POST | `/v1/user/circle-point` | 2 | `qrcode`, `circleId` | Circle member point details (pass large IDs as strings) |
| POST | `/v1/user/circle-ranking` | 2 | `qrcode`, `circleId` | Circle last-month points and ranking (pass large IDs as strings) |
| POST | `/v1/user/favorite-item` | 2 | `qrcode`, `kind?`, `nextIndex?`, `isAllFavoriteItem?` | Favorite list (`kind=1` songs, `kind=2` rivals) |
| POST | `/v1/user/friends` | 2 | `qrcode` | Friend list (with friend points and favorite flag) |
| POST | `/v1/user/friend-check` | 2 | `qrcode`, `rivalId` | Check whether target user is already a friend |
| POST | `/v1/user/card` | 2 | `qrcode` | Travel card list |
| POST | `/v1/user/recommend-rating` | 2 | `qrcode` | Official rating-based chart recommendations |
| POST | `/v1/user/recommend-select` | 2 | `qrcode` | Official recommended song picks |
| POST | `/v1/user/score-ranking` | 2 | `qrcode`, `competitionId?` | Own tournament total score and ranking |
| POST | `/v1/game/ranking` | 2 | `qrcode`, `type` | In-game leaderboard |
| POST | `/v1/game/music-score` | 2 | `qrcode`, `musicId`, `level`, `type?` | Chart score benchmark data |

#### Session control (v2-3 / 2027; cost 0, read quota)

| Method | Path | Cost | Notes |
|--------|------|------|-------|
| POST | `/v1/upsert/continue` | 0 | Confirm an upload session. **Tolerant idempotent**: if already auto-confirmed by the gateway, returns current state without error |
| POST | `/v1/upsert/check` | 0 | Poll session status (idempotent read); `upsert_status=2` **triggers settlement** (see §2.3) |

#### rival sessionless reads (existing routes retained, read quota)

| Method | Path | Cost | Notes |
|--------|------|------|-------|
| POST | `/v1/rival/data` | 2 | Rival profile (player name etc.; sessionless, no `qrcode` needed, see §3.9) |
| POST | `/v1/rival/music` | 4 | Rival full score summary (per-chart details; no FC/FS fields, see §3.9) |

#### Resource queries (no account params, sync, read quota)

| Method | Path | Aliases | Cost | Notes |
|--------|------|---------|------|-------|
| POST | `/v1/user/ping` | — | 0 | Game connectivity check (returns `{ reachable }` only, no machine details) |
| POST | `/v1/select/categories` | — | 1 | Resource categories |
| POST | `/v1/select/resource` | — | 1 | Paged resources by category (`category` required; `id` / `query` / `offset` / `limit` optional) |
| POST | `/v1/select/music` | — | 1 | Paged songs with chart constants (`charts`, `constant`) |
| POST | `/v1/select/music-unlock-plan` | `/v1/select/unlock-plan` | 1 | Unlock candidates (**resource candidates**, not live account gaps) |
| POST | `/v1/select/knowledge` | — | 1 | Cross-category search by name (**2027**; 410 free before upgrade) |

#### Profile & circle writes (v2-3 / 2027; all session-based, write quota)

| Method | Path | Aliases | Cost | Notes |
|--------|------|---------|------|-------|
| POST | `/v1/music/upsert-fuzzy` | — | 15 | Fuzzy score upload (`dxStar` half-star 0–7, applies when `dxScore=0`) |
| POST | `/v1/user/play-count` | `/v1/profile/play-count` | 8 | Play count (`playCount` total / `currentPlayCount` current version) |
| POST | `/v1/user/maimile` | `/v1/profile/maimile` | 8 | maimile points (0–99999) |
| POST | `/v1/user/map-stock` | `/v1/profile/map-stock` | 8 | Map stock (0–999) |
| POST | `/v1/user/rating` | `/v1/profile/rating` | 10 | Displayed rating (does not raise the historical best) |
| POST | `/v1/user/course-rank` | `/v1/profile/course-rank` | 8 | Course rank (0–23, also adds clear records) |
| POST | `/v1/user/class-rank` | `/v1/profile/class-rank` | 8 | Class rank (0–25, keeps historical best) |
| POST | `/v1/user/chara-slot` | `/v1/profile/chara-slot` | 8 | Character slot (0/1/5 character IDs) |
| POST | `/v1/user/character` | `/v1/profile/character` | 8 | Character level / awakening / use count |
| POST | `/v1/user/intimate` | `/v1/profile/intimate` | 8 | Partner intimacy (`partnerId` = `naviCharaId` from queries) |
| POST | `/v1/user/map-complete` | `/v1/profile/map-complete` | 15 | Complete maps and grant rewards (**high risk**) |
| POST | `/v1/user/map-challenge` | `/v1/profile/map-challenge` | 15 | Advance map to first unearned challenge song; no rollback (**high risk**) |
| POST | `/v1/user/login-bonus` | `/v1/profile/login-bonus` | 8 | Set login bonus to one stamp before claim |
| POST | `/v1/version/reset` | `/v1/profile/version-reset` | 10 | Reset account to the current game version (does not unlock songs) |
| POST | `/v1/user/favorite-music` | `/v1/profile/favorite-music` | 8 | Favorite or unfavorite songs (**2027**, max 30; `add` / `remove`) |
| POST | `/v1/circle/join` | — | 8 | Join a place circle (**2027**; pass large `circleId` as string) |

### 2.3 Billing timing for session-based writes (v2-3 upstream)

On a **v2-3 / 2027** upstream every write endpoint (scores / items / tickets / profile / circle) is a **three-step session**: create → confirm → poll. The gateway does two of them for you:

```
① Create   POST /v1/music/upsert (or other business endpoint)
           → gateway forwards and returns a session (upsert_status=0, 60s confirm window)
② Confirm  the gateway AUTO-calls upsert-continue immediately — no caller action needed
           → the response you get is already "confirmed, uploading" (upsert_status=1)
③ Poll     POST /v1/upsert/check  { "session_id": "..." }     ← caller does this
           → upsert_status: 1 processing / 2 complete / 3 error
```

**Settlement rules** (different from legacy v2 "settle on success"):

- **Create and confirm stages are free**;
- Settlement happens **once** when `/v1/upsert/check` returns `upsert_status === 2` (complete), idempotent per `session_id`;
- `upsert_status === 3` (upload failure) is **not billed**;
- `/v1/upsert/check` and `/v1/upsert/continue` themselves **cost 0**.

**Session response shape** (`businessData`, returned by create / confirm / poll):

```json
{
  "session_id": "32-char lowercase hex",
  "upsert_kind": "upsert-music-exact",
  "upsert_status": 1,
  "upsert_message": {
    "text": "Uploading in background",
    "phase": "uploading",
    "total_rounds": 2,
    "completed_rounds": 1,
    "estimated_remaining_seconds": 30
  }
}
```

`upsert_message.result` (on completion) contains `verified`, `uploadedMusicCount`, `skippedMusicCount`, `noOp`; on failure read `upsert_message.error`. **Session created ≠ upload complete** — always poll to a terminal state.

One failure case is special: when the terminal `errorCode` is **`5006` / `5007` / `5104`**, the upstream **already wrote the data and only its verification pass didn't finish** (save-verification failure / upload interruption), so the **result may already be persisted** — check the account data (or re-query the same `session_id`) before resending.

**`?sync=1` mode**: append `?sync=1` to any session-based write (e.g. `POST /v1/music/upsert?sync=1`) and the gateway polls on your behalf until the terminal state (default budget 180s) and **returns the final result synchronously** — same semantics as legacy v2, for simple clients that don't want to implement polling.

**410 capability missing**: when an endpoint doesn't exist on the current upstream generation (including 2027 endpoints before upgrade), the gateway returns `410` with `UPSTREAM_CAPABILITY_MISSING`, immediately releasing quota with zero billing.

**Field whitelist**: the v2-3 / 2027 upstream strictly validates request fields; extra fields return `1205`. The gateway filters per endpoint (legacy junk and machine fields are stripped automatically) — just send the fields listed on this page.

::: tip Console visualization
Don't want to build your own polling UI? Sign in to the [api.wmc.pub console](https://api.wmc.pub/dashboard.html) — the sidebar "**Upsert Sessions**" page shows session status directly (summary tiles + status badges + per-row live refresh, auto-polling every 5s while any session is processing); see the corresponding API in [§5](#_5-usage-failure-rate).
:::

### Charge / queue behavior change

1. `POST /v1/charge` buys a Charge directly (session-based); **10 / 15 / 25** for `chargeId` **2 / 3 / 5**. The QR code is used strictly for creating the ticket session (never pre-spent on `get-data`).
2. `GET /v1/charge/queue` remains as a stub with **no real tasks**.
3. Use `POST /v1/user/charge` to list owned tickets.

## 3. Interactive demos

### 3.1 Health

<ApiDemo
  :options="[
    {
      title: 'Health',
      method: 'GET',
      path: '/v1/health',
      description: 'Free connectivity check. returnCode=0 on success; also code=0. upstreamVersion reports the detected upstream generation (v2 / v2-3); sessionApi tells whether writes are session-based; add ?refresh=1 to force re-probe.',
      response: { returnCode: 0, returnMessage: 'pong', code: 0, msg: 'pong', upstreamVersion: 'v2-3', sessionApi: true }
    },
    {
      title: 'Game connectivity ping',
      method: 'POST',
      path: '/v1/user/ping',
      paramsIn: 'json',
      description: 'Free. Returns { reachable } only, with no machine details exposed.',
      params: [],
      response: { returnCode: 1, code: 0, businessData: { reachable: true } }
    }
  ]"
/>

### 3.2 User reads

<ApiDemo
  :options="[
    {
      title: 'Full account snapshot (2027)',
      method: 'POST',
      path: '/v1/user/account-info',
      paramsIn: 'json',
      description: 'Costs 6. Single-login read of profile, scores, items, friends, circle, and Festa (missing extras listed in unavailable). Returns 410 free before upstream upgrade.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' },
        { name: 'music', type: 'boolean', required: 'Optional', desc: 'Include scores (default true)', value: true },
        { name: 'extras', type: 'boolean', required: 'Optional', desc: 'Include circle/Festa/region/recommends (default true)', value: true }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 4242, userData: { userName: 'Player' }, unavailable: {} } }
    },
    {
      title: 'User data',
      method: 'POST',
      path: '/v1/user/data',
      paramsIn: 'json',
      description: 'Costs 2. returnCode=1 on success.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13699208 } }
    },
    {
      title: 'Preview',
      method: 'POST',
      path: '/v1/user/preview',
      paramsIn: 'json',
      description: 'Costs 1.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Region',
      method: 'POST',
      path: '/v1/user/region',
      paramsIn: 'json',
      description: 'Costs 2.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'All scores',
      method: 'POST',
      path: '/v1/user/music',
      paramsIn: 'json',
      description: 'Costs 4. Large response.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Owned Charges',
      method: 'POST',
      path: '/v1/user/charge',
      paramsIn: 'json',
      description: 'Costs 2. Read-only owned tickets, not the shop catalog.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Item list',
      method: 'POST',
      path: '/v1/user/item-list',
      paramsIn: 'json',
      description: 'Costs 2.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Kaleidx Gate global state (2027 restored)',
      method: 'POST',
      path: '/v1/user/kaleidx-scope',
      paramsIn: 'json',
      description: 'Costs 2. Global open state; personal progress is in /v1/user/account-info userKaleidxScopeList. Returns 410 free before upgrade.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { gameKaleidxScopeList: [] } }
    }
  ]"
/>

### 3.2b 2027 Circle & Festa (410 free before upstream upgrade)

<ApiDemo
  :options="[
    {
      title: 'Own circle & leaderboard',
      method: 'POST',
      path: '/v1/user/circle',
      paramsIn: 'json',
      description: 'Costs 2. Returns circle profile and member leaderboard (member userId stripped; > 2^53 circleId serialized as string).',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { circleId: '9007199254740993123', circleName: 'SampleCircle', circlePointRankingList: [{ rank: 1, userName: 'Player', point: 1200 }] } }
    },
    {
      title: 'Own Festa status',
      method: 'POST',
      path: '/v1/user/festa',
      paramsIn: 'json',
      description: 'Costs 2. Own circle Festa points, rank, and reward claim status.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userFestaData: {} } }
    },
    {
      title: 'Join place circle (session-based)',
      method: 'POST',
      path: '/v1/circle/join',
      paramsIn: 'json',
      description: 'Costs 8 (write quota, session-based). Pass large circleId (> 2^53-1) as a string.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' },
        { name: 'circleId', type: 'string', required: 'Required', desc: 'Target circle ID (string recommended)', value: '' }
      ],
      response: { returnCode: 1, code: 0, autoConfirmed: true, gatewayBilling: { deferred: true, settleOn: '/v1/upsert/check' }, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    }
  ]"
/>

### 3.3 Buy Charge & queue stub

<ApiDemo
  :options="[
    {
      title: 'Buy Charge',
      method: 'POST',
      path: '/v1/charge',
      paramsIn: 'json',
      description: 'Costs 10 / 15 / 25 by chargeId (2 / 3 / 5). Maps to upsert-ticket; charge or chargeId. Session-based; QR is never pre-spent on get-data.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR text', value: '' },
        { name: 'chargeId', type: 'integer', required: 'Required', desc: 'Charge ID (alias: charge; only 2/3/5)', value: 2 }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Charge queue (stub)',
      method: 'GET',
      path: '/v1/charge/queue',
      description: 'Free. No real queue on upstream; empty tasks.',
      response: { code: 0, returnCode: 1, tasks: [], workers: 0, msg: 'No charge queue on upstream' }
    }
  ]"
/>

### 3.4 Score writes (upload charts) — details

> Do **not** confuse with `POST /v1/user/music` (**read** all scores).  
> **Write/overwrite** → `POST /v1/music/upsert`; **delete** → `POST /v1/music/delete`; **fuzzy** → `POST /v1/music/upsert-fuzzy`.

#### What one request does

- Body: `qrcode` + `musicList` (array).
- `musicList` length: **1–4 on v2**; **1–20 on v2-3 / 2027** (server auto-splits rounds).
- Each item is uniquely identified by **`(musicId, level)`**.
- Costs **15**; **v2**: success when upstream `returnCode === 1` (sync). **v2-3 / 2027**: session-based (see §2.3) — poll `/v1/upsert/check` afterwards, or add `?sync=1` to wait synchronously.

#### `level`

| Value | Difficulty |
|---:|------|
| 0 | BASIC |
| 1 | ADVANCED |
| 2 | EXPERT |
| 3 | MASTER |
| 4 | Re:MASTER |
| 10 | UTAGE |

#### Exact vs fuzzy — easy to get wrong

**v2 upstream** (legacy contract, `fuzzy` boolean):

| Mode | `fuzzy` | `achievement` | Meaning of `dxScore` |
|------|---------|---------------|----------------------|
| **Exact** | `false` | Target rate, e.g. `100.9444` | **Actual DX score** (e.g. `2947`) |
| **Fuzzy** | `true` | **Minimum** desired rate | **DX star 0–5** (not the raw DX score!) |

**v2-3 / 2027 upstream** (new contract, split into two endpoints):

| Endpoint | Notes |
|----------|-------|
| `/v1/music/upsert` (→ `upsert-music-exact`) | Exact: `achievement` as protocol integer recommended (`100% = 1000000`); `dxScore` is the raw DX score, must not exceed the chart max |
| `/v1/music/upsert-fuzzy` (→ `upsert-music-fuzzy`) | Fuzzy: `dxStar` **half-star 0–7** (applies when `dxScore=0`) |

`dxStar` minimum completion: `0` none · `1` 85% · `1.5` 87.5% · `2` 90% · `2.5` 91.5% · `3` 93% · `3.5` 94% · `4` 95% · `4.5` 96% · `5` 97% · `5.5` 98% · `6` 99% · `6.5` 99.5% · `7` 100%.

::: tip Legacy client compatibility
The v2-era style of `fuzzy: true` inside `musicList` items still works on v2-3 / 2027 — the gateway detects it and **reroutes to** `upsert-music-fuzzy` (stripping the flag). The flag must be consistent across the batch, otherwise 400.
:::

#### Combo / Sync enums

- Combo: `none` / `fc` / `fcp` / `ap` / `app` (strings on v2; integers 0–4 on v2-3 / 2027)
- Sync: `none` / `fs` / `fsp` / `fsd` / `fsdp` / `sync` (strings on v2; integers 0–5 on v2-3 / 2027)

#### Minimal example (exact)

```json
{
  "qrcode": "SGWCMAID...",
  "musicList": [
    {
      "musicId": 11479,
      "level": 3,
      "achievement": 1009444,
      "dxScore": 2100,
      "comboStatus": 4,
      "syncStatus": 0
    }
  ]
}
```

#### Fuzzy example (`dxStar`)

```json
{
  "qrcode": "SGWCMAID...",
  "musicList": [
    { "musicId": 11176, "level": 2, "achievement": 1000000, "dxScore": 0, "dxStar": 3, "comboStatus": 2, "syncStatus": 0 }
  ]
}
```

`musicId` must exist in the current version, otherwise `5004`; `dxScore` over the chart max returns `5009`.

More detail: [API Reference / Swagger](/en/dev/api-docs) → **Score → `/v1/music/upsert`**.

<ApiDemo
  :options="[
    {
      title: 'Upsert scores (exact)',
      method: 'POST',
      path: '/v1/music/upsert',
      paramsIn: 'json',
      description: 'Costs 15. v2: 1–4 items sync; v2-3/2027: 1–20 items, session-based — returns a session (upsert_status=1); poll /v1/upsert/check or use ?sync=1.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'musicList', type: 'array', required: 'Required', desc: 'Scores (max 20)', value: [{ musicId: 11479, level: 3, achievement: 1005000, dxScore: 2100, comboStatus: 4, syncStatus: 0 }] }
      ],
      response: { returnCode: 1, code: 0, autoConfirmed: true, gatewayBilling: { deferred: true, settleOn: '/v1/upsert/check' }, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    },
    {
      title: 'Upsert scores (fuzzy stars)',
      method: 'POST',
      path: '/v1/music/upsert-fuzzy',
      paramsIn: 'json',
      description: 'Costs 15. dxStar half-star 0–7 (applies when dxScore=0).',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'musicList', type: 'array', required: 'Required', desc: 'Scores with dxStar', value: [{ musicId: 11176, level: 2, achievement: 1000000, dxScore: 0, dxStar: 3, comboStatus: 2, syncStatus: 0 }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'c3d4...', upsert_status: 1 } }
    },
    {
      title: 'Delete scores',
      method: 'POST',
      path: '/v1/music/delete',
      paramsIn: 'json',
      description: 'Costs 10. Each item: musicId + level only; session-based and keeps play counts.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'musicList', type: 'array', required: 'Required', desc: 'To delete', value: [{ musicId: 799, level: 4 }] }
      ],
      response: { returnCode: 1, code: 0 }
    }
  ]"
/>

### 3.4b Session polling (v2-3 / 2027 upstream)

Use the `businessData.session_id` from a session-based write with these two endpoints:

<ApiDemo
  :options="[
    {
      title: 'Poll session (settlement point)',
      method: 'POST',
      path: '/v1/upsert/check',
      paramsIn: 'json',
      description: 'Costs 0. Idempotent read; settles the session when upsert_status=2 (gatewayBilling.billed=true); status=3 failure is not billed. Resumable after disconnects with session_id.',
      params: [
        { name: 'session_id', type: 'string', required: 'Required', desc: 'session_id from the create response', value: '' }
      ],
      response: { returnCode: 1, code: 0, gatewayBilling: { billed: true, cost: 15 }, businessData: { session_id: 'a1b2...', upsert_status: 2, upsert_message: { result: { verified: true, uploadedMusicCount: 1 } } } }
    },
    {
      title: 'Confirm session (tolerant)',
      method: 'POST',
      path: '/v1/upsert/continue',
      paramsIn: 'json',
      description: 'Costs 0. Usually unnecessary — the gateway already auto-confirms on creation; repeated calls simply return the current state without error.',
      params: [
        { name: 'session_id', type: 'string', required: 'Required', desc: 'Session ID', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    }
  ]"
/>

### 3.5 High-risk & single-kind item writes

#### Item write contract

Supports **batch `itemList`** (no duplicate `itemKind`/`itemId` in one batch):

```json
{
  "qrcode": "SGWCMAID...",
  "itemList": [
    { "itemKind": 5, "itemId": 10030, "stock": 1, "isValid": true }
  ]
}
```

- `itemKind`: 1 name plate / 2 title / 3 icon / 4 present (high risk) / 5 music / 6 MASTER / 7 Re:MASTER / 10 partner / 11 frame
- Regular items: `stock=1, isValid=true` to own, `stock=0, isValid=false` to remove
- Presents (`itemKind=4`): `stock` is the **absolute stock** (non-negative integer); `itemId` = source type × 1000000 + resource ID
- Single-kind endpoints (`/v1/item/upsert-{music,master,remaster,icon,title,plate,frame,partner}`) omit `itemKind` (stripped automatically if sent) and also auto-convert `operation: "add" | "del"`
- If everything is skipped, the upstream returns `noOp=true` and uploads nothing

::: tip Legacy style compatibility
The v2-era single-item style `{ "itemKind": 2, "itemId": 11, "operation": "add" }` (`operation`: `add` / `del`) still works on v2-3 / 2027; the gateway converts it into a one-element `itemList`.
:::

<ApiDemo
  :options="[
    {
      title: 'Gate edit (high risk)',
      method: 'POST',
      path: '/v1/kaleidx-scope/upsert',
      paramsIn: 'json',
      description: 'Costs 30. HIGH RISK. Aliases /v1/kaleidx-gate/upsert, /v1/profile/kaleidx-gate. gateId limited to 1–6, field is gateList.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'gateList', type: 'array', required: 'Required', desc: '[{gateId, isGateFound, isKeyFound}] (gateId 1–6, at least one boolean)', value: [{ gateId: 1, isGateFound: true, isKeyFound: true }] }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Item upsert (batch, risky kinds)',
      method: 'POST',
      path: '/v1/item/upsert',
      paramsIn: 'json',
      description: 'Costs 20. HIGH RISK for itemKind 4/8/15 and similar. Supports batch itemList (legacy itemKind/itemId/operation auto-converted).',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'itemList', type: 'array', required: 'New', desc: '[{itemKind, itemId, stock, isValid}]', value: [{ itemKind: 2, itemId: 11, stock: 1, isValid: true }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'e5f6...', upsert_status: 1 } }
    },
    {
      title: 'Single-kind item upsert (example: music)',
      method: 'POST',
      path: '/v1/item/upsert-music',
      paramsIn: 'json',
      description: 'Costs 20. Omit itemKind; same contract for -master / -remaster / -icon / -title / -plate / -frame / -partner.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'itemList', type: 'array', required: 'Required', desc: '[{itemId, stock, isValid}] (or operation: add/del)', value: [{ itemId: 10030, stock: 1, isValid: true }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'e5f6...', upsert_status: 1 } }
    }
  ]"
/>

### 3.6 Third-party sync

<ApiDemo
  :options="[
    {
      title: 'Upload to LXNS',
      method: 'POST',
      path: '/v1/update-lx',
      paramsIn: 'json',
      description: 'Costs 5 (read quota).',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'key', type: 'string', required: 'Required', desc: 'LXNS X-User-Token', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Upload to DivingFish',
      method: 'POST',
      path: '/v1/update-fish',
      paramsIn: 'json',
      description: 'Costs 5 (read quota).',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'token', type: 'string', required: 'Required', desc: 'DivingFish Import-Token', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    }
  ]"
/>

### 3.7 Resource queries (v2-3 / 2027 upstream)

No account params (no `qrcode`), sync responses, cost 1 each (read quota):

<ApiDemo
  :options="[
    {
      title: 'Songs & chart constants',
      method: 'POST',
      path: '/v1/select/music',
      paramsIn: 'json',
      description: 'Costs 1. Paged song query: each item has name/type/version and charts (level, constant, maxDxScore). Multiple conditions intersect.',
      params: [
        { name: 'query', type: 'string', required: 'Optional', desc: 'Song name keyword (case-insensitive)', value: 'PANDORA' },
        { name: 'level', type: 'integer', required: 'Optional', desc: 'Difficulty 0–4', value: '' },
        { name: 'offset', type: 'integer', required: 'Optional', desc: 'Default 0', value: 0 },
        { name: 'limit', type: 'integer', required: 'Optional', desc: 'Default 10, max 20', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { total: 1, items: [{ id: 11479, name: 'PANDORA PARADOXXX', charts: [{ level: 3, constant: '13.9', maxDxScore: 2100 }] }] } }
    },
    {
      title: 'Resources by category',
      method: 'POST',
      path: '/v1/select/resource',
      paramsIn: 'json',
      description: 'Costs 1. category comes from /v1/select/categories (partner / title / icon etc.); supports query keyword and paging.',
      params: [
        { name: 'category', type: 'string', required: 'Required', desc: 'Resource category (check /v1/select/categories first)', value: 'partner' },
        { name: 'query', type: 'string', required: 'Optional', desc: 'Name keyword', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { category: 'partner', total: 0, items: [] } }
    },
    {
      title: 'Cross-category knowledge search (2027)',
      method: 'POST',
      path: '/v1/select/knowledge',
      paramsIn: 'json',
      description: 'Costs 1. Search across all local resource categories by name. Returns 410 free before upstream upgrade.',
      params: [
        { name: 'query', type: 'string', required: 'Optional', desc: 'Name keyword', value: 'PANDORA' },
        { name: 'offset', type: 'integer', required: 'Optional', desc: 'Default 0', value: 0 },
        { name: 'limit', type: 'integer', required: 'Optional', desc: 'Default 10, max 20', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { total: 1, items: [] } }
    }
  ]"
/>

### 3.8 Profile writes (session-based)

Examples: play count / rating / favorite songs. Other endpoints (`maimile`, `character`, `map-*`, …) are listed in [§2.2](#_2-2-new-extended-paths) with `/v1/profile/*` aliases; all session-based (§2.3: create → auto-confirm → poll):

<ApiDemo
  :options="[
    {
      title: 'Set play count',
      method: 'POST',
      path: '/v1/user/play-count',
      paramsIn: 'json',
      description: 'Costs 8 (alias /v1/profile/play-count). At least one of playCount (total) / currentPlayCount (current version); current must not exceed total.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'playCount', type: 'integer', required: 'One of', desc: 'Total play count', value: 100 },
        { name: 'currentPlayCount', type: 'integer', required: 'One of', desc: 'Current version count', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'b7c8...', upsert_status: 1 } }
    },
    {
      title: 'Set displayed rating',
      method: 'POST',
      path: '/v1/user/rating',
      paramsIn: 'json',
      description: 'Costs 10 (alias /v1/profile/rating). Displayed rating only; does not raise the historical best.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'playerRating', type: 'integer', required: 'Required', desc: 'Target rating', value: 15000 }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'b7c8...', upsert_status: 1 } }
    },
    {
      title: 'Favorite / unfavorite songs (2027)',
      method: 'POST',
      path: '/v1/user/favorite-music',
      paramsIn: 'json',
      description: 'Costs 8 (alias /v1/profile/favorite-music). Max 30 favorites; returns 410 free before upstream upgrade.',
      params: [
        { name: 'qrcode', type: 'string', required: 'Required', desc: 'QR', value: '' },
        { name: 'add', type: 'array', required: 'One of', desc: 'musicId array to favorite', value: [799] },
        { name: 'remove', type: 'array', required: 'One of', desc: 'musicId array to unfavorite', value: [] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'd9e0...', upsert_status: 1 } }
    }
  ]"
/>

### 3.9 rival sessionless reads (existing routes retained)

> **Since 2026-10-17**, the gateway retains two existing sessionless rival endpoints:
> no QR code (`qrcode`) required — pull rival profile and scores directly by **friend code** (`= userid`).
>
> **Official protocol limitation**: rival scores carry **achievement + DX score
> only** — no FC / FS / sync status fields; responses may contain `musicId=0`
> phantom rows and `achievement=0` empty rows, which callers should filter out.

<ApiDemo
  :options="[
    {
      title: 'Rival profile',
      method: 'POST',
      path: '/v1/rival/data',
      paramsIn: 'json',
      description: 'Costs 2. rivalId is the target friend code; userId (puller) is optional and defaults to rivalId (self-pull).',
      params: [
        { name: 'rivalId', type: 'integer', required: 'Required', desc: 'Target friend code (= userid, string allowed for large IDs)', value: '' },
        { name: 'userId', type: 'integer', required: 'Optional', desc: 'Puller uid, defaults to rivalId (self-pull)', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13225939, userRivalData: { rivalId: 13225939, rivalName: 'SomePlayer' } } }
    },
    {
      title: 'Rival score summary',
      method: 'POST',
      path: '/v1/rival/music',
      paramsIn: 'json',
      description: 'Costs 4. Each song contains userRivalMusicDetailList (level / achievement 1/10000 scale / deluxscoreMax); the server returns everything in one shot in practice, nextIndex=0 means done.',
      params: [
        { name: 'rivalId', type: 'integer', required: 'Required', desc: 'Target friend code (= userid)', value: '' },
        { name: 'userId', type: 'integer', required: 'Optional', desc: 'Puller uid, defaults to rivalId (self-pull)', value: '' },
        { name: 'nextIndex', type: 'integer', required: 'Optional', desc: 'Pagination cursor (default 0)', value: 0 },
        { name: 'maxCount', type: 'integer', required: 'Optional', desc: 'Page size (default 50, 1-100)', value: 50 },
        { name: 'includeUtage', type: 'boolean', required: 'Optional', desc: 'Include Utage level 10 (default false)', value: false }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13225939, rivalId: 13225939, nextIndex: 0, userRivalMusicList: [ { musicId: 18, userRivalMusicDetailList: [ { level: 3, achievement: 997601, deluxscoreMax: 529 } ], length: 1 } ] } }
    }
  ]"
/>

**Field notes**

- `achievement`: 1/10000-scale integer (`997601` = 99.7601%); `deluxscoreMax` is the DX score.
- `level`: `0`–`4` = BASIC–Re:MASTER; Utage is `10` (only returned with `includeUtage: true`).
- `musicId >= 10000` is a DX chart, `< 10000` standard.
- Billed against the **read quota**; upstream failures return `SdgbError` with `errorCode` 5110–5113.

**curl example**

```bash
curl -X POST https://api.wmc.pub/v1/rival/music \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{"rivalId": 13225939}'
```

## 4. Public JSON catalog

```http
GET https://api.wmc.pub/api/docs
```

Returns all open routes, methods, costs, quota categories, compatibility aliases, 2027 readiness flags, and the public collection catalog section.

## 5. Usage & failure rate

### 5.1 Usage & quota

| Method | Path | Auth | Scope |
|--------|------|------|-------|
| GET | `/me/quota` | Bearer | Personal & global `read`/`write` windows (alias `/quota`) |
| GET | `/me/usage` | Bearer | Personal log |
| GET | `/me/usage/stats` | Bearer | Daily stats (`days=7/14/30`) |

### 5.2 Upsert sessions (v2-3 / 2027 upstream)

Your own upload sessions (also viewable in the console sidebar page "**Upsert Sessions**" with status badges, live refresh and auto-polling):

| Method | Path | Auth | Scope |
|--------|------|------|-------|
| GET | `/me/upsert-sessions` | Bearer | Own sessions, paginated (`limit` default 50 / `offset` / `status` 0-3); response includes a `summary` (pending/processing/completed/failed/billed) |
| POST | `/me/upsert-sessions/refresh` | Bearer | Body `sessionId`: live upstream check + table sync; idempotent settlement on `upsert_status=2`; upstream errors still return the row + `error` field |

### 5.3 Failure rate

| Method | Path | Auth | Scope |
|--------|------|------|-------|
| GET | `/usage/failure-rate` | None | Site-wide, 7d / 30m buckets |
| GET | `/me/usage/failure-rate` | Bearer | Personal failure rate |

`codeZero` counts business success (`returnCode` 0 for ping, 1 otherwise).

## 6. Common errors

| HTTP / returnCode | Meaning |
|------|---------|
| **400** | Missing/invalid body field, or unsafe JS integer > `2^53 - 1` (send as string) |
| **401** | Missing/invalid token |
| **403** | Inactive/expired subscription (`SUBSCRIPTION_EXPIRED`) or forbidden |
| **410** | Endpoint unavailable on the current upstream generation (`UPSTREAM_CAPABILITY_MISSING`, e.g. 2027 routes before upgrade with `returnCode: 1301`; zero billing and zero quota usage) |
| **429** | Personal or global quota limit reached (see `Retry-After` and `X-Quota-Reset`) |
| **4001** etc. | Upstream business errors (see `returnMessage`) |
| **5004 / 5009** | Chart not found / DX score over chart max |
| **5101 / 5106** | Session missing or cleaned / not confirmed within 60s (rare with gateway auto-confirm) |
| **5110–5113** | rival sessionless direct-call failure (network / non-200 HTTP / response decryption failure / malformed response) |
| **5006 / 5007 / 5104** | Upstream save-verification failure / upload interruption (session terminal) — the **result may already be persisted**; verify account data first, don't blindly resend |
| **502 / 504** | Upstream unavailable or timeout (not billed; requests carrying `qrcode` are never auto-retried) |

::: tip Tips
Start with **`/v1/health`** (check `upstreamVersion` for the generation). Buy tickets with **`/v1/charge`**; do not rely on **`/v1/charge/queue`**.  
After a session-based write returns a `session_id`, **always poll** `/v1/upsert/check` until `upsert_status` is 2/3 — forgetting to poll doesn't lose the result (sessions stay queryable), but settlement only happens when a poll sees `2`. Never log QR codes or third-party tokens.
:::

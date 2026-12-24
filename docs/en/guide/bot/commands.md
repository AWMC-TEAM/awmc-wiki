# AWMC QueryBot Command Reference

This page describes account, upload, BREAK, and admin commands. For full query
commands such as song lookup, B50, song guessing, and data reports, see
[Command Help](/en/guide/bot/advanced).

::: warning Version note
Account features have been merged into QueryBot. The old Koishi maiBot's
priority card keys, unbind cards, account locking, protection mode, and account
read/write features have migrated to the AWMC Gateway API; the bulk
`upsert-all` is not exposed to users.

Account **write operations** (scores, items, profile edits) have been upgraded to
the **AWMC API v2-3 session model**: the Bot submits a job, the server executes it
in the background, and the Bot automatically confirms and polls the server session.
Users must still confirm the operation summary and risks before submission. See [Section 8](#_8-account-editing-bulk-operations-v2-3).
:::

## New in 27.02.00 {#new-commands}

> The player profile and one-code update open gradually; until they open for you, the bot stays silent on those commands. Full notes and sample images: [27.02.00 Release Notes](/en/guide/release-27).

### View your player profile (scan once, read free later)

| Command | Description |
|---|---|
| `我的档案` / `舞萌档案` / `mai档案` | Profile overview, travel partners, current missions |
| `我的搭档` / `搭档亲密度` | Partner closeness and next gift progress |
| `我的集章卡` / `集章卡` / `我的登录奖励` | Stamp card progress |
| `我的区域` / `区域进度` | Area distances and completion |
| `我的段位` / `段位记录` | Best score and pass state for each rank |
| `我的足迹` / `舞萌足迹` | Plays per province |

- The first time (or with no saved snapshot), the bot asks for one QR code and charges once (5 BREAK by default; the bot prompt is authoritative), then saves all six pages.
- Later views of any page use **no QR code and no BREAK**, show the data timestamp, and include buttons to switch pages.
- To fetch fresh data, append `刷新` (e.g. `我的档案 刷新`), which asks for a new QR code and bills as one query.

### Update everything with one QR code

| Command | Description |
|---|---|
| `一键更新` / `全部更新` / `更新全部` / `mai一键更新` | Send one fresh QR code within 5 minutes to update scores & play counts, upload to linked score sites, and refresh all six profile pages |

- Billed like a normal score upload only; the profile costs nothing extra.
- Once full fetch is open, **new unbound users** via `一键更新`, `mai绑定`, or direct QR also complete binding, sync, and profile save in a single QR scan (a second QR is only needed as a fallback if full fetch is unavailable or returns no score rows).

### Zero-QR ticket and item reads (when saved)

| Command | Description |
|---|---|
| `mai查票` / `查票` | Reads the saved ticket snapshot with its timestamp (**0 QR, 0 BREAK**); send `查票 刷新` / `mai查票 刷新` to force a live scan |
| `mai状态` / `mymai` | Under single-use QR mode, its ticket section also displays the saved snapshot (**0 QR, 0 BREAK**) |
| `mai道具` / `道具` / `我的库存` | Reads the saved item snapshot with its timestamp (**0 QR, 0 BREAK**) |
| `更新道具` / `刷新道具` / `更新库存` / `mai道具 刷新` | Forces a live item scan (default 5 BREAK on success) and updates owned collectibles for song lookup and the forum profile |

- Write operations (`发票`, `mai改道具`, `mai全解锁`, and batch edits touching items or unlocks) automatically invalidate the matching saved snapshot so stale counts are never shown.

### 2027 rank courses & B50 preview

| Command | Description |
|---|---|
| `段位表` / `段位表 <rank>` / `<rank>段位表` | Wooden dojo board; switches automatically to the 22 **2027 CiRCLE** courses at 2026-12-16 00:00 Beijing time. `段位表` alone lists all 22 ranks with buttons; single-rank images include buttons for neighbouring ranks and `我的段位`; supports `@user` |
| `随机段位` / `随机段位 <tier>` | Random rank course: 8 tiers (EXPERT / MASTER, 初级 to 超上级), 4 charts drawn at random from the tier's constant range, rendered like `段位表`. `#number` replays the same draw; supports `@user` ([details](#random-rank-course)) |
| `2027b50` / `DX2027b50` / `预览2027` / `2027预览` | Recalculates your current scores with CiRCLE constants and Rating rules ([rules](/en/guide/bot/advanced#dx2027-rating)) |
| `切版变更` / `原引继50` | What the 2027 switch changes in your B50: dropped, entered, constant changes, AP bonus and suggested new charts ([details](/en/guide/bot/advanced#chart-constants)) |
| `定数变化` / `定数变化 双代-镜代 14+` | Charts whose constant changed between two versions; defaults to China 2026 → 2027 |
| `定数历史 <song>` | Constants of one song across versions |
| `诈称榜` / `水谱榜`, optionally `14+` or `紫13-14` | Charts that feel harder / easier than their constant |
| `诈称b50` / `水谱b50` | Your top 50 using only harder- / easier-than-rated charts |
| `分段达成率 <song>` | Score distribution on a chart for each Rating band |

## New in December {#new-commands-dec}

> @-ing the bot in plain language: see [@ Awi: AI assistant](/en/guide/bot/assistant) (now available to everyone, free for a limited time). Title search: see [Title / collection search](#collection-search) below.

### Circle dashboard {#circle}

| Command | Description | QQ buttons |
|---|---|---|
| `我的社团` / `mai社团` / `社团查询` | Your circle: last/this month's points, class and promotion/demotion, member PT, "no gain for N days" reminders. First time needs one QR code, then reads the saved snapshot; `我的社团 刷新` rescans | `Festa` / `社团PT榜` / `社团总榜` / `刷新` |
| `我的Festa` / `maifesta` / `我的社团狂欢` | Your Circle Festa progress | `刷新` |
| `社团总榜` / `社团排行` / `社团排行榜` / `社团总排行` / `全服社团榜` / `社团合计榜` | Circles ranked by the combined monthly PT of their top five members (or all members if fewer than five); a circle appears once any member has sent `我的社团`. `p2` to page | paging + `社员榜` / `我的社团` |
| `社员榜` / `社团玩家榜` / `社团成员榜` / `社团个人总榜` / `全服社团PT榜` | Circle members ranked by their own PT this month, not limited to the top five; if you are missing, send `我的社团 刷新` or `一键更新` to add your PT. `p2` to page | paging + `社团总榜` / `我的社团` |
| `社团PT榜` / `社团积分总榜` | PT board of Bot players only, not limited to the top five. `p2` to page | paging + `我的社团` |
| `社员榜隐身` / `社员榜显示` | Hide yourself from or rejoin the member boards (aliases `退出社员榜` / `加入社员榜`); affects only you. Requires `qbind` and a bound maimai account | `取消隐身` / `社员榜` |

- **Rank changes**: each row of `社员榜`, `社团总榜` and `社团PT榜` shows ▲▼ / NEW / today's +N, compared with the last board before 00:00 today; `我的社团 刷新` shows your rank on both boards before and after the refresh.
- **PT 异常 (abnormal PT)**: players with abnormal point data are flagged. For that month they do not appear on the boards or in other members' `我的社团` (you still see your own tag), their circle is left out of `社团总榜`, and `我的社团` shows a red flag under the circle name. It resets the next month.
- If you edited circle points through the Bot, you and your circle are left out of the boards for that month.
- Boards are read-only and work without binding; they show forum nicknames, never QQ numbers.
- **Hiding yourself**: send `社员榜隐身` to stay off the boards. You disappear from `社员榜` and `社团PT榜`; `社团总榜` does not show your name, and if you are one of the five scoring members, your circle's total and today's gain are hidden too while its rank stays. Members of your own circle still see your points in `我的社团`. Send `社员榜显示` to come back. Hiding does not affect abnormal-PT flags. Players using `全服榜隐身` are also unnamed on these boards, but their circle's total is still shown.
- **Member vs. circle**: `社员榜隐身` affects only you; hiding a whole circle is done by admins. `社团榜隐身` now means the latter. If you hid yourself with it before, you are still hidden; send `社员榜显示` to come back.
- **Forced by an admin**: an admin can force a member to be hidden or shown. Your own hide / show commands do nothing until the admin releases it, then your own setting applies again.
- The six profile pages (`我的档案` etc.) also get `社团` / `Festa` buttons.

### Songs by area {#map-songs}

See which songs an area unlocks, or which area a song is in. Read-only: no QR code, no BREAK, no binding needed.

| Command | Description |
|---|---|
| `区域曲目 <area>` | Every song in that area series, how it unlocks, at what distance, and whether the area is open, e.g. `区域曲目 黑蔷薇`; `区域曲目 黑蔷薇3` shows only the third |
| `区域曲目 <song title / ID>` | Which area a song is in and whether you still need to travel for it |
| `区域曲目` | Songs that still have to be unlocked by travelling |
| `黑蔷薇区域有哪些歌` / `地獄在哪个区域` | Plain questions work too |

Aliases: `区域歌曲` / `区域乐曲` / `区域查歌` / `查区域` / `地图曲目` / `地图歌曲` / `地图乐曲` / `地图查歌` / `查地图`.

| Song label | Meaning |
|---|---|
| 已开放 (open) | Everyone can play it without travelling, **even if the area is closed** |
| 需解锁 (locked) | Unlock it by travelling in its area |
| 需开门 (gate) | Clear the matching KALEIDXSCOPE gate |
| 国服已移除 (removed) | No longer playable on the China server |

- Song lookup images and captions also show how a song is unlocked.
- At most 14 areas are shown at once (the newest ones); use a more specific name to narrow it down.
- These lookups are blocked in a group while a guessing game is running.
- Data comes from the China client, so server-side changes are not visible. **The cabinet is authoritative.**

<details>
<summary>Sample images</summary>

<img src="/images/release-27.02.04/map-black-rose.webp" width="900" height="2164" loading="lazy" decoding="async" alt="Black Rose areas: 11 areas and 12 songs">

<img src="/images/release-27.02.04/map-to-unlock.webp" width="900" height="1975" loading="lazy" decoding="async" alt="Songs that still needed travelling on 2026-12-20">

</details>

## 1. General Rules

- Extra spaces inside a command name are tolerated, e.g. `我的 AWMC` or `猜 曲绘` (only the command name itself is merged; arguments still split on spaces).
- The command prefix is determined by the platform configuration; this page writes no `/` by default.
- Account and upload flows reference the triggering message; group chat results may use `@user` markers.
- Interactive flows generally support `取消`, `cancel`, `q`, `退出`, or `00` to cancel.
- QR codes, official QR links, and Tokens are sensitive credentials. **The Bot no longer auto-recalls QR codes** — delete them yourself after sending in a group, or send them to the Bot privately; Tokens are still recalled when possible.
- External calls generate a `Ref_ID`; if something goes wrong, provide it to an admin instead of sending a Token or UID.

## Title / collection search {#collection-search}

Search in-game titles, nameplates, icons, frames and partners (CN client collection data). Unlock conditions are translated into Chinese with the Japanese original attached.

| Command | Description |
|---|---|
| `称号搜索 <keywords>` / `搜称号` / `查称号` / `收藏品搜索` | Mix song names, character names, condition words (AP, FC, 觉醒, 社团积分…), type (称号/姓名框/头像/背景板/搭档), rarity (彩/金/银/铜/普通) and `已拥有` / `未拥有`; pinyin, initials, romaji and typos are tolerated. Add `p2` to page |
| `搜头像` / `搜姓名框` / `搜背景板` / `搭档搜索` | Same, limited to that type |
| `AI搜称号 <description>` | AI turns a free-form description into search filters; plain searches with no hits also retry with AI |

- Listed = present in CN data, but **possibly not released yet** (monthly circle-point rewards show whether the month has come).
- `已拥有` / `未拥有` use your latest `mai道具` / `更新道具` record.
- Results come as a card: full title name (never truncated), game art, rarity, owned status, condition and release time; 8 per page with `上一页` / `下一页` buttons.
- Awi can use it too: send a JP wiki screenshot and @ the bot asking whether CN has them and whether you own them.
- These are in-game collectibles, not the forum "AWMC collection" (avatar frames / name styles, command `收藏品`).

## Description-based song search

Send **`帮我找黑白封面的东方歌`**, or `找歌 <description>` / `语义查歌 <description>`, for candidate jackets, IDs and matching evidence. Combine jacket colours/monochrome with genre, artist, BPM and level/constant filters. Casual level phrasing is also recognized (e.g. `应该是13+`, `紫谱14`). For visual or impression descriptions, hard filters are applied first, then an AI model picks and explains candidates (admins can turn this off). The jacket-description index is now v2, covering objects in the picture (e.g. motorcycle, stars) and "looks like" comparisons (e.g. looks like the Hulk); admins must rebuild the index before it takes effect. Model judgments can still be wrong, so check the candidate jackets. See [Song Search](/en/guide/bot/advanced#_2-2-song-search) for examples and limits.

## AI Image Generation

| Command | Description |
|---|---|
| `画图 <description>` | Text-to-image; costs 358 BREAK by default; failed runs refund the pre-charge |
| `画图 <description> -p` / `--reference` | Image-to-image: send the command, then send a reference image when prompted |
| `画图 <description> -q auto` | Specify the quality parameter; currently only `auto` is supported |

In official QQ group chats you can directly send `@机器人 画图 <description>`; a reference image can also be attached to the same message.
Prompts are at most 4000 characters and reference images default to at most 8 MB, supporting PNG, JPEG, WebP, and GIF. Content moderation runs before generation: illegal, politically sensitive, or minor-sexual requests are not charged; reference images still go through the safety checks.

## 2. Agreement & Account

| Command | Description |
|---|---|
| `用户协议` | View the current agreement link and confirmation method |
| `同意用户协议 <full confirmation phrase>` | Confirm the agreement; sending the full confirmation phrase directly also works |
| `撤回用户协议` | Withdraw consent for the current version |
| `不同意共享我的数据` | Disable anonymized public sharing and training use of scores/Rating/trends (enabled by default; see [Terms](/en/guide/bot/terms#_4-2-public-data-and-training-use-enabled-by-default)) |
| `同意共享我的数据` / `数据共享状态` | Re-enable data sharing / view current sharing status |
| `qbind <QQ>` / `论坛绑定` | Bind your score-query QQ (email verification code) or link via forum OAuth; see [Basic Tutorial](/en/guide/bot/intro#viii-forum-account-binding-qbind) |
| `qbind状态` / `qunbind` / `取消论坛绑定` | View bind status / paid unbind before rebinding / cancel an in-progress bind |
| `nickname [new name]` | View or change your forum username (aliases `论坛改名` / `论坛用户名`) |
| `切换兼容模式` / `标准模式` / `我的id` | Switch official QQ replies between plain text and Markdown cards / view your platform ID |
| `mai账号` | View the account feature help and live pricing |
| `mai绑定` / `maibind` | Interactive bind or claim of a maimai account; once full fetch is open, new users finish binding, sync, and profile save in one QR scan |
| `mai绑定 <QR code or link>` | Submit and bind in one step |
| `mai解绑` | Unbind the maimai account; also unbinds Diving Fish/Lxns inside this Bot (only AWMC NET scores remain); reply "确认删除" to confirm |
| `mai状态` / `mymai` | View full account status; re-asks for the QR code when the cache is stale. Under single-use QR mode, its ticket section displays the saved snapshot when available (0 QR, 0 BREAK) |
| `舞萌状态` / `mais` | Server failure-rate line chart + live status (see [Command Help](/en/guide/bot/advanced#_1-1-help-info)) |
| `状态页` / `botstatus` / `about` | View the AWMC status page / render the Bot self-check status card / view Bot & team intro |
| `mai上报 <type>` / `mai配额` | Report cabinet status to isMaiDown / view shared API quota usage |
| `maiping` | Check AWMC API connectivity |
| `mai地图` / `游玩地图` | Plays per province; same as `我的足迹` once the player profile is open (saved data, add `刷新` to rescan) |
| `mai预览` / `预览` | Query the account preview; costs 5 BREAK on success |
| `mai道具` / `道具` / `我的库存` | When the player profile is open and a snapshot is saved, reads it directly (**0 QR, 0 BREAK**, with timestamp); otherwise scans live (5 BREAK on success) |
| `更新道具` / `刷新道具` / `更新库存` / `mai道具 刷新` | Forces a live item scan (5 BREAK on success) and updates owned collectibles for song lookup checkmarks and the forum profile; `mai改道具` / `mai全解锁` invalidate the saved cache |
| `mai门状态` / `查门` / `门状态` | Query Kaleidx Gate discovery, key, and clear status; costs 5 BREAK on success (see the v2-3 note below) |
| `mai查询opt <version>` | Query the Mai2 option file |

Gate status also shows the Gate name: 1 Blue Gate, 2 White Gate, 3 Purple Gate,
4 Black Gate, 5 Yellow Gate, 6 Red Gate, 7 Prism Tower, 8 Outer Gate,
9 Gate of Hope, and 10 Inner Gate.

::: warning Upstream v2-3 removed gate-status and event queries
After the server upgrades to v2-3 it no longer provides the gate status
(`get-kaleidx-scope`) or game event (`get-game-event`) read endpoints; at that
point `mai门状态` / `maievent` report that the query has been removed, and account
items can be inspected with `mai道具` instead.
**Gate status changes** use `mai改门` (see [Section 8](#_8-account-editing-bulk-operations-v2-3)),
whose write endpoint supports gates 1–6.
:::

Supported QR inputs:

```text
SGWCMAID...
https://wq.wahlap.net/qrcode/img/MAID....png
https://wq.wahlap.net/qrcode/req/MAID....html
```

All API commands that use account QR credentials check credential state: a QR
code itself lives only **10 minutes** (generation time + 600 seconds) and is
**single-use by default** — it is voided as soon as any operation consumes it.
Expired or already-used credentials are never reused; send the latest SGWCMAID,
official QR link, or QR image, and continue the original operation after the
verification refresh succeeds.

The Bot re-asks at most 3 times when credentials are invalid, expired, return
500/empty, or the identity does not match.

Admins can tune the QR-related live configuration with `BREAK配置`; the common keys are:

| Key | Description |
|---|---|
| `one_time_qrcode` | `1` = **single-use (default)**: one QR serves exactly one operation that needs it, then a new one must be sent; `0` = reuse the cache within 600 seconds (no longer supported upstream, rollback switch only) |
| `qrcode_freeze_enabled` / `qrcode_freeze_seconds` | Freeze a user after 3 consecutive QR failures, and for how long |
| `checkin_cooldown_mode` | Check-in cooldown: default `24h`; set it to `daily` to restore the old 00:00 reset |

## 3. Score-Tracker Binding & Uploads

| Command | Description |
|---|---|
| `dfbind` / `绑定水鱼` / `水鱼授权` | Bind Diving Fish OAuth (recommended for both queries and uploads) |
| `dfstatus` / `水鱼授权状态` | Check Diving Fish OAuth status |
| `dfunbind` / `解绑水鱼` | Revoke Diving Fish OAuth |
| `mai绑定水鱼 <Token>` / `maibindfish <Token>` | Bind a compatibility Token (managed separately from OAuth) |
| `mai解绑水鱼` | Unbind the Diving Fish Token |
| `lxbind` | Bind Lxns via OAuth (recommended) |
| `lxunbind` | Unbind Lxns OAuth |
| `mai绑定落雪 <Import Token>` / `maibindlx <Import Token>` | Bind a Lxns compatibility Token |
| `mai解绑落雪` | Unbind the Lxns compatibility Token |
| `maiu [QR code or link]` | Upload to Diving Fish |
| `maiul [QR code or link]` | Upload to Lxns |
| `maiua [QR code or link]` | Upload to both Diving Fish and Lxns |

All three uploads share the daily first-success-free allowance. The default
prices after that are 2 BREAK for Diving Fish, 2 BREAK for Lxns, and 3 BREAK for
both. Failures, timeouts, and cancellations are never charged.

### QR-free quick updates & automatic updates {#quick-update}

::: warning Version and prerequisites
This describes the current QueryBot source and requires a Bot release plus an upstream service supporting rival reads; it does not certify that every deployment has these features. Switches and frequency are configurable; follow the live Bot's prompts.
Bind your maimai account with `mai绑定` first. For Diving Fish or Lxns uploads, complete `dfbind` / `lxbind` OAuth binding; Token-only bindings are not used by this quick-update path.
:::

| Command | Description |
|---|---|
| `mai对手同步` / `rival同步` | Read the bound account's scores without a new QR; sync AWMCNET and any OAuth-bound trackers |
| `导` / `u` / `更` / `更新` | Same action when the entire message is this shortcut; ignored during group games, so use the full command instead |
| `查任务` / `查进度` | Inspect background upload tasks; queued does not mean the external tracker has finished |

- Updates merge with existing snapshots: older records are preserved and achievements are replaced only when higher. A default **300-second** user cooldown starts only after a successful sync; failed pulls, quota rejection, or empty results do not start it, so you can retry immediately.
- **FC/FS markers and PC counts are not refreshed** (existing FC/FS is kept via local snapshots, simply not extended). Send a fresh QR for a complete update; this path is not a full QR upload.
- Quick updates are **free** and only spend the upstream separate "no QR" allowance (default 15m=20 / 1h=60 / 5h=200, adjustable with `mai配额设置 noqr ...`); it is not affected by the server-wide quota master switch. When the allowance runs out you are rejected — retry later or just send a QR.
- Automatic updates now happen **during score queries** (B50 and similar score-image commands); no manual start is needed and **BREAK is no longer charged per hour**: when you query your own scores and local data is older than the default 6 hours, the latest scores are pulled without a QR before rendering; if the pull fails or times out (default 10 seconds) the old data is used as usual while the pull continues in the background, so the query never fails.
- Frequency guards stack: 3 triggers per user per day by default, at least 30 minutes between attempts, only between 10:00 and 24:00, and a 30-minute circuit breaker after 3 consecutive upstream failures; only active in `beta` / `full` mode.
- The default is **`off`**, so a default deployment does not auto-update until an admin enables it.
- The old commands still work, but only as compatibility forms that uniformly reply "automatic updates now run during score queries": `mai自动更新` / `自动更新` / `查自动更新` / `mai查自动更新` / `自动更新关闭` / `mai自动更新关闭`. Send `u` to update right now.
- Admins can send `自动更新状态` to view the current mode, beta percentage, stale-data threshold, today's trigger count, circuit-breaker state, and whether the no-QR allowance is sufficient. Users picked for the beta see a rainbow balance and a tip in `我的AWMC`.

Admins can adjust these with `BREAK配置 <key> <value>` (`auto_refresh_mode` also accepts `关` / `内测` / `全量`):

| Key | Default / purpose |
|---|---|
| `rival_sync_cooldown_seconds` | `300`, quick-update cooldown in seconds; `0` disables it |
| `auto_refresh_mode` | `off`, pre-query auto-refresh switch: `off` / `beta` (percentage rollout) / `full` (everyone) |
| `auto_refresh_beta_percent` | `10`, rollout percentage (stable hash of the QQ number; a separate `auto_refresh_beta_users` allowlist exists) |
| `auto_refresh_stale_hours` | `6`, only trigger when local scores are older than this many hours |
| `auto_refresh_daily_limit` | `3`, maximum triggers per user per day |
| `auto_refresh_active_hours` | `10-24`, allowed trigger hours (Beijing time) |
| `auto_refresh_timeout_seconds` | `10`, maximum seconds to wait before a score query; old data is used on timeout |
| `auto_refresh_noqr_reserve_percent` | `30`, disable automatic updates when the no-QR allowance drops below this percentage, keeping it for manual `u` |

## 4. Direct QR & PC

Sending `SGWCMAID...` or a supported official link directly triggers a PC sync,
then uploads to Diving Fish, Lxns, or both according to binding status (if no
score tracker is bound, only the PC is synced). Once full fetch is open, the same
QR scan also refreshes the six profile pages, and new unbound users finish binding
and sync in a single scan.

| Command | Description |
|---|---|
| `一键更新` / `全部更新` / `更新全部` / `mai一键更新` | Send one fresh QR within 5 minutes to update scores/PC, linked score-site uploads, and all six profile pages (rolls out gradually) |
| `更新pc数` | Sync PC using cached or latest QR |
| `我的pc数` | View personal PC stats |
| `pc数 <song>` | View PC for a specific chart |
| `pc50` | Top 50 of every chart already synced from the cabinet by play count; filter by genre or level with `术曲pc50` / `14+pc50` |
| `pc等级 [level]` | Only the PC ranking within the given level; without a level it shows usage and quick buttons |

::: tip Developers: AWMCNET chunked sync
When QueryBot or another server syncs a large amount of scores to AWMCNET, the
full snapshot can be split into multiple requests. Set `full_snapshot: true` on
every chunk and reuse the same `snapshot_id`. Intermediate chunks omit
`snapshot_final`; the last chunk sets `snapshot_final: true`. On timeout, retry
with the same `snapshot_id`. Full fields and examples are in
[AWMCNET Bot API](/en/dev/awmcnet-api).
:::

## 5. Rank Courses

Rank course images use a wooden dojo board style and **switch automatically to the 2027 CiRCLE courses (22 ranks) at 2026-12-16 00:00 Beijing time**. Query results render LIFE rules, the 4 course tracks, song level/constant, personal best achievement (with an estimated life gauge), and anonymous sample stats aggregated from recent server-side scores.

| Command | Description |
|---|---|
| `段位表` | List all 22 ranks with one-tap picker buttons |
| `段位表 <rank>` | Query a rank course, e.g. `段位表 真二段`; includes buttons for neighbouring ranks and `我的段位` |
| `<rank>段位表` | Same as above, e.g. `真二段段位表` |
| `段位表 <rank> @user` | Render the target user's personal score display |

Rank resources prefer the player's current nameplate and official dani Plate.
Anonymous samples come from scores recently synced on the server that have not
opted out of data sharing; low-sample or cold-start cases fall back to bundled
samples. The footer marks the data source and notes "for practice reference;
arcade results are authoritative".

### Random rank course {#random-rank-course}

A practice version of the arcade's random rank course (随机段位认定): 4 charts are drawn from the CN song list within the tier's constant range, never the same song twice and never UTAGE. Life rules match the arcade (data from LXNS).

| Tier | Difficulty & constant | Starting life | Heal per song |
|---|---|---|---|
| EXPERT 初级 / 中级 / 上级 / 超上级 | EXPERT 7.0–9.6 / 9.7–11.6 / 11.7–12.5 / 12.6–13.9 | 700 / 600 / 500 / 400 | 50 |
| MASTER 初级 / 中级 | MASTER·Re:MASTER 10.0–11.9 / 12.0–13.2 | 700 / 500 | 50 |
| MASTER 上级 / 超上级 | MASTER·Re:MASTER 13.3–14.4 / 14.5–14.9 | 300 / 100 | 20 |

| Command | Description |
|---|---|
| `随机段位` | List the 8 tiers and their rules, with one-tap buttons |
| `随机段位 MASTER上级` | Draw a set; `紫上级`, `大师上级`, `exp初级`, `红超上级` and similar spellings all work |
| `随机段位 MASTER上级 #1234` | Replay the same set by its number, so friends can compare on the same draw |
| `随机段位 MASTER上级 @user` | Include that player's best achievements and estimated remaining life |

Buttons below the image draw another set or switch to the neighbouring tier. Remaining life is the most favourable reading of your achievement, for practice only. Charts that need unlocking are not excluded; draw again if you get one you have not unlocked.

## 6. BREAK & Tickets

| Command | Description |
|---|---|
| `AWMC签到` / `签到` | Check in; available again 24 h after the last successful check-in |
| `AWMC补签` / `补签` / `签到设置` | Make up yesterday's check-in (max 3/month, 30/60/90 BREAK) / switch check-in style |
| `我的AWMC` | View BREAK, check-in streak, call stats, recent transactions, Season Pass mini progress bar, synced titles, invoice success/failure rate and `returnCode=0` stats (edit title & card display on the forum AWMC page) |
| `AWMC帮助` / `BREAK统计` / `查看加成` / `小游戏上限` | View pricing & rewards / global BREAK stats / active check-in bonuses / daily mini-game caps |
| `商店` / `商店购买` / `使用PASS` / `卡密商店` | Built-in BREAK shop, buy Double / FREEDOM / PASS, PASS info, external card-code store |
| `兑换卡密 [code]` / `我的卡密` | Redeem BREAK / Double / FREEDOM / PASS card codes / view active bonuses |
| `发红包` / `抢红包` / `红包状态` / `收回红包` | Group BREAK luck red packets (withdrawable after 90 s) |
| `领取社群奖励` | Retroactively claim join-group / add-friend BREAK rewards |
| `年度回顾` / `本群年度回顾` / `全服年度报告` / `我的成就` / `佩戴成就` / `成就排行` | 2026 annual review & achievement wall (off by default); see [Annual Review & Achievements (zh)](/guide/bot/annual) |
| `我的圣诞树` / `挂圣诞树` / `拆礼物` / `收藏品` / `换装` / `卸下装扮` | Christmas tree poster, hanging and opening gifts, and permanent AWMC collection outfits; see [Christmas Tree & Collections (zh)](/guide/bot/wardrobe) |
| `歌曲接龙` / `接 <song>` / `结束接龙` / `接龙榜 [全服/群榜] [本周]` | Group co-op song chain; see [Song Chain](/en/guide/bot/season-pass#chain) |
| `档案馆` / `档案馆提醒 开/关` | Progress and new-chapter reminders for the forum co-op puzzle; see [Awi's Archive](/en/guide/bot/advanced#archive) |
| `赛季` / `通行证` / `领赛季奖励 [level]` / `赛季排行` / `赛季称号` | Quarterly Season Pass (`YYYY-S1`–`S4`, off by default); earn cross-group EXP from check-in and games to claim BREAK, cards, and seasonal titles; manage titles and full rewards on the forum AWMC page. See [Quarterly Season Pass](/en/guide/bot/advanced#season-pass) |
| `我的邀请` / `邀请海报` / `填邀请码` / `接受邀请` / `认领拉群` / `回归` / `新手任务` / `邀请榜` / `推广角标` | Referral codes, posters, newbie tasks, group-invite rewards, and returning-player bonuses; see [Invites & Rewards (zh)](/guide/bot/invite) |
| `转账 @user amount` / `转账BREAK …` | Transfer BREAK by `@`, QQ number, group nickname, or forum nickname |
| `BREAK抽奖 [1-1000]` | Lottery; default 2 BREAK per draw |
| `发票` / `fp <2/3/5>` | Request 2x, 3x, or 5x tickets (automatically invalidates the saved ticket snapshot) |
| `mai查票` / `查票` / `查票 刷新` | When the player profile is open and a snapshot is saved, reads it directly with its timestamp (**0 QR, 0 BREAK**); send `查票 刷新` / `mai查票 刷新` (or query with no snapshot) for a live scan (currently 8 BREAK on success, no charge on failure; subject to `TKT` stock board adjustments); never shows the account UID |
| `股市` / `K线` / `买入` / `卖出` / `做多` / `做空` / `平仓` / `我的持仓` / `借贷池` / `委托` / `我的委托` / `撤销委托` / `止盈` / `止损` / `跟单` / `开放跟单` / `我的跟单` / `取消跟单` / `股市加成` | BREAK stock market (off by default); full rules in [BREAK Stock Market (zh)](/guide/bot/stock) |

::: danger Irreversible tickets
Tickets must be used on the cabinet once issued; do not stockpile them. Issuance cannot be undone.
:::

Successful issuance currently costs multiplier × 65 BREAK: **130 BREAK** for 2x, **195 BREAK** for 3x, or **325 BREAK** for 5x (subject to daily `TKT` stock board limit-up/down adjustments when enabled).
Failure after an actual issuance submission currently incurs a fixed **258 BREAK failure penalty** (insufficient funds do not produce a negative balance). Pre-submit QR validation or balance failures and local quota rejection do not incur that penalty. An existing unused multiplier ticket triggers a **258 BREAK** penalty when blocked; single-use QR mode skips that stock check and post-write stock verification. Check live prices via `mai账号` / `股市加成`; live configuration and Bot prompts take precedence.
If the outcome is uncertain, check `查任务` before attempting issuance again.

## 7. Score & Item Writes

| Command | Description |
|---|---|
| `mai改成绩` / `改成绩` / `改分` | Interactive song/difficulty/score selection; 258 BREAK per chart on success |
| `mai改成绩` / `改分 <song> <difficulty> <achievement> <DX score> [FC] [FS] [simple/pro]` | Edit scores in one line |
| `mai删成绩` / `删成绩` / `删分` | Interactive song and difficulty selection; 50 BREAK per chart on success |
| `mai删成绩` / `删分 <song> <difficulty>` | Delete scores in one line |
| `mai改道具` / `改道具` | High-risk interactive item mutation; default 100 BREAK per successful action; the prompt and affordability check both read `awmc_item_upsert_cost` |
| `mai改道具` / `改道具 <itemKind> <itemId> <add/del>` | Prefill parameters; risk confirmation is still required |

### Bulk scores (up to 20, charged per chart)

`mai改成绩` accepts newline- or semicolon-separated (`;`) input and submits **up to
20 scores in a single run**:

```text
mai改成绩
songA 紫 100.5% 5 AP FDX
songB 黄 99.8% 4 FC FS
```

`mai删成绩` supports bulk input too (one `<song> <difficulty>` per line).

- The same difficulty of the same song cannot appear twice.
- A bulk run must use **one mode**: either every DX value is a star rating (simple
  mode) or every DX value is an actual DX score (pro mode).
- **Billing is per chart**: default 258 BREAK for each edit or 50 for each deletion; editing 2 charts costs 516 BREAK.
- After a write the Bot shows the server verification result and uploaded/skipped
  counts; when the account already satisfies the input it reports "no upload needed".

Interactive entry can also accumulate records: after one entry send `继续添加` (or `继续编辑`) to choose another song,
`查看列表` to review, or `删曲目 N` to remove entry N. Send `完成并提交` (also `完成` / `提交`) to review the final list and total,
then `确认修改` (or `确认删除` for deletion) to execute. `取消` abandons the batch.
Bulk deletion is not guaranteed to work and deleted scores cannot be automatically restored by the Bot; check the list and risks first.

### Score format

Score commands accept song IDs, full titles, and aliases. During interactive
difficulty selection you can send a number: `0 BASIC`, `1 ADVANCED`,
`2 EXPERT`, `3 MASTER`, `4 Re:MASTER`; songs without a Re:MASTER chart only
accept `0-3`. Difficulty also supports `BASIC/ADV/EXP/MAS/Re:MAS`,
green/yellow/red/purple/white, and "宴" for banquet charts. Achievement can be
written as `100.5%` or `0.995` (parsed as `99.5%`).

- **Simple mode (default)**: DX score is a star rating `0-5`.
- **Pro mode**: DX score is the actual DX score; values above 5 automatically select pro mode and validate against the chart maximum.
- You can explicitly append `简单` or `专业`; `FC/FCP/AP/APP` and `FS/FSP/FDX/FDXP` are supported.
- API, parse, timeout, or cancel failures do not charge BREAK; write endpoints never auto-retry.

::: tip Item kinds
`mai改道具` accepts `itemKind` 1 nameplate, 2 title, 3 icon, 4 collection,
5 music unlock, 6 MASTER chart unlock, 7 Re:MASTER chart unlock, 10 partner,
11 frame. Use `mai改角色` for characters; tickets are not writable as items
(buy them on the cabinet or use the ticket command).
:::

::: danger Item mutation risk
`mai改道具` has **not been tested on a real account** and may cause data
corruption or irreversible consequences, especially `itemKind=4` (collection). The Bot
shows an operation summary and requires you to send "我已知晓风险" before
executing; continuing means you accept the risk yourself. The bulk `upsert-all`
has no user command.
:::

## 8. Account Editing & Bulk Operations (v2-3)

Account writes now use the **AWMC API v2-3 session model**: the Bot submits the
request, the server executes it in the background (login → multi-round upload →
server verification → logout), and the Bot automatically performs "create +
immediate confirm" and polls the result. **No extra server-session confirmation is needed, but users must first confirm the summary, total, and risks.**
An individual upload session usually takes 1–2 minutes. This is not a duration guarantee for bulk operations.

::: danger Bulk operations are untested — strongly discouraged
`mai批量编辑` and `mai全解锁` have not been tested. Upstream processing may take
**up to about 30 minutes** and is **very likely to get stuck**. Check `查任务` if the
outcome is uncertain; never blindly resubmit a write.
:::

`mai改资料` (aliases `资料修改` / `改资料` / `资料命令`) is a **hub entry** that lists
every write command with its current price and offers buttons that jump straight
into each command.

| Command | Description | Price (charged on success) |
|---|---|---|
| `mai批量编辑` / `批量编辑` / `批量改` | Collect mixed-type edits and run them serially; untested, strongly discouraged | 1500 BREAK for the entire batch, once on the first confirmed success |
| `mai全解锁 [all/music/master/remaster] [version ID]` | One-click unlock; defaults to `all` (music + MASTER + Re:MASTER in one session); untested, strongly discouraged | 1500 BREAK per successful run |
| `mai改门 <gate 1–6 or name> <found/key/both/off>` | Change Kaleidx Gate state | 50 BREAK per run |
| `mai改rating <0~99999>` | Change the displayed Rating (does not raise the historical best) | 50 BREAK per run |
| `mai改里程 <0~99999>` | Change maimile points | 50 BREAK per run |
| `mai改地图库存 <0~999>` | Change map stock | 50 BREAK per run |
| `mai改游玩次数 <total> [current version]` | Change play counts | 50 BREAK per run |
| `mai改段位 <rank or ID>` | Change the rank course (0–23) | 50 BREAK per run |
| `mai改阶级 <class or ID>` | Change the class (0–25) | 50 BREAK per run |
| `mai改搭档 <character or ID>` | Fill all five partner slots with that character | 50 BREAK per run |
| `mai改角色 <character or ID> <level> [awakening]` | Change character level / awakening | 50 BREAK per run |
| `mai改亲密度 <partner or ID> <level>` | Change partner intimacy | 50 BREAK per run |
| `mai完成地图 <map or ID…>` | Temporarily disabled: upstream save verification fails (5006) | Not executed |
| `mai推进地图 <map or ID…>` | Temporarily disabled: upstream save verification fails (5006) | Not executed |
| `mai改登录奖励 <bonus or ID…>` | Temporarily disabled: upstream save verification fails (5006) | Not executed |
| `mai重置版本` / `重置版本` | Reset to the game version currently used by the service; sending it alone goes straight to confirmation | 50 BREAK per run |
| `mai清票 [2/3/5]` / `清票` / `用票` | Uses up **one** held multiplier ticket with a legitimate ticket play; omit the multiplier to use the first one; no charge if you hold none; shows remaining tickets afterwards | 50 BREAK per run |
| `查进度 [<session_id>]` | View your task board or a specified upload session (aliases `查任务` / `mai查任务` / `查上传任务` / `查会话`) | Free |

### Bulk editing: several edits in one conversation

Each v2-3 upload endpoint only accepts its own kind of data (scores / items /
profile fields), so **mixed types cannot be merged into a single request**. Bulk
editing therefore collects edits in one conversation and runs several upload
sessions serially:

```text
mai批量编辑
改rating 16000
改道具 5 11479 add
改成绩 songA 紫 100.5% 5 AP FDX
完成
确认修改
```

- Send one edit per message, **up to 3 items** (each item is one upload session, about 1–2 minutes).
- Send several messages or multiple lines; `继续添加` continues entry, `查看列表` reviews it, and `删曲目 N` removes item N.
- Send `完成并提交` (also `完成` / `提交`) to review the list and total, then `确认修改` to execute (`取消` to quit).
- **The entire `mai批量编辑` batch costs a flat 1500 BREAK**, regardless of item count or type. The first confirmed successful item triggers the one-time charge; no confirmed success means no charge. Removing pending entries or cancelling before execution is free.
- Expired-QR continuation resumes only unfinished items, never replays confirmed successes, and **does not charge again if the flat fee was already paid**.
- Explicit failures are reported; uncertain outcomes require checking `查任务` before any resubmission. A billing error stops further operations: verify the ledger rather than retrying.
- This flat fee applies only to `mai批量编辑`. Multi-chart `mai改成绩` / `mai删成绩` still cost **258 / 50 BREAK per successful chart**, respectively.
- **Untested and strongly discouraged:** upstream bulk processing can take up to about 30 minutes and is very likely to get stuck.
- Supported entries: `改门` / `改rating` / `改里程` / `改地图库存` / `改游玩次数` / `改段位` /
  `改阶级` / `改搭档` / `改角色` / `改亲密度` / `重置版本` / `改道具` / `改成绩` / `删成绩` / `全解锁`.
- `改地图` / `推进地图` / `改登录奖励` are temporarily disabled, including through batch entry and QR continuation.

### Name input (edit without knowing IDs)

Parameters marked "or name" accept a plain name; the Bot queries the upstream
resource catalog and converts it to the right ID:

```text
mai改门 紫色之门 found     # gate name → ID 3
mai改角色 星 <level>       # character name → character ID
```

- Matching happens upstream (case-insensitive, keyword based).
- When several resources share the name, the Bot lists candidates — use a more
  precise name or enter the ID directly.
- Rank/class names come from upstream and rank names carry a version prefix
  (e.g. `1.17_初段`), so entering the numeric value (rank `0~23`, class `0~25`)
  is recommended.

### One-click unlock

```text
mai全解锁             # default all: music + MASTER + Re:MASTER
mai全解锁 music       # music only
mai全解锁 master      # all MASTER charts
mai全解锁 remaster 25 # Re:MASTER within a version range
```

The candidate list is generated upstream and **tracks the account already owns are
skipped automatically** (nothing is uploaded when everything is skipped). A
successful run costs **1500 BREAK**, regardless of how many tracks are unlocked.
**Untested and strongly discouraged:** upstream processing can take up to about
30 minutes and is very likely to get stuck. Do not blindly repeat an uncertain write.

### Billing & failure handling

- All prices above can be adjusted in the database configuration (admin `BREAK配置`).
- Clear upstream failures (rejected parameters, abnormal account state, …) do not charge BREAK;
  a failure during execution reports the concrete reason.
- On timeout or network loss the Bot **never replays the write** (to avoid duplicates); use
  `查进度` to check what actually happened.
- Writes support **expired-QR continuation**: after the Bot reports an expired QR code, send a
  fresh one and the original operation continues.
- **Failures that definitely wrote nothing resume automatically**: when upstream rejects before or at login ("user is logging in", "login failed"), nothing was written. The Bot keeps the operation for 5 minutes; **send a new QR code and it continues**, without counting as a failed QR check. Applies to tickets, profile edits, item edits, etc.; read-only queries can also be retried with a new code after a temporary upstream failure.
- Fresh QR codes occasionally get a spurious Chime rejection; the Bot retries the same code twice automatically, and when the code really is dead it says so plainly.
- If the QR code logs into a different maimai account than the one you bound, the Bot shows both nicknames and **does not count it as 1 of 3 failures**.
- Writes with an uncertain result (timeout, read-back mismatch) are still **never replayed automatically**; check with `查进度` first.
- Most edits create one play record and affect the displayed Rating; it recalculates after one
  play on the cabinet.

Without an ID, `查任务` / `查进度` also show QR, background sync, and ticket tasks. Ordinary users see their own tasks; admins can see recent server-wide tasks. Explicit `session_id` queries also respect permissions. A result marked "needs checking" may already have been applied.

## 9. Admin Commands

The following commands are limited to the Bot's super admins or plugin admins:

| Command | Description |
|---|---|
| `查询REF <Ref_ID>` | View the redacted full processing chain |
| `封禁用户 <user> [reason]` | Ban a user |
| `解封用户 <user>` | Unban a user |
| `封禁列表` | View active bans |
| `隐藏社团 <circle ID / #code / rough name> [member nickname]` | Remove a circle and its members from `社团总榜`, `社员榜` and `社团PT榜` (forum included). A name only lists candidates; confirm with the listed `#code`. Add a member nickname to narrow down duplicates (alias `社团隐藏`) |
| `取消隐藏社团 <circle ID / #code / name>` | Show it again (aliases `解除隐藏社团` / `恢复社团`) |
| `隐藏社团列表` | List hidden circles (aliases `社团隐藏列表` / `已隐藏社团`) |
| `隐藏社员 <who>` / `显示社员 <who>` | Hide / show a member on their behalf; they can still change it back. `<who>` is an `@`, QQ number, `#code` or nickname (optionally with the circle name); a nickname only lists candidates, confirm with `#code`. Adding `强制` at the end equals the forced commands below |
| `强制隐藏社员 <who>` / `强制显示社员 <who>` | Force it; the member cannot change it. Forced show overrides their `全服榜隐身` on the circle boards only |
| `取消强制社员 <who>` | Release it; the member's own setting applies again |
| `隐藏社员列表` | List forced and self-hidden members (aliases `社员隐身列表` / `已隐藏社员`) |
| `刷新舞萌排行榜` | Recompute every community board now instead of waiting for the next quarter hour; replies when done (aliases `刷新舞萌榜` / `刷新舞萌数据`) |
| `管理面板` / `WebUI` | View the WebUI address and config status |
| `查看AWMC <user>` | View a user's BREAK profile |
| `设置BREAK <user> <amount>` | Set the balance directly |
| `增减BREAK <user> <amount>` | Increase or decrease the balance |
| `BREAK配置 [key value]` | View or modify BREAK default parameters (prices, `one_time_qrcode`, `pick_sensitive_words`, …; applied immediately, ≤30 s across processes) |
| `迁移Koishi 检查 <database>` | Read-only precheck for Koishi account migration |
| `迁移Koishi 确认 <database>` | Confirm migration of accounts, Tokens, and agreement records |
| `发票统计` / `ticket统计` / `returnCode统计` | Global invoice success/failure and `returnCode=0` stats; add days, e.g. `发票统计 7` |
| `存储状态` | View SQLite/YAML/MySQL storage status |
| `存储迁移 检查 <source> <target>` | Precheck data migration |
| `存储迁移 确认 <source> <target>` | Confirm migration |
| `存储同步` | Immediately sync the configured remote storage backend |
| `mai配额设置 <category> <window=limit,…>` | Set the shared AWMC API team quota; categories are `read` / `write` / `noqr` (also accepts `读取` / `写入` / `无二维码`); examples `mai配额设置 read 15m=200,1h=600,5h=2000`, `mai配额设置 noqr 15m=20,1h=60,5h=200`; `on` / `off` only toggles the read/write master switch — **noqr is metered independently and unaffected** |
| `自动更新状态` / `mai自动更新状态` | View pre-query automatic updates: mode, beta percentage and allowlist size, stale-data threshold, daily limit, trigger window, maximum wait, whether the no-QR allowance is sufficient, circuit-breaker state, and today's trigger count |
| `全服发放 <BREAK amount / card type duration> <reason>` | Server-wide grant of BREAK or cards; previews the recipient count first, then send `全服发放 确认 <batch id>` within 5 minutes to credit; `取消` / `查询` also exist; already-credited users are not paid twice |
| `boss结算 [period]` | Preview and freeze the server-wide Boss settlement roster for that period; `boss结算 确认 [period]` credits; resending after an interruption resumes the payout |
| `赛季结算 [season] [强制]` | Manually settle permanent honor titles for a finished quarterly season (defaults to previous season); settling an active or future season requires explicit `强制` |
| `查图模型配置` | View or modify the image-query vision model config: `开` / `关` / `URL <address>` / `模型 <name>` / `key <secret>` / `清空` (unset fields fall back to the critique model config) |
| `刷新更新预告` | Immediately re-fetch the official release book and refresh the update-preview cache (ignoring the once-per-day limit) |
| `mai配额重置` | Clear every quota window's usage (with a hot reload) |
| `更新定数表` | Rebuild rating / plate table backgrounds after a catalogue update (the Bot reminds you when signatures change) |

::: tip Unified storage (MySQL / YAML)
Packing can be skipped when the working set is unchanged; unchanged MySQL files
can be reused; startup sync runs in the background and does not block the Bot
from receiving messages. See admin `存储状态` / `存储同步` for details.
:::

The WebUI and admin interfaces never return QR codes, Tokens, or full arcade
UIDs; admin modifications are also recorded with a `Ref_ID`.

## 10. Interactive Examples

### Bind and upload to both trackers

```text
用户协议
mai绑定
mai绑定水鱼 <Token>
lxbind
maiua
```

### Expired QR code

```text
Bot: QR cache expired, please send the latest QR (up to 3 times)
User: SGWCMAID...
Bot: Verification succeeded, continuing the original operation
```

### Query issue

```text
User: mymai
Bot: Replies referencing that message with account status and Ref_ID
```

### Bulk scores (up to 20, charged per chart)

```text
User: mai改成绩
       songA 紫 100.5% 5 AP FDX
       songB 黄 99.8% 4 FC FS
Bot: ⚠️ About to write 2 scores in bulk (default total: 516 BREAK)
     Send "确认修改" to submit
User: 确认修改
Bot: ✅ 2 scores written + server verification result + billing + Ref_ID
```

### Bulk editing (several mixed-type edits in one run)

```text
User: mai批量编辑
Bot: 📝 Bulk edit mode (up to 3 items; flat 1500 BREAK for the entire batch)
     ⚠️ Untested, strongly discouraged: up to about 30 minutes and very likely to get stuck
User: 改rating 16000
Bot: ✅ Added 1/3: displayed Rating → 16000
User: 改道具 5 11479 add
Bot: ✅ Added 2/3: item add: music unlock · itemId=11479
User: 完成
Bot: ⚠️ About to run 2 items serially (1500 BREAK once on the first confirmed success) …
User: 确认修改
Bot: ✅ Bulk edit finished 2/2 + per-item results + billing + Ref_ID
```

### One-click unlock and name input

```text
User: mai全解锁 master
Bot: ⚠️ One-click unlock (MASTER): 45 candidates (already-owned tracks are skipped)
     Send "确认解锁" to continue
User: 确认解锁
Bot: ✅ Submitted + server verification result

User: mai改门 紫色之门 found
Bot: ⚠️ About to run gate edit: gate 紫色之门 (ID 3) → open   ← name resolved to ID
User: 确认修改
```

### Checking an upload session (`查进度`)

```text
User: 查任务
Bot: Task board image: in-progress / completed / needs-check sections, plus steps and "about X seconds left"

User: 查进度 b26759bec50e42d89efe43186a98c40d
Bot: Upload session …: completed / processing (query again later, free)
```

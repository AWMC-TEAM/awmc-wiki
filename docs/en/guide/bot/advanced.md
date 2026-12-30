# AWMC BOT Command Reference

::: tip
Use the search shortcut <kbd>/</kbd> (desktop) or the search button at the top (mobile) to find topics.
:::

::: tip QQ email binding (qbind)
Send `qbind <QQ number>` and return the emailed verification code; no forum registration is needed.
Forum OAuth (`论坛绑定`) remains an alternative. The full flow and rate limits are in
[Basic Tutorial · Forum Account Binding (qbind)](/en/guide/bot/intro#viii-forum-account-binding-qbind).
:::

Account binding, B50 uploads, tickets, PC sync, score queries, and group
interactions are now all merged into the same QueryBot. The command prefix is
determined by the platform configuration; this page uses no prefix below.

::: info Version and availability
This page follows the current source code; production deployment has not been verified, so not every feature is necessarily live. Availability, prices and limits depend on the deployed configuration and Bot prompts. Prices below are source-code defaults.
:::

::: tip Phigros, too
The Phigros (`phi`) commands bind your TapTap cloud save and cover the B30 chart, an account
card, per-song info and progress comparison — they have [their own page](/en/guide/bot/phigros).
:::

## 1. Account, Uploads & BREAK

Before getting started, send `用户协议`, open the web page, read it, and copy
the full confirmation phrase. QR-related commands accept `SGWCMAID...`, and the
official Wahlap `img/MAID...png` and `req/MAID...html` links.

### 1.1 Help & Info

| Command | Description |
|------|------|
| `mai账号` | View account feature help |
| `mai状态` / `mymai` | View full account status (2 BREAK on successful query, no charge on failure); interactively refreshes when the QR cache expires. Under single-use QR mode, its ticket section reads the saved snapshot when available (0 QR, 0 BREAK) |
| `舞萌状态` / `mais` | "Server failure rate" line chart (all account operations: tickets, `maiu` uploads, bindings, etc.; `returnCode=0` counts as failure; empty periods omitted) + live server status |
| `maiping` | Test AWMC API connectivity |
| `状态页` / `服务状态` / `系统状态` | Show overall status, ongoing maintenance and incidents from the AWMC status page ([up.wmc.pub](https://up.wmc.pub)); when the status page announces Bot maintenance, the Bot enters maintenance mode automatically |
| `botstatus` / `bot状态` / `机器人状态` / `自检` | Render the Bot self-check status card (network checks, process metrics, daily traffic, status-page summary; see [Status Self-check](/guide/bot/botstatus)) |
| `mai上报 <type>` | Manually report an arcade status to isMaiDown: `断网` / `无法登录` / `NET打不开` / `二维码` / `上传失败` / `小黑屋` / `恢复正常` |
| `mai配额` / `配额` / `限额` | View shared AWMC API quota usage (read / write / no-QR per window) |
| `mai地图` | Provinces and play counts; same as `我的足迹` once the player profile is open |
| `mai查询opt <version>` | Query the Mai2 option file download URL, e.g. `mai查询opt 1.40` |
| `成绩趋势 [days]` | View the AWMC NET server-side Rating trend, default 30 days (aliases `rating趋势` / `mai趋势` / `awmc趋势`) |
| `公告列表` | View the latest 10 announcements (internal announcement IDs are hidden from regular users) |
| `确认阅读公告` | Confirm the current must-read announcement; the same version is not prompted again |
| `门攻略 [gate name]` / `哪些门` | List or fetch Kaleidx gate guide links; sending a blue/white/purple/black/yellow/red gate name directly also triggers it |
| `怎么用` | Auto-returns this command help when a message contains "怎么用" (same as the help entry) |

### 1.2 Account Binding

| Command | Description |
|------|------|
| `mai绑定` / `maibind` | Bind or claim a maimai DX account; interactive guide when no argument is given. Once full fetch is open, new unbound users finish binding, score sync, and profile save in one QR scan |
| `一键更新` / `全部更新` / `更新全部` / `mai一键更新` | Send one fresh QR within 5 minutes to update scores/PC, linked score-site uploads, and all six profile pages (rolls out gradually; see [27.02.00 Release Notes](/en/guide/release-27#one-code-update)) |
| `qbind` / `qbind状态` / `取消论坛绑定` | Bind score-query QQ or forum identity / check bind status / cancel an in-progress bind (see [qbind](/en/guide/bot/intro#viii-forum-account-binding-qbind)) |
| `切换兼容模式` / `标准模式` / `我的id` | Switch official QQ replies between plain text and Markdown cards / view platform ID |
| `mai解绑` | Unbind the maimai account; also disables Diving Fish / Lxns uploads and authorization inside this Bot (re-run `dfbind` / `lxbind`); only AWMC NET scores are kept |
| `qunbind` / `qunbind 确认` | Unbind score-query QQ / forum identity: request a quote, then confirm payment. Per old score-query QQ: 100 BREAK first time, 200 thereafter; FREEDOM does not waive it. Unbind before changing QQ; see [qbind](/en/guide/bot/intro#viii-forum-account-binding-qbind) |
| `nickname [new name]` | View forum username / next rename time, or rename it; aliases `论坛改名` / `修改论坛用户名` / `改论坛用户名` / `论坛用户名`. Requires an associated forum identity; OneBot users must use forum account settings |
| `更新pc数` | Sync PC data using a valid cache or the latest QR |
| `不同意共享我的数据` | Disable anonymized score / Rating / trend public sharing (enabled by default) |
| `同意共享我的数据` | Re-enable data sharing |
| `数据共享状态` | View whether anonymized data sharing is currently enabled |

### 1.3 Diving Fish B50

| Command | Description |
|------|------|
| `mai绑定水鱼 <Token>` / `maibindfish <Token>` | Bind the Diving Fish Token |
| `mai解绑水鱼` | Unbind the Diving Fish Token; the maimai account binding is kept |
| `maiu [QR code or link]` | Upload B50 to Diving Fish |
| `maiua [QR code or link]` | Upload B50 to both Diving Fish and Lxns |
| `dfbind` / `绑定水鱼` | Bind Diving Fish via OAuth (no Import Token needed) |
| `dfstatus` | View Diving Fish OAuth authorization status |
| `dfunbind` | Remove Diving Fish OAuth authorization |

### 1.4 Lxns B50

| Command | Description |
|------|------|
| `lxbind` | Bind Lxns via OAuth (recommended; no Import Token needed) |
| `lxunbind` | Unbind Lxns OAuth |
| `mai绑定落雪 <Import Token>` / `maibindlx <Import Token>` | Bind a Lxns Import Token for compatibility |
| `mai解绑落雪` | Unbind the Lxns compatibility Token |
| `maiul [QR code or link]` | Upload B50 to Lxns, preferring OAuth |

### 1.5 BREAK & Tickets

::: danger Warning
Issuing tickets carries risks; proceed with caution. AWMC TEAM is not
responsible for any negative effects tickets may cause.

See [AWMC BOT Terms of Service & Privacy Policy](/en/guide/bot/terms#_10-disclaimer), Section 10.
:::

| Command | Description |
|------|------|
| `AWMC签到` / `签到` | Check in for BREAK; available again **24 h after the last successful check-in** (no midnight reset) |
| `AWMC补签` / `补签` | Make up yesterday's check-in; max 3 times per month, costing 30 / 60 / 90 BREAK in order, no bonus rewards |
| `签到设置 [新/旧]` / `签到样式` / `签到模式` | Switch check-in style: new = card + daily pig, old = plain text (same BREAK, streak, and cooldown rules) |
| `AWMC帮助` / `BREAK帮助` | View the BREAK system help |
| `我的AWMC` | View BREAK, check-in streak, and usage stats, including invoice success/failure rate and `returnCode=0`, null/missing counts |
| `BREAK统计` / `BREAK收支` | View today's, last 7 days', and last 30 days' BREAK income, spending, and net change for all users |
| `转账 @user amount` / `转账BREAK …` | Transfer BREAK to another user (supports `@`, QQ number, group nickname, or forum nickname) |
| `BREAK抽奖 [1-1000]` | Default 2 BREAK per draw |
| `BREAK抽奖 帮助` | View pool, probabilities, costs, and examples |
| `发红包 [total] [count]` | Send a BREAK luck red packet in the group (alias `BREAK红包`); sending just `发红包` follows prompts |
| `抢红包` | Claim the current group red packet, once per user (alias `领红包`) |
| `红包状态` | View red packet claim details (aliases `红包记录` / `查看红包`) |
| `收回红包` | Withdraw a red packet after 90 seconds; unclaimed balance returns (alias `重置红包`) |
| `兑换卡密 [code]` | Redeem BREAK / double / FREEDOM / PASS card codes, auto-redeemed in group and private chat (aliases `redeem` / `兑换码`) |
| `我的卡密` | View active card-code bonuses (aliases `卡密状态` / `我的加成`) |
| `卡密商店` | Open the configured external card-code shop; unavailable if no URL is configured |
| `商店` / `BREAK商店` | View the built-in BREAK shop and current prices |
| `商店购买 <双倍/FREEDOM/PASS> [quantity]` | Buy bonuses with BREAK; aliases `BREAK购买` / `购买`. Requires `qbind`; quantity defaults to 1, integer 1–720. Double / FREEDOM use hours; PASS uses charges |
| `使用PASS` / `用PASS` | Explain automatic PASS usage; does not manually consume a charge |
| `小游戏上限` | Show daily mini-game BREAK caps, plus today’s usage for bound users |
| `查看加成` / `加成总览` / `加成列表` | View active check-in bonuses (including admin-configured weekly / group / date / streak campaigns) |
| `mai发票` / `发票` / `fp <2/3/5>` | Request 2x, 3x, or 5x tickets (automatically invalidates the saved ticket snapshot); currently costs multiplier × 65 BREAK on success (130 / 195 / 325, subject to `TKT` stock board adjustments); a submitted request that fails incurs a 258 BREAK penalty, detailed below |
| `mai查票` / `查票` / `查票 刷新` | When the player profile is open and a snapshot is saved, reads it directly with its timestamp (**0 QR, 0 BREAK**); send `查票 刷新` / `mai查票 刷新` (or query with no snapshot) for a live scan (currently 8 BREAK on success, no charge on failure; subject to `TKT` stock board adjustments); never shows the account UID |
| `领取社群奖励` | Claim pending join / friend-add rewards; aliases `社群奖励` / `补领奖励` / `入群奖励` / `好友奖励`; requires `qbind` first |

::: warning Ticket charges and penalties
A ticket request that fails after submission currently incurs a fixed **258 BREAK** penalty. Pre-submission QR validation / balance-check failures and local API quota rejections are exempt. Existing unused multiplier tickets block issuance and instead invoke the separate **258 BREAK** unused-ticket penalty (`one_time_qrcode` mode skips this stock check). Penalties are deducted only when the balance covers them; they do not create a negative balance. Both prices and penalties are hot-configurable by admins; check live rates via `mai账号` / `股市加成`. Do not stockpile tickets: use issued tickets on a cabinet.
:::

::: tip Community rewards
Joining a configured AWMC group pays **200 BREAK** per group and adding the Bot as a friend pays **100 BREAK** by default (admins can change this); each group / friendship pays only once. Leaving the group or deleting the friend automatically reclaims the matching reward, and the balance may go negative. Existing users can send `领取社群奖励` in the group or private chat to claim it retroactively, and the command itself is free; rewards already satisfied are also paid automatically when `qbind` completes.
:::

::: info Shop and disabled features
Default prices are **300 BREAK/hour** for double BREAK, **1000 BREAK/hour** for FREEDOM, and **150 BREAK/charge** for PASS; admins can change them, so check `商店`. Purchases are not free under FREEDOM. PASS automatically spends one charge to bypass an exhausted **local AWMC team API quota** for one request; it cannot bypass public server quotas or mini-game reward caps.

The welfare-pool commands `抽奖池` / `贡献榜`, `领取福利` / `领福利`, and `贡献总榜` / `首富榜` are temporarily disabled. They are separate from the still-available `BREAK抽奖`.
:::

### 1.6 Account Advanced Operations (Billing / High Risk)

::: danger Warning
`mai改成绩`, `mai删成绩`, and `mai改道具` directly modify maimai account data.
`mai改道具` has not been tested on a real account and may cause irreversible
data corruption; you bear the risk yourself. See
[AWMC BOT Terms of Service & Privacy Policy](/en/guide/bot/terms#_10-disclaimer), Section 10.
:::

| Command | Description |
|------|------|
| `mai预览` | Query account preview info (5 BREAK on successful query; no charge on failure) |
| `mai道具` / `道具` / `我的库存` | When the player profile is open and a snapshot is saved, reads it directly with its timestamp (**0 QR, 0 BREAK**); otherwise scans live (5 BREAK on success). Force a fresh live scan with `更新道具` / `刷新道具` / `更新库存` / `mai道具 刷新` (also updates owned collectibles for song lookup checkmarks and the forum profile); `mai改道具` / `mai全解锁` invalidate the saved cache |
| `mai门状态` / `mai查门` / `查门` | Read-only display of Kaleidx Gate discovery, key, and clear status (5 BREAK on successful query). ⚠️ Upstream v2-3 removed this read endpoint |
| `maievent` / `mai活动` / `舞萌活动` | Query the account's current event (2 BREAK on a successful query against the v2 upstream). ⚠️ Upstream v2-3 removed this read endpoint |
| `mai改成绩 [song difficulty achievement DX score FC FS]` | Interactive or one-line score edit; DX score 0-5 is star/simple mode, actual score auto-selects pro mode; newline/semicolon-separated bulk up to 20 entries; 258 BREAK per successfully edited chart |
| `mai删成绩 [song difficulty]` | Interactive or one-line score deletion; bulk supported too; 50 BREAK per successfully deleted chart |
| `mai改道具 [itemKind itemId add/del]` | High-risk item mutation; default 100 BREAK on success (`awmc_item_upsert_cost` is hot-configurable and shown dynamically); bulk `upsert-all` is not exposed by the Bot |
| `mai改资料` / `资料修改` / `改资料` | **Account editing hub**: one-click unlock, bulk editing, 14 profile edits and upload-session lookup (see [Command Reference](/en/guide/bot/commands#_8-account-editing-bulk-operations-v2-3)) |
| `mai批量编辑` / `批量编辑` / `批量改` | Collect mixed-type edits and run them serially; flat **1500 BREAK for the entire batch**, charged once on the first confirmed success; paid QR continuation is not charged again; cancelling before execution is free. **Untested, strongly discouraged: up to about 30 minutes and very likely to get stuck** |
| `mai全解锁 [all/music/master/remaster] [version ID]` | One-click unlock, default `all` = music + MASTER + Re:MASTER (already-owned tracks are skipped); **1500 BREAK per successful run**. **Untested, strongly discouraged: up to about 30 minutes and very likely to get stuck** |
| `mai改门` / `mai改rating` / `mai改里程` / `mai改地图库存` / `mai改游玩次数` | v2-3 profile edits; 50 BREAK each (parameters accept plain names) |
| `mai改段位` / `mai改阶级` / `mai改搭档` / `mai改角色` / `mai改亲密度` | v2-3 profile edits; 50 BREAK each |
| `mai重置版本` | v2-3 version reset, sending it alone goes straight to confirmation; 50 BREAK on success |
| `mai清票 [2/3/5]` | Uses up one held multiplier ticket with a legitimate ticket play; no charge if none held; 50 BREAK on success |
| `mai完成地图` / `mai推进地图` / `mai改登录奖励` | Temporarily disabled because upstream save verification keeps failing (5006), including their bulk-edit entry points |
| `查进度` / `查任务` | Free progress lookup for your uploads, bulk tasks and background sync; aliases `mai查任务` / `查上传任务` / `查会话`. Admins may append `<session_id>` for an exact session lookup |

::: tip Quick and automatic updates
`导` / `u` / `更` / `更新` (or `mai对手同步`) quickly sync scores without scanning. The old paid time-window auto-update has been removed: `mai自动更新` / `自动更新` / `查自动更新` / `自动更新关闭` now all return the same explanation — automatic updates now run **before score queries**, and you can send `u` at any time to update immediately; there is no manual switch any more.

Automatic updates are controlled by an admin with `BREAK配置 auto_refresh_mode off/beta/full` (default `off`; `beta` samples a percentage for the beta test) and currently cost nothing extra; admins can use `自动更新状态` to see the mode, beta ratio, today's trigger count, circuit breaker and no-QR quota.

Requires `mai绑定`; Diving Fish / Lxns require OAuth. Quick / automatic updates do not add FC/FS or rewrite PC data (existing FC/FS is preserved by the local snapshot); a complete update still needs a QR scan. Availability and limits depend on the Bot configuration; see [Quick and automatic updates](/en/guide/bot/commands#quick-update).
:::

---

## 2. Query & Group Interaction

> Regular-user query bot commands only; no admin commands. Advanced variants,
> data analysis, and group-admin features are in [2.12 Advanced Features](#_2-12-advanced-features).

### 2.1 Basics

| Command | Description |
|------|------|
| `帮助maimaiDX` | View the help image |
| `项目地址maimaiDX` | View project info |
| `今日mai` | Daily fortune and recommended song |
| `主题` / `主题 <棱镜/圆环>` | View or switch score chart theme; players who never chose one default to **CiRCLE (圆环)** from 2026-12-16 |
| `查看排名` | Global Rating leaderboard |
| `我的排名` | Your Rating ranking |
| `赞助` / `赞助榜` / `本月赞助` | View this month's sponsor leaderboard (amounts hidden by default; see [Sponsor](/en/sponsor)) |
| `about` / `关于` / `关于机器人` | View the Bot & team introduction poster |

**Pick one** — `@Bot` in a group (no `@` needed in private chat) and say something like `吃拉面还是米饭`, `是去 A 还是 B`, or
`吃 A 还是 B 还是 C 呢？` (2–4 options), and the Bot picks one at random, replying with
the result and the candidate list. Sentences where `还是` means "still" do not trigger
(e.g. `我还是不去了吧`). When an option contains a sensitive word, the reply omits the
option text: `# 🎲 🎯 就决定是你了：第 N 个`.

### 2.2 Song Search

Song lookup is free and works without binding. Your personal level match and possible Rating gain appear once you bind your QQ number with `qbind`. `找歌` still requires binding.

| Command | Description |
|------|------|
| `查歌 <keyword>` | Search by title / alias |
| `找歌 <description>` / `帮我找<description>` / `语义查歌 <description>` | Combine jacket, genre, artist, BPM, level/constant clues; visual descriptions apply hard filters first, then an AI model picks and explains candidates (admins can turn this off); returns jackets, IDs and matching evidence |
| `查图` | Identify songs from cabinet photos, screenshots or jackets; aliases `识图查歌` / `图片查歌` / `截图查歌`. Attach an image, reply to one, or send it when prompted |
| `下载曲目 <song ID>` | Return available ZIP / ADX / chart / audio links from the download site; aliases `下载谱面` / `search download`. Reports missing songs or connection failures |
| `定数查歌 <constant>` | Search by constant |
| `等级查歌 <level>` | Search by level, e.g. `等级查歌 13+` |
| `谱式查歌 <SD/DX>` | Search by chart type; `标准` / `dx` spellings also work |
| `分类查歌 <category>` | Search by category substring; lists all categories when nothing matches |
| `版本查歌 <version>` | Search by version, e.g. `版本查歌 舞萌DX 2024` |
| `拟合定数查歌 <value/range>` | Match fitted constant at display precision (2 decimals); alias `拟合查歌` |
| `区域曲目 <area / song>` | Songs unlocked in an area, or the area a song is in; no argument lists songs that still need travelling. See [Songs by area](/en/guide/bot/commands#map-songs) |
| `bpm查歌 <bpm>` | Search by BPM |
| `曲师查歌 <artist>` | Search by artist |
| `谱师查歌 <charter>` | Search by charter; understands alter egos and joint credits (`谱师查歌 泸溪河` finds charts credited to BELiZHEL, `沙发` = サファ太, joint charts count for both) |
| `试听 <song ID>` | Audio snippet (about 60 s, cut from around 20 %; trimmed and cached on first use) |
| `<alias>是什么歌` | Look up a song by alias |
| `id <song ID>` | Song details |
| `谱面<ID><difficulty>` | Chart preview, difficulty: green / yellow / red / purple / white |
| `提取曲绘 <song ID>` | Extract jacket art |
| `mai什么` | Random song recommendation |
| `mai什么推分` | Random score-push recommendation |
| `来个<level>` | Random song at a level |
| `来个dx<level>` / `来个sd<level>` | Random DX / standard song |
| `来个<difficulty><level>` | Random song with difficulty and level, e.g. `来个紫14+` |

::: tip Remember the jacket, not the title?
Try **`帮我找黑白封面的东方歌`** (find a Touhou song with a black-and-white jacket). No space is needed after `帮我找`.

```text
找歌 蓝色封面的东方歌 BPM 160-200
找歌 东方 紫谱定数 13.5以上
找歌 红色封面 钢琴
找歌 黑白封面 不要东方
```

- Genre, jacket colour/monochrome, explicit numeric ranges, `曲师<full artist name>` and `SD` / `DX` are combined filters. Level/constant matches any difficulty unless one is specified, e.g. `紫谱` (MASTER).
- Colour and monochrome come from real local jacket pixels, not inferred song titles. Monochrome requires mostly neutral pixels and meaningful dark/light regions; missing art never counts as evidence.
- Casual level phrasing is also recognized, e.g. `应该是13+`, `紫谱14`.
- For visual or impression clues (e.g. girl, piano, scenery), hard filters such as genre, colour and level are applied first, then an AI model picks and explains the candidates; admins can turn this step off.
- The jacket-description index is now **v2**, covering objects in the picture (e.g. motorcycle, stars) and "looks like" comparisons (e.g. looks like the Hulk). Admins must rebuild the index before it takes effect.
- Free-form visual clues use precomputed jacket descriptions and embeddings. They are possible matches, not probability estimates: verify the candidate art yourself.
- Up to 6 candidates; shared SD/DX art is normally deduplicated. Tap a title/button or send `id <number>` for details.
- Maximum 200 characters, 8-second per-user cooldown, 2 concurrent searches. Respects the group search switch and anti-cheating during guessing games/maidle. Quoted examples in ordinary chat do not trigger this command.
- No separate semantic-search fee is introduced. Subsequent `id` details retain normal search/image billing. On embedding failure only locally supported matches are returned; admins must first build the jacket index.
:::

::: warning Image lookup and download limits
Image lookup accepts PNG / JPEG / WebP up to 12 MiB, with an 8-second per-user cooldown. Uncertain results return candidates. A confident result generates song details using search billing: default **1 BREAK feature fee + 1 BREAK image fee**. Daily-first-query, FREEDOM and other exemptions follow the Bot settlement; it is not unconditionally free.

Both commands obey the group search switch and are blocked during guessing games. The download handler currently has no separate charge. Recognition is for reference only.
:::

::: tip Image-lookup model configuration (plugin admins only)
`查图模型配置` (alias `查图LLM配置`) hot-swaps the vision model used for image lookup, stored in the BREAK config store and effective immediately:
`查图模型配置` view · `开` / `关` · `URL <Base URL>` · `模型 <model>` · `key <Key>` · `设置 <URL> <model>` · `清空`.
Fields not set separately fall back to the "roast model config"; after `关` only local jacket matching runs. Timeouts and limits: `BREAK配置 image_search_llm_timeout` (default 90 s, range 10–300), `image_search_llm_max_tokens` (default 8192). For 30 minutes after the model rejects image input, only local matching runs.
:::

::: tip Song-search quick line
The `查歌` intro image is followed by a **quick line** listing artist / charter / category /
version / chart type / BPM / level / constant / fitted constant, with difficulty-coloured
blocks for per-difficulty rows. On official QQ every value is a **tappable link** that fills
the matching lookup command (`曲师查歌`, `版本查歌`, `等级查歌`, …) into the input box, plus a
「🎵 试听」 button. OneBot and compatibility mode fall back to plain text; use `试听 <song ID>`
to audition.
:::

### 2.3 Aliases

| Command | Description |
|------|------|
| `<song>有什么别名` | View aliases of a song |
| `id<song ID>有什么别名` | View aliases by ID |
| `添加别名 <ID> <alias>` | Submit an alias for a song |
| `添加本地别名 <ID> <alias>` | Add a local alias that only applies to this Bot |
| `同意别名 <Tag>` | Vote on an alias application |
| `当前投票` | View ongoing alias votes |

### 2.4 Score Queries

| Command | Description |
|------|------|
| `b50` | B50 score chart |
| `ab50` | All best 50 |
| `刷新b50` | Force-refresh the score cache |
| `同步b50` | Explicitly sync Diving Fish / Lxns scores into AWMC NET (requires confirmation) |
| `合作b50 @friend` / `合作b50 <friend's QQ number>` | Duo B50 comparison. In some groups QQ does not tell the Bot whom you mentioned; use the QQ number there |
| `合作ab50 @friend` / `合作ab50 <friend's QQ number>` / `合作a50` | Duo all-best-50 comparison, same syntax as `合作b50` |
| `我有多菜` | Rating comparison chart |
| `我在群里有多菜` | In-group Rating comparison |
| `minfo <song ID/title/alias> [@user]` | Personal per-song scores for yourself or the selected user |
| `ginfo [绿/黄/红/紫/白]<song ID/title/alias>` | Global chart sample statistics, not group statistics; defaults to purple MASTER |
| `分数线 <绿/黄/红/紫/白><song ID> <target achievement>` | E.g. `分数线 紫799 100`; numeric target strictly between 0 and 101, without `%`. Use `分数线 帮助` for help |
| `友人对战` | Random in-group friend battle (add a number to tighten the Rating gap, e.g. `友人对战 300`) |
| `友人对战排行` | In-group friend battle records ranking (aliases `友人排行` / `友人对战排名`) |
| `b50鸟加率` / `B50鸟加率` / `b50鳥加率` / `b50鸟+率` | B50 "bird plus" (SSS+) rate stats (text list) |
| `b50鸟率` (retired) | Replies with a retirement notice; use `底力分析` for category strengths/weaknesses and `b50鸟加率` for SSS+ achievement |

#### Group Single-Song Ranking

| Command | Description |
|------|------|
| `<song>排名` | Group ranking for this song |
| `我的<song>排名` | Your in-group ranking for this song |
| `<song>排名 <N>` | Top N |

Difficulty can be prefixed, e.g. `白潘排名`, `我的白潘排名`. Casual chat like "XX排名" in a group stays quiet when the song is not recognised; the Bot only prompts if you `@` it or start with `/`.

#### Global Ranking {#global-rank}

| Command | Description |
|------|------|
| `全服排行 [page]` / `我的全服排行` | Server-wide Rating leaderboard across all bound players / jump to your own page |
| `<diff><song>全服排行 [page]` / `我的<diff><song>全服排行` | Server-wide single-song ranking (bound players with full scores synced within the last 7 days) |
| `全服榜隐身` / `全服榜显示` | Hide from or rejoin the global leaderboard (does not affect group rankings) |

### 2.5 Constant / Completion / Progress

| Command | Description |
|------|------|
| `<level>定数表` | Level constant table, e.g. `13+定数表` |
| `<level>完成表` | Level completion table, e.g. `13+ap完成表` |
| `<constant>完成表` | Single-constant completion table, e.g. `14.2完成表`, `14.2ap完成表`, `14.2fc完成表` |
| `<genre>[level]完成表 [page]` | Genre completion table, e.g. `术曲完成表`, `东方13+完成表`, `舞萌完成表 2` |
| `<plate>完成表` | Plate completion table, e.g. `晓极完成表` |
| `<plate>进度` | Plate progress, e.g. `晓极进度` |
| `<level><achievement>进度` | Level progress, e.g. `13+sss进度` |
| `<level><plate>进度` | Level plate progress, e.g. `13将进度`, `14+极进度` |
| `段位表 [rank]` | Wooden dojo board rank course image; **switches automatically to 2027 CiRCLE (22 ranks) at 2026-12-16 00:00 Beijing time**. `段位表` alone lists all 22 ranks with buttons; single-rank images include neighbour-rank and `我的段位` buttons; supports @user |
| `<rank>段位表` | Reverse form, e.g. `真二段段位表` |
| `随机段位 [tier] [#number]` | Random rank course: 4 charts drawn from the tier's constant range, e.g. `随机段位 紫上级`; supports @user ([details](/en/guide/bot/commands#random-rank-course)) |
| `我要上<score>分` | Target-score pushing (legacy list; for the multi-route version see "Score-Push Recommendations" under 2.12) |
| `我要在<level>上<score>分` | Level-specific score-push recommendations |
| `<level>分数列表` | Score list for that level |
| `新歌列表` | Current-version song list, filtered by difficulty / level / chart type / play state; supports @user (aliases `新曲列表` / `B15列表`) |
| `新曲统计` | New-song completion, average RA and pushable songs (aliases `新歌完成度` / `B15统计` / `b15统计`) |

Achievement marks support: `ap` `fc` `fcp` `fs` `fsp` `fdx` `ss` `sss`, etc. (**`sync` is not supported**).

::: tip Examples (new songs)
`新歌列表 紫 13+`, `新歌列表 DX 未游玩`, `新歌列表 13.5`. The feature follows the
"current version" (B15) definition, which differs from historical-version filters such as
`镜代b50`.
:::

::: tip Rank course samples
The rank course image shows LIFE rules, course level/constant, personal best
achievement, anonymous sample count, average, median, P25-P75 distribution, and
SSS rate. Samples come from scores recently synced on the server that have not
opted out of data sharing; low-sample, cold-start, or aggregation-failure cases
fall back to bundled samples. The footer marks the data source, and passing or
failing the rank is still determined by the arcade result.
:::

### 2.6 Song Guessing

::: info Group games in private chat
To play group games such as song guessing or chart guessing, follow the bot
prompt to join [Group 2 · 993795066](https://qm.qq.com/q/PF5t1VXPi0) (games)
before starting. Group 1 also allows mini-games; Group 4 does not.
:::

| Command | Description |
|------|------|
| `结束人机验证挑战` / `重置人机验证挑战` / `结束人机挑战` / `重置人机挑战` | End the group's captcha challenge |
| `人机验证挑战 [普通/困难/魔鬼]` / `人机挑战` / `验证码挑战` | Multiplayer visual counting quiz; default hard, arithmetic fallback if the image generator is unavailable; shares the guessing-game admission gate |
| `猜歌` | Text guessing |
| `猜曲绘` / `猜曲绘1`～`猜曲绘4` | Jacket guessing; specify difficulty 1-4 |
| `猜曲子` | Audio guessing |
| `猜铺面` / `猜谱面` | Chart-video guessing (muted early phase, ending BGM; correct-answer chime and countdown) |
| `猜Rating` | Random difficulty 1-4; guess the total Rating of an anonymous B50 within 60 seconds |
| `猜Rating1`～`猜Rating5` | Specify difficulty; higher levels show fewer cards and fewer clues |
| `猜Rating3 90` | Difficulty 3 with a 90-second answer window (30-300 seconds supported) |
| `重置猜rating` | Force-end the current Guess Rating round |
| `找内鬼` / `找假卡` | Find the card from another member that does not belong to the selected owner’s B50 |
| `重置找内鬼` | Force-end the current B50 Impostor round |
| `舞萌极限二选一` / `极限二选一` / `二选一` | Join the five-round left/right song comparison; answer each round with `左` or `右` |
| `加入` / `参赛` | Join the current Extreme Two-Choice round |
| `重置二选一` | Force-end the current Extreme Two-Choice round |
| `你想我猜` / `20问猜曲` | Milk thinks of a song; members ask "yes/no" questions to narrow it down and guess the title; fewer questions score higher, with combo and multiplier cards stacking |
| `重置你想我猜` / `重置20问` | Force-end the current "You Guess" round |
| `maidle` / `舞萌dle` | maimai Dle: the whole group guesses one song together; every guess returns a 7-column comparison board. `maidle 困难` (hard) gives no first-character / jacket hints |
| `猜 <title/alias/#ID>` / `dle <title>` | Submit a guess during maidle (10 guesses shared by the group) |
| `重置maidle` / `结束maidle` | End the current maidle and reveal the answer; `maidle帮助` shows the rules |
| `猜群友` | The question shows three members plus one chart; guess who has the highest achievement on it. Each player may bet once, answers stay silent for 15 seconds, then all are revealed at once |
| `重置猜群友` | Force-end the current Guess-the-Member round |
| `重置猜歌` | Force-end the current text-guess round (in group) |
| `重置猜别名` | Force-end the current guess-the-alias round and reveal; alias `重置猜别称`. **The whole guess-the-alias mode has been retired since 2026-10-02**, so it no longer responds in groups |
| `查看已有信息` / `查看提问列表` / `20问进度` / `提问列表` | View the Q&A records of the current "You Guess" round |
| `舞萌开字母` / `开字母` | Multi-song letter board (default 8 titles); send letters or aliases during the round, or use `开歌`; timed settlement after full clear |
| `开字母排行` / `开字母积分榜` | Group letter settlement score board (image) |
| `开字母贡献榜` | Group letter contribution board (image) |
| `开字母时间榜` | Group best clear-time board (image, with avatars) |
| `开字母文字模式` / `文字模式` | Use a plain-text board for the current or next Letter Board round |
| `开字母图片模式` / `图片模式` | Use an image board for the current or next Letter Board round |
| `开字母自动模式` / `自动模式` | Restore automatic Letter Board mode selection by member count and load |
| `查加倍卡` | View your multiplier cards |
| `猜歌积分排行` | This group's overall points leaderboard |
| `本群猜歌排行` | View this group's guess participation and points ranking |
| `猜歌积分日榜` / `猜歌积分周榜` / `猜歌积分月榜` / `猜歌积分年榜` / `猜歌积分赛季榜` | This group's per-period leaderboards |
| `猜歌历史日榜` / `猜歌历史周榜` / `猜歌历史月榜` / `猜歌历史年榜` / `猜歌历史赛季榜` | This group's historical period boards |
| `全服猜歌排行` / `全服猜歌总榜` | Server-wide overall points board (text) |
| `全服猜歌日榜` / `全服猜歌周榜` / `全服猜歌月榜` / `全服猜歌年榜` / `全服猜歌赛季榜` | Server-wide per-period boards (text) |
| `我的猜歌` / `猜歌数据` / `猜歌统计` | Personal guess-stats chart: mode mix, 30-day trend, points/count share donuts, mode cards, and recent details; `我的猜歌 @user` for others |

::: tip BREAK earnings
Daily BREAK cap from mini-games: **50** / day globally; per game, 猜歌/猜曲绘/猜曲子/
猜铺面/你想我猜 are capped at 20 each, 开字母/猜Rating/找内鬼 at 15 each, maidle at 20,
极限二选一 at 10, and 猜群友 at 50. Once a game's cap is reached that game stops awarding, and
once the global cap is reached all games stop awarding; reset at midnight.
During an active double-BREAK card, earnings are doubled and these caps are
waived. Send `小游戏上限` for current caps and your progress.
:::

::: tip My guess stats
- Modes: 猜歌 / 猜曲绘 / 猜曲子 / 猜铺面 / 开字母 / 猜 Rating / 找内鬼 / 二选一 / 你想我猜 / 猜群友
- The chart includes a 30-day trend, adaptive mode cards, points/count share donuts, and recent details; updates live after settlement
- `@user` views that member's group stats, e.g. `我的猜歌 @张三`; without an at, shows yourself
- In-group `我的AWMC` returns only account status and stats; use `我的猜歌` for guess stats
:::

::: tip Letter Board
Requires a group admin to send `开启mai猜歌`; mutually exclusive with text /
jacket / audio / chart guessing in the same group.

- During a round, send a single letter (e.g. `m`) to open it, or send a title/alias to guess it; also `开字母 m`, `开歌 xxx`
- Completing a title by filling letters credits the completer (✅ 字母补齐)
- **No points/BREAK in-round**; after full clear, settle by **speed stars + personal contribution**
- Elapsed shown in milliseconds as `xx.xxx秒`
- **Stars (adaptive)**: default ≤30 / 45 / 60 / 90 / 180 seconds for 5-1 stars; after the group clears faster, the 5-star cap tightens by historical P35 (min 15 seconds, max still 30), other stars scale at 1 : 1.5 : 2 : 3 : 6 relative to 5-star; slower rounds earn 0 stars from the minimum pool. The settlement text shows the active thresholds
- **Contribution weights**: valid letter open ×1, title completion ×3, `开歌` solve ×4; no contribution, no reward; pool split by weight
- **Limited ×3**: during a one-week event, settlement score and BREAK are tripled; text/boards mark "限时×3"; auto-reverts to 1x after the event
- Settlement order: ① guessed/completed text + speed stars + pool ② round board contribution split ③ full-clear board; boards can also be queried via `开字母排行` / `开字母贡献榜` / `开字母时间榜`
- **Crowded text mode**: when contributor count or short-window burst hits the threshold, in-round boards fall back to plain text; clear settlement still forces images
- A separate **2.5s/user** cooldown off-peak (independent of the global guess rate limit below); skipped in text mode
- `不玩了` / `结束开字母` ends and reveals remaining titles, **without** speed/contribution rewards
:::

::: warning Answer rate limit
The same user can submit only one answer globally every **2.5 seconds**
(猜歌 / 曲绘 / 曲子 / 铺面 / 猜 Rating / 找内鬼 / 猜群友); follow the Bot's prompts for the
current interval. Over limit:

`嘿嘿，你的答案被我吃掉啦！(x.x秒后才能发送新的答案）`
:::

::: tip Guess Rating
Requires a group admin to send `开启mai猜歌`; mutually exclusive with other
guessing modes and Letter Board in the same group.

- Randomly selects a group member → hides their B50 identity and scores by difficulty → guess the Rating with a number within 60 seconds → answers can be changed → closest wins
- `猜Rating` picks a random difficulty (1-4); `猜Rating1`～`猜Rating5` pick one explicitly; append a 30-300 second timer, e.g. `猜Rating3 90`
- The selected B50 owner cannot submit a valid answer, enter the ranking, or receive rewards
- Settlement: countdown ends → reveal true Rating + nickname → distribute points / BREAK → show the full B50 image

**Difficulty conditions and top-three rewards**:

| Difficulty | Shown / hidden | 🥇 | 🥈 | 🥉 |
|------|-----------|----|----|----|
| 1 | 20 cards; score rank and FC/FS kept | 15 pts + 2 BREAK | 5 pts + 1 BREAK | 3 pts |
| 2 | 16 cards; FC/FS hidden | 18 pts + 2 BREAK | 6 pts + 1 BREAK | 4 pts |
| 3 | 12 cards; score rank hidden too | 21 pts + 2 BREAK | 7 pts + 1 BREAK | 5 pts |
| 4 | 8 cards; minimal identifying info | 24 pts + 2 BREAK | 8 pts + 1 BREAK | 6 pts |
| 5 | 8 cards; jackets hidden | 30 pts + 2 BREAK | 10 pts + 1 BREAK | 7 pts |

Other valid participants get 1 point. BREAK rewards are difficulty-independent:
champion / runner-up get 2 / 1 BREAK, third place only points; BREAK is only
awarded when at least 3 valid participants (excluding the owner) join and the
champion's error is ≤ 200.
:::

::: tip B50 Impostor
Requires a group admin to send `开启mai猜歌`; mutually exclusive with other
guessing modes and Letter Board in the same group.

- Mixes four cards from the selected owner’s B50 with one from another member; the impostor song is absent from the owner’s B50. RA values are not tampered with
- Send `1`～`5` within 45 seconds; answers can be changed; speed ranking uses the final-answer submission time
- Neither the selected B50 owner nor the impostor card’s original owner can submit a valid answer or receive rewards
- First correct: 10 points + 2 BREAK; second: 6 points + 1 BREAK; third and later correct players: 3 points
- BREAK is awarded only with at least three valid submissions, excluding both owners; points are still awarded below that threshold
- Settlement highlights the impostor card and reveals both owners
:::

::: tip Extreme Two-Choice
Requires a group admin to send `开启mai猜歌`; send `极限二选一` to start, then
`加入` or `参赛` to register.

- Five rounds compare a random metric of two songs; participants answer with `左` or `右`
- Points accumulate per round by correctness; settlement and reveal image at the end
- The reveal image marks chart types next to constants: 绿 Basic, 黄 Advanced, 红 Expert, 紫 Master, 白 Re:MASTER
- `重置二选一` can force-end the current round (admin or initiator)
:::

::: tip You Guess (20 Questions)
Requires a group admin to send `开启mai猜歌`; mutually exclusive with other
guessing modes and Letter Board in the same group.

- Send `你想我猜` / `20问猜曲` to start; Milk thinks of a maimai song
- Members send "yes/no"-style questions directly (e.g. "is it a purple chart", "is the constant over 14"), understood by an LLM; comparison words, ranges, and category/charter/version conditions are also supported
- You can guess the title at any time; `查看已有信息` / `20问进度` shows the round Q&A; `重置你想我猜` force-ends
- A wrong guess does not end the round; timeout reveals the answer; fewer questions score higher, and points stack with combo and multiplier cards
:::

::: tip Guess the Member (猜群友)
Requires a group admin to send `开启mai猜歌`; mutually exclusive with the other guessing
modes in the same group.

- Send `猜群友` to start: the question shows **three members** plus a chart, and asks whose
  achievement on that chart is the highest
- **One bet per player**: answers stay silent during the round (a repeat only earns a short
  notice); after 15 seconds all bets are revealed at once
- Settlement groups the bets by option, marks the correct option ✅, and credits each winner
  individually (the earliest correct bet counts as a ×2 first answer, with the same combo
  rules as the other modes); each correct bet pays a flat +1 BREAK
  (`groupmate_break_per_win` is configurable; point multipliers and bonus cards do **not**
  inflate BREAK)
- Visitors without qbind can play and appear on the board, but receive no BREAK
- Questions avoid the group's recently used charts and only use Expert or above;
  `重置猜群友` force-ends the round
:::

::: tip maimai Dle (maidle)
A group admin must first send `开启mai猜歌`; mutually exclusive with the other guessing games
and 开字母 **in the same group**. It plays like Wordle:

- Send `maidle` to start; the answer is drawn from the full song list (no 宴会場). Sending
  `maidle` again during a round re-sends the board
- Guess with `猜 <title>` (or `猜 <alias>` / `猜 #ID`). Each guess compares **7 columns**:
  version / genre / BPM / artist / Master constant / chart type / charter
  - 🟩 green = match; 🟨 yellow = close (adjacent version, BPM ±10, constant ±0.5, shared artist / charter)
  - ▲ / ▼ = the answer is newer / higher, or older / lower, than your guess
- **10 guesses for the whole group**, at least 6 seconds between two guesses from the same
  player; unknown titles, ambiguous aliases and repeated songs don't use a guess
- Normal mode: after 6 misses the first character of the title is revealed, and a blurred
  jacket appears for the very last guess; `maidle 困难` has no hints
- Earlier hits score more: 12 points on guess 1 down to 2 points on guess 10, +3 per tier in
  hard mode; the solver also earns the regular correct-guess BREAK
- When someone solves it, every other player who made a valid guess gets an **assist reward**
  of 2 points + 1 BREAK; nothing is paid if nobody solves it
- About 4 minutes without a guess ends the round and reveals the answer; `重置maidle` ends it early
:::

### 2.7 Play Count (PC)

| Command | Description |
|------|------|
| `更新pc数` | Bind the cabinet QR and sync PC; completion message lists available commands |
| `我的pc数` | Personal PC stats (total + top 15 songs) |
| `pc数 <song>` | PC for a specific song |
| `pc50` | Top 50 charts by play count from every chart already synced on the cabinet, not just Rating B50; B35/B15 are layout sections only |
| `<category>pc50` | Category PC top 50: `术曲pc50` (also accepts `术力口pc50`) / `东方pc50` / `舞萌pc50` / `其他pc50` / `中二pc50` / `流行pc50` / `宴谱pc50` |
| `<level>pc50` | Filter by current chart level, e.g. `13pc50` / `14+pc50`; supports @user |
| `pc等级 [level]` | PC ranking for one current level (1–15, optional `+`, must exist in the song library); without an argument it shows usage and shortcut buttons (aliases `等级pc` / `PC等级` / `等级PC` / `pc数等级`) |

::: info
After the 2026-10-01 consolidation, `pca50` (B50 sorted by PC), `游玩排行50`, and the server-wide `pc排行` have all been removed: every chart is ranked by play count through `pc50`, always 50 charts. High-play songs like `sølips` or `Believe the Rainbow` appear in `pc50` even if they are not in your B50.
:::

### 2.8 Data Source & Lxns Score Checker

| Command | Description |
|------|------|
| `数据源` | View the current data source (new users default to AWMCNET) |
| `数据源 AWMCNET` / `数据源 水鱼` / `数据源 落雪` | Switch personal data source |
| `成绩趋势 [days]` | View the AWMC NET server-side Rating trend (aliases `rating趋势` / `mai趋势` / `awmc趋势`) |
| `lxbind` | Bind Lxns score checker (OAuth) |
| `lxunbind` | Unbind Lxns score checker |
| `lxb50` | Query B50 using the Lxns data source |

::: info
AWMC NET is the default score database; sending one `SGWCMAID` is enough to
query scores, no Diving Fish / Lxns binding required. B50 commands route to
AWMCNET / Diving Fish / Lxns by user preference; features Lxns does not support
(e.g. fitting, gold content) fall back to Diving Fish. Switching to `数据源 落雪`
requires an existing `lxbind` or a configured Lxns developer token, otherwise it is refused.
:::

### 2.9 Chart Impressions

| Command | Description |
|------|------|
| `谱面印象 <song>` | View chart impressions |
| `写谱面印象 <song> ` | Submit a chart impression |
| `谱面排行` / `谱面热度` | Chart impression popularity ranking |

::: tip
Using `查歌` (by ID or alias) additionally includes player chart impressions
and chart preview links (merged forward); chart tags and constant changes are now
part of the chart analysis image.
:::

### 2.10 AWMC BREAK

| Command | Description |
|------|------|
| `AWMC签到` | Check in for BREAK; available again 24 h after the last successful check-in |
| `我的AWMC` | View account status and usage stats (including invoice returnCode stats) |
| `AWMC帮助` | View the BREAK system help |
| `转账 @user amount` / `转账BREAK …` | Transfer BREAK to another user (supports `@`, QQ number, group nickname, or forum nickname) |
| `BREAK抽奖 [1-1000]` | Default 2 BREAK per draw; 1-1000 draws at once |

::: tip BREAK guide

Suggestions go to the [AWMC forum](https://bbs.wmc.pub/forums/awmc.19/); after
AI integration, the bot modifies itself and updates automatically.

1. Check-in earns BREAK (available again **24 h after the last successful check-in**); consecutive check-ins earn more.
2. "Roast" is billed by actual Token usage (base price min 3, max 30 BREAK; ×2 during LLM peak hours), with 14 BREAK reserved before the call; success refunds/settles the difference, failure refunds everything.
3. BREAK lottery supports up to 1000 draws.
4. A normal correct song guess gives 1 BREAK by default; Guess Rating / B50 Impostor settle by round rank and difficulty.
5. "Today's maimai" adds BREAK based on luck value.
6. Chatting with the group owner may earn some BREAK.

:::

> The daily first score query (cache hits included) is free; each query after that
> costs 1 BREAK, and cache hits are billed the same (except FREEDOM, free windows,
> and super-admin exemptions). Normal correct song guesses give 1
> BREAK by default; Guess Rating / B50 Impostor settle by game rules. Score
> uploads are settled after success, with a daily first-success-free allowance.
> Tickets currently cost multiplier × 65 BREAK (130 / 195 / 325) on success; a submitted request that fails has a
> 258 BREAK penalty. See [ticket charges and penalties](#_1-5-break-tickets) for stock-board adjustments, unused-ticket blocks, and exceptions.

### 2.11 Class Schedule

The class schedule supports importing a course JSON, viewing personal or group
schedules, and exporting the current schedule. An official QQ group must first have a group admin send `群绑定QQ <group number>` before group schedules work (OneBot group numbers satisfy this automatically).

| Command | Description |
|------|------|
| `课表帮助` | View class schedule help (aliases `classtable帮助` / `ct帮助` / `课表菜单`) |
| `导入课表` | Upload a class schedule JSON file and import it (aliases `ct导入` / `导入我的课表`) |
| `今天课表` / `明天课表` / `后天课表` / `昨天课表` | View the schedule for that date |
| `本周课表` | View this week's personal schedule (aliases `本周课程` / `ct周`) |
| `群课表` / `明天群课表` | View the group members' combined schedule or tomorrow's group schedule |
| `我的课表` | View schedule status (aliases `ct状态` / `课表状态`) |
| `查课表` | Query schedule by date or keyword (alias `ct查`) |
| `删除我的课表` | Delete the imported personal schedule (aliases `ct删除` / `课表删除`) |
| `导出我的课表` | Export the personal schedule (aliases `课表导出` / `ct导出`) |
| `<YYYY-MM-DD>课表` | Query a specific date's schedule, e.g. `2026-09-08课表` |

### 2.12 Advanced Features

Advanced query-bot commands and variants; daily users can skip this section.

#### Score Chart Variants

| Command | Description |
|------|------|
| `紫b50` / `白b50` / `Master b50` etc. | Filter B50 by chart difficulty (紫=Master, 白=Re:MASTER) |
| `三星b50` / `四星b50` | Filter B50 by DX stars (3-star / 4-star results) |
| `3b50` / `4b50` / `13+b50` | Filter B50 by level/constant; numeric levels and star-count filters are different conditions |
| `紫13+b50` / `14.0b50` / `13-14b50` | Combine chart difficulty with level/constant; English difficulty names like `Basic`, `Master`, `Re:MASTER` are also supported |
| `<filter>ab50` (e.g. `13+ab50`) | Same as `<filter>b50` but without B35/B15 grouping; directly takes the top 50 by Rating from filtered results |
| `紫ab50` etc. | Filter ab50 by difficulty |
| `镜代b50` etc. | Filter B50 by version era |
| `l镜代b50` / `l爽代b35` etc. | Recalculate B50/B35 with past-version constants |
| `dx2026b35` | Colorful-era B35 |
| `dx2025b50` | Recalculate 2025-version B35/B15 using the 2026-06-09 local snapshot and PRiSM constants |
| `2027b50` / `DX2027b50` / `预览2027` | **DX2027 B50 preview**: recalculate your current scores with the China 2027 constants and CiRCLE Rating rules (B15 = PRiSM PLUS + CiRCLE, +1 per AP / AP+ inside B50; see below), rendered in the CiRCLE theme with Rating diff and largest constant changes; supports `@user` and tracker usernames; billed like `b50` |
| `fcb50` / `fcallb50` | FC-oriented B50 |
| `apb50` / `apallb50` | AP-oriented B50 |
| `拟合b50` / `拟合b50全部` | Sort by fitted constants |
| `寸b50` / `寸ab50` | Edge-cut (rating-line) scores |
| `锁血b50` / `锁血ab50` | Minimum-threshold (rating floor) scores |
| `越级b50` / `越级ab50` | Skill-jump scores |
| `理想b50` / `理想ab50` | Ideal B50 after one rating tier up |
| `含金量` / `含水量` | Gold content / dilution analysis |
| `锐评风格 查看` | View the saved B50 roast style |
| `锐评风格 设置 <description>` | Save a custom B50 roast tone |
| `锐评风格 重置` | Clear the custom roast style |

#### DX2027 (CiRCLE) Rating changes {#dx2027-rating}

When the CN server updates to DX2027 (matching JP CiRCLE) on 2026-12-16, Rating calculation changes in two ways (based on JP CiRCLE rules; subject to live CN behavior):

- **B15 spans two versions**: B15 = current version + previous version, i.e. **PRiSM PLUS + CiRCLE**; PRiSM and earlier charts move to B35. The slot counts remain 15 + 35.
- **AP bonus**: charts already inside B50 that achieve **AP or AP+** each gain **+1** Rating. B50 is selected first by single-chart Rating and the bonus is added afterward — it does not push a chart into B50. AP and AP+ both give +1; FC / FDX give no bonus. Full 50 AP = +50.
- The per-chart formula itself is unchanged: `floor(constant × min(achievement, 100.5%) × rank factor)`.

`2027b50` already computes with these rules; regular `b50` totals may omit the AP bonus until external score trackers adopt the new formula.

#### Constants and chart feel {#chart-constants}

| Command | Aliases | Example | Description |
|---------|---------|---------|-------------|
| `切版变更` | `切版b50变更` `新版本b50变更` `原引继50` `引继50` `切版b50` | `切版变更` / `切版变更@someone` | Computes your B50 from your current scores under both the 2026 and 2027 rules, lists dropped, entered and re-rated charts, and splits the Rating change into constants, new-song pool and AP bonus. Ends with a few new-pool charts that are easy gains |
| `定数变化` | `定数变更` `定数对比` | `定数变化` / `定数变化 双代-镜代` / `定数变化 14+ p2` | Compares constants between two versions. Defaults to China 2026 → 2027 |
| `定数历史` | `历史定数` `历代定数` | `定数历史 潘` | One song's constants across versions |
| `诈称榜` / `水谱榜` | `诈称谱面榜` / `水谱面榜` `水曲榜` | `诈称榜 14+` / `水谱榜 紫13-14 p2` | Sorted by fitted constant minus official constant. Without a filter it covers MASTER and Re:MASTER charts at 13.0 and above; a chart needs at least 500 players |
| `诈称b50` / `水谱b50` | `诈称50` / `水谱50` | `水谱b50` / `水谱b50@someone` | Only charts that differ by 0.15 or more, top 50 by single-chart Rating, with no B35 / B15 split |
| `分段达成率` | `分段达成` `同段达成率` `分段成绩` | `分段达成率 紫潘` | Median score and SSS / SSS+ rate for each 200-Rating band, with your band highlighted. Defaults to MASTER |

- China 2026 constants are a snapshot from the day before the switch; 2027 constants come from the China 2027 game data. Japanese versions come from the community dataset dxdata, which is incomplete for early versions.
- Band data comes from the Diving-Fish score archive; new or rarely played charts may have none.

#### Analysis / Score Push / Battle

| Main command | Aliases | Example | Description |
|------|------|----------|------|
| `弱项处方` | `弱项处方单` `底力处方` `练习推荐` | `弱项处方` / `弱项处方 13+` / `弱项处方 进阶` / `弱项处方@user` | Finds weak spots from your actual scores and builds a training panel of up to 8 practice cards; the practice range defaults to Rating brackets, and you can choose your own with `13+` or `13.2-13.8` or shift one tier with `保守` / `进阶`; weakness evidence is anchored to your own B50 constants, and up to 4 untried charts matching the tags are added from the song library |
| `b50风险` | `B50风险` `b50风险预警` `风险预警` | `b50风险` / `b50风险@user` | B50 risk warning image |
| `对战战绩` | `headtohead` `h2h` `对决战绩` | `对战战绩@friend` | Head-to-Head comparison chart |
| `目标rating` | `rating沙盘` `目标分` `推分沙盘` | `目标rating 16000` / `目标rating 15500@user` | Rating sandbox text plan |
| `底力分析` | — | `底力分析` / `底力分析@user` | One "score panorama" image: compares your achievement per chart tag against charts of the same constant band, colouring strengths / weaknesses relative to your overall level; tags with too few samples are marked as insufficient evidence. For reference only |
| `个人差指数` | `个人差` `个人差分析` `水平分析` `定数评估` `能打几级` | `个人差指数` / `个人差@user` / `个人差 14.3` | Estimates your baseline constant calibrated by fitted constants, SSS+/SSS/SS/S frontiers, `balanced ↔ specialist` personal-variance index, and outlier charts; passing a constant returns a quick single-point evaluation |
| `锐评一下` | `分析b50` `B50分析` | `锐评一下` | LLM roast of your B50; charged by actual tokens, 14 BREAK reserved before the call, success refunds/settles the difference, failure refunds in full |

#### Floor

| Command | Description |
|------|------|
| `地板` | Overall B35/B15 floor |
| `地板 14+` | Floor for 14+ charts in B50 |
| `地板 紫13` / `地板 master` | Filter by difficulty level + constant |
| `b50地板` / `rating地板` | Aliases for the above |
| `地板 @user` | Someone else's floor |

#### Chinese Shorthand Progress

| Example | Equivalent | Completion condition |
|------|----------|--------|
| `13将` / `13将进度` | `13 sss进度` | Achievement ≥100% |
| `14+极` | `14+ fc进度` | FC and above |
| `13神` | `13 ap进度` | AP and above |
| `13舞舞` | `13 fdx进度` | FDX and above |
| `13者` | `13 bbb进度` | Achievement ≥80% |

Also supports `13将 未完成`, `13将 2` pagination, and `13将 @user` for others.

#### Data Storage & Reports

::: warning
**Enable data storage** first.
:::

| Command | Description |
|------|------|
| `开启存储数据` / `开启数据存储` | Enable automatic storage and attempt an immediate full sync |
| `立即存储数据` | Manually save a snapshot |
| `关闭存储数据` | Disable auto storage |
| `存储历史` | View historical archive IDs |
| `查看存档 <ID>` | View a snapshot's details |
| `日报` / `周报` / `月报` | 1/7/30-day score report images |
| `年报` | One-year score report |
| `对比存档 <old ID> <new ID>` | Compare two snapshots |
| `首鸟时间表` / `首鸟` / `首鸟加` | Timeline of your first SSS and SSS+ per level (12–15+) built from daily snapshots |
| `版本总结` / `舞萌总结` / `DX2026总结` | Version-summary poster (2 BREAK + image fee); preference flags such as `版本总结 主题 圆环` or `版本总结 目标 16000` are free |
| `牌子统计` | Fetch all tracker scores live and render one long image of each version's nameplate requirements and your progress, with song jackets marked unplayed / played / SSS; falls back to text if rendering fails. Requires existing tracker scores and a usable binding / Token (**fetched live; data storage need not be enabled**) |

#### Score-Push Recommendations (multi-route)

`今日吃分推荐` (aliases `吃分推荐` / `今日推分推荐`) is produced by the **multi-route** engine;
restrict the constant range with `吃分推荐 13+` / `13~13+` / `13.2-13.8` (`吃分换批` / `吃分重看`
reuse it; no argument clears it): it splits candidates into the **steady / challenge / explore**
routes, gives each one an **independent net gain** (they do not add up), and renders a chart
showing the current → target achievement and the reasoning.

| Command | Description |
|------|------|
| `今日吃分推荐` / `吃分推荐` / `吃分推荐升级` / `多路线吃分` | Generate multi-route score-push advice (data storage must be enabled; billed as `today_gain_recommend`) |
| `吃分换批` | Get another batch in the same session (seen charts never repeat; **no extra generation fee**) |
| `吃分反馈 <number> <不喜欢/卡住/跳过>` | Rate; affects later filtering |
| `吃分撤销 <number> <不喜欢/卡住/跳过>` | Undo the matching feedback in this session (other categories of the same chart are unaffected) |
| `吃分重看` | Explicitly restart the session (long-term feedback is kept) |
| `吃分练习` | Open the bottleneck-practice page, separate from direct pushing |
| `我要上<score>分` / `我要在<level>上<score>分` | Target-score pushing (old standalone list, works in private chat; the Bot suggests switching to `今日吃分推荐`) |

::: tip Group assistance
Recommendations blend in **group assistance** (a baseline built from members who share data) by
default, which improves ranking for rarely-played charts; without sharing or with too few
samples it silently falls back to your personal baseline.
:::

#### Update Preview (official delivery)

Sorts the **already announced** songs / areas / titles / events in the official delivery pack whose
release dates fall within the next 7 days into one chart by day, with a countdown to the next update
below it.

| Command | Description |
|------|------|
| `更新预告` | Generate the update-preview chart; aliases `更新预览` / `下次更新` / `版本预告`. Default **10 BREAK**, charged **only when the chart is produced**; FREEDOM / limited-time free windows still waive it, and when no data can be fetched it reports unavailable without charging |
| `刷新更新预告` | **Admin**: force a re-fetch of the official delivery book (ignoring the once-per-day limit) |

- The delivery book is fetched automatically once a day at 06:10 and not re-fetched within 24 hours; if the official side has announced nothing there is no content, which does not mean there really is no update.
- Price key `update_preview_cost` (default `10`); `maimaidx_update_preview_enabled=0` disables the whole feature.
- Official QQ requires `qbind` first. The chart only reflects the official delivery files; actual release times follow the live servers.

#### Group Interaction Extras

| Command | Description |
|------|------|
| `群聊rating排行榜` | In-group Rating ranking |
| `群吃分榜` / `群寸止榜` / `群锁血榜` | In-group leaderboards |
| `我的群吃分榜 [days]` | Your in-group Rating-gain position and up to five members on each side; aliases `我的吃分榜` / `我的群内吃分榜`. Defaults to 7 days, clamped to 1–90 (e.g. `我的群吃分榜 30`). Requires a group score-query QQ mapping, the score feature enabled, and storage enabled with at least two snapshots in the period |
| `boss` / `Boss` / `BOSS` / `全服boss` / `全服Boss` / `全服BOSS` | Group-only, no-argument server-wide guessing Boss overview; available to regular users when enabled. Disabled by source default, not evidence of a live release |
| `开启mai猜歌` / `关闭mai猜歌` | **Group admin**: toggle guessing |
| `开启狼人杀` / `关闭狼人杀` | **Group admin**: the Werewolf mode's own toggle (independent of guessing; when never set, it follows the guessing switch state) |
| `开启phi` / `关闭phi` | **Group admin**: toggle Phigros lookup (see [Phigros](/en/guide/bot/phigros)) |
| `开启别名推送` / `关闭别名推送` | **Group admin**: alias push for this group |
| `排卡帮助` / `排卡教程` | View arcade queue-card feature usage |
| `排卡列表` | View configured arcade queue-card lists |
| `小游戏权限不再提醒 <revision>` | **Owner / group admin**: stop the official-QQ "mini-game permission" reminder with the revision from the latest reminder (alias `游戏权限不再提醒`) |

::: info Server-wide Boss availability
Both the Boss feature and automatic settlement are disabled by source default (`raid_enabled=0`, `raid_auto_settle=0`). When disabled, the Bot replies “全服 Boss 暂未开放”. The overview handler has no separate charge. Reward availability and settlement follow actual Bot announcements and prompts; automatic rewards must not be assumed enabled.
:::

| Command | Description |
|------|------|
| `boss结算 [period]` | **Plugin admin**: preview the kill status, participant count, total damage, prize pool, payable player count and per-player amount of the previous period (or a period such as `2026-W43`); the first preview freezes the roster |
| `boss结算 确认 [period]` | Credit each person on the frozen roster; after an interruption, resending the same period resumes without paying anyone twice |

::: tip Server-wide Boss settlement
The prize pool and per-player cap default to `raid_pool=6000` / `raid_personal_cap=600`, both `BREAK配置` hot keys. With `raid_auto_settle=1`, the previous period settles automatically every Monday at 00:10, idempotently alongside manual `boss结算 确认`.
:::

::: tip Mini-game permissions on the official QQ
To start mini-games (guessing, Guess the Member, Werewolf, …) in an official QQ group, the
owner must grant the bot the "proactive / receive message" permission. When it is missing the
bot posts an image reminder at round start; after checking the settings the owner can send
`小游戏权限不再提醒 <revision>` (or tap the "don't remind again" button) to silence it for that
revision. The reminder returns automatically when the permission state changes.
:::

#### Arcade Queue (排卡) {#arcade-queue}

A group admin first enables the queue in the [Group Console](/en/guide/bot/group-console) and
adds arcades with aliases under "Arcade queue". Members then send **arcade alias + suffix**;
for an arcade with alias `xjj`:

| Message | Description |
|------|------|
| `xjj几` / `xjjj` | Current head count, cabinet count, last report time and estimated wait |
| `xjj3` | Report the current head count as 3 |
| `xjj+1` / `xjj-1` | Add to / subtract from the current count |
| `predict xjj` | Forecast the near-term trend from recent reports (says so when samples are too few) |
| `weather xjj` | Weather at the arcade (needs latitude / longitude set in the console) |
| `subweather xjj` / `unsubweather xjj` | **Group admin**: subscribe / unsubscribe the daily weather digest; `subweather list` shows subscriptions |
| `排卡列表` | List all arcades in this group with current counts |

- Wait time assumes about 17 minutes per round per cabinet; for reference only.
- A count above 99, or a jump of more than 50 from the last report, is treated as a typo and ignored.
- With a Nearcade shop / game ID set in the console, reports sync to [Nearcade](https://nearcade.cn)
  and queries prefer Nearcade data.

#### Admin Rendering & Precache Status

| Command | Description |
|------|------|
| `猜歌预制状态` / `猜歌预制` / `预制状态` | **Admin**: inspect guess-audio/chart precache task status |
| `渲染状态` / `查询渲染` / `渲染任务` | **Admin**: inspect image and video rendering progress |
| `发加倍卡 @user [count] [hours]` | **Group admin**: defaults to 1 card / 24 hours; also accepts `发加倍卡 全体 [count] [hours]`. A correct answer consumes one card for ×2 points, distinct from shop double-BREAK cards. On official QQ, “all” covers recorded members only |
| `迁移数据` | **Admin**: migrate guess data |

#### Admin & Platform Configuration

The following commands need plugin admin or group admin permissions; regular
users don't need them.

| Command | Description |
|------|------|
| `设置入群欢迎词 <text>` / `开启入群欢迎` / `关闭入群欢迎` / `查看入群欢迎` | **Plugin admin**: manage welcome messages |
| `群绑定QQ <QQ number>` / `解绑群QQ` / `群绑定状态` | Manage official QQ group and historical QQ group mappings |
| `强制绑定QQ <QQ number>` | Admin-assisted user QQ binding |
| `设置QQ菜单` / `QQ菜单` | Push or query the official QQ menu |
| `设置QQ面板` / `QQ面板列表` / `QQ面板详情` / `删除QQ面板` | Manage official QQ command panels |
| `我的id` / `platformid` | Query the current platform user ID (available to regular users) |
| `锐评风格 设置 <description>` / `锐评风格 重置` | Save or clear personal roast style; view with `锐评风格 查看` |
| `更新maimai数据` / `更新别名库` | Update the song library or alias library |
| `更新定数表` / `更新完成表` | **Plugin admin**: rebuild constant / completion table resources |
| `发布公告` / `编辑公告` / `删除公告` | Manage bot announcements |
| `创建卡密` / `查询卡密` / `作废卡密` / `卡密列表` / `卡密统计` | Manage BREAK card codes |
| `锐评模型配置` | View or adjust LLM roast runtime config |
| `查图模型配置` / `查图LLM配置` | **Plugin admin**: view or adjust the vision model for image lookup (`开` / `关` / `URL` / `模型` / `key` / `设置` / `清空`; stored in the BREAK config store, hot-applied, unset fields fall back to the roast model config) |
| `自动更新状态` / `mai自动更新状态` | **Plugin admin**: view the pre-query auto-update mode / beta ratio / circuit breaker / no-QR quota; toggle with `BREAK配置 auto_refresh_mode off\|beta\|full` |
| `向量检索配置` | View or adjust the title vector-search (embedding) configuration: `开` / `关` / `URL <address>` / `模型 <name>` (aliases `曲名向量配置` / `embedding配置`) |
| `命令排行 [command]` | Server-wide command usage ranking for the last 7 days (Top 20); with a command name, that command's 7-day detail (image) |
| `关闭BREAK计费` / `开启BREAK计费` | Temporarily toggle BREAK billing |
| `群成员记录` | View official QQ group member mapping records |
| `后台身份` | View the identity recognized by the group management backend |
| `群管理` / `管理后台` / `群后台` | Get a one-time login link for the group management console (see [Group Console](/en/guide/bot/group-console)) |
| `设置全局签到加成 <percent> [start date] [end date]` | Set a global check-in bonus; `0` / `off` / `关闭` disables it immediately |
| `加成设置` / `加成管理` / `加成配置` | Manage check-in bonus rules: `添加` / `编辑` / toggle / `删除` (weekly / group / date / streak) |
| `维护模式 [开/关]` | Enable or disable global maintenance mode |
| `维护消息 <text>` | Set the maintenance notice shown to users |

#### Appendix: QQ Poke

The bot reacts to QQ pokes. If the bot is an admin, it may trigger a random
**mute** (up to 1 day). Poke with caution.

### 2.13 Werewolf (狼人杀)

A multiplayer werewolf game started in the group, with actions in both the group and private
chat. State lives in memory only (**a bot restart dissolves the round**); treat the live
`狼人杀帮助` text as authoritative.
An official QQ group must first have a group admin send `群绑定QQ <group number>` to bind the group number, otherwise round starts are intercepted with a guide; OneBot groups need no binding.

| Command | Description |
|------|------|
| `狼人杀` | Start a round and return the game ID |
| `狼人杀加入` / `狼人杀报名` | Join (private-chat `加入 <game ID>` works too) |
| `狼人杀开始` / `狼人杀开局` | **Initiator / admin**: start early once the player count is met |
| `狼人杀延长` / `延长报名` / `延长` | Extend the join window by 30 seconds (2 times globally) |
| `退出狼人杀` / `退出报名` | Leave during the join window (after the start you play the round out; alias `不玩了`) |
| `狼人杀状态` / `狼人杀战况` | View the phase, survivors and countdown |
| `狼人杀名单` / `狼人杀玩家` | View the round roster |
| `结束狼人杀` / `解散狼人杀` | **Initiator / admin**: force-end the round |
| `狼人杀帮助` / `狼人杀说明` | View the live rule text |
| `开启狼人杀` / `关闭狼人杀` | **Group admin**: this group's Werewolf switch (independent of guessing; groups that never set it follow the guessing switch first) |

**Private-chat actions**: `退出` (leave during sign-up, same as the in-group "退出狼人杀"),
`身份` (resend your role), `刀 <number>`, `查验 <number>`,
`救` / `毒 <number>` / `不用`, `守 <number>`, `开枪 <number>` / `不开枪`,
`投票 <number>` / `弃权`, `说 <text>`. With 9+ players there is also the sheriff role
(`上警` / `退水` / `投警 <number>` / `警徽流 <number>` / `撕警徽`; the threshold is adjustable via
`BREAK配置 werewolf_sheriff_min_players`, `0` = off).

::: tip Rules at a glance
- 4–16 players; roles are derived as "wolves ≈ ⌊players / 3⌋, one seer, one witch, the rest
  villagers", with guard / idiot / hunter added in larger rounds (the live broadcast is
  authoritative).
- The day has three parts: **rotating speeches** (a fixed slot each, only the current
  speaker may talk in the group; `结束发言` hands over early) → **open chat** → **voting
  window** (group muted, votes by private message; you may vote any time from day start).
- The night defaults to two parts: 🛡️guard / 🐺wolves / 🔮seer act in the same window, then
  🧪the witch uses her potions.
- Every phase starts with a 5-second grace window; speaking in the group when it is not your
  turn (or after death) is **recalled and charged BREAK** (10 alive / 100 dead, configurable).
- Rewards split a pool that scales with the player count (100 at 4 players, capped at 600);
  a wolf win multiplies by 1.2, plus survival and MVP bonuses; the switch and parameters are
  hot-configurable by an admin.
:::

### 2.14 Voting (投票)

A group admin can open a poll in the group; a super admin views the results on the console's "投票结果" page
(bar / pie charts plus the detail).

| Command | Description |
|------|------|
| `创建投票 <title> <optionA/optionB/...>` | **Group admin**: multi-option poll (at least 2 options) |
| `创建曲目投票 <title> [candidate1/candidate2/...]` | **Group admin**: song poll (alias `创建歌曲投票`); leave candidates empty = open submission (reply a title to vote) |
| `创建范围投票 <title> 难度13~14 [duration]` | **Group admin**: song poll limited to a constant range (alias `创建定数投票`) |
| `投票 <id> [content]` | Vote / change vote; without content it shows details and buttons (alias `参与投票`) |
| `投票结果 <id>` | View the anonymous tally of that poll |
| `投票列表` | List this group's and server-wide recent polls (including closed, with status markers; alias `进行中的投票`) |
| `关闭投票 <id>` | Settle early (alias `结束投票`) |

- A duration can be written as `30分钟` / `2小时`; the default is 60 minutes and there is no
  upper limit. Polls settle and announce automatically at the deadline.
- When the group has no open poll, `投票` / `投票结果` / `关闭投票` may not reply; send
  `投票列表` first.
- Creating / closing requires **group owner or admin**; a plugin admin can put "全服" in the
  title to create a **server-wide poll** (visible in every group, votes aggregated globally,
  with the announcement sent to the creating group).
- The console's "投票结果" page (super-admin only) lists polls with vote charts and the
  admin-side ballot detail.

### 2.15 Join Verification, Auto-Approval & Kicking (group admins) {#group-moderation}

These commands only work in groups and need the **group owner / an admin** (or a manager
granted in the Group Console). The Bot must be a group admin to approve, kick or mute.

#### Join verification (入群验证)

When enabled, the Bot posts a question for each new member, who simply **replies with the
answer in the group**. Timing out or using up all attempts removes the member.

| Command | Description |
|------|------|
| `入群验证` / `入群验证 状态` | Show this group's verification settings (aliases `群验证` / `人机验证`) |
| `入群验证 开启` / `入群验证 关闭` | Turn verification on / off |
| `入群验证 题目 图形` / `入群验证 题目 算术` / `入群验证 题目 验证码` | Visual counting, arithmetic or a 4-character code; new groups default to visual, saved groups retain their type |
| `入群验证 难度 <简单/普通/困难>` | Set image challenge difficulty; arithmetic fallback if the generator is unavailable |
| `入群验证 时限 <seconds>` / `入群验证 次数 <count>` | Answer timeout (30–600 s) and attempts (1–10) |
| `入群验证 兼容模式 开启` / `关闭` | Compatibility mode (on by default) sends plain-text questions on every platform; turning it off may leave some clients unable to answer |

- 90 seconds and 3 attempts by default; other commands from that member are ignored while verifying.
- On failure the member is kicked; if the Bot lacks the official kick permission (error 11253)
  it **mutes them for 30 days** instead and asks admins to remove them manually.

#### Auto-approval (自动审批)

Handles join requests by keyword (matched against the verification message the applicant
typed). When enabled, the Bot scans pending requests in the background.

| Command | Description |
|------|------|
| `自动审批` / `自动审批 查看` | Show settings (aliases `加群自动审批` / `入群审批设置`) |
| `自动审批 开启` / `自动审批 关闭` | Turn auto-approval on / off |
| `自动审批 关键词 添加 <word>` | Add an approval keyword, e.g. `自动审批 关键词 添加 舞萌` |
| `自动审批 关键词 删除 <word>` / `清空` / `查看` | Manage the keyword list |
| `自动审批 严格模式 开启` / `关闭` | Strict: requests without a keyword are **rejected**; lenient (default): left for an admin |
| `自动审批 频率 <seconds>` | Scan interval, default 30 s, range 15–600 s |
| `自动审批 播报 开启` / `关闭` | Announce auto-approved members in the group |
| `群审批` | Process the pending list right now and report approved / rejected / pending counts (aliases `执行群审批` / `处理入群申请`) |

#### Kicking & group blacklist

| Command | Description |
|------|------|
| `mai踢 @member` | Remove a member (aliases `踢人` / `移出成员`; with an @ you can also send `踢 @member`) |
| `mai踢 @member -b` | Remove and blacklist, so they cannot request to join again |
| `mai拉黑 <OpenID>` | Blacklist someone **no longer in the group** (aliases `拉黑` / `群黑名单`); use `mai踢 @member -b` for current members |
| `mai解封 @member` / `mai解封 <OpenID>` | Remove from the blacklist (aliases `解封` / `移出黑名单`; super admins should write the full `mai解封`, as bare `解封` hits the global-ban "解封用户") |

::: info No false triggers from chat
`踢` only fires when followed by an @ or written as `踢 <OpenID>`; everyday phrases like
"踢我" or "踢球" are ignored. On official QQ groups the kick / blacklist APIs need Tencent's
permission; without it a kick falls back to a 30-day mute.
:::

### 2.16 Couples and Shared Check-ins

Requires agreement/account binding. Availability and prices are controlled by admin `couple_*` hot configuration.

| Command | Description |
|------|------|
| `情侣帮助` / `情侣功能` / `情侣说明` | Full couple-feature help |
| `绑定情侣 @user [message]` | Send an invitation; a QQ number can replace @; aliases `情侣绑定` / `情侣邀请` / `求交往` |
| `同意绑定 [@user]` / `拒绝绑定 [@user]` | Accept/reject an invitation; specify a user when several are pending |
| `取消邀请` | Cancel your outgoing invitation |
| `我的情侣` / `我的对象` / `情侣信息` | Relationship duration, anniversary and shared check-ins |
| `帮对象签到` / `代签` / `情侣代签` | Default once daily; reward belongs to the partner, who may disable proxy check-in |
| `送对象 <amount>` | Transfer BREAK to your partner without a fee; default daily total cap 520 |
| `纪念日 [YYYY-MM-DD]` | View/change the anniversary; one self-service edit per pair, append `确认` when prompted; old dates need admin review |
| `情侣榜 [同心]` | Relationship-duration or shared-check-in ranking; hidden relationships are excluded |
| `情侣设置 <option>` | `不接受邀请` / `接受邀请` / `禁止代签` / `允许代签` / `隐藏` / `公开` |
| `解除情侣 确认` | End the relationship; default 7-day rebind cooldown for both users |

Checking in on the same day grants the configured shared bonus (default 2 BREAK each); default binding cost is 0. Live configuration and confirmation prompts take precedence.

### 2.17 Daily Pig Collection

| Command | Description |
|------|------|
| `今日小猪` / `抽小猪` | View today's pig; prompts you to check in first if unclaimed, never rerolls it |
| `我的猪圈 [page]` / `猪圈` | Owned pigs and counts |
| `小猪图鉴 [page]` / `猪猪图鉴` | Full catalogue and collection progress |
| `小猪排行` / `小猪榜` | Server-wide collection ranking and your position |
| `小猪详情 <name>` | Details of a pig you have encountered, e.g. `小猪详情 小黑猪` |

Included with check-in, once per Beijing calendar day. This differs from the 24-hour BREAK check-in cooldown. Repeats are allowed by default with no repeat-streak pity; admins can adjust `piggy_enabled`, `piggy_duplicate_cap_percent` and `piggy_duplicate_pity`. These viewing commands do not introduce another draw fee.

### 2.18 Quarterly Season Pass {#season-pass}

::: tip Full Guide
See the dedicated page **[Season Pass & New Games](/en/guide/bot/season-pass)** for the 120-level EXP curve, all 7 EXP sources, daily 300 EXP tips, title sync, and admin config keys.
:::

Reuses the existing quarterly season schedule (`YYYY-S1`–`S4`) to combine check-ins, guessing games, Roguelike Tower, and Bingo into a cross-group **Lv.1–Lv.120** Arknights-style progressive Season Pass (25,000 EXP total, 6 seasonal titles up to rainbow Max Doctor).

| Command | Description |
|------|------|
| `赛季` / `通行证` / `赛季通行证` | View your current Season Pass progress card and nearby tier rewards |
| `领赛季奖励 [level]` / `一键领赛季奖励` | Claim a specific level or all unlocked rewards (BREAK, PASS / Double / FREEDOM cards, seasonal titles) |
| `赛季排行` / `赛季等级榜` | Server-wide Season Pass level ranking |
| `赛季称号 [name\|取消]` | View, equip, or unequip earned seasonal titles |
| `赛季结算 [season] [强制]` | **Plugin admin**: settle permanent honor titles for top 3 server-wide and eligible group #1 players (also runs automatically on day 1 of each quarter at 00:10 UTC+8) |

- **Title sync & forum configuration**: Equipped achievement titles, seasonal titles, and forum banners automatically sync to **B50, 我的AWMC, Version Summary, and Floor** cards (works even without a bound forum account). To edit title equipment, card display settings, or view the full 30-tier track, use the **Forum AWMC page**.
- **Config**: Disabled by default; admins configure `season_pass_mode` (`off` / `beta` / `on`), `season_pass_beta_users`, and `season_pass_daily_cap` (default 300 EXP/day, 1,800 EXP/week).

### 2.19 Roguelike Tower (舞萌肉鸽爬塔) {#tower}

::: tip Full Guide
See **[Season Pass & New Games · Maimai Roguelike Tower](/en/guide/bot/season-pass#tower)** for Co-op bonuses, all 12 question types, relics, and Season Pass EXP details.
:::

A Push-Your-Luck climb supporting both **solo play anytime** (group or DM) and **2–4 player group Co-op** (`组队爬塔`) without holding the group game lock.

| Command | Description |
|------|------|
| `爬塔` / `舞萌爬塔` | Start a solo climb (group or DM; 2 free runs/day by default, then 50 BREAK/ticket) |
| `组队爬塔` / `加入爬塔` / `出发爬塔` | Group 2–4 player Co-op climb (+15%/+25%/+35% pot bonus, full payout per player, rotating active responder) |
| `帮答 <option>` / `救援 <option>` | Co-op teammate rescue (1 charge per player per run) to answer on the active responder's behalf |
| `退出组队爬塔` / `取消组队爬塔` | Leave recruiting party (leader leaving cancels room) |
| `继续爬` / `下一层` | Push to the next floor for a bigger pot (wrong answer without a shield busts the pot) |
| `见好就收` | Cash out the current BREAK pot safely |
| `放弃爬塔` / `退出爬塔` | Abandon the active climb (leader only in Co-op) |
| `爬塔榜` | Seasonal highest-floor ranking |
| `爬塔帮助` | Rules, relics, and question types |

- **12 local chart question types**: Knowledge-focused (~84% 4-choice: song alias, artist, song-by-artist, Master charter, exact Master constant, cropped jacket, version, genre) plus 4 non-consecutive Higher/Lower comparisons. Timers are **30–45s** starting only after image delivery (with a built-in network grace buffer). Active runs auto-cashout or refund floor-1 tickets on server restart/crash.
- **Config (`break_config`)**: Hot-configurable via `tower_mode`, `tower_beta_users`, `tower_free_daily`, `tower_ticket_cost` (50), `tower_daily_reward_cap` (1000), `tower_decision_timeout` (90), and `tower_answer_timeout_grace` (10).

### 2.20 Maimai Bingo (舞萌 Bingo 抢地盘) {#bingo}

::: tip Full Guide
See **[Season Pass & New Games · Maimai Bingo](/en/guide/bot/season-pass#bingo)** for deadlock-free board generation, smart cell selection, and reward rules.
:::

A strategic red-vs-blue territory game (1v1 or group teams) on a deadlock-checked 3×3 or 4×4 trait board, sharing the group game session lock.

| Command | Description |
|------|------|
| `舞萌bingo [3x3\|4x4]` / `bingo [3x3\|4x4]` | Open a Bingo match (default 3×3) and start team sign-up |
| `加入bingo` / `加入红队` / `加入蓝队` | Join the match (auto-balanced or chosen team) |
| `开始bingo` | Start early once both teams have at least 1 player |
| `结束bingo` / `重置bingo` | End the match and release the group game lock |
| `bingo榜 [全服]` | Group or server-wide Bingo win ranking |
| `bingo帮助` | Rules and move format |

- **Gameplay**: On your team's turn, send `<cell> <song/alias/#ID>` to claim a cell, or just `<song/alias/#ID>` for smart cell selection (completing a line > blocking opponent > center). Songs cannot be reused; first team to complete a line wins.
- **Config (`break_config`)**: Hot-configurable via `bingo_mode`, `bingo_beta_users`, `bingo_daily_break_cap` (120), `bingo_win_break_3x3` (30), `bingo_win_break_4x4` (40), and `bingo_draw_break` (10).

### 2.21 Fill Mai 9-Grid (填Mai 9格) {#grid9}

::: tip Full Guide
See **[Season Pass & New Games · Fill Mai 9-Grid](/en/guide/bot/season-pass#grid9)** for the 3 modes, rarity scoring, interactive QQ buttons, and Season Pass EXP rules.
:::

An Immaculate Grid–style 3×3 cross-axis song puzzle generating a fresh random board every match (unlimited plays/day). Supports **group co-op** (shared 6 hearts, sharing the group game lock) and **DM solo**.

| Command | Description |
|------|------|
| `填9格 [普通\|无谱师\|谱师\|困难]` / `填九格` / `舞萌9格` / `maigrid` | Start a new random 3×3 board (or resend the active board) |
| `<cell> <song/alias/#ID>` / `填 <song>` | Fill a cell (`1–9` or `A1–C3`; official QQ attaches cell-prefill buttons) |
| `结束9格` / `放弃9格` | End early and reveal candidate counts & sample answers |
| `9格榜 [全服]` / `稀有度排行` | Group or server-wide best rarity score & clear leaderboard |
| `9格帮助` | Rules and command format |

- **Rewards & Config (`break_config`)**: Clear rewards default to 25 (Normal) / 30 (Charter) / 35 (Hard) BREAK (+10 when total rarity ≥ 675, daily cap 100 BREAK) plus +25 Season Pass EXP (+10 when ending with ≥ 3 cells filled). Hot-configurable via `grid9_mode`, `grid9_beta_users`, `grid9_daily_break_cap`, `grid9_clear_break_normal`, `grid9_clear_break_charter`, `grid9_clear_break_hard`, and `grid9_rarity_bonus_break`.

### 2.22 Song Chain (歌曲接龙) {#chain}

::: tip Full Guide
See **[Season Pass & New Games · Song Chain](/en/guide/bot/season-pass#chain)** for link types, timers, combo scoring and rewards.
:::

Group co-op: each new song must share an **artist / charter / BPM / chart constant** with the current one, and the same kind of link cannot be used twice in a row. Group chat only, sharing the group game lock.

| Command | Description |
|------|------|
| `歌曲接龙` / `舞萌接龙` | Start a game (or show the current song) |
| `<song/alias/#ID>` / `接 <song>` | Answer; `接` accepts a partial title |
| `结束接龙` | **Starter / admin**: end early and settle |
| `接龙榜 [全服] [本周]` | Group or server-wide total score ranking and longest chain; optionally this week only, `p2` for the next page |
| `接龙榜 群榜 [本周]` | Groups ranked by their longest chain |
| `接龙帮助` | Rules |

- **Rewards & Config (`break_config`)**: from 5 songs, 2 BREAK per song you linked (3 by artist), plus 5 / 10 / 15 BREAK at 20 / 40 / 60 songs; daily cap 60 BREAK (also subject to the overall mini-game cap) and +15 Season Pass EXP per game. Hot-configurable via `chain_mode`, `chain_beta_users` and `chain_break_per_link`.

### 2.23 Player Profile & One-Code Update {#player-profile}

> Rolls out gradually; until open for you, the bot stays silent on these commands. See [27.02.00 Release Notes](/en/guide/release-27).

| Command | Aliases | Description |
|------|------|------|
| `我的档案` | `舞萌档案` / `mai档案` | Profile overview, travel partners, and missions |
| `我的搭档` | `搭档亲密度` | Partner closeness and next gift |
| `我的集章卡` | `集章卡` / `我的登录奖励` | Stamp card collection progress |
| `我的区域` | `区域进度` | Area distances and completion |
| `我的段位` | `段位记录` | Best score and pass state per rank |
| `我的足迹` | `舞萌足迹` | Plays per province |
| `一键更新` | `全部更新` / `更新全部` / `mai一键更新` | One QR code updates scores/PC, linked score-site uploads, and all six profile pages; once full fetch is open, new unbound users also bind and update in one scan |

- Scan one QR code the first time (5 BREAK by default; the bot prompt is authoritative) to save all six pages; later views use **0 QR and 0 BREAK**, show the data timestamp, and include buttons to jump between pages. Append `刷新` (e.g. `我的档案 刷新`) to rescan.
- When a snapshot is saved, `查票`, the ticket section of `mai状态`, and `mai道具` also read it directly (**0 QR, 0 BREAK**); force a live scan with `查票 刷新` or `更新道具` / `mai道具 刷新`.

---

### 2.24 Awi's Archive (艾薇的档案馆) {#archive}

A server-wide co-op puzzle on the forum: [艾薇的档案馆](https://bbs.wmc.pub/archive/). All puzzles are solved on the forum page; the Bot only reports progress, without spoilers.

| Command | Description |
|------|------|
| `档案馆` / `艾薇的档案馆` | Current chapter, progress, number of hints and next chapter time, with a link to the forum |
| `档案馆提醒 [开\|关]` | Turn the new-chapter line shown at check-in on or off (once per chapter); without an argument, shows the current setting |

- Both commands are free. Forum alerts are turned off separately on the archive page.

---

### 2.25 Community Board (舞萌排行榜) {#community-board}

Overall numbers for all bound players, free of charge. Each board starts with overall numbers and the spread. Some end with a short list of the front few by nickname. QQ numbers are never shown.

| Command | Aliases | Description |
|------|------|------|
| `舞萌排行榜` | `舞萌排行` / `舞萌数据` / `舞萌总览` / `舞萌大数据` | One overview image covering everything below, with buttons for the popular boards and for each category |
| `舞萌排行榜 <category>` | — | List the boards in a category: `打歌` (songs), `实力` (skill), `肝度` (grind), `伙伴` (partners), `地点` (places), `更多` (more) |
| `队长分布 [形态]` | `队长排行` / `队长榜` / `旅行伙伴分布` | Who everyone uses as leader (first travel partner slot). Forms of the same character count together; `队长分布 形态` splits them |
| `本周在推` | `在推榜` / `大家在推什么` / `本周热推` | Charts played by the most people in the last 7 days, with total plays |
| `人气投票` / `人气投票 <number/title>` | `人气曲投票` / `本周人气曲` | Candidates and votes for this week's favourite song. Tap a button to vote, or add a number or title, e.g. `人气投票 3` |
| `遗憾榜` | `遗憾排行` | MASTER and Re:MASTER charts with the most players stuck at 100.4%, just short of SSS+ |
| `省份分布` | `省份排行` / `省份榜` / `都在哪打` | Province of each player's latest visit; provinces with fewer than 5 players are merged |
| `上机时间` | `几点上机` / `上机时段` / `上机时间分布` | Hour and weekday of each player's latest visit |
| `我的稀有度` | `稀有度卡` / `我的稀有度卡` / `装扮稀有度` | How many players share your nameplate, title, icon, frame and leader, and how many players your outfit is rarer than |
| `搭档榜` | `搭档排行` / `搭档人气榜` / `搭档亲密度榜` / `亲密度榜` | Most used partners, who received the most gifts (everyone's closeness added up), whom players are closest to, and the spread of closeness |
| `拼机榜` | `拼机排行` / `拼机达人榜` / `拼机省份榜` | How many latest visits were two-player, by province, and how many charts people have synced |
| `旅行家榜` | `旅行榜` / `旅行排行` / `跨省榜` | How many people have played in each province, common pairs, and how many provinces people have visited |
| `收藏榜` | `收藏曲榜` / `收藏排行` | Songs favourited by the most players on the cabinet |
| `本命谱` | `死磕榜` / `单曲死磕榜` | Everyone's most played chart, and how many plays one chart gets |
| `肝帝榜` | `肝度榜` / `游玩次数榜` / `游玩时长榜` / `时长榜` | Total plays and hours, with the spread overall and for this version; see [Playtime](#playtime) for your own hours |
| `最肝一天` | `最肝的一天` / `单日最肝` / `单日榜` | The most songs people played in one day, and on which weekday |
| `磨谱榜` | `磨谱排行` | How many plays a chart usually takes to reach SSS+ or AP, and which take the most |
| `冷门谱` | `冷门榜` / `冷门谱榜` / `冷门谱面` | MASTER and Re:MASTER charts the fewest people have played |
| `进步榜` | `进步排行` / `涨分榜` / `上分榜` | Rating gained in the last 30 days, compared within rating bands |
| `越级榜` | `越级排行` | Who has cleared charts that players at the same rating have not |
| `探索榜` | `探索度` / `探索度榜` / `全曲探索榜` / `开荒榜` | How much of the song list people have played, by version and genre |
| `DX分榜` | `DX分排行` / `DX星星榜` | DX score stars on MASTER and Re:MASTER, and the charts most often at 5 stars |
| `觉醒榜` | `觉醒排行` | Travel partners most often raised to 5 stars, and the spread of total awakenings |
| `元老榜` | `入坑年份` / `入坑榜` | The year each player first played |
| `AP榜` | `AP排行` / `FDX榜` | Charts with the most APs, popular charts that almost nobody has AP'd, and how many APs people have |
| `机厅榜` | `最忙机厅` / `机厅排行` | Busiest arcades per cabinet, from group queue reports in the last 30 days |
| `我的舞萌数据` | `我的舞萌名次` / `我的舞萌排行` | Your own value and place in every figure |
| `舞萌榜匿名` / `舞萌榜显示` | `舞萌榜隐身` / `舞萌榜露名` | Appear as 「匿名玩家」 or by nickname |

- **Voting**: the candidates are the 8 songs most people were playing when the week began, renewed every Monday. One vote per person, changeable. Votes count by bound QQ number, so `qbind` first.
- **我的稀有度** and **我的舞萌数据** only show your own data; they need `qbind` and a bound maimai account.
- **Nickname or anonymous**: nicknames show by default, except for players who used `全服榜隐身`. `舞萌榜匿名` hides only the nickname; your data still counts and your place stays the same. `舞萌榜显示` reverses it. To stay out of the statistics entirely, send `不同意共享我的数据`.
- **Not ranked**: players who edited their profile or scores with mai改, whose scores were flagged, or whose numbers clearly do not add up.
- **机厅榜** needs reports on at least 5 days from at least 3 people within 30 days.
- **Play counts and hours are approximate**: a track skipped midway also counts as one play, so `肝帝榜`, `最肝一天` and `磨谱榜` run high.
- **磨谱榜** only counts charts the Bot saw go from not reached to reached. **最肝一天** needs updates on two days in a row.
- **进步榜** needs two updates at least 7 days apart. A jump of several hundred in one day is treated as missing scores being filled in, and counting restarts after it.
- **越级榜** compares you with the 100 players closest in rating and needs 200 songs played. **冷门谱** are charts played by fewer than 15% of players.
- **Data time**: leaders, outfits, provinces and play times come from each player's latest QR scan or update, not live data. 本周在推 only counts players with saved play counts who updated again this week. The time is printed at the bottom of each image; everything updates together every 15 minutes (:00, :15, :30, :45).

### 2.26 Playtime (游玩时长) {#playtime}

How many hours you have spent on maimai. Free, only for yourself, and usable without binding.

| Command | Aliases | Description |
|------|------|------|
| `游玩时长` | `游戏时长` / `舞萌时长` / `我的时长` / `肝了多久` | Total hours from your play counts and real song lengths, the songs that took most of your time, and recent hours |
| `游玩时长 详细` | — | What you have played recently, and hours by level and genre |
| `游玩时长 <credits>` | — | Estimate from your total credits without binding, e.g. `游玩时长 1200` |

- **The exact version** needs a bound maimai account updated at least once with `更新我的成绩`, and is as recent as your last update. It counts song time only, not song selection or queueing.
- **Approximate only**: a track skipped midway counts as a full song, so the total runs high.
- Anyone can tap 「我也要看」 under the image to get their own.
- **The estimate** assumes about 3.7 songs per credit and 2 min 20 s per song, so it will differ from your real total.

## Contact & Feedback

- **QQ Groups**: [Group 1 · 1072033605](https://qm.qq.com/q/Gj3QmfEyY0) (main) · [Group 2 · 993795066](https://qm.qq.com/q/PF5t1VXPi0) (games) · [Rules](/en/guide/group-rules)
- **Website**: https://awmc.cc

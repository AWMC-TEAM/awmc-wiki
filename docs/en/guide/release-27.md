---
title: 27.02.00 Release Notes
description: AWMC Bot 27.02.00 "The Real 27 not 67" - player profile, one-code update, dojo-style rank courses, favourite tags, and the DX2027 version reset.
---

<div class="r27-page">

<header class="r27-masthead">
<img class="logo" src="/images/release-27/dx2027-logo.webp" width="85" height="64" alt="maimai DX 2027 (China)">
<p class="ver">27.02.00</p>
<p class="code">The Real 27 not 67</p>
<p class="meta">2026/12/16 · Released with maimai DX 2027 (CiRCLE). See the <a href="/en/guide/update">changelog</a> for entry-by-entry notes and <a href="/en/guide/bot/commands#new-commands">Commands</a> for every new command.</p>
<span class="stripe" aria-hidden="true"></span>
</header>

<p class="r27-note">The images on this page were drawn by the bot with <b>sample data</b>, not a real player's scores. The player profile and one-code update open gradually; until they open for you, the bot stays silent when you send those commands. Command names stay in Chinese because the bot only understands Chinese commands.</p>

This release does seven things:

- [Player profile](#player-profile): scan once, keep six profile pages, and view them later without a QR code.
- [One-code update](#one-code-update): one QR code updates scores, play counts, score sites and the profile; new users also bind and update in one scan.
- [Zero-QR ticket and item reads](#saved-reads): once a snapshot is saved, `查票`, the ticket section of `mai状态`, and `mai道具` read it directly with no QR code and no BREAK.
- [Rank courses](#rank-courses): a wooden dojo board; the 2027 CiRCLE courses switch automatically at 2026-12-16 00:00 (Beijing time).
- [Favourite tag](#favourite-tag): songs you favourited in the game get a yellow tag on B50 and the song score page.
- [Quieter chat](#chat-quiet): casual "XX排名" in group chat no longer triggers the ranking command.
- [DX2027 version reset](#reset): BREAK, PASS and streaks start over; achievements and outfits stay.

## Player profile {#player-profile}

<div class="r27-feature">
<figure>
<a href="/images/release-27/profile.webp" target="_blank" rel="noopener"><img src="/images/release-27/profile.webp" width="720" height="1504" loading="lazy" decoding="async" alt="Sample 我的档案 image"></a>
<figcaption>My profile (sample data). Click for the full image.</figcaption>
</figure>
<div class="text">

The profile has six pages, one command each:

<ul class="r27-cmds new">
<li><code>我的档案</code></li>
<li><code>我的搭档</code></li>
<li><code>我的集章卡</code></li>
<li><code>我的区域</code></li>
<li><code>我的段位</code></li>
<li><code>我的足迹</code></li>
</ul>

- **Scan once.** The first time (or when nothing is saved yet) the bot asks for a QR code and charges once (5 BREAK by default; the bot's own prompt is authoritative). After that all six pages are saved.
- **Later views need no QR code and cost no BREAK.** The image shows when the data was taken.
- **For fresh data, add `刷新`**, for example `我的档案 刷新`. That asks for a QR code again and is billed as one query.
- Every image has buttons that jump to the other pages.

</div>
</div>

<div class="r27-pair">
<figure>
<img src="/images/release-27/partner.webp" width="720" height="1207" loading="lazy" decoding="async" alt="Sample partners image">
<figcaption>Partners: closeness and the next gift (sample data)</figcaption>
</figure>
<figure>
<img src="/images/release-27/stamp.webp" width="720" height="1236" loading="lazy" decoding="async" alt="Sample stamp card image">
<figcaption>Stamp cards: collection progress (sample data)</figcaption>
</figure>
</div>

<div class="r27-pair">
<figure>
<img src="/images/release-27/area.webp" width="720" height="975" loading="lazy" decoding="async" alt="Sample areas image">
<figcaption>Areas: how far each one has gone (sample data)</figcaption>
</figure>
<figure>
<img src="/images/release-27/region.webp" width="720" height="1290" loading="lazy" decoding="async" alt="Sample footprints image">
<figcaption>Footprints: plays per province (sample data)</figcaption>
</figure>
</div>

<div class="r27-feature wide">
<figure>
<a href="/images/release-27/course.webp" target="_blank" rel="noopener"><img src="/images/release-27/course.webp" width="720" height="1766" loading="lazy" decoding="async" alt="Sample rank page" style="max-width:360px"></a>
<figcaption>Rank: best result and pass state for each rank (sample data). Click for the full image.</figcaption>
</figure>
</div>

## One-code update {#one-code-update}

<figure class="r27-oneshot">
<img src="/images/release-27/one-code.webp" width="720" height="900" loading="lazy" decoding="async" alt="One QR code updates the partner, stamp card, footprint and rank pages">
<figcaption>One code updates scores and all six profile pages (sample data)</figcaption>
</figure>

<ul class="r27-cmds new">
<li><code>一键更新</code></li>
<li><code>全部更新</code></li>
<li><code>更新全部</code></li>
<li><code>mai一键更新</code></li>
</ul>

1. Send `一键更新`.
2. Within 5 minutes, send one fresh maimai QR code (SGWCMAID, the official link, or a screenshot).
3. That one code updates scores and play counts, uploads to the score sites you linked (Diving-Fish / LXNS), and refreshes the six profile pages.

It is billed exactly like a normal score upload. The profile part costs nothing extra.

- **New users who have not bound a maimai account also only need one QR code.** Once full fetch is open, one fresh QR code via `一键更新`, `mai绑定`, or direct send completes binding, score/PC sync, linked score-site upload, and the six-page profile in a single scan. (A second QR code is only needed as a fallback if full fetch is unavailable or returns no score rows.)
- A QR code is sensitive. Delete it yourself after sending in a group, or send it to the bot privately.
- When it finishes, the bot shows buttons for the six profile pages.

## Zero-QR ticket and item reads {#saved-reads}

<ul class="r27-cmds">
<li><code>查票</code></li>
<li><code>查票 刷新</code></li>
<li><code>mai状态</code></li>
<li><code>mai道具</code></li>
<li><code>更新道具</code></li>
<li><code>mai道具 刷新</code></li>
</ul>

When the player profile is open for you and a saved snapshot exists (from `一键更新`, a full-fetch upload, or a previous scan), these commands **read the saved snapshot directly** with its timestamp — **no QR code and no BREAK**:

- `mai查票` / `查票`
- `mai状态` (`mymai`): account info and tickets
- `mai预览` / `预览`: name, rating, rank, play counts
- `mai门状态` / `门状态`: gate found / key / cleared
- `mai道具` / `道具` / `我的库存`

To force a fresh live scan:

- **Tickets**: send `查票 刷新` or `mai查票 刷新` (scans a fresh QR and bills as a ticket query).
- **Items**: send `更新道具`, `刷新道具`, `更新库存`, or `mai道具 刷新` (scans a fresh QR, bills as an item query, and refreshes your owned collectibles).

Write commands (`发票`, `mai改道具`, `mai全解锁`, and batch edits that touch items or unlocks) automatically invalidate the matching saved snapshot so stale counts are never shown.

## Rank courses {#rank-courses}

<img class="r27-sprite" src="/images/release-27/dojo-title.webp" width="703" height="181" loading="lazy" decoding="async" alt="Rank certification" style="max-width:280px">

<ul class="r27-cmds">
<li><code>段位表</code></li>
<li><code>段位表 真二段</code></li>
<li><code>真二段段位表</code></li>
<li><code>段位表 真二段 @someone</code></li>
</ul>

- The image is now a wooden dojo board, drawn in the same style as the profile's rank page.
- `段位表` alone lists all 22 ranks with buttons. A single rank image has buttons for the neighbouring ranks.
- **The 2027 CiRCLE courses switch automatically at 2026-12-16 00:00 (Beijing time).** You do nothing.
- With scores, the image shows your result and an estimated life gauge; without scores, the course songs show "not played".

<div class="r27-pair">
<figure>
<img src="/images/release-27/rank_course_shin.webp" width="720" height="1711" loading="lazy" decoding="async" alt="Sample 真二段 course table">
<figcaption>真二段 with scores (sample data)</figcaption>
</figure>
<figure>
<img src="/images/release-27/rank_course_public.webp" width="720" height="1711" loading="lazy" decoding="async" alt="Sample 八段 course table">
<figcaption>八段 with courses only, no scores yet (sample data)</figcaption>
</figure>
</div>

## Favourite tag {#favourite-tag}

<img class="r27-sprite" src="/images/release-27/fav-tag.webp" width="104" height="24" loading="lazy" decoding="async" alt="Favourite tag">

Songs you favourited in the game get a yellow tag on two images:

- the new B50 score image
- the song score page (`info <song>`)

You need a saved profile first (see [Player profile](#player-profile)). Without one the tag is simply not drawn and everything else is unchanged.

<div class="r27-feature wide">
<figure class="crop">
<a href="/images/release-27/b50_fav.webp" target="_blank" rel="noopener"><img src="/images/release-27/b50_fav.webp" width="900" height="3040" loading="lazy" decoding="async" alt="Sample B50 with favourite tags (top part only)"></a>
<figcaption>On B50, favourited songs have the tag on the cover (sample data, top part only; click for the full image).</figcaption>
</figure>
</div>

<div class="r27-feature wide">
<figure>
<a href="/images/release-27/song_fav.webp" target="_blank" rel="noopener"><img src="/images/release-27/song_fav.webp" width="900" height="1453" loading="lazy" decoding="async" alt="Sample song score page with a favourite tag"></a>
<figcaption>Song score page with the tag on the cover (sample data).</figcaption>
</figure>
</div>

## Quieter chat {#chat-quiet}

Saying something like "how is this song ranked" in a group used to be read as the "XX排名" command, and the bot would jump in with an error. Now:

- the ranking only appears if the bot recognises the song;
- if it does not, the bot answers only when you @ it or start with `/`; otherwise it stays quiet.

## DX2027 version reset {#reset}

DX2027 is a new version, and the BREAK economy restarts, as planned, at **2026-12-16 04:00 (Beijing time)**. What you will notice:

**12/16 00:00 - 04:00**

- Check-in and make-up check-in are paused, with the message "check-in is under maintenance, back at 04:00".

**Reset to zero**

- BREAK balance, PASS count, check-in streak.
- Unclaimed red packets and pending couple invitations that took a fee are refunded to the sender first, then cleared with the balance. Do not send red packets right before the reset.
- Today's lottery pool is cleared.
- Stock holdings, leveraged positions and deposits are cleared; the market reopens after the reset.
- Make-up check-in cannot reconnect to a pre-reset streak, nor fill dates before 12/16.

**Kept**

- The achievement wall and unlocked achievement titles; AWMC collection items (outfits and what you wear).
- Remaining FREEDOM and double-card time; unredeemed card codes.
- Season pass progress for 2026-S4.
- The BREAK shop, paused before the reset, reopens at its regular prices after the reset.

**Compensation**

- Achievement starter bonus: half of the original rewards of the achievements you unlocked, at most 200 BREAK per player.
- BREAK and PASS you already claimed from the 2026-S4 pass are re-issued. Experience is not.

**Rule changes**

- The streak reward no longer keeps growing every day after day 5.
- The extra bonus for the first check-in in a group is +50%.
- Stock leverage is capped at 5x, and trades cannot go past the day's limit-up or limit-down price.

## Other changes {#others}

- **The default score-image theme is CiRCLE.** From 12/16, players who never picked a theme get the CiRCLE ring style. To change it, send `主题`.
- **2027 B50 preview** went live on 12/14. Send `2027b50` to recalculate your current scores with the CiRCLE rules; see [DX2027 Rating changes](/en/guide/bot/advanced#dx2027-rating).

## Quick list of new commands {#new-commands}

<ul class="r27-cmds new">
<li><code>我的档案</code></li>
<li><code>我的搭档</code></li>
<li><code>我的集章卡</code></li>
<li><code>我的区域</code></li>
<li><code>我的段位</code></li>
<li><code>我的足迹</code></li>
<li><code>一键更新</code></li>
<li><code>段位表</code></li>
</ul>

Aliases and prices are in [Commands · new in 27.02.00](/en/guide/bot/commands#new-commands).

</div>

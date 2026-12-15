---
title: 27.02.00 更新说明
description: AWMC Bot 27.02.00「The Real 27 not 67」：舞萌档案、一键更新、段位道场、收藏标签，以及 DX2027 版本重置。
---

<div class="r27-page">

<header class="r27-masthead">
<img class="logo" src="/images/release-27/dx2027-logo.webp" width="85" height="64" alt="舞萌DX 2027">
<p class="ver">27.02.00</p>
<p class="code">The Real 27 not 67</p>
<p class="meta">2026/12/16 · 随舞萌 DX 2027（CiRCLE）上线。逐条更新记录见<a href="/guide/update">更新日志</a>，所有新指令见<a href="/guide/bot/commands#new-commands">指令调用</a>。</p>
<span class="stripe" aria-hidden="true"></span>
</header>

<p class="r27-note">本页的图都是 Bot 真实出的图，用的是<b>示例数据</b>，不是真人成绩。舞萌档案和一键更新会分批开放；没开放时发这些指令，Bot 不会回应。</p>

这一版做了这几件事：

- [舞萌档案](#player-profile)：扫一次码，六页档案存下来，之后随时看，不用再扫码。
- [一键更新](#one-code-update)：一张二维码，成绩、PC 数、查分器和档案一起更新；新用户绑定与更新也只需一张码。
- [查票、道具、预览免扫码](#saved-reads)：已有存档时，`查票`、`mai状态`、`mai预览`、`门状态`、`mai道具` 直接读存档，不用二维码也不扣 BREAK。
- [段位表](#rank-courses)：换成道场木牌样式，2027 CiRCLE 课题 12/16 零点自动切换。
- [收藏标签](#favourite-tag)：游戏里收藏的歌，在 B50 和单曲成绩页上带「收藏」标。
- [聊天不再误触排名](#chat-quiet)：群里随口说「XX 排名」，Bot 不会再抢答。
- [DX2027 版本重置](#reset)：BREAK、PASS、连签重新开始，成就和装扮保留。

## 舞萌档案 {#player-profile}

<div class="r27-feature">
<figure>
<a href="/images/release-27/profile.webp" target="_blank" rel="noopener"><img src="/images/release-27/profile.webp" width="720" height="1504" loading="lazy" decoding="async" alt="我的档案示例图"></a>
<figcaption>我的档案（示例数据）。点图看大图。</figcaption>
</figure>
<div class="text">

舞萌档案分六页，各发一条指令：

<ul class="r27-cmds new">
<li><code>我的档案</code></li>
<li><code>我的搭档</code></li>
<li><code>我的集章卡</code></li>
<li><code>我的区域</code></li>
<li><code>我的段位</code></li>
<li><code>我的足迹</code></li>
</ul>

- **只扫一次码。** 第一次看（或还没有存档）时，Bot 会要一张二维码，扣一次 BREAK（默认 5，以 Bot 提示为准）。数据存下来以后，六页都可以直接看。
- **之后看档案不用二维码，也不扣 BREAK。** 图上会写数据是什么时候的。
- **想要最新的，在指令后面加 `刷新`**，例如 `我的档案 刷新`。这会重新要码，并按一次查询扣费。
- 每页图下都有按钮，可以跳到另外几页。

</div>
</div>

<div class="r27-pair">
<figure>
<img src="/images/release-27/partner.webp" width="720" height="1207" loading="lazy" decoding="async" alt="我的搭档示例图">
<figcaption>我的搭档：亲密度和下一份礼物（示例数据）</figcaption>
</figure>
<figure>
<img src="/images/release-27/stamp.webp" width="720" height="1236" loading="lazy" decoding="async" alt="我的集章卡示例图">
<figcaption>我的集章卡：收集进度（示例数据）</figcaption>
</figure>
</div>

<div class="r27-pair">
<figure>
<img src="/images/release-27/area.webp" width="720" height="975" loading="lazy" decoding="async" alt="我的区域示例图">
<figcaption>我的区域：各区域前进了多远（示例数据）</figcaption>
</figure>
<figure>
<img src="/images/release-27/region.webp" width="720" height="1290" loading="lazy" decoding="async" alt="我的足迹示例图">
<figcaption>我的足迹：各省游玩次数（示例数据）</figcaption>
</figure>
</div>

<div class="r27-feature wide">
<figure>
<a href="/images/release-27/course.webp" target="_blank" rel="noopener"><img src="/images/release-27/course.webp" width="720" height="1766" loading="lazy" decoding="async" alt="我的段位示例图" style="max-width:360px"></a>
<figcaption>我的段位：各段位的最佳成绩和合格情况（示例数据）。点图看大图。</figcaption>
</figure>
</div>

## 一键更新 {#one-code-update}

<figure class="r27-oneshot">
<img src="/images/release-27/one-code.webp" width="720" height="900" loading="lazy" decoding="async" alt="一张二维码同时更新搭档、集章卡、足迹、段位等档案页">
<figcaption>一张码，六页档案和成绩一起更新（示例数据）</figcaption>
</figure>

<ul class="r27-cmds new">
<li><code>一键更新</code></li>
<li><code>全部更新</code></li>
<li><code>更新全部</code></li>
<li><code>mai一键更新</code></li>
</ul>

1. 发 `一键更新`。
2. Bot 回复后，5 分钟内发一张新的舞萌二维码（SGWCMAID、官方链接或截图都可以）。
3. 这一张码会同时更新：成绩和 PC 数、已绑定的水鱼 / 落雪等查分器上传，以及上面六页档案。

收费和平时上传成绩一样，档案部分不另外收费。

- **没绑定过舞萌账号的新用户，也只需要一张码。** 全量拉取开放后，发 `一键更新`、`mai绑定` 或直接发一张二维码，就能在同一次扫码里完成绑定、同步成绩和 PC 数、上传已绑定的查分器，并保存六页舞萌档案。（仅当全量接口暂不可用或未返回成绩数据时，才退回第一张绑定、第二张更新。）
- 二维码是敏感信息，群里发完请自己撤回，或者私聊发给 Bot。
- 更新完成后，Bot 会给出六页档案的按钮。

## 查票、道具、预览免扫码 {#saved-reads}

<ul class="r27-cmds">
<li><code>查票</code></li>
<li><code>查票 刷新</code></li>
<li><code>mai状态</code></li>
<li><code>mai预览</code></li>
<li><code>门状态</code></li>
<li><code>mai道具</code></li>
<li><code>更新道具</code></li>
<li><code>mai道具 刷新</code></li>
</ul>

舞萌档案开放且账号已有存档（来自 `一键更新`、全量上传或上次扫码查询）时，下面这些查询会**直接读已保存的数据**，并在回复里注明数据时间——**不消耗二维码，也不扣 BREAK**：

- `mai查票` / `查票`
- `mai状态`（`mymai`）：账号信息和票券
- `mai预览` / `预览`：昵称、Rating、段位、游玩次数等
- `mai门状态` / `查门` / `门状态`：每扇门是否发现、有没有钥匙、是否通关
- `mai道具` / `道具` / `我的库存`

想要实时扫码看最新数据：

- **查票**：发 `查票 刷新` 或 `mai查票 刷新`（按查票规则扫码并计费）。
- **状态 / 预览 / 门状态**：发 `mai状态 刷新`、`预览 刷新`、`门状态 刷新`（扫码并按原规则计费）。
- **查道具**：发 `更新道具` / `刷新道具` / `更新库存` / `mai道具 刷新`（按道具查询规则扫码并计费，同时更新已拥有收藏品列表）。

刚执行过写入操作（`发票`、`mai改道具`、`mai全解锁` 或含道具/解锁的 `mai批量编辑`）后，Bot 会自动令对应的旧存档失效，避免显示过期的票券或道具数量。

## 段位表 {#rank-courses}

<img class="r27-sprite" src="/images/release-27/dojo-title.webp" width="703" height="181" loading="lazy" decoding="async" alt="段位认定" style="max-width:280px">

<ul class="r27-cmds">
<li><code>段位表</code></li>
<li><code>段位表 真二段</code></li>
<li><code>真二段段位表</code></li>
<li><code>段位表 真二段 @某人</code></li>
</ul>

- 图改成了道场木牌样式，和「我的段位」是同一套画风。
- 只发 `段位表`，会列出全部 22 个段位，并带按钮，点一下就能看。看某个段位时，图下也有相邻段位的按钮。
- **2027 CiRCLE 的课题在 2026/12/16 00:00（北京时间）自动切换**，不需要你做什么。
- 有成绩时，图里会显示你的成绩和按成绩估算的血量；没有成绩时，课题曲显示「未游玩」。

<div class="r27-pair">
<figure>
<img src="/images/release-27/rank_course_shin.webp" width="720" height="1711" loading="lazy" decoding="async" alt="真二段课题表示例图">
<figcaption>真二段：有成绩时的样子（示例数据）</figcaption>
</figure>
<figure>
<img src="/images/release-27/rank_course_public.webp" width="720" height="1711" loading="lazy" decoding="async" alt="八段课题表示例图">
<figcaption>八段：只有课题、还没有成绩时的样子（示例数据）</figcaption>
</figure>
</div>

## 收藏标签 {#favourite-tag}

<img class="r27-sprite" src="/images/release-27/fav-tag.webp" width="104" height="24" loading="lazy" decoding="async" alt="收藏标签">

游戏里收藏的歌，在两种图上会带黄色的「收藏」标：

- 新版 B50 成绩图
- 单曲成绩页（`info 曲名`）

需要先有一份已保存的舞萌档案（见上面的[舞萌档案](#player-profile)）。没有档案时不显示标，其他内容不受影响。

<div class="r27-feature wide">
<figure class="crop">
<a href="/images/release-27/b50_fav.webp" target="_blank" rel="noopener"><img src="/images/release-27/b50_fav.webp" width="900" height="3040" loading="lazy" decoding="async" alt="带收藏标签的 B50 示例图（只截取顶部）"></a>
<figcaption>B50 图上，收藏的歌，曲绘上有「收藏」标（示例数据，只截取了顶部，点图看完整）。</figcaption>
</figure>
</div>

<div class="r27-feature wide">
<figure>
<a href="/images/release-27/song_fav.webp" target="_blank" rel="noopener"><img src="/images/release-27/song_fav.webp" width="900" height="1453" loading="lazy" decoding="async" alt="带收藏标签的单曲成绩页示例图"></a>
<figcaption>单曲成绩页，曲绘上有「收藏」标（示例数据）。</figcaption>
</figure>
</div>

## 聊天不再误触排名 {#chat-quiet}

群里聊天说「这首歌排名多少」这类话，以前可能被当成「XX排名」指令，Bot 跳出来报错。现在：

- 认得出是哪首歌，才会出歌曲排名；
- 认不出时，只有你 @Bot 或者用了 `/` 开头，Bot 才会提示；平时聊天它保持安静。

## DX2027 版本重置 {#reset}

DX2027 是新版本，Bot 里的 BREAK 经济按计划在 **2026/12/16 04:00（北京时间）**重新开始。你会注意到这些：

**12/16 00:00 – 04:00**

- 签到和补签暂停，提示「签到维护中，04:00 后恢复」。

**重置时会清零**

- BREAK 余额、PASS 次数、连续签到天数。
- 没抢完的红包、收了仪式费还没处理的情侣邀请，会先把钱退还给发起人，然后一起清零。重置前不要再发红包。
- 当天的抽奖池清空。
- 股市的持仓、杠杆仓位和存款清空，重置后重新开市。
- 补签不能接回重置前的连签，也不能补 12/16 之前的日期。

**会保留**

- 成就墙和已解锁的成就称号，AWMC 收藏品（装扮和佩戴）。
- 剩余的 FREEDOM 卡、双倍卡时长，还没兑换的卡密。
- 赛季通行证 2026-S4 的进度。
- 重置前临时停售的 BREAK 商店会在重置后恢复原价。

**补偿**

- 成就启动金：按你已解锁成就的原奖励合计的一半发放，每人最多 200 BREAK。
- 2026-S4 通行证里已经领过的 BREAK 和 PASS 会补发，不补经验。

**规则调整**

- 连续签到奖励过了第 5 天不再继续逐日增加。
- 群内首个签到的额外加成调为 +50%。
- 股市杠杆上限 5 倍，成交价不会越过当天的涨停价或跌停价。

## 其他变化 {#others}

- **默认成绩图主题改为 CiRCLE。** 从 12/16 起，没有手动选过主题的玩家，成绩图默认是 CiRCLE 圆环样式。想换回去，发 `主题`。
- **2027 B50 预览** 12/14 已经上线，发 `2027b50` 用 CiRCLE 规则重算你现在的成绩，说明见 [DX2027 Rating 规则变化](/guide/bot/advanced#dx2027-rating)。

## 新指令速查 {#new-commands}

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

每条指令的别名和价格见 [指令调用 · 27.02.00 新指令](/guide/bot/commands#new-commands)。

</div>

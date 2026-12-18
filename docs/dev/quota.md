---
title: 配额与限流
---

# 配额与限流

AWMC API 对有消耗（`cost > 0`）且需要有效订阅的接口提供**个人 + 全站**双层配额。窗口为 **15 分钟、1 小时、5 小时**，且每个窗口从该窗口的**第一次成功请求**开始计时。配额按**成功请求次数**累计（失败请求、超时以及上游尚未支持的 2027 接口返回 `410` 时均立即释放配额，不占额度）：

- **读取（`read`）**：查询账号基础数据、全量账号信息（`/v1/user/account-info`）、成绩、票券、道具、Festa / 社团 / 好友 / 旅行卡 / 推荐曲 / 排行榜 / 赛事 / 谱面基准、活动事件、Gate 开放状态、本地资源与跨分类检索（`/v1/select/*`，含别名 `/v1/select/unlock-plan`）、免扫码对手读取（`/v1/rival/data`、`/v1/rival/music`）等，默认额度相对更高。
- **第三方同步（`read`）**：`POST /v1/update-lx` 与 `POST /v1/update-fish` 用于读取并同步外部成绩结果，按**读取**配额计算。
- **写入（`write`）**：全部会话制写入与发送性质操作，包括成绩写入/模糊/删除（`/v1/music/*`）、通用及单类型道具写入（`/v1/item/upsert` 与 `/v1/item/upsert-{music,master,remaster,icon,title,plate,frame,partner}`）、组合写入（`/v1/user/upsert-all`）、购票（`/v1/charge`）、清票（`/v1/ticket/clear`）、改门（`/v1/kaleidx-scope/upsert` 及别名）、版本重置（`/v1/version/reset`）、账号资料修改（`/v1/user/{play-count,maimile,map-stock,rating,course-rank,class-rank,chara-slot,character,intimate,map-complete,map-challenge,login-bonus,favorite-music}` 及对应 `/v1/profile/*` 兼容别名）、加入店铺社团（`/v1/circle/join`）以及社团积分（`/v1/circle/point`）。
- **不占配额（`cost = 0`）**：`/v1/health`、`/v1/user/ping`、`/v1/charge/queue`、`/v1/upsert/continue`、`/v1/upsert/check`、`/me/*`、`/usage/failure-rate` 以及公开只读的收藏品图鉴 `/api/collection/*`。
- **兼容别名同口径**：所有兼容别名与对应主路径共享同一配额分类。

## 默认基准配额（成功请求次数）

| 范围 | 类别 | 15 分钟 | 1 小时 | 5 小时 |
|---|---|---|---|---|
| 个人（Personal） | `read` | 20 | 60 | 240 |
| 个人（Personal） | `write` | 8 | 24 | 80 |
| 全站（Global） | `read` | 100 | 300 | 1000 |
| 全站（Global） | `write` | 40 | 120 | 400 |

## 超限响应

超限返回 HTTP `429`，同时带有 `Retry-After`（秒）和 `X-Quota-Reset`（ISO 时间）响应头：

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

客户端应等待 `retryAfterSeconds` 或 `quota.resetAt` 后再重试，而不是立即循环请求；携带一次性二维码的请求请勿在未确认状态下重复发送。

## 查询当前配额

已登录用户可调用 `GET /me/quota`（`GET /quota` 为兼容别名）：

```bash
curl https://api.wmc.pub/me/quota \
  -H 'Authorization: Bearer <JWT 或 gw_令牌>'
```

返回 `windows.read` 与 `windows.write` 数组，每一项包含 `scope`、`window`、`limit`、`used`、`remaining`、`startedAt`、`resetAt`。尚未发起请求的窗口会显示 `startedAt: null`。

## 管理员设置

控制台的「配额与错误」页面可以修改：

- 保守、正常、宽松、自适应、自定义五种模式。保守 / 正常 / 宽松倍率为基准值的 50% / 100% / 150%。自适应根据近 30 分钟服务器内部错误率在保守与宽松之间调节。
- 个人与全站 `read` / `write` 三种窗口的成功请求次数基准值。
- 全站限制开关与全站窗口倍率（0.25–4 倍）。

「用户管理」的编辑窗口可以为单个用户设置六个 `read` / `write` 覆盖值，留空即跟随默认值，并可勾选「绕过全站配额」。个人配额仍然生效。

## 服务器内部错误

管理员页面提供近 7 天、30 分钟粒度的服务器内部错误图表。`httpStatus = 0`（转发异常）或 HTTP `>= 500` 均计入服务器内部错误，可用来定位错误发生的时间区间并选择合适的调节模式。

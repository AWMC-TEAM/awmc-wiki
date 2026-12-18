---
apiBaseUrl: https://api.wmc.pub
---
# 🔌 AWMC 网关公共 API（计费说明）

面向**使用者**：如何调用开放接口，订阅与配额如何生效，以及各路由的请求约定。本文不讨论上游内部传输编码。

::: tip 平台地址
平台地址：https://api.wmc.pub

在线文档：https://wiki.awmc.team/dev/awmc-api

使用 **AWMC 通行证（论坛账号）** 登录控制台，在个人中心生成 `gw_` 令牌或使用登录 JWT。
:::

::: warning 🔐 鉴权与订阅
业务请求须在请求头携带：

`Authorization: Bearer <令牌>`

- 浏览器登录后的 JWT，或在网站内生成的 **`gw_` 长期令牌**（勿泄露）。
- 消耗大于 `0` 的接口需在**订阅有效期**内调用（过期返回 `403 SUBSCRIPTION_EXPIRED`）；可在控制台或通过 `POST /redeem` 兑换卡密续期。
:::

::: tip 购买卡密
订阅时长通过 **卡密兑换** 续期。卡密可在 [AWMC 小店](https://m.tb.cn/h.jpNMC2W) 购买。  
兑换：控制台个人中心，或 `POST /redeem`（需登录令牌）。
:::

::: info 机台凭据、隐私脱敏与一次性二维码
- 所有机台凭据均由网关服务端统一管理，**调用方无需也不要传递任何机台标识字段**（传入会被递归丢弃，响应中同样不会返回机台标识或原始凭据）。请求体只需提供业务参数（如 `qrcode`）。
- 舞萌二维码为一码一用：网关对任何携带 `qrcode` 的请求**绝不自动重试**；购票 `/v1/charge` 亦不再先拿二维码去查其他接口。
- 超过 JS 安全整数（`2^53 - 1`）的 ID（如 `circleId`）响应中会转为字符串；请求传参时请直接使用字符串，否则返回 `400`。
:::

::: danger 高风险操作（必读）
以下操作**极可能对账号产生不可逆转的严重后果**，请勿随意调用：

1. **改门**：`POST /v1/kaleidx-scope/upsert`（含兼容别名 `/v1/kaleidx-gate/upsert`、`/v1/profile/kaleidx-gate`）。
2. **未验证收藏品写入**：通过 `POST /v1/item/upsert` 或 `POST /v1/user/upsert-all` 发送 **`itemKind` 为 `4`、`8`、`15` 等未充分验证的收藏品**数据。
3. **地图进度写入**：`POST /v1/user/map-complete`、`POST /v1/user/map-challenge`。

网关不会替你拦截这些请求；调用即视为自行承担风险。
:::

## 1. 服务地址与路径兼容

所有业务路径接在 **网关根地址** 之后，前缀为 **`/v1`**。

- 上游支持 **AWMC API v2 / v2-3 / 2027 渐进兼容**；**原有对外路径保持不变**，并补充了与 Bot 对齐的兼容别名（如 `/v1/profile/*`、`/v1/kaleidx-gate/upsert`、`/v1/select/unlock-plan`）。
- 网关会**自动探测**上游代次（约 60 秒缓存）：`GET /v1/health` 的响应带有 `upstreamVersion` 字段（`v2` 或 `v2-3`）以及 `sessionApi`（当前上游写接口是否为会话制）；加 `?refresh=1` 可强制刷新探测。
- **2027 增量路由平滑降级**：标注 **2027** 的新增 / 恢复接口在当前上游尚未升级前，统一返回 HTTP **`410`**（`code: UPSTREAM_CAPABILITY_MISSING`，`returnCode: 1301`），**不计费、不占配额**；上游升级后自动可用，无需修改调用路径。
- **POST**：使用 **明文 JSON Body**（`Content-Type: application/json`）。zlib / Base64 由网关处理。
- 响应同时包含：
  - 上游字段：`returnCode`、`returnMessage`（成功时附带脱敏后的 `businessData`）
  - 兼容字段：业务成功时 **`code === 0`**，`msg` 尽量可二次 `JSON.parse`

**成功判定（结算与配额）**

| 接口 | 上游成功条件 |
|------|----------------|
| `GET /v1/health` | `returnCode === 0`（ping） |
| 其它业务 | `returnCode === 1` |
| 会话制写接口（v2-3 / 2027 上游） | 见 [§2.3 计费时机](#_2-3-会话制接口的计费时机-v2-3-上游) |

建议新客户端以 `returnCode` 为准；旧客户端可读 `code === 0`。

## 2. 计费、订阅与配额规则

- 下表 **「消耗」**：标识该接口的名义定价与是否需要有效订阅；**0** 表示免费且不占配额。
- 消耗大于 `0` 的接口要求账号处于**订阅有效期**内（过期返回 **403** `SUBSCRIPTION_EXPIRED`），并在业务成功时计入对应 `read` / `write` 配额窗口（每次成功计 1 次，详见[配额与限流](/dev/quota)）。
- 建议普通读请求超时 **30** 秒，写入与 `/v1/user/account-info` 长读建议 **180** 秒（`?sync=1` 同步等待模式建议 200 秒）。
- **会话制写接口**（v2-3 / 2027 上游下的所有写入接口）：**创建会话不结算**，结算时机见 [§2.3](#_2-3-会话制接口的计费时机-v2-3-上游)；上游为旧版 v2 时仍为「业务成功即结算」。

### 2.1 兼容旧路径

| 方法 | 路径 | 消耗 | 说明 |
|------|------|------|------|
| GET | `/v1/health` | 0 | 连通检查（映射 ping；`?refresh=1` 强制重探上游代次） |
| POST | `/v1/user/data` | 2 | 用户基础数据 |
| POST | `/v1/user/region` | 2 | 地区记录 |
| POST | `/v1/user/music` | 4 | 全部成绩 |
| POST | `/v1/user/charge` | 2 | 已持有 Charge（只读） |
| GET | `/v1/charge/queue` | 0 | **占位**：上游已无真实队列，固定返回空 `tasks` |
| POST | `/v1/charge` | 10 / 15 / 25 | 购买一张 Charge（`chargeId`/`charge` = **2 / 3 / 5** 对应 **10 / 15 / 25**；不再用二维码预查 `get-data`） |
| POST | `/v1/update-lx` | 5 | 同步到落雪 LXNS（`key`+`qrcode`；旧字段 `type` 自动忽略） |
| POST | `/v1/update-fish` | 5 | 同步到 Diving-Fish（`token`+`qrcode`） |

配额分类中，`/v1/update-lx` 与 `/v1/update-fish` 属于**读取**（读取成绩并同步到外部服务）；其余写入、删除、清空、购票和社团加入接口属于**写入**。详见[配额与限流](/dev/quota)。

### 2.2 完整新增与扩展路径

#### 基础读写（v2 / v2-3 / 2027）

| 方法 | 路径 | 兼容别名 | 消耗 | 说明 |
|------|------|----------|------|------|
| POST | `/v1/user/preview` | — | 1 | 用户预览 |
| POST | `/v1/user/item-list` | — | 2 | 道具列表 |
| POST | `/v1/user/game-event` | — | 2 | 查询游戏活动事件（**2027 恢复**；升级前返回 410 不计费） |
| POST | `/v1/user/kaleidx-scope` | — | 2 | 读取 Kaleidx Scope 全局开放状态（**2027 恢复**；个人进度见 `/v1/user/account-info`） |
| POST | `/v1/music/upsert` | — | 15 | 上传/覆盖成绩（v2：1–4 条同步；v2-3/2027：**1–20 条，会话制**，见 §2.3） |
| POST | `/v1/music/delete` | — | 10 | 删除成绩（会话制，保留游玩次数累计） |
| POST | `/v1/item/upsert` | — | 20 | 通用道具写入（**高风险见上文**；支持**批量 `itemList`**，旧单件样式自动转换） |
| POST | `/v1/music/unlock` | `/v1/music/unlock-all` | 20 | 一键解锁乐曲 + MASTER + Re:MASTER（**2027**，会话制）；`musicIds?` 省略时上游全选常规 DX 曲，`unlockMaster?` / `unlockRemaster?` 默认 true |
| POST | `/v1/ticket/clear` | — | 5 | 消耗一张持有的票券（会话制；1.60 以合法用票游玩消耗，游玩次数 +1，一次一张；可选 `chargeId`）。持票期间其他资料修改会被拒绝（4007） |
| POST | `/v1/circle/point` | — | 5 | 设置（`point`）或增加（`add`，可为负）本期社团积分，二选一（会话制）；需已加入社团，服务端对单次增量有上限（非首玩约 12），超出返回 5006 |
| POST | `/v1/kaleidx-scope/upsert` | `/v1/kaleidx-gate/upsert`、`/v1/profile/kaleidx-gate` | 30 | 改门（**高风险见上文**；`gateId` 限 **1–6**） |
| POST | `/v1/user/upsert-all` | — | 25 | 组合写入成绩/删成绩/道具（**2027 恢复**，会话制，合计 ≤4 条，拒绝清票与模糊模式，**高风险**） |

#### 单类型道具批量写入（v2-3 / 2027，均会话制、写配额）

以下 8 条路由分别对应单一 `itemKind`，`itemList` 每项只需 `{ itemId, stock, isValid }`（不传 `itemKind`，亦兼容旧写法 `operation: "add" | "del"`）：

| 方法 | 路径 | 消耗 | 说明 |
|------|------|------|------|
| POST | `/v1/item/upsert-music` | 20 | 批量添加或移除乐曲 |
| POST | `/v1/item/upsert-master` | 20 | 批量添加或移除 MASTER 谱面 |
| POST | `/v1/item/upsert-remaster` | 20 | 批量添加或移除 Re:MASTER 谱面 |
| POST | `/v1/item/upsert-icon` | 20 | 批量添加或移除头像 |
| POST | `/v1/item/upsert-title` | 20 | 批量添加或移除称号 |
| POST | `/v1/item/upsert-plate` | 20 | 批量添加或移除姓名框 |
| POST | `/v1/item/upsert-frame` | 20 | 批量添加或移除底板 |
| POST | `/v1/item/upsert-partner` | 20 | 批量添加或移除搭档 |

#### 2027 上游新增只读接口（同步返回、读配额；升级前返回 410 不计费）

| 方法 | 路径 | 消耗 | 参数 | 说明 |
|------|------|------|------|------|
| POST | `/v1/user/account-info` | 6 | `qrcode`、`music?`、`extras?` | 一次登录读取全量账号资料、成绩、道具、好友、社团与 Festa；未拿到项列在 `unavailable`（长超时） |
| POST | `/v1/user/festa` | 2 | `qrcode` | 自己社团的 Festa 积分、排名与奖励状态 |
| POST | `/v1/game/festa` | 2 | `qrcode` | 当前 Festa 活动与各阵营战况（店铺由网关决定，不能指定） |
| POST | `/v1/user/circle` | 2 | `qrcode` | 自己所在社团资料与成员积分榜（成员榜不返回 `userId`） |
| POST | `/v1/user/circle-point` | 2 | `qrcode`、`circleId` | 社团成员积分明细（大数请传字符串） |
| POST | `/v1/user/circle-ranking` | 2 | `qrcode`、`circleId` | 社团上月积分与排名（大数请传字符串） |
| POST | `/v1/user/favorite-item` | 2 | `qrcode`、`kind?`、`nextIndex?`、`isAllFavoriteItem?` | 收藏列表：`kind=1` 收藏乐曲，`kind=2` 收藏对手 |
| POST | `/v1/user/friends` | 2 | `qrcode` | 好友列表（含好友点数与收藏标记） |
| POST | `/v1/user/friend-check` | 2 | `qrcode`、`rivalId` | 检查对方是否已是自己的好友 |
| POST | `/v1/user/card` | 2 | `qrcode` | 旅行卡列表 |
| POST | `/v1/user/recommend-rating` | 2 | `qrcode` | 官方按 Rating 推荐谱面 |
| POST | `/v1/user/recommend-select` | 2 | `qrcode` | 官方推荐选曲 |
| POST | `/v1/user/score-ranking` | 2 | `qrcode`、`competitionId?` | 自己在赛事中的总分与排名 |
| POST | `/v1/game/ranking` | 2 | `qrcode`、`type` | 游戏内排行榜 |
| POST | `/v1/game/music-score` | 2 | `qrcode`、`musicId`、`level`、`type?` | 谱面成绩基准数据 |

#### 会话控制（v2-3 / 2027，消耗 0、读配额）

| 方法 | 路径 | 消耗 | 说明 |
|------|------|------|------|
| POST | `/v1/upsert/continue` | 0 | 确认上传会话。**宽容幂等**：会话已被网关自动确认时直接返回当前状态，不会报错 |
| POST | `/v1/upsert/check` | 0 | 轮询上传会话状态（幂等只读可重试）；`upsert_status=2` 时**触发结算**（见 §2.3） |

#### rival 免会话读取（保留原有路由，读配额）

| 方法 | 路径 | 消耗 | 说明 |
|------|------|------|------|
| POST | `/v1/rival/data` | 2 | 读取对手资料（游戏名等；免扫码直连，无需 `qrcode`，见 §3.9） |
| POST | `/v1/rival/music` | 4 | 拉取对手全部成绩汇总（每曲含每谱明细；无 FC/FS 字段，见 §3.9） |

#### 资源查询（无需账号参数、同步返回、读配额）

| 方法 | 路径 | 兼容别名 | 消耗 | 说明 |
|------|------|----------|------|------|
| POST | `/v1/user/ping` | — | 0 | 游戏连接检查（仅返回 `{ reachable }`，不透出任何机台信息） |
| POST | `/v1/select/categories` | — | 1 | 资源分类列表 |
| POST | `/v1/select/resource` | — | 1 | 按分类分页查询资源（`category` 必填；`id` / `query` / `offset` / `limit` 可选） |
| POST | `/v1/select/music` | — | 1 | 分页查询曲目与谱面常量（含 `charts`，`constant` 定数） |
| POST | `/v1/select/music-unlock-plan` | `/v1/select/unlock-plan` | 1 | 乐曲解锁候选清单（**资源候选**，非账号实时缺失清单） |
| POST | `/v1/select/knowledge` | — | 1 | 跨分类按名称检索资源（**2027**，升级前返回 410 不计费） |

#### 账号资料与社团修改（v2-3 / 2027，均会话制、写配额）

| 方法 | 路径 | 兼容别名 | 消耗 | 说明 |
|------|------|----------|------|------|
| POST | `/v1/music/upsert-fuzzy` | — | 15 | 模糊上传成绩（`dxStar` 半星档 0–7，`dxScore=0` 时生效） |
| POST | `/v1/user/play-count` | `/v1/profile/play-count` | 8 | 设置游玩次数（`playCount` 累计 / `currentPlayCount` 当前版本） |
| POST | `/v1/user/maimile` | `/v1/profile/maimile` | 8 | 设置 maimile 点数（0–99999） |
| POST | `/v1/user/map-stock` | `/v1/profile/map-stock` | 8 | 设置地图库存（0–999） |
| POST | `/v1/user/rating` | `/v1/profile/rating` | 10 | 设置显示 Rating（不提升历史最高） |
| POST | `/v1/user/course-rank` | `/v1/profile/course-rank` | 8 | 设置段位（0–23，同时补通关记录） |
| POST | `/v1/user/class-rank` | `/v1/profile/class-rank` | 8 | 设置阶级（0–25，保留历史最高） |
| POST | `/v1/user/chara-slot` | `/v1/profile/chara-slot` | 8 | 设置出击角色栏（0/1/5 个角色 ID） |
| POST | `/v1/user/character` | `/v1/profile/character` | 8 | 修改角色等级 / 觉醒 / 使用次数 |
| POST | `/v1/user/intimate` | `/v1/profile/intimate` | 8 | 修改搭档亲密度（`partnerId` 用查询返回的 `naviCharaId`） |
| POST | `/v1/user/map-complete` | `/v1/profile/map-complete` | 15 | 直接完成指定地图并补奖励（**高风险**） |
| POST | `/v1/user/map-challenge` | `/v1/profile/map-challenge` | 15 | 推进地图到未获得挑战曲前（不允许进度回退，**高风险**） |
| POST | `/v1/user/login-bonus` | `/v1/profile/login-bonus` | 8 | 设置登录奖励到差一个盖章 |
| POST | `/v1/version/reset` | `/v1/profile/version-reset` | 10 | 重置账号到当前游戏版本（不代替乐曲解锁） |
| POST | `/v1/user/favorite-music` | `/v1/profile/favorite-music` | 8 | 收藏或取消收藏乐曲（**2027**，上限 30 首；`add` / `remove` 至少一个） |
| POST | `/v1/circle/join` | — | 8 | 加入指定的店铺社团（**2027**，需 `circleId`，大数请传字符串） |

### 2.3 会话制接口的计费时机（v2-3 上游）

上游为 **v2-3 / 2027** 时，所有写接口（成绩 / 道具 / 发票 / 资料 / 加入社团）都是**会话制三步**：创建 → 确认 → 轮询。网关把其中两步做掉了：

```
① 创建    POST /v1/music/upsert（等业务接口）
          → 网关转发上游，返回会话对象（upsert_status=0，60 秒确认窗口）
② 确认    网关【自动】立即调用 upsert-continue，无需调用方操作
          → 返回给调用方的响应已是「已确认、后台上传中」（upsert_status=1）
③ 轮询    POST /v1/upsert/check  { "session_id": "..." }     ← 调用方自己做
          → upsert_status: 1 处理中 / 2 完成 / 3 错误
```

**结算规则**（与旧版 v2「成功即结算」不同）：

- **创建与确认阶段不结算**；
- 仅当 `/v1/upsert/check` 返回 `upsert_status === 2`（完成）时，按创建接口的定价**幂等结算一次**（同一 `session_id` 永远只结算一次）；
- `upsert_status === 3`（上传失败）**不计费**；
- `/v1/upsert/check` 与 `/v1/upsert/continue` 本身**消耗为 0**。

**会话响应结构**（`businessData`，创建 / 确认 / 查询均返回）：

```json
{
  "session_id": "32位小写十六进制",
  "upsert_kind": "upsert-music-exact",
  "upsert_status": 1,
  "upsert_message": {
    "text": "后台上传中",
    "phase": "uploading",
    "total_rounds": 2,
    "completed_rounds": 1,
    "estimated_remaining_seconds": 30
  }
}
```

`upsert_message.result`（完成时）含 `verified`、`uploadedMusicCount`、`skippedMusicCount`、`noOp` 等结果字段；失败时读 `upsert_message.error`。**创建成功 ≠ 上传完成**，请务必轮询到终态。

失败终态里 `errorCode` 为 **`5006` / `5007` / `5104`** 时特殊：上游**已把数据写入、只是核对没跑完**（保存验证失败 / 上传中断），**结果可能已落库**——请先核对账号数据（或重查同一 `session_id`）再决定是否重发。

**`?sync=1` 同步模式**：给任何会话制写接口加查询参数 `?sync=1`（如 `POST /v1/music/upsert?sync=1`），网关会代为轮询直到终态（默认预算 180 秒）后**同步返回最终结果**——行为与旧版 v2 的同步语义一致，适合不想实现轮询的简单客户端。

**410 能力缺失**：当接口在当前上游代次不存在时（含 2027 新增/恢复接口在上游升级前），网关返回 `410` 与 `UPSTREAM_CAPABILITY_MISSING`，立即释放配额且不计费。

**字段白名单**：v2-3 / 2027 上游严格校验请求字段，多余字段会返回 `1205`。网关已按接口过滤（旧客户端的历史遗留字段与机台标识字段会被自动剔除），调用方按本文字段表传参即可。

::: tip 控制台可视化
不想自己写轮询界面？登录 [api.wmc.pub 控制台](https://api.wmc.pub/dashboard.html)，侧边栏「**上传会话**」页面可直接查看会话状态（摘要卡 + 状态徽章 + 行内实时刷新，存在处理中会话时每 5 秒自动轮询）；对应 API 见 [§5.2](#_5-2-上传会话查询-需鉴权)。
:::

### 充值 / 票券行为变更

1. `POST /v1/charge` 直接购买 Charge（会话制）；Body 可用 `charge` 或 `chargeId`，**仅允许 2 / 3 / 5**（2倍票 / 3倍票 / 5倍票），分别对应 **10 / 15 / 25**，其它值返回 400。二维码仅用于创建购票会话，不再预查其他接口。
2. `GET /v1/charge/queue` 保留路径但**无真实任务**；请勿依赖队列状态轮询。
3. 查询已持有票券请用 `POST /v1/user/charge`。

## 3. 开放接口调试

在下方 **鉴权设置** 中填入有效令牌，再填写参数测试。

### 3.1 健康检查（不计费）

<ApiDemo
  :options="[
    {
      title: '健康检查',
      method: 'GET',
      path: '/v1/health',
      description: '探测上游是否可用，不产生扣费。成功时 returnCode=0，并双写 code=0。upstreamVersion 标识探测到的上游代次（v2 / v2-3），sessionApi 标识写接口是否为会话制；加 ?refresh=1 强制刷新。',
      response: { returnCode: 0, returnMessage: 'pong', code: 0, msg: 'pong', upstreamVersion: 'v2-3', sessionApi: true }
    },
    {
      title: '游戏连接检查',
      method: 'POST',
      path: '/v1/user/ping',
      paramsIn: 'json',
      description: '不计费。仅返回游戏连通状态 { reachable }，不返回任何机台信息。',
      params: [],
      response: { returnCode: 1, code: 0, businessData: { reachable: true } }
    }
  ]"
/>

### 3.2 用户查询（计费 / JSON Body）

以下接口均为 **POST**，核心字段 **`qrcode`**。

<ApiDemo
  :options="[
    {
      title: '全量账号信息（2027）',
      method: 'POST',
      path: '/v1/user/account-info',
      paramsIn: 'json',
      description: '消耗 6。一次登录读取资料、成绩、道具、好友、社团与 Festa（未拿到的附带数据列在 unavailable）。当前上游未升级前返回 410 不计费。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' },
        { name: 'music', type: 'boolean', required: '选填', desc: '是否读取成绩（默认 true）', value: true },
        { name: 'extras', type: 'boolean', required: '选填', desc: '是否附带社团/Festa/地区/推荐曲（默认 true）', value: true }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 4242, userData: { userName: '某某' }, unavailable: {} } }
    },
    {
      title: '用户基础数据',
      method: 'POST',
      path: '/v1/user/data',
      paramsIn: 'json',
      description: '消耗 2。成功 returnCode=1；msg / businessData 含业务 JSON。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13699208 } }
    },
    {
      title: '用户预览',
      method: 'POST',
      path: '/v1/user/preview',
      paramsIn: 'json',
      description: '消耗 1。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '地区记录',
      method: 'POST',
      path: '/v1/user/region',
      paramsIn: 'json',
      description: '消耗 2。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '全部成绩',
      method: 'POST',
      path: '/v1/user/music',
      paramsIn: 'json',
      description: '消耗 4。响应体积较大。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '已持有 Charge',
      method: 'POST',
      path: '/v1/user/charge',
      paramsIn: 'json',
      description: '消耗 2。只读查询已持有票券，不是商店列表。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '道具列表',
      method: 'POST',
      path: '/v1/user/item-list',
      paramsIn: 'json',
      description: '消耗 2。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: 'Kaleidx Gate 全局开放状态（2027 恢复）',
      method: 'POST',
      path: '/v1/user/kaleidx-scope',
      paramsIn: 'json',
      description: '消耗 2。只读全局开放信息；个人进度在 /v1/user/account-info 的 userKaleidxScopeList。升级前返回 410 不计费。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { gameKaleidxScopeList: [] } }
    }
  ]"
/>

### 3.2b 2027 社团与 Festa（上游升级前返回 410，不计费）

<ApiDemo
  :options="[
    {
      title: '我的社团与成员榜',
      method: 'POST',
      path: '/v1/user/circle',
      paramsIn: 'json',
      description: '消耗 2。返回社团资料与成员积分榜（成员榜不返回 userId；超长 circleId 自动转为字符串）。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { circleId: '9007199254740993123', circleName: '某社团', circlePointRankingList: [{ rank: 1, userName: '某某', point: 1200 }] } }
    },
    {
      title: '我的 Festa 状态',
      method: 'POST',
      path: '/v1/user/festa',
      paramsIn: 'json',
      description: '消耗 2。返回自己社团的 Festa 积分、排名与奖励领取状态。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userFestaData: {} } }
    },
    {
      title: '加入店铺社团（会话制）',
      method: 'POST',
      path: '/v1/circle/join',
      paramsIn: 'json',
      description: '消耗 8（写配额，会话制）。超过 2^53-1 的 circleId 必须以字符串传递。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' },
        { name: 'circleId', type: 'string', required: '必填', desc: '目标店铺社团 ID（建议字符串）', value: '' }
      ],
      response: { returnCode: 1, code: 0, autoConfirmed: true, gatewayBilling: { deferred: true, settleOn: '/v1/upsert/check' }, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    }
  ]"
/>

### 3.3 购买 Charge 与队列占位

<ApiDemo
  :options="[
    {
      title: '购买 Charge',
      method: 'POST',
      path: '/v1/charge',
      paramsIn: 'json',
      description: '按 chargeId 计费：2→10 / 3→15 / 5→25。映射 upsert-ticket；可用 charge 或 chargeId（仅允许 2/3/5：2倍票 / 3倍票 / 5倍票）。会话制，二维码只用于创建会话。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码内容', value: '' },
        { name: 'chargeId', type: 'integer', required: '必填', desc: 'Charge ID（仅允许 2/3/5：2倍票 / 3倍票 / 5倍票；也可用字段名 charge）', value: 2 }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '充值队列（占位）',
      method: 'GET',
      path: '/v1/charge/queue',
      description: '不计费。上游已无真实队列，返回空 tasks。',
      response: { code: 0, returnCode: 1, tasks: [], workers: 0, msg: '上游已无充值队列' }
    }
  ]"
/>

### 3.4 成绩写入（传歌曲）— 详细说明

> **不要和** `POST /v1/user/music`（**查询**全部成绩）搞混。  
> **写入 / 覆盖**请用 `POST /v1/music/upsert`；**删除**用 `POST /v1/music/delete`；**模糊上传**用 `POST /v1/music/upsert-fuzzy`。

#### 一次请求能干什么？

- Body 里带 `qrcode` + `musicList`（数组）。
- `musicList` 长度：**v2 上游 1～4 条**；**v2-3 / 2027 上游 1～20 条**（服务端自动分轮）。
- 每一项用 **`(musicId, level)`** 唯一确定一条谱面成绩。
- 消耗 **15**；**v2 上游**成功条件为 `returnCode === 1`（同步返回）；**v2-3 / 2027 上游**为会话制（见 §2.3），返回会话对象后轮询 `/v1/upsert/check`，或加 `?sync=1` 同步等待。

#### `level`（难度）

| 值 | 难度 |
|---:|------|
| 0 | BASIC |
| 1 | ADVANCED |
| 2 | EXPERT |
| 3 | MASTER |
| 4 | Re:MASTER |
| 10 | 宴会场 UTAGE |

#### 精确 / 模糊两种模式（最容易搞错）

**v2 上游**（旧契约，`fuzzy` 布尔开关）：

| 模式 | `fuzzy` | `achievement` | `dxScore` 含义 |
|------|---------|---------------|----------------|
| **精确** | `false` | 目标达成率，如 `100.9444` | **实际 DX 分数**（如 `2947`） |
| **模糊** | `true` | 希望达到的**最低**达成率 | **DX 星级 0～5**（不是实际 DX 分！） |

**v2-3 / 2027 上游**（新契约，精确 / 模糊拆成两个接口）：

| 接口 | 说明 |
|------|------|
| `/v1/music/upsert`（→ `upsert-music-exact`） | 精确模式：`achievement` 推荐协议整数（`100% = 1000000`）；`dxScore` 为实际 DX 分，不得超过谱面上限 |
| `/v1/music/upsert-fuzzy`（→ `upsert-music-fuzzy`） | 模糊模式：`dxStar` **半星档 0～7**（`dxScore=0` 时生效） |

`dxStar` 最低完成度：`0` 不限 · `1` 85% · `1.5` 87.5% · `2` 90% · `2.5` 91.5% · `3` 93% · `3.5` 94% · `4` 95% · `4.5` 96% · `5` 97% · `5.5` 98% · `6` 99% · `6.5` 99.5% · `7` 100%。

::: tip 旧客户端兼容
v2 时代「`musicList` 项内 `fuzzy: true`」的老写法在 v2-3 / 2027 上游下仍可用——网关检测到后会**自动改投** `upsert-music-fuzzy` 并清理该字段；`fuzzy` 标记必须整批一致，否则返回 400。
:::

#### Combo / Sync 枚举

- Combo：`none` / `fc` / `fcp` / `ap` / `app`（v2 可传字符串；v2-3 / 2027 传整数 0～4）
- Sync：`none` / `fs` / `fsp` / `fsd` / `fsdp` / `sync`（v2 可传字符串；v2-3 / 2027 传整数 0～5）

#### 最小可用示例（精确模式）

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

#### 模糊模式示例（`dxStar` 半星档）

```json
{
  "qrcode": "SGWCMAID...",
  "musicList": [
    { "musicId": 11176, "level": 2, "achievement": 1000000, "dxScore": 0, "dxStar": 3, "comboStatus": 2, "syncStatus": 0 }
  ]
}
```

`musicId` 必须换成当前版本真实存在的曲目 ID，否则上游可能返回 `5004`；`dxScore` 超过谱面上限返回 `5009`。

更完整的字段表与示例也可在 [API 调试 / Swagger](/dev/api-docs) 中打开 **Score → `/v1/music/upsert`** 查看。

<ApiDemo
  :options="[
    {
      title: '上传成绩（精确）',
      method: 'POST',
      path: '/v1/music/upsert',
      paramsIn: 'json',
      description: '消耗 15。v2：1～4 条同步返回；v2-3/2027：1～20 条，会话制——返回会话对象（upsert_status=1），请轮询 /v1/upsert/check 或加 ?sync=1。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'musicList', type: 'array', required: '必填', desc: '成绩数组（最多 20 条）', value: [{ musicId: 11479, level: 3, achievement: 1005000, dxScore: 2100, comboStatus: 4, syncStatus: 0 }] }
      ],
      response: { returnCode: 1, code: 0, autoConfirmed: true, gatewayBilling: { deferred: true, settleOn: '/v1/upsert/check' }, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    },
    {
      title: '上传成绩（模糊星级）',
      method: 'POST',
      path: '/v1/music/upsert-fuzzy',
      paramsIn: 'json',
      description: '消耗 15。dxStar 半星档 0–7（dxScore=0 时生效）；dxScore 超上限或传错位置会 5009/1205。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'musicList', type: 'array', required: '必填', desc: '成绩数组（项含 dxStar）', value: [{ musicId: 11176, level: 2, achievement: 1000000, dxScore: 0, dxStar: 3, comboStatus: 2, syncStatus: 0 }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'c3d4...', upsert_status: 1 } }
    },
    {
      title: '删除成绩',
      method: 'POST',
      path: '/v1/music/delete',
      paramsIn: 'json',
      description: '消耗 10。每项只能有 musicId + level；会话制，删除后保留成绩记录与游玩次数累计。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'musicList', type: 'array', required: '必填', desc: '待删成绩', value: [{ musicId: 799, level: 4 }] }
      ],
      response: { returnCode: 1, code: 0 }
    }
  ]"
/>

### 3.4b 会话轮询（v2-3 / 2027 上游）

会话制写接口返回的 `businessData.session_id` 用在这两个接口上：

<ApiDemo
  :options="[
    {
      title: '轮询会话状态（结算点）',
      method: 'POST',
      path: '/v1/upsert/check',
      paramsIn: 'json',
      description: '消耗 0。幂等只读可重试；upsert_status=2 时结算该会话费用（gatewayBilling.billed=true），status=3 失败不计费。断线后可凭 session_id 续查。',
      params: [
        { name: 'session_id', type: 'string', required: '必填', desc: '创建会话时返回的 session_id', value: '' }
      ],
      response: { returnCode: 1, code: 0, gatewayBilling: { billed: true, cost: 15 }, businessData: { session_id: 'a1b2...', upsert_status: 2, upsert_message: { result: { verified: true, uploadedMusicCount: 1 } } } }
    },
    {
      title: '确认会话（宽容幂等）',
      method: 'POST',
      path: '/v1/upsert/continue',
      paramsIn: 'json',
      description: '消耗 0。通常无需调用——网关在创建时已自动确认；手动重复调用不会报错，会直接返回当前会话状态。',
      params: [
        { name: 'session_id', type: 'string', required: '必填', desc: '会话 ID', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'a1b2...', upsert_status: 1 } }
    }
  ]"
/>

### 3.5 高风险写入与单类型道具（请先阅读顶部警告）

#### 道具写入契约

支持**批量 `itemList`**（同 `itemKind`/`itemId` 不重复）：

```json
{
  "qrcode": "SGWCMAID...",
  "itemList": [
    { "itemKind": 5, "itemId": 10030, "stock": 1, "isValid": true }
  ]
}
```

- `itemKind`：1 姓名牌 / 2 称号 / 3 头像 / 4 礼物（高风险）/ 5 乐曲 / 6 MASTER / 7 Re:MASTER / 10 搭档 / 11 底板
- 普通道具 `stock=1, isValid=true` 拥有、`stock=0, isValid=false` 移除
- 礼物（`itemKind=4`）的 `stock` 为**绝对库存**（非负整数），`itemId` 编码 = 来源类型 × 1000000 + 资源 ID
- 单类型路由（`/v1/item/upsert-{music,master,remaster,icon,title,plate,frame,partner}`）无需传 `itemKind`（传入会被网关自动剔除），同样支持 `operation: "add" | "del"` 自动转换
- 全部跳过时上游返回 `noOp=true`，不上传

::: tip 旧样式兼容
v2 时代的单件写法 `{ "itemKind": 2, "itemId": 11, "operation": "add" }`（`operation`：`add` / `del`）在 v2-3 / 2027 上游下仍可用，网关自动转换为单元素 `itemList`。
:::

<ApiDemo
  :options="[
    {
      title: '改门（高风险）',
      method: 'POST',
      path: '/v1/kaleidx-scope/upsert',
      paramsIn: 'json',
      description: '消耗 30。【高风险】改门极可能对账号造成不可逆严重后果。兼容别名 /v1/kaleidx-gate/upsert、/v1/profile/kaleidx-gate；gateId 仅允许 1–6，字段为 gateList。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'gateList', type: 'array', required: '必填', desc: '[{gateId, isGateFound, isKeyFound}]（gateId 限 1–6，两个布尔至少一项）', value: [{ gateId: 1, isGateFound: true, isKeyFound: true }] }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '道具写入（批量，高风险种类）',
      method: 'POST',
      path: '/v1/item/upsert',
      paramsIn: 'json',
      description: '消耗 20。【高风险】itemKind 为 4/8/15 等时极可能对账号造成不可逆严重后果。支持批量 itemList（旧样式 itemKind/itemId/operation 自动转换）。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'itemList', type: 'array', required: '新契约', desc: '[{itemKind, itemId, stock, isValid}]', value: [{ itemKind: 2, itemId: 11, stock: 1, isValid: true }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'e5f6...', upsert_status: 1 } }
    },
    {
      title: '单类型道具写入（示例：乐曲解锁）',
      method: 'POST',
      path: '/v1/item/upsert-music',
      paramsIn: 'json',
      description: '消耗 20。单类型路由不用传 itemKind；其余 -master / -remaster / -icon / -title / -plate / -frame / -partner 用法相同。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'itemList', type: 'array', required: '必填', desc: '[{itemId, stock, isValid}]（亦支持 operation: add/del）', value: [{ itemId: 10030, stock: 1, isValid: true }] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'e5f6...', upsert_status: 1 } }
    }
  ]"
/>

### 3.6 成绩上传到第三方

<ApiDemo
  :options="[
    {
      title: '上传到落雪 LX',
      method: 'POST',
      path: '/v1/update-lx',
      paramsIn: 'json',
      description: '消耗 5（读配额）。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'key', type: 'string', required: '必填', desc: 'LXNS X-User-Token', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    },
    {
      title: '上传到 DivingFish',
      method: 'POST',
      path: '/v1/update-fish',
      paramsIn: 'json',
      description: '消耗 5（读配额）。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'token', type: 'string', required: '必填', desc: '水鱼 Import-Token', value: '' }
      ],
      response: { returnCode: 1, code: 0 }
    }
  ]"
/>

### 3.7 资源查询（v2-3 / 2027 上游）

无需账号参数（不用传 `qrcode`），同步返回，每接口消耗 1（读配额）：

<ApiDemo
  :options="[
    {
      title: '曲目与谱面常量',
      method: 'POST',
      path: '/v1/select/music',
      paramsIn: 'json',
      description: '消耗 1。分页查询曲目：每项含名称/类型/版本与 charts（level、constant 定数、maxDxScore）。多项条件取交集。',
      params: [
        { name: 'query', type: 'string', required: '选填', desc: '曲名关键词（不区分大小写）', value: 'PANDORA' },
        { name: 'level', type: 'integer', required: '选填', desc: '难度 0–4', value: '' },
        { name: 'offset', type: 'integer', required: '选填', desc: '默认 0', value: 0 },
        { name: 'limit', type: 'integer', required: '选填', desc: '默认 10，最大 20', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { total: 1, items: [{ id: 11479, name: 'PANDORA PARADOXXX', charts: [{ level: 3, constant: '13.9', maxDxScore: 2100 }] }] } }
    },
    {
      title: '按分类查询资源',
      method: 'POST',
      path: '/v1/select/resource',
      paramsIn: 'json',
      description: '消耗 1。category 取自 /v1/select/categories（partner / title / icon 等），支持 query 关键词与分页。',
      params: [
        { name: 'category', type: 'string', required: '必填', desc: '资源分类（先查 /v1/select/categories）', value: 'partner' },
        { name: 'query', type: 'string', required: '选填', desc: '名称关键词', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { category: 'partner', total: 0, items: [] } }
    },
    {
      title: '跨分类名称检索（2027）',
      method: 'POST',
      path: '/v1/select/knowledge',
      paramsIn: 'json',
      description: '消耗 1。跨全部资源分类按名称检索。当前上游升级前返回 410 不计费。',
      params: [
        { name: 'query', type: 'string', required: '选填', desc: '名称关键词', value: 'PANDORA' },
        { name: 'offset', type: 'integer', required: '选填', desc: '默认 0', value: 0 },
        { name: 'limit', type: 'integer', required: '选填', desc: '默认 10，最大 20', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { total: 1, items: [] } }
    }
  ]"
/>

### 3.8 账号资料修改（会话制）

示例：设置游玩次数 / Rating / 收藏乐曲。其余接口（`maimile`、`character`、`map-*` 等）见 [§2.2 账号资料与社团修改表](#_2-2-完整新增与扩展路径)，均支持 `/v1/profile/*` 兼容别名，均为会话制（同 §2.3：创建 → 自动确认 → 轮询）：

<ApiDemo
  :options="[
    {
      title: '设置游玩次数',
      method: 'POST',
      path: '/v1/user/play-count',
      paramsIn: 'json',
      description: '消耗 8（别名 /v1/profile/play-count）。playCount（累计）与 currentPlayCount（当前版本）至少传一个；当前版本次数不得超过累计。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'playCount', type: 'integer', required: '至少一项', desc: '累计游玩次数', value: 100 },
        { name: 'currentPlayCount', type: 'integer', required: '至少一项', desc: '当前版本次数', value: 10 }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'b7c8...', upsert_status: 1 } }
    },
    {
      title: '设置显示 Rating',
      method: 'POST',
      path: '/v1/user/rating',
      paramsIn: 'json',
      description: '消耗 10（别名 /v1/profile/rating）。仅改显示 Rating，不提升历史最高。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'playerRating', type: 'integer', required: '必填', desc: '目标 Rating', value: 15000 }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'b7c8...', upsert_status: 1 } }
    },
    {
      title: '收藏或取消收藏乐曲（2027）',
      method: 'POST',
      path: '/v1/user/favorite-music',
      paramsIn: 'json',
      description: '消耗 8（别名 /v1/profile/favorite-music）。收藏上限 30 首；当前上游升级前返回 410 不计费。',
      params: [
        { name: 'qrcode', type: 'string', required: '必填', desc: '二维码', value: '' },
        { name: 'add', type: 'array', required: '至少一项', desc: '要收藏的 musicId 数组', value: [799] },
        { name: 'remove', type: 'array', required: '至少一项', desc: '要取消收藏的 musicId 数组', value: [] }
      ],
      response: { returnCode: 1, code: 0, businessData: { session_id: 'd9e0...', upsert_status: 1 } }
    }
  ]"
/>

### 3.9 rival 免会话成绩读取（保留原有路由）

> **2026-10-17 起**，网关保留原有的两条免扫码对手读取路由：不需要
> 二维码（`qrcode`），直接按**好友码**（即 `userid`）拉取对手资料与成绩。
>
> **官方协议天生限制**：rival 成绩只有**达成率 + DX 分**，没有 FC / FS /
> 同步状态字段；响应可能含 `musicId=0` 幽灵条目与 `achievement=0` 空成
> 绩，调用方需过滤。

<ApiDemo
  :options="[
    {
      title: '对手资料',
      method: 'POST',
      path: '/v1/rival/data',
      paramsIn: 'json',
      description: '消耗 2。rivalId 即目标好友码；userId（拉取方）可省略，缺省 = rivalId（自拉）。',
      params: [
        { name: 'rivalId', type: 'integer', required: '必填', desc: '目标好友码（= userid，大数可传字符串）', value: '' },
        { name: 'userId', type: 'integer', required: '可选', desc: '拉取方 uid，缺省 = rivalId（自拉）', value: '' }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13225939, userRivalData: { rivalId: 13225939, rivalName: '某某玩家' } } }
    },
    {
      title: '对手成绩汇总',
      method: 'POST',
      path: '/v1/rival/music',
      paramsIn: 'json',
      description: '消耗 4。每曲含 userRivalMusicDetailList（level / achievement 万分制 / deluxscoreMax）；服务端实测一次返回全量，nextIndex=0 表示结束。',
      params: [
        { name: 'rivalId', type: 'integer', required: '必填', desc: '目标好友码（= userid）', value: '' },
        { name: 'userId', type: 'integer', required: '可选', desc: '拉取方 uid，缺省 = rivalId（自拉）', value: '' },
        { name: 'nextIndex', type: 'integer', required: '可选', desc: '分页游标（默认 0）', value: 0 },
        { name: 'maxCount', type: 'integer', required: '可选', desc: '每页上限（默认 50，1–100）', value: 50 },
        { name: 'includeUtage', type: 'boolean', required: '可选', desc: '附带宴场 level 10（默认 false）', value: false }
      ],
      response: { returnCode: 1, code: 0, businessData: { userId: 13225939, rivalId: 13225939, nextIndex: 0, userRivalMusicList: [ { musicId: 18, userRivalMusicDetailList: [ { level: 3, achievement: 997601, deluxscoreMax: 529 } ], length: 1 } ] } }
    }
  ]"
/>

**字段说明**

- `achievement`：万分制整数（`997601` = 99.7601%）；`deluxscoreMax` 为 DX 分。
- `level`：`0`–`4` = BASIC–Re:Master；宴场为 `10`（仅 `includeUtage: true` 时返回）。
- `musicId >= 10000` 为 DX 谱面，`< 10000` 为标准谱。
- 计费按 **read 配额**；上游失败（如密钥轮换后未更新基线）返回 `errorCode` 5110–5113 的 `SdgbError`。

**curl 示例**

```bash
curl -X POST https://api.wmc.pub/v1/rival/music \
  -H "Authorization: Bearer <你的令牌>" \
  -H "Content-Type: application/json" \
  -d '{"rivalId": 13225939}'
```

## 4. 公开 JSON 目录

```http
GET https://api.wmc.pub/api/docs
```

返回全部开放路径、方法、消耗、配额分类、兼容别名、2027 状态与收藏品图鉴接口列表；控制台 `#api` 页直接渲染该目录。

## 5. 调用用量与失败率

### 5.1 用量与配额（需鉴权）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/me/quota` | 本人 `read` / `write` 的 15m / 1h / 5h 配额窗口（别名 `/quota`） |
| GET | `/me/usage` | 本人调用明细分页 |
| GET | `/me/usage/stats` | 本人日粒度统计；`days`=7/14/30 |

### 5.2 上传会话查询（需鉴权）

v2-3 / 2027 上游下本人的上传会话（也可在**控制台侧边栏「上传会话」页面**可视化查看：状态徽章、实时刷新、自动轮询）：

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/me/upsert-sessions` | 本人会话分页（`limit` 默认 50 / `offset` / `status` 0-3），响应含 `summary` 状态汇总（pending/processing/completed/failed/billed） |
| POST | `/me/upsert-sessions/refresh` | Body `sessionId`：向上游实时查询该会话并同步表内状态；`upsert_status=2` 时幂等结算；上游异常时仍返回表行 + `error` 字段 |

### 5.3 失败率（半小时精度）

| 方法 | 路径 | 鉴权 | 范围 |
|------|------|------|------|
| GET | `/usage/failure-rate` | 无需 | 全站 |
| GET | `/me/usage/failure-rate` | Bearer | 本人 |

固定近 7 天、30 分钟一桶。`codeZero` 表示业务成功计数（ping 的 `returnCode=0` 或其它业务的 `1`）。

## 6. 常见错误

| HTTP / returnCode | 说明 |
|------|------|
| **400** | 参数缺失/类型不合法，或传入超过 JS 安全范围的大整数（如 `circleId` 请改用字符串） |
| **401** | 令牌缺失或无效 |
| **403** | 订阅未生效或已过期（`SUBSCRIPTION_EXPIRED`），或无权访问 |
| **410** | 接口在当前上游代次暂不可用（`UPSTREAM_CAPABILITY_MISSING`，如 2027 路由升级前返回 `returnCode: 1301`；不计费、不占配额） |
| **429** | 触发个人或全站配额限制（参考 `Retry-After` 与 `X-Quota-Reset`） |
| **4001** 等 | 上游业务错误（如用户正在登录中），见 `returnMessage` |
| **5004 / 5009** | 谱面不存在 / DX 分超出谱面上限 |
| **5101 / 5106** | 会话不存在或已清理 / 会话未在 60 秒内确认（网关自动确认下罕见） |
| **5110–5113** | rival 免会话直连失败（网络 / HTTP 非 200 / 响应解密失败 / 响应异常） |
| **5006 / 5007 / 5104** | 上游保存验证失败 / 上传中断（会话终态）——**数据可能已落库**，请先核对账号数据，勿盲目重发 |
| **502 / 504** | 上游不可用或超时（不计费；携带 `qrcode` 的请求绝不自动重试） |

::: tip 建议
先调用 **`/v1/health`**（看 `upstreamVersion` 判断上游代次）；再调用查询类接口。  
购买票券用 **`/v1/charge`**，不要依赖 **`/v1/charge/queue`**。  
会话制写接口拿到 `session_id` 后**务必轮询** `/v1/upsert/check` 到 `upsert_status` 为 2/3；忘记轮询不会丢结果（会话保留在上游，可随时续查），但结算只发生在轮询看到 `2` 时。  
切勿在日志中记录二维码与第三方 Token。
:::

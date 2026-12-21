# 反馈问题与建议

遇到 Bot、论坛、下载站、谱面预览等的问题，或者有想要的新功能，都可以交到 **[论坛反馈中心](https://bbs.wmc.pub/issues/)**。
每条反馈都有编号（例如 `BOT-12`）和处理状态，团队修好后你会在论坛收到提醒。

## 在 QQ 里直接反馈

先用 `qbind` 绑定论坛账号，然后：

| 指令 | 作用 |
|---|---|
| `反馈 <内容>` | 生成预览，**再发 `确认反馈` 才会提交**（2 分钟内有效） |
| `反馈 下载站 建议 <内容>` | 指定项目和类型（可省略，Bot 会按内容自动识别） |
| `反馈 私密 <内容>` | 涉及账号信息时使用，只有你和管理团队能看到 |
| `我的反馈` | 查看最近提交的反馈和状态 |
| `反馈进度 BOT-12` | 查看某一条反馈的详情 |

- 项目：`Bot`、`论坛`、`下载站`、`谱面预览`、`API`、`AWMCNET`、`Wiki`、`直流会馆`
- 类型：`bug`（问题）、`建议`、`优化`、`求助`
- 每人每 60 秒最多提交 1 条，每天 5 条。

示例：

```
反馈 发送 b50 后提示生成失败，昨晚 9 点开始的
确认反馈
```

::: warning 注意
不要在反馈里附带机台二维码、Token、密码。截图可以在提交后打开帖子链接补充。
:::

## 在论坛提交

打开 [反馈中心](https://bbs.wmc.pub/issues/) → 「提交反馈」，选项目、选类型，按表单填写即可。
提交前会自动显示相似的反馈：如果已经有人提过，直接去那条帖子**投票**，票数会影响处理优先级。

各项目的直达链接：

- [AWMC Bot](https://bbs.wmc.pub/issues/new?project_id=9)
- [论坛](https://bbs.wmc.pub/issues/new?project_id=10)
- [下载站](https://bbs.wmc.pub/issues/new?project_id=11)
- [谱面预览](https://bbs.wmc.pub/issues/new?project_id=12)
- [AWMC API](https://bbs.wmc.pub/issues/new?project_id=13)
- [AWMCNET](https://bbs.wmc.pub/issues/new?project_id=14)
- [Wiki 文档纠错](https://bbs.wmc.pub/issues/new?project_id=15)
- [直流会馆](https://bbs.wmc.pub/issues/new?project_id=16)

## 处理状态

| 状态 | 含义 |
|---|---|
| 待处理 | 刚提交，等待团队查看 |
| 已确认 / 需要补充 | 团队已看到；「需要补充」时请回帖补充信息（14 天没回复会自动关闭） |
| 已计划 / 处理中 | 已排进计划或正在处理 |
| 待验证 | 已修复上线，请你确认；回复「已解决」或在帖子上点「确认已解决」 |
| 已完成 / 已关闭 | 已修复、已实现，或不予处理 / 重复 |

进度也可以在 [看板](https://bbs.wmc.pub/issues/board) 和 [路线图](https://bbs.wmc.pub/issues/roadmap) 查看。

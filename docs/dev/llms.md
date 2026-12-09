---
description: 本站 AI 问答、国内外网页 AI 入口、llms.txt 与每页 Markdown 原文，方便大模型阅读 AWMC 文档
---

# 🤖 AI 问答与 llms.txt

本站对大语言模型（LLM）做了适配：你可以直接在站内问 AI，也可以把文档交给 DeepSeek、豆包、Kimi、ChatGPT、Claude 等网页 AI，或者在自己的程序 / Agent 里读取纯文本版本的文档。

## ✨ 站内问 AI

每个页面右下角都有 **✨ 问 AI** 按钮（文档页顶部也有一个）。AI 会先在本站文档里检索与问题相关的段落，再结合你当前所在的页面作答，并在回答末尾附上参考的文档链接。

::: tip 问答范围
站内 AI 仅回答与 AWMC 及本站文档所述服务直接相关的问题（包括舞萌 DX / Phigros 查分、指令用法、BREAK 与炒 BREAK 股市、年度回顾与成就墙、群管理后台、谱面下载与 AstroDX、开发者 API、群规与赞助等）。无关话题、角色扮演，以及通用写作、翻译或无关编程等代做任务会被礼貌拒绝。

若问题属于 AWMC 范畴但文档未提到，AI 会直接提示「文档里没有提到」并引导去论坛或交流群咨询，不会凭空编造。
:::

::: warning 注意
回答由 AI 根据文档自动生成，可能出错。涉及计费、协议、封禁等重要事项，请以文档原文为准。
:::

如果站内 AI 暂时不可用，对话框会提供外部 AI 入口，优先列出 DeepSeek、豆包、Kimi，之后是 ChatGPT、Claude。国内 AI 入口会复制包含你的问题、当前页面与完整文档链接的提问，再打开官网；请按提示粘贴。

## 📋 复制本页 / 在网页 AI 中打开

文档页标题上方的按钮及「更多选项」菜单：

| 按钮 | 作用 |
| --- | --- |
| 📋 复制本页 | 把本页的 Markdown 原文复制到剪贴板，可以直接粘贴给任何 AI |
| 📄 查看 Markdown 原文 | 在新标签页打开本页的 `.md` 版本 |
| 💬 复制提问并打开 DeepSeek / 豆包 / Kimi | 复制「请阅读本页」的提问与文档链接，再打开官网；需要手动粘贴，可能需要登录 |
| 💬 在 ChatGPT / Claude 中打开 | 保留 URL 预填提问的入口；是否接受预填以对方网站实际行为为准 |

::: tip 复制与网页读取
国内 AI 入口不依赖未经确认的 URL 预填参数，不会自动发送提问。如果浏览器不允许自动复制，页面会显示可手动复制的完整提问，不会误报「已复制」。

链接可访问不代表 AI 一定能读取网页；若对方无法读取文档，请回本站使用「复制本页」，将 Markdown 原文直接粘贴过去。外部 AI 是第三方服务，站内问答规则不代表它们的行为承诺。
:::

## 📄 给 LLM 读的文件

| 地址 | 内容 |
| --- | --- |
| [`/llms.txt`](https://wiki.awmc.team/llms.txt) | 全站文档目录，遵循 [llmstxt.org](https://llmstxt.org/) 规范 |
| [`/llms-full.txt`](https://wiki.awmc.team/llms-full.txt) | 全部中文文档合并成的一个纯文本文件 |
| 页面地址 + `.md` | 单个页面的 Markdown 原文，例如 [`/guide/bot/intro.md`](https://wiki.awmc.team/guide/bot/intro.md) |

在自己的 Bot、Agent 或 Cursor 等工具里接入 AWMC 文档时，推荐直接把 `https://wiki.awmc.team/llms-full.txt` 作为上下文来源。

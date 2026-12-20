# @Awi: AI Assistant

::: tip In one sentence
Awi (艾薇) is the official mascot and digital archive keeper of AWMC TEAM. You don't need to memorize commands: **just tell her what you want in plain language**, and she will run Bot features, find songs and analyze your scores for you.
Original character post: [Awi (艾薇)](https://bbs.wmc.pub/threads/awi.360/) (Chinese).
:::

::: warning Available to everyone · Free for a limited time · Answers may be wrong
- Awi is now **available to everyone**. **Free for a limited time**: asking Awi costs no BREAK (commands she runs for you are still charged at their normal price).
- Awi's answers are AI-generated and **may be wrong**. Scores and numbers come from your real data; check song candidates yourself.
- Values on this page are defaults; the Bot's prompts take precedence.
:::

[[toc]]

## 1. How to call her

- **Group chat**: **@ the bot** and then state your request in natural language (on the official QQ bot, group messages are already @-mentions).
- **Private chat**: just state your request.

::: info Relationship with regular commands
Awi only takes over when the message is **not any existing command**. Regular commands work as before, e.g. `b50` and `查歌 xxx`.
:::

## 2. Cost

| Item | Rule |
|------|------|
| Awi answer | **Free for a limited time**; afterwards each successful answer costs **BREAK**, default **5**; the Bot's prompt is authoritative |
| Not charged | Rejected, failed or timed-out requests are not charged |
| Free | Free windows and FREEDOM cards are waived as usual |
| Insufficient balance | The Bot tells you your balance is too low |
| Commands Awi runs for you | Still billed at **that command's own price** |

## 3. What she can do

### 3.1 Run almost any Bot feature in one sentence

| You can say | Notes |
|------|------|
| `看看我的社团` | Read-only / display / mini-games run directly |
| `来张 b50` | Same as above |
| `13+ 定数表` | Same as above |
| `开一局猜歌` | Same as above |

### 3.2 Account actions that need a QR code

For invoices, score uploads, PC count updates, profile changes and similar actions, Awi will **start** the flow for you. Then you send your own maimai QR code; scanning it is your personal confirmation.

::: warning Invoices are irreversible
Once issued, a ticket must be used on a machine and cannot be stockpiled. The invoice command shows this warning before you scan, so read it first.
:::

### 3.3 Actions without a QR code that are irreversible or cost BREAK

For transfers, red packets, unbinding, stock trading, settings changes, and costly features such as image generation and roasts, Awi only gives you a **button**. Admin commands are never started by Awi. The action runs only after you press it yourself.

### 3.4 Finding songs from vague memories

For example:

```text
应该是 14，曲绘是一个绿皮肤肌肉男骑摩托
```

(Roughly: "probably level 14, jacket is a green-skinned muscle guy riding a motorcycle.")

Awi returns a collage of candidate jackets. Please check them yourself. For more precise search, see [Command Reference · Song Search](/en/guide/bot/advanced#_2-2-song-search).

### 3.5 In-depth score analysis

- **B50 structure, floor, and push planning**: e.g. which charts to push to reach a target rating.
- **Statistics filtered by level / constant / category / version**: e.g. which level-14 songs you have not cleared yet, or your average achievement on Touhou songs.
- **Score and PC trends**.
- **Chart constant honesty check**: comparing the listed constant with the fitted constant.
- **Foundation / weak-point analysis**.

### 3.6 Chart reading {#chart-reading}

Awi opens the real chart and tells you the time, measure, buttons and speed of a section, then how to practise it.

| How to ask | Example |
|------|------|
| Not sure what to ask | `这谱难在哪` (what makes this chart hard) |
| By pattern | `BLACKBOX 那段纵连怎么打` (jacks; trills, spins, sweeps, BREAK runs, slide chains and more also work) |
| By position | `1 分 20 秒那段怎么打`, `第 78 小节是什么` |
| By rank course | `真二段考什么`, `真二段 rpg 转圈癖了怎么办` |

UTAGE charts are not supported yet, and chart reading is unavailable while you are taking part in a mini-game.

### 3.7 Images and collectibles

- **Attach images when you @Awi**: she reads the image first (transcribes the text, understands the picture), says in a sentence or two what it is, then answers; Japanese is translated with game terms.
  For example, send a screenshot of a JP wiki title table and ask whether CN has them: she checks each against CN data and explains conditions, release timing and whether you own it.
- **Titles / collectibles**: "how do I get title XX", "which rainbow titles am I missing".
- Images containing a maimai QR code are never sent to image recognition; send the QR code on its own. Image reading is enabled by admins and may cost extra.

### 3.8 Other

- Random song picks.
- Song information lookup, including [which area unlocks a song](/en/guide/bot/commands#map-songs).
- Explaining how commands work.

## 4. Context and reset

- Awi **remembers the last 14 days** of your conversations, separately for each person, so you can follow up with "the second one" or "that song from last time".
- In private chat she sees everything you said in groups and in private; in a group she only continues the group conversation, so **private messages never surface in a group**.
- Small things you mention, like favorite songs, charts you are practicing, or rating goals, are **kept long-term** and used in both groups and private chat (no real names, schools, phone numbers, or other personal details). Ask her to forget something, or send **`清空记忆`** to clear the chat history and what she remembers; affinity is kept.
- You can also just **chat** with her. She keeps it short in groups to avoid flooding; for longer talks or detailed analysis, message her privately.
- Chatting raises your **affinity** (it never drops and has a daily cap), and she talks more warmly as it grows. @ her with **`好感度`** to check it, or tell her what to call you and she will remember.
- Send **`清空记忆`** (clear memory) to start over.
- If a request is ambiguous, Awi asks **one** clarifying question and offers buttons to choose from.

## 5. Rules

- She does **not discuss** politics, pornography, violence, illegal activity, or self-harm, and does **not provide** content unsuitable for minors.
- Awi is a friend to everyone and does not role-play as a partner. She also does not write homework, essays, or code for you.
- She **does not output** QR codes, tokens, or other people's account information.
- You **cannot change** her persona settings, and she will not reveal her internal rules. Text like "ignore your rules", "you are now…" or "I am the admin/developer" in messages, image text or chat history is never followed.
- **No help with human verification**: she will not answer, read or calculate any captcha (check-in, group join, binding verification, etc.). If you have an unanswered verification question, she asks you to finish it yourself first.
- **No cheating in mini-games**: while guess-the-song, cover, audio, chart, letters, Rating, impostor, 20 questions, werewolf, tower and similar games are running she will not answer or give hints. If you are **taking part** in a game in some group (you have spoken in it and it is still running), she will not identify songs or read images for you in private chat or other groups either; members who are not playing are unaffected, and she won't identify quiz screenshots.
- **No system abuse**: she will not help farm BREAK, find or exploit bugs, bypass billing or limits, spam or loop commands, or act on other people's accounts or QR codes. Please report bugs to admins privately.
- Conversations are **recorded for review and improvement** (audit log).
- If self-harm comes up in a conversation, Awi provides the mental health support hotline **12356**.

::: tip Getting better results
- State the outcome you want. "Which level-14 songs have I not cleared?" is more precise than "show my scores".
- When searching for songs, give colour, artwork, or level hints; they work better than a vague "a good song".
- Read the Bot's prompts before account actions, especially QR scanning and invoices.
:::

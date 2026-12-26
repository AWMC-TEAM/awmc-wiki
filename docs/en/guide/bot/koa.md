# KOA Tournament: Sign Up and Submit via the Bot

You can sign up, see the songs, submit handcams and check rankings for KOA inside the Bot. It shares its data with [koa.wmc.pub](https://koa.wmc.pub) and **costs no BREAK**.

The quickest way in: send just **`KOA`**. The Bot replies with your overview and buttons for whatever is open right now.

| Command | What it does |
| --- | --- |
| `KOA` | Your overview: division, scores, review status, rank |
| `KOA报名` | Sign up; your Rating is read automatically |
| `KOA曲目 [division]` | The three qualifier songs of each division |
| `KOA排名 [division]` | Qualifier ranking, e.g. `KOA排名 中级` |
| `KOA投稿` | Submit a handcam (private chat only) |

Bind your QQ number first by sending `qbind`.

## Sign up

1. Send `KOA报名`. The Bot reads your **highest recorded Rating** and suggests a division.
2. Choose whether you can attend the finals in person (`能到`) or online (`线上`). That completes the sign-up.

- You may enter a higher division, never a lower one. Contact the organizers to change division afterwards.
- Change attendance later with `KOA报名 能到` or `KOA报名 线上`.
- If no Rating is found, update your scores first or type it: `KOA报名 15000`.

## Submit a handcam

**Open only during the qualifier.** The entry disappears by itself when it ends, and only registered players see it.

1. Send the video to the Bot in a private chat.
2. Tap “KOA 提交手元”, pick the song and add your achievement, e.g. `KOA投稿 A 100.5000 2345`. The DX score at the end breaks ties. It must be visible in the video, otherwise it counts as 0.
3. The Bot reports the upload result; staff then review it.

::: warning Video requirements
- **720p minimum, 1080p recommended**, up to **1 GB**.
- QQ compresses videos. Send it as a file, or tick “原画” (original quality).
- A sent video stays usable for 10 minutes.
:::

You can submit the same song again. **The most recently approved entry counts**, so only resubmit when you did better.

## Staff

Private chat only; permissions follow your role on the KOA site.

| Command | What it does | Who |
| --- | --- | --- |
| `KOA管理` | Sign-ups, pending reviews, unfinished checks | All staff |
| `KOA审核` | Review queue | All staff |
| `KOA通过 <id>` | Approve an entry | All staff |
| `KOA通过 <id> 无DX` | Approve, and mark that the DX score is not in the video | All staff |
| `KOA打回 <id> <reason>` | Send back; the player sees the reason | All staff |
| `KOA阶段` | Move to the next stage, with confirmation | Owner, co-organizers |

To watch videos, undo a review or correct a score, use the [admin site](https://koa.wmc.pub/admin/review).

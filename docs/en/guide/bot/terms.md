# AWMC BOT Terms of Service & Privacy Policy

## 1. Introduction

Welcome to **AWMC BOT (hereinafter "the Service")**, developed and maintained by **AWMC TEAM (hereinafter "we/us")**.

Please read and fully understand this agreement before using the Service. If you are under 18 years old, please use the Service with parental consent.

By using the Service on QQ or related platforms, you are deemed to have read and agreed to all terms of this agreement.

By using AWMCBOT and binding your data, you agree that we may store, process, or transfer your relevant data to the extent necessary to provide the Service. The specific data types, purposes, retention periods, and your rights are described in the sections below.

If you do not agree, please stop using the Service immediately.

::: warning Changes to this agreement are made without notice
**This agreement may be changed at any time, and changes are made without notice** — not every
user is told individually. The current text of this page is authoritative; continued use of the
Service (including @-mentioning or DMing the bot in a group) means you accept the changed
version. If you object to a change, stop using the Service.
:::



## 2. Service Description

AWMC BOT is a bot developed on the **Koishi / NoneBot** framework, running on the QQ platform, primarily providing:

* maimai and other game data queries
* Group chat utility features
* Entertainment and interactive features

Official groups: Group 1 `1072033605` (main), Group 2 `993795066` (games), Group 3 `1094792527` (no bot), Group 4 `1048450426`.
See the [Community Group Rules](/en/guide/group-rules) for the group list, each group's purpose and the enforcement rules.



## 3. Information We Collect

To provide service functionality, we may collect the following information:

### 3.1 Basic Information

* User ID (QQ number)
* Nickname, avatar

### 3.2 Usage Data

* Chat message content (used only for command processing)
* Group chat environment information

### 3.3 Feature-Related Data

* Game save data
* Login credentials (e.g., cookies)

### 3.4 Technical Information

* Network request information
* Device-related information

We agree that the above information is subject to the constraints of Section 4 (Data Usage and Storage).

## 4. Data Usage and Storage

### 4.1 Scope of Use

Used only for:

* Feature implementation
* Data display

By using AWMCBOT and binding your data, you authorize us to store, process, or transfer the relevant data within the service scope described above.

### 4.2 Public Data and Training Use (Enabled by Default)

Your player scores, Rating, trends, and similar data will be **anonymized/desensitized** and treated as public data. Such data may be used for data analysis, model training, and similar purposes. This feature is **enabled by default**.

If you do not want to share this information, send the following command to the bot:

```
不同意共享我的数据
```

to disable this feature. After disabling, we will no longer use your related data as public data for the purposes described above.

### 4.3 Handcam Analysis Samples (Saved by Default)

Videos, analysis results, and optional result screenshots uploaded via private-chat handcam analysis (`手元分析`) are saved locally on our server by default to improve recognition and calibration accuracy (not published in public datasets; stored only with a salted-hash user identifier, and pruned oldest-first when the storage cap is reached).

If you do not want your samples kept, send the following command in private chat at any time:

```
删除手元样本
```

to immediately delete all handcam samples associated with your account.

Analysis results are also recorded in your own handcam profile (`手元档案`; chart-pattern statistics only, no video), which is used as a reference for your own skill analysis, rating-gain recommendations and the Awi assistant. You can manage it with `手元不计入` (exclude a session) and `删除手元档案` (delete the profile).

The AI commentary only receives text describing your score losses. When automatic song recognition fails, a screenshot of the song title area on the upper screen is sent to an image recognition model.

### 4.4 Storage Duration

* Binding data is retained for **12 months**
* Identity binding data is deleted after unbinding; business records such as score snapshots and BREAK transaction logs are retained as business requires (unless otherwise required by law)

### 4.5 Data Security

We will take reasonable security measures as required by the laws of the People's Republic of China, but cannot completely avoid network risks.



## 5. Third-Party Services

The Service uses:

* Koishi / NoneBot
* NapCat
* anti-api (developed by AWMC TEAM)

Third-party services may process data independently; we are not responsible for their actions.



## 6. User Rights

You have the right to:

* Query, modify, and delete your data
* Unbind your account
* Stop using the Service

Application method: Submit through our contact channels.



## 7. Fees and Sponsorship

### 7.1 Free Service

This Service is a community-driven **semi-nonprofit project**. Basic and core features are **permanently free**, and we **do not charge any mandatory fees**; not sponsoring will not affect the normal use of core features.

### 7.2 Paid Features

Some features may be paid or sponsorship-supported, including but not limited to:

* Premium features
* Priority service access

Specific availability is subject to actual offerings.

### 7.3 Payment Terms

* All paid content is non-refundable once completed without valid reason
* Compensation or adjustments will be made for service unavailability due to technical failures
* If sponsored benefits fail to take effect due to technical failures, please contact us for verification; adjustments or compensation will be made on a case-by-case basis

### 7.4 Sponsorship Nature

Voluntary user sponsorship is considered development support and is not treated as mandatory paid service. Sponsorship can be stopped at any time, and stopping it will not affect your access to free core features.

### 7.5 Fund Usage and Transparency

Sponsorship income covers necessary operating costs such as servers, domains, and bandwidth, with part going to **charitable donations** and other community-benefiting causes. Specific income, expenses, and charity records are published on the official forum.

### 7.6 Responsible Consumption

We encourage **responsible consumption** - support us within your means and avoid impulsive spending. Users under 18 must obtain guardian consent before any sponsorship or payment.



### 7.7 BREAK Community Benefits and Official Rewards

1. **Distribution arrangements**

   We reserve the right to determine the recipients, eligibility requirements, form, amount, and timing of official credit rewards, community benefits, and compensation. These rewards do not constitute a general promise to all users and are subject to the applicable event rules or official arrangements.

2. **Handling violations**

   For users who violate this agreement, the social user agreement, or the community group communication rules, we reserve the right to decline to grant BREAK, revoke reward eligibility, and suspend or permanently ban accounts in accordance with the applicable agreements.

3. **Eligibility and notifications**

   Some users may not receive a particular reward because they do not meet its eligibility requirements. Unless otherwise required by applicable laws and regulations or provided in the event rules, we will not send separate individual notifications before distributing rewards, and users who do not receive a reward may not receive a separate notification either.

4. **No refunds for complimentary benefits**

   All amounts, balances, BREAK, credits, and feature benefits granted free of charge are non-refundable and cannot be withdrawn or redeemed for cash. This provision applies only to complimentary benefits and does not affect users' rights relating to paid benefits or any other statutory rights.

## 8. User Code of Conduct

Users must not:

* Use the Service for illegal activities
* Spread illegal or harmful information
* Abuse APIs or attack the Service
* Interfere with normal bot operation
* Direct insults or verbal abuse at the bot, management team, project creators or persons in charge; such behavior will result in a **permanent account ban**



## 9. Account Restrictions and Bans

We reserve the right to restrict or ban users under the following circumstances:

### 9.1 Abuse

* High-frequency command spamming
* Malicious resource consumption

### 9.2 Illegal Activity

* Using the bot for illegal purposes
* Bypassing system restrictions

### 9.3 Risky Behavior

* Abnormal requests (e.g., API abuse)
* Suspicious automated behavior

### 9.4 Insults and Verbal Abuse

Insults or verbal abuse directed at the bot, management team, project creators or persons in charge will result in a **permanent account ban**.

### Enforcement Measures Include:

* Feature restrictions
* Temporary bans
* Permanent bans

Severe cases may be handled without prior notice.



## 10. Disclaimer

The Service is provided "as is." **We provide no SLA (Service Level Agreement) commitment whatsoever**, including but not limited to uptime, response time, and time-to-recovery. We do not guarantee:

* Service stability
* Data accuracy
* Third-party API availability

Service features may be updated, changed, or discontinued at any time **without prior notice**.

We are not responsible for issues caused by:

* Network failures
* Force majeure
* Third-party service anomalies

Some services provided by this BOT (such as ticket issuance, B50 upload, etc.) may negatively affect your maimai account. You should be aware of this.
AWMC TEAM is not responsible for any adverse consequences resulting from the use of the above services.

**If you're scared, don't use it. If you use it, don't be scared. ~~Woof woof.~~**

## 11. Service Changes and Interruptions

We may perform system maintenance, technical upgrades, or respond to unexpected failures, and will **make reasonable efforts** to notify users through the official group and status page in advance. Emergency fixes, feature changes, or service discontinuation are made **without prior notice**.



## 12. Minor Protection

Minors should use the Service with parental consent. Users under 18 must obtain guardian consent before any sponsorship or payment.

We encourage responsible consumption - any purchase or sponsorship should be made within one's means.

**All user-related purchases are non-refundable.**



## 13. Agreement Updates

**This agreement may be changed at any time, and changes are made without notice.** There is no
obligation to notify each user individually.

The current text of this page is authoritative. **Continued use of the Service means you accept
the changed agreement**; if you do not accept it, stop using the Service.

## 14. Contact Us

If you have questions, please contact:

* Contact: MILK
* QQ: 3801477277
* Email: [3801477277@qq.com](mailto:3801477277@qq.com)
* Forum: [Contact page](https://bbs.wmc.pub/misc/contact)
* Status Page: https://up.wmc.pub/

The final interpretation of this agreement belongs to AWMC TEAM.

Please make sure you have carefully read the above agreement before using our
Service. Changes are made without notice, though for major changes you **may** be
asked to review and confirm it again. If you agree to the above terms, enter the
following text when the bot asks for confirmation:

```
我已认真阅读网页中的服务说明，并已了解AWMC服务可能带来的风险。我了解因使用本服务，造成舞萌DX官方账号遭到封禁，责任和AWMC无关。我确认发送二维码可能会对我的账号产生安全影响，并愿意接受这样的风险。在阅读说明后，我同意上述协议。
```

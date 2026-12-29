---
title: Terp Daily：给马里兰大学学生的校园资讯 App
author: King Hua
pubDatetime: 2026-12-29T16:05:00Z
slug: terp-daily
featured: true
timezone: America/New_York
tags:
  - Project
  - iOS
  - Swift
description: 介绍我做的 iOS App Terp Daily，它把 UMD 的新闻、活动、课表和注册截止日期放在一起，课表和 GPA 只保存在 iPhone 上。
---

_这篇文章也有[英文版](/posts/terp-daily-en)。_

## Table of contents

## 这是什么

Terp Daily 是我给马里兰大学（UMD）学生做的一个 iOS App，中文名叫“UMD 校园资讯”。它可以看校园新闻，找课间能去的活动，也可以规划一个学期的课。

最开始的想法其实很简单：做一个能收集学校新闻的 App，用 iPhone 本地的 Apple Intelligence 总结内容，然后推送消息。第一版在 11 月初写完，当时还叫 UMD Events。后来加了课表、期末考试、注册截止日期和校园地图，只叫 Events 就不太合适了，所以改成了现在的名字。

目前最新的版本是 1.3.0，代码在 [GitHub](https://github.com/kinghua0629/Terp-Daily) 上，使用 MIT License。

|                                                                 今天                                                                 |                                                                  活动                                                                  |                                                                          每周课表                                                                           |
| :----------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------: |
| ![首页的 Today 部分，列出接下来的三个校园活动](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/today.png) | ![活动列表，上方有免费食物和符合课表的筛选按钮](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/events.png) | <img src="https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/week.png" width="600" alt="二月某一周的课表，显示 CMSC132 的上课时间"> |

## 主要功能

### 1. 新闻和活动

App 会从 Maryland Today、The Diamondback、TerpLink、Maryland Athletics、计算机系和工程学院等来源收集内容，你也可以添加自己的 RSS 或 iCal 订阅。

活动可以按这几个条件筛选，也可以组合起来用：

- **Free Food**：有免费食物的活动
- **Fits My Schedule**：和你的课表不冲突的活动
- **Saved Only**：你收藏过的活动

收藏一个活动后，App 会在开始前提醒你。如果主办方改了时间或者取消了，也会通知你。

### 2. 课表和期末考试

选好学期，搜索课程代码（比如 `CMSC132`），就可以把一个 section 加到课表里。保存之前，App 会先检查上课时间和期末考试有没有冲突，间隔不到 15 分钟的也会标出来。

需要注意的是，这里只是本地的课表，真正的选课还是要去 Testudo。

|                                                            期末考试冲突                                                             |                                                            注册截止日期                                                            |                                                    校园地图                                                     |
| :---------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------: |
| ![两门课的期末考试时间重叠，App 给出了警告](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/classes.png) | ![2027 春季学期的注册截止日期和提醒开关](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/deadlines.png) | ![标有教学楼代码的校园地图](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/map.jpg) |

### 3. 学期规划

1.3.0 版本新加了这些功能：

- **每周课表**：把课程、考试、收藏的活动和注册截止日期放在同一页
- **GPA 计算器**：估算学期 GPA 和累计 GPA
- **学期进度**：看这个学期过了多少，离下一个假期和下一场期末考试还有几天

### 4. Apple Intelligence 和翻译

在支持 Apple Intelligence 的 iPhone 上，App 可以总结新闻，还可以生成一份 Daily Brief，用几句话概括当天的新闻和活动。不支持的 iPhone 会显示新闻原本的摘要，其他功能照常使用。

App 支持英文和简体中文。如果你的系统语言不是英文，还可以在本地翻译新闻的标题和全文。

## 技术上的选择

- **没有服务器**：App 直接从各个网站抓取内容，总结和翻译都在手机上完成，通知也是本地通知。这样不需要任何运营成本，课表、收藏和 GPA 也都留在你的 iPhone 上，查课的时候只会把课程代码发给 umd.io、Testudo 和 PlanetTerp。代价是后台刷新的时间由 iOS 决定，通知可能会晚到。
- **没有第三方依赖**：界面用 SwiftUI，数据用 SwiftData，总结用 Foundation Models。
- **选原生而不是跨平台**：本地模型、后台刷新和通知这些功能本来就是 Swift 的原生接口，用跨平台框架反而更麻烦。

开发的时候也踩了不少坑。比如有一段时间，活动列表是按马里兰时间筛选的，显示的却是手机所在时区的时间，所以人不在学校的时候，有些活动会出现在错误的日期下面。这个问题在 1.3.0 里修好了，现在 App、小组件和 Siri 都统一使用马里兰时间。

## 怎么安装

你需要一台 iOS 26 或更高版本的 iPhone。App 目前没有上架 App Store，推荐的方法是用 Xcode 从源码运行：

```bash
git clone https://github.com/kinghua0629/Terp-Daily.git
cd Terp-Daily
open UMDEvents.xcodeproj
```

然后选择 **UMDEvents** 这个 scheme 和你的 iPhone，点击 Run。[Releases 页面](https://github.com/kinghua0629/Terp-Daily/releases/latest)也有一个未签名的 `.ipa` 文件，需要用自己的 Apple 账号签名之后才能安装。

## 还没有完成的部分

1.3.0 的 143 个测试在模拟器里全部通过了，但是 AI 总结、翻译、后台刷新和通知这几项还需要在真正的 iPhone 上验证。

另外，这是我个人做的 App，不是学校的官方软件。选课、退款和考试时间请以 Testudo 和 Registrar 的信息为准，紧急情况请看官方的 UMD Alerts。

如果你也在 UMD，欢迎试一试。有问题或者想要的功能，可以在下面留言，也可以去 [GitHub 提 issue](https://github.com/kinghua0629/Terp-Daily/issues)。

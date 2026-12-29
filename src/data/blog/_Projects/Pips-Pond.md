---
title: Pip’s Pond：住在 Mac 桌面上的小乌龟
author: King Hua
pubDatetime: 2026-12-29T16:10:00Z
slug: pips-pond
featured: true
timezone: America/New_York
tags:
  - Project
  - macOS
  - Swift
description: 介绍我做的 macOS 桌面宠物 Pip’s Pond，一只会散步、陪你专注、提醒你休息的小乌龟，完全离线运行。
---

_这篇文章也有[英文版](/posts/pips-pond-en)。_

## Table of contents

## 这是什么

Pip’s Pond 是一个 macOS 桌面宠物。主角 Pip 是一只马里兰的水龟（terrapin），平时在桌面上散步，你学习的时候它会坐下来陪你，时间到了就提醒你休息。

![Pip 在桌面上走路，然后转身走回来](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pip-walk.gif)

目前最新的版本是 1.1.0，代码在 [GitHub](https://github.com/kinghua0629/PipsPond) 上。

## 主要功能

### 1. 桌面上的 Pip

Pip 空闲的时候会自己散步，鼠标靠近时会停下来，你也可以把它拖到任何地方。点一下 Pip，旁边就会滑出它的池塘。

![点击 Pip 之后，池塘面板从旁边滑出来](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pond-open.gif)

### 2. 专注计时

这里用的是番茄钟的方法：专注 25 分钟，休息 5 分钟，每第四次休息是 15 分钟。倒计时会显示在菜单栏里。

每完成一次专注，Pip 就会得到一个水果，顺序是蓝莓、桃子、草莓，最后是配合长休息的西瓜。

### 3. 四个小习惯

池塘里有四个每天可以打卡的习惯：喝水、专注、散步和休息。记录散步可以解锁帽子、围巾和背包，给 Pip 换装。

|                                                       池塘                                                       |                                                        衣柜                                                         |                                                     休息                                                      |
| :--------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------: |
| ![池塘面板，有 Pip 和四个每日习惯](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pond.png) | ![Pip 的衣柜，有帽子、围巾和背包](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/wardrobe.png) | ![晚上的池塘，Pip 缩在壳里睡觉](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/rest.png) |

如果你几天没有打开它，也不会有任何惩罚。

### 4. 摸鼻子求好运

UMD 有一个传统，考试之前去摸一摸 Testudo 雕像的鼻子，会带来好运。所以 Pip 的鼻子也可以摸。把鼠标放在它的鼻子上来回移动，鼻子就会变成金色。

![鼠标在 Pip 的鼻子上来回移动，鼻子变成金色并出现好运提示](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/nose-rub.gif)

## 一些技术细节

App 用 SwiftUI 和 AppKit 写成，没有第三方依赖。

- **Pip 是用代码画出来的**：除了 App 图标，项目里没有角色的图片素材，Pip 和池塘都是用 SwiftUI Canvas 画的。
- **走路的动画跟着距离走**：手臂和脚步的摆动是按走过的距离计算的，而不是按时间。所以 Pip 起步和停下时速度变慢，脚步也会跟着变慢。
- **怎么判断“摸鼻子”**：鼠标只是路过鼻子不算，要在鼻子附近来回改变四次方向才算。画圈也可以。
- **完全离线**：App 运行在沙盒里，没有申请网络权限，也不需要登录。进度只保存在你的 Mac 上。

1.1.0 还修了一个性能问题。之前池塘关上以后，里面的 Pip 还在后台继续动，白白占用 CPU。现在看不见的窗口会暂停动画，呼吸动画的帧率也降低了。下面是修改前后单个 CPU 核心的占用率：

| 状态（打开过一次池塘之后） | 修改前 | 修改后 |
| :------------------------- | -----: | -----: |
| 走路                       |    23% |    11% |
| 站着                       |    17% |     6% |
| 隐藏                       |    16% |   1.5% |

## 怎么安装

你需要一台 Apple 芯片的 Mac，系统是 macOS 14 或更高版本。

1. 在 [Releases 页面](https://github.com/kinghua0629/PipsPond/releases/latest)下载 DMG 文件。
2. 打开 DMG，把 App 拖到“应用程序”文件夹。
3. App 没有经过 Apple 公证，所以第一次打开时可能会被 macOS 拦住。这时去“系统设置 > 隐私与安全性”，点击“仍要打开”。

第一次打开时，可以选择 **Try a one-minute day**，用一分钟体验 Pip 的一整天。这个演示模式不会影响你平时的进度。

## 关于开发过程

这个项目的想法、交互要求和设计反馈来自我，大部分代码、动画和文档是在 OpenAI Codex 和 Claude Code 的帮助下完成的。对我来说，这也是一个学习用的原型。

代码使用 MIT License，但是 Pip 的形象不包括在内。它是参考马里兰大学的水龟吉祥物改画的，版权问题还没有确认，所以请不要把 Pip 的形象用在别的地方。

欢迎下载试一试，也可以在下面留言告诉我你想让 Pip 学会什么新动作。

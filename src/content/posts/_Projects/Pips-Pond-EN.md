---
title: "Pip’s Pond: A Little Turtle on Your Mac Desktop"
author: King Hua
pubDatetime: 2026-12-29T16:09:00Z
slug: pips-pond-en
featured: true
timezone: America/New_York
tags:
  - Project
  - macOS
  - Swift
description: An introduction to Pip’s Pond, a macOS desktop pet I made. Pip walks around, keeps you company while you focus and reminds you to rest, all offline.
---

_This post is also available in [Chinese](/posts/pips-pond)._

## What is it

Pip’s Pond is a desktop pet for macOS. Pip is a Maryland terrapin who walks around your desktop. When you study, Pip sits down with you, and when the time is up, Pip reminds you to take a break.

![Pip walking on the desktop, then turning around and walking back](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pip-walk.gif)

The latest version is 1.1.0, and the code is on [GitHub](https://github.com/kinghua0629/PipsPond).

## Inspiration

I am an international student, and I feel lonely when I study abroad. When I am studying, there is often only a computer beside me, so I wanted to find something to keep me company.

I have a little turtle at home, and I started to wonder if I could bring it to my computer. Then it would be next to me every time I sit down to study.

This is where Pip comes from. First of all, I wanted Pip to be a companion, so Pip lives on the desktop, and I can see it without opening a window. When I start to focus, Pip sits down and studies with me. When I finish, Pip reminds me to take a break.

If you are also studying far from home, I hope Pip can keep you company too.

## Main features

### 1. Pip on your desktop

Pip walks around when there is nothing to do and stops when your pointer comes near. You can also drag Pip to any place you like. Click Pip, and the pond slides out.

![The pond panel sliding out after a click on Pip](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pond-open.gif)

### 2. Focus sessions

The timer uses the Pomodoro method. You focus for 25 minutes and rest for 5 minutes, and every fourth break is 15 minutes. The countdown is shown in the menu bar.

Pip gets a fruit each time you finish a session. The order is a blueberry, a peach, a strawberry and then a watermelon, which goes with the long break.

### 3. Four small habits

There are four habits you can check off every day in the pond: drinking water, focusing, taking a walk and resting. Recording walks unlocks a cap, a scarf and a backpack for Pip to wear.

|                                                              Pond                                                              |                                                                Wardrobe                                                                |                                                               Rest                                                               |
| :----------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------: |
| ![The pond panel with Pip and four daily habits](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/pond.png) | ![Pip’s wardrobe with a cap, a scarf and a backpack](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/wardrobe.png) | ![The pond at night, with Pip asleep in the shell](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/rest.png) |

There is no penalty if you do not open the app for a few days.

### 4. Rub the nose for good luck

UMD has a tradition of rubbing the nose of the Testudo statue for good luck before an exam. You can do the same with Pip. Move your pointer back and forth over Pip’s nose, and it turns gold.

![A pointer rubbing Pip’s nose until it turns gold, with a good luck message](https://cdn.jsdelivr.net/gh/kinghua0629/PipsPond@v1.1.0/docs/images/nose-rub.gif)

## Some technical details

The app is written with SwiftUI and AppKit, and it has no third-party dependencies.

- **Pip is drawn in code**: Except for the app icon, there are no character images in the project. Pip and the pond are both drawn with SwiftUI Canvas.
- **The walk follows distance**: The arms and feet move according to the distance Pip has walked, not the time. When Pip slows down at the start and the end of a walk, the steps slow down too.
- **How the app recognizes a nose rub**: Passing over the nose once does not count. The pointer needs to change direction four times near the nose. Moving in circles also works.
- **Fully offline**: The app runs in a sandbox without network permission, and there is no sign-in. Your progress is only saved on your Mac.

Version 1.1.0 also fixed a performance problem. Before this version, Pip kept moving in the background after the pond was closed, which wasted CPU. Now the animation pauses when a window cannot be seen, and the breathing animation runs at a lower frame rate. This table shows the share of one CPU core before and after the change:

| State (after opening the pond once) | Before | After |
| :---------------------------------- | -----: | ----: |
| Walking                             |    23% |   11% |
| Standing                            |    17% |    6% |
| Hidden                              |    16% |  1.5% |

## How to install it

You need a Mac with Apple silicon and macOS 14 or later.

1. Download the DMG file from the [releases page](https://github.com/kinghua0629/PipsPond/releases/latest).
2. Open it and drag the app to the Applications folder.
3. The app is not notarized by Apple, so macOS may block it the first time. If this happens, go to **System Settings > Privacy & Security** and choose **Open Anyway**.

When you open the app for the first time, you can choose **Try a one-minute day** to see a whole day with Pip in one minute. This demo does not change your regular progress.

## How it was made

The idea, the interaction requirements and the design feedback came from me. Most of the code, animation and documentation was made with the help of OpenAI Codex and Claude Code. For me, this is also a prototype to learn from.

The code is under the MIT License, but the license does not cover Pip’s character design. It is adapted from a Maryland terrapin mascot, and the rights have not been reviewed yet, so please do not use Pip’s design in other places.

You are welcome to download it and give it a try. Please leave a comment below and let me know what new trick you want Pip to learn.

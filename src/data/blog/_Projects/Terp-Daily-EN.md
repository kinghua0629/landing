---
title: "Terp Daily: A Campus App for UMD Students"
author: King Hua
pubDatetime: 2026-12-29T16:04:00Z
slug: terp-daily-en
featured: true
timezone: America/New_York
tags:
  - Project
  - iOS
  - Swift
description: An introduction to Terp Daily, an iOS app I made that puts UMD news, events, class schedules and registration deadlines in one place.
---

_This post is also available in [Chinese](/posts/terp-daily)._

## Table of contents

## What is it

Terp Daily is an iOS app I made for students at the University of Maryland (UMD). You can use it to read campus news, find events between classes and plan a semester.

The first idea was simple. I wanted an app that collects news from my school, summarizes it with Apple Intelligence on the iPhone and sends notifications. I finished the first version in early November, and it was called UMD Events at that time. Later I added class schedules, final exams, registration deadlines and a campus map. The old name only covered events, so I changed it to Terp Daily.

The latest version is 1.3.0. The code is on [GitHub](https://github.com/kinghua0629/Terp-Daily) under the MIT License.

|                                                                      Today                                                                       |                                                                       Events                                                                        |                                                                      Weekly schedule                                                                       |
| :----------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------: |
| ![The Today section, listing the next three campus events](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/today.png) | ![The event list with filters for free food and my schedule](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/events.png) | <img src="https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/week.png" width="600" alt="A week in February with CMSC132 meetings"> |

## Main features

### 1. News and events

The app collects content from Maryland Today, The Diamondback, TerpLink, Maryland Athletics, the computer science department, the engineering school and other sources. You can also add your own RSS or iCal feeds.

There are three filters for events, and you can combine them:

- **Free Food**: events with free food
- **Fits My Schedule**: events that do not conflict with your classes
- **Saved Only**: events you have bookmarked

After you bookmark an event, the app reminds you before it starts. It also tells you if the organizer moves or cancels it.

### 2. Class schedule and final exams

Pick a term and search for a course code such as `CMSC132`, and you can add a section to your schedule. Before you save it, the app checks for conflicts between class times and final exams. It also marks gaps under 15 minutes.

Please note that this is only a local schedule. You still need to register for classes on Testudo.

|                                                                         Final exam conflicts                                                                         |                                                                 Registration deadlines                                                                  |                                                       Campus map                                                        |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: |
| ![Two classes with final exams at the same time, and a warning from the app](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/classes.png) | ![Registration deadlines for Spring 2027 with reminder bells](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/deadlines.png) | ![A campus map with building codes](https://cdn.jsdelivr.net/gh/kinghua0629/Terp-Daily@v1.3.0/docs/screenshots/map.jpg) |

### 3. Semester planning

These features are new in version 1.3.0:

- **Weekly Schedule**: shows classes, exams, saved events and registration deadlines on one page
- **GPA Calculator**: estimates your semester GPA and cumulative GPA
- **Term Progress**: shows how much of the term has passed, and how many days are left before the next break and your next final exam

### 4. Apple Intelligence and translation

On an iPhone that supports Apple Intelligence, the app can summarize news. It can also write a Daily Brief, which describes the news and events of the day in a few sentences. Other iPhones show the original summary of each story, and the rest of the app works in the same way.

The app supports English and Simplified Chinese. If your iPhone is not set to English, you can also translate the title and full text of a story on the device.

## Technical choices

- **No server**: The app gets content directly from each website. Summaries, translation and notifications all run on the phone. This means there is no running cost. Your schedule, bookmarks and GPA stay on your iPhone, and looking up a class only sends the course code to umd.io, Testudo and PlanetTerp. The downside is that iOS decides when the app can refresh in the background, so notifications may be late.
- **No third-party dependencies**: The app uses SwiftUI for the interface, SwiftData for storage and Foundation Models for summaries.
- **Native instead of cross-platform**: The on-device model, background refresh and notifications are all native Swift features. A cross-platform framework would make them harder to use.

I also ran into some problems during development. For example, the event list was filtered by Maryland time, but it showed times in the time zone of the phone. When you were away from campus, some events appeared under the wrong date. I fixed this in 1.3.0, and now the app, the widget and Siri all use Maryland time.

## How to install it

You need an iPhone with iOS 26 or later. The app is not on the App Store yet, so I recommend running it from the source code with Xcode:

```bash
git clone https://github.com/kinghua0629/Terp-Daily.git
cd Terp-Daily
open UMDEvents.xcodeproj
```

Then select the **UMDEvents** scheme and your iPhone, and press Run. There is also an unsigned `.ipa` file on the [releases page](https://github.com/kinghua0629/Terp-Daily/releases/latest). You need to sign it with your own Apple account before you can install it.

## What is not finished

All 143 tests for version 1.3.0 passed in the simulator. However, AI summaries, translation, background refresh and notifications still need to be checked on a real iPhone.

Also, this is a personal project and not an official UMD app. Please check Testudo and the Registrar for registration, refunds and exam times, and use the official UMD Alerts in an emergency.

If you are also at UMD, I would be happy if you gave it a try. If you have a question or an idea for a new feature, please leave a comment below or [open an issue on GitHub](https://github.com/kinghua0629/Terp-Daily/issues).

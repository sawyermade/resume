---
title: On-device ML in the Video Inspection Pro apps
summary: Live caption translation that runs entirely on the phone, plus a custom camera pipeline that cleans up outgoing inspection video in real time.
period: 2026
role: Built the translation and video-processing features in the Android and iOS apps
stack: [Google ML Kit Translate, Apple Translation framework, Kotlin, Swift, CameraX, libyuv, Jetpack Compose]
flowTitle: Live captions, translated on the phone
flow:
  - label: Speech in the call
    note: Transcribed to English captions
  - label: Caption stream
    note: Partial and final lines
  - label: On-device translation
    note: ML Kit (Android), Apple Translation (iOS)
  - label: Caption overlay
    note: In the viewer's chosen language
---

## Why on the device

The people on an inspection call don't always speak the same language. Translating captions on the
phone means no server round trip per caption line, no per-call translation cost, and nothing extra
leaving the device.

## Live caption translation

During a call, the apps receive English captions of what's being said. Each viewer picks a caption
language, and the translation runs **on the phone**:

- **Android** uses **Google ML Kit** neural translation models. Each language model is about 30 MB, so I
  only download what's needed: the language the user picks is fetched right away over any connection, and
  the other supported languages are prefetched **on Wi-Fi only**, so switching languages mid-call is
  instant without spending cellular data. Translators stay open for the app's lifetime, so there's no
  warm-up between calls.
- **iOS** uses Apple's **Translation** framework. iOS needs the user's permission to download a language,
  so the app asks on a calm screen (Home) ahead of time instead of interrupting the start of a live
  inspection, and asks at most once per language per launch.
- **Partial captions** (words still being spoken) are re-translated at most every 400 ms, so captions keep
  up with speech without flooding the translator. Final lines stay on screen for a few seconds after the
  speaker stops.

## Cleaning up the video

Inspections often happen in dim places like crawl spaces and attics. I replaced the default camera feed
with a custom **CameraX** pipeline that sends raw frames into the call:

- **Fast format conversion.** Frames are converted with **libyuv**'s SIMD-accelerated routines instead of a
  per-pixel Kotlin loop.
- **No frozen video.** Only one frame is in flight at a time, and a send that stalls is given up on after a
  timeout, so a single stuck frame can't stop the video while the preview keeps running.
- **Low-light correction.** The app detects low light automatically and can brighten the camera's exposure
  and apply **contrast-limited histogram equalization** to each frame's brightness channel. Colour is left
  untouched so hues don't shift, and the contrast limit keeps dark, noisy areas from turning to grain,
  which also protects video quality on weak connections.

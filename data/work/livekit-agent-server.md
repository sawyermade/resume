---
title: LiveKit agent server for live inspections
summary: The server that triggers and orchestrates all real-time AI on Video Inspection Pro's live video inspections, built on a self-hosted LiveKit stack I moved the platform onto.
period: 2026
role: Designed and built the agent server; led the move from Azure Communication Services to self-hosted LiveKit
stack: [LiveKit, LiveKit Agents, WebRTC, Real-time speech translation, Video detection, DeepStream, TensorRT, Android, iOS]
flowTitle: How a live inspection flows through the agent server
flow:
  - label: Inspector & contractor apps
    note: Android and iOS, live video and audio
  - label: Self-hosted LiveKit
    note: WebRTC rooms, one per inspection
  - label: Agent server
    note: Joins the room and starts the AI work
  - label: Real-time AI
    note: Speech translation, detection on the video
  - label: Back into the call
    note: Results reach everyone in the room live
links:
  - label: Video Inspection Pro
    url: https://videoinspectionpro.com
---

## The problem

Video Inspection Pro runs building inspections over live video: a contractor or homeowner points a phone
at the work, and a licensed inspector reviews it remotely. The people on a call don't always share a
language, and there's useful information in the video itself that a model can pick out.

Both need AI that runs **during** the call, on the live audio and video, not after it ends. The platform
was on Azure Communication Services, a managed service, which made it hard to put our own processing in
the media path.

## What I built

**Moved live video to self-hosted LiveKit.** I moved the platform's calls from Azure Communication
Services to a self-hosted LiveKit (WebRTC) deployment, so we own the media server and can attach our own
participants and processing to any call.

**Built the agent server.** The agent server is the piece that kicks off all the AI work. When an
inspection starts, it joins the LiveKit room as a participant, subscribes to the audio and video tracks,
and starts the real-time tasks:

- **Live speech translation**, so the inspector and the person on site can each follow the other in their own language.
- **Detection on the inspection video**, running on the live frames from the phone's camera, with vision models on NVIDIA DeepStream and TensorRT.

Results go back into the call while it's still happening.

## Why it matters

The agent server is the one place where a call's audio and video get processed, so every real-time AI
feature goes through it, and adding a new model means adding a task to it rather than changing the apps.

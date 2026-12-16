---
title: Video Inspection Pro mobile apps
summary: The Android and iOS apps for a remote construction-inspection platform (about 8,000 inspections a month, designed to scale to 10,000+ a week), three generations of the Android app, and the video and job-routing system that connects inspectors to calls.
period: 2023–present
role: Lead Android developer, main iOS v3 developer, and builder of much of the routing system
stack: [Kotlin, Jetpack Compose, Java, Swift, SwiftUI, GraphQL (Apollo), Firebase Cloud Messaging, Vonage/OpenTok, Azure Communication Services, .NET, Azure Functions]
flowTitle: Getting an inspector onto a call
flow:
  - label: Inspection request
    note: Someone needs an inspector
  - label: Job Router queue
    note: Azure Communication Services
  - label: Best-worker scoring
    note: Azure Function ranks inspectors
  - label: Offer to inspector
    note: The best match gets the job
  - label: Live video call
    note: Inspector joins the room
links:
  - label: Video Inspection Pro
    url: https://videoinspectionpro.com
---

## The product

Video Inspection Pro lets contractors and homeowners get building inspections done over live video
instead of waiting for an inspector to drive out. The mobile apps are the product: they're how both sides
schedule, join, and run an inspection.

## Three generations of the Android app

- **The original Java app.** I maintained and extended it from 2023 to 2024.
- **v2 in Kotlin and Jetpack Compose.** I rebuilt the app from scratch (about 970 commits, nearly all mine),
  with live video over Vonage/OpenTok, Firebase push notifications, PIN and permission security, Google
  Credential Manager sign-in, permit tracking, and a drone module.
- **v3 on the new backend.** I'm rebuilding it again on the company's new GraphQL 2.0 backend, with a
  modular feature-by-feature structure, live captions with on-device translation, and a custom camera
  pipeline.

## The iOS app

I'm the main developer of the **Swift** and **SwiftUI** iOS v3 app (about 125 of its 160 commits), built on the same
GraphQL backend with Apollo and kept feature-matched with Android, including live captions with Apple's
on-device Translation framework.

## Video and job routing

An inspection only works if the right inspector gets on the call quickly. I built much of the frontend and
backend of that system:

- **.NET services on Azure Communication Services**: rooms and identities for calls, and **Job Router**
  queues, distribution policies, offers, and worker skills that decide who gets offered a job, with queue
  position reported back to the person waiting.
- **Best-worker scoring**: an **Azure Functions** service that scores and ranks available inspectors so
  each call is offered to the best match.

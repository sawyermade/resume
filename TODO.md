# TODO

## Review: live on the site, not yet checked

### Work write-ups (`data/work/`)
- [ ] **LiveKit agent server** (`livekit-agent-server.md`): written only from my description, so check it first.
  - [ ] Year (says 2026)
  - [ ] Does the agent join every call?
  - [ ] Do results come back into the call, and how are they shown?
  - [ ] Which speech, translation, and detection models? What hardware does it run on?
  - [ ] Are the apps on LiveKit in production now?
- [ ] **LLM and RAG platform** (`llm-rag-platform.md`): years (says 2025–2026); is SjurGPT the front end for the RAG service?
- [ ] **On-device ML** (`on-device-ml.md`): captions are described as coming from the ACS transcript. Did that change with LiveKit? Add on-device detection if it exists (model, framework).
- [ ] **Inspection apps** (`inspection-apps.md`): what the frontend of the routing system is, and what the drone module does.
- [ ] **Robot grasping** (`robot-grasping.md`): years (says 2019–2022).
- [ ] **Action detection** (`action-detection.md`): quick read.

### Resume, CV, and profile
- [ ] Exact title at Sjur Solutions, and start date (says Feb 2023)
- [ ] Ph.D. status (says "coursework, 2018–2022")
- [ ] Venue for "An Examination of Proposal-based Approaches…" (2018), and whether the Scholar list is complete
- [ ] iOS stack details: SwiftUI or UIKit
- [ ] Resume runs slightly onto page 2; trim to one page or fill out two

## Numbers to add (these make every bullet stronger)
- [ ] Users, inspections, or calls per month on Video Inspection Pro
- [ ] Agent server: calls handled, latency
- [ ] LLM/RAG: users, query volume, latency, GPU
- [ ] Bots: hours or records saved per week
- [ ] Frame server: TensorRT or not, frames per second

## To finish
- [ ] Pick a look (Terminal or Clean) and delete the other, or keep the switcher
- [ ] Remove "Open to ML engineering roles" from the hero and Contact once hired
- [ ] Update LinkedIn to match the resume
- [ ] Clean up GitHub: delete the public Microsoft-Activation-Scripts fork, rename or make private `Ass4`–`Ass8` and `hoa_shit`, pin 4–6 best repos, add a profile README
- [ ] Decide on `tensorrt-frame-server-od`: make it public and add it to the site, or leave it off
- [ ] Bump the GitHub Actions in `.github/workflows/deploy.yml` off Node 20 (GitHub deprecation warning)
- [ ] Add a link-preview image (Open Graph) for LinkedIn and Slack
- [ ] Later: a "Writing" section with one technical post (for example, building the LiveKit agent server)

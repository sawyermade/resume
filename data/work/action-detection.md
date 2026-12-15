---
title: Fine-grained action detection in video
summary: Research on finding and labeling specific human activities in long, untrimmed video, for the TRECVID ActEV challenge and EPIC-Kitchens-100, with three co-authored papers.
period: 2018–2022
role: Graduate researcher, USF Computer Vision group
stack: [PyTorch, SlowFast, Object detection, Video understanding, Python, CUDA]
flowTitle: Activity detection in untrimmed video
flow:
  - label: Long surveillance video
    note: Hours, mostly nothing happening
  - label: Proposals
    note: Candidate time and space regions
  - label: Classification
    note: Which activity, if any
  - label: Detections
    note: Activity, where, and when
links:
  - label: Google Scholar
    url: https://scholar.google.com/citations?user=4F2r-oYAAAAJ
  - label: epic_tools on GitHub
    url: https://github.com/sawyermade/epic_tools
---

## The problem

Most action-recognition benchmarks hand you a short clip and ask what happens in it. Real video doesn't
work that way. Surveillance footage runs for hours, most of it is empty, and the activities that matter
(a person opening a vehicle door, carrying an object, entering a building) are short, small in the frame,
and often overlap. Finding **where and when** each one happens is much harder than labeling a trimmed clip.

## TRECVID ActEV

We competed in NIST's **TRECVID Activities in Extended Video (ActEV)** evaluation, which asks systems to
detect fine-grained activities in long, untrimmed surveillance video. Our work studied proposal-based
approaches: first propose candidate regions in space and time where something might be happening, then
classify each one.

This led to three co-authored papers:

- **Fine-grained Action Detection in Untrimmed Surveillance Videos**, IEEE WACV Workshops, 2019.
- **Fine-grained Action Detection in Long Surveillance Videos**, TRECVID Workshop, 2018.
- **An Examination of Proposal-based Approaches to Fine-grained Activity Detection in Untrimmed Surveillance Videos**, 2018.

## EPIC-Kitchens-100

I also worked on **EPIC-Kitchens-100**, a large egocentric (head-mounted camera) dataset of people cooking,
with fine-grained verb and noun labels. Most of the work was the data and evaluation tooling a project
like this needs:

- **Dataset pipelines** to download, move, and extract the dataset's frame archives and check what was
  missing, across both the original EPIC-Kitchens-55 and the larger EPIC-Kitchens-100.
- **Object recognition** experiments, including mapping object classes between the 55 and 100 label sets
  and studying how object frequency and confidence thresholds affect results.
- **SlowFast** baselines for action recognition.
- **Evaluation tooling**: top-1/top-5 accuracy and confusion matrices for verbs and nouns, and submission
  formatting for the challenge.

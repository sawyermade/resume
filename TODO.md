# TODO

## Review: live on the site, not yet checked

### Work write-ups (`data/work/`)
- [ ] **LiveKit agent server** (`livekit-agent-server.md`): written only from my description, so check it first.
  - [ ] Year (says 2026)
  - [ ] Does the agent join every call?
  - [ ] Do results come back into the call, and how are they shown?
  - [ ] Which speech and translation models? What hardware does it run on? (Detection is now described as DeepStream and TensorRT, kept general on purpose.)
  - [ ] Are the apps on LiveKit in production now?
- [ ] **LLM and RAG platform** (`llm-rag-platform.md`): years (says 2025–2026); is SjurGPT the front end for the RAG service?
- [ ] **On-device ML** (`on-device-ml.md`): captions are described as coming from the ACS transcript. Did that change with LiveKit? Add on-device detection if it exists (model, framework).
- [ ] **Inspection apps** (`inspection-apps.md`): what the frontend of the routing system is, and what the drone module does.
- [ ] **Robot grasping** (`robot-grasping.md`): years (says 2019–2022).
- [ ] **Action detection** (`action-detection.md`): quick read.

### Resume, CV, and profile
- [x] Title at Sjur Solutions and start date: Software Engineer, Feb 2023
- [x] Ph.D. status: coursework, stopped May 2022, not completed
- [x] Ph.D. dates: Aug 2018 to May 2022 everywhere
- [x] Venue for "An Examination of Proposal-based Approaches…": no published venue found (Crossref has none), listed as 2018
- [x] Scholar list: complete as listed
- [x] iOS stack: SwiftUI (on the site, resume, and CV)
- [x] Resume trimmed to one page (the CV keeps the full detail)

## Numbers to add (these make every bullet stronger)
- [x] Inspections per month on Video Inspection Pro: about 8,000
- [ ] Agent server: calls handled, latency
- [x] LLM/RAG GPU: AWS EC2 NVIDIA GPU instances
- [ ] LLM/RAG: users, query volume, latency (optional)
- [ ] Bots: hours or records saved per week
- [ ] Frame server: TensorRT or not, frames per second (dropped from the resume for now)

## To finish
- [ ] Pick a look (Terminal or Clean) and delete the other, or keep the switcher
- [ ] Remove "Open to ML engineering roles" from the hero and Contact once hired
- [x] Update LinkedIn to match the resume (see Done)
- [x] GitHub: pinned 6 repos, published a profile README, changed name and bio (see Done)
- [ ] GitHub: profile README still not showing on the profile page. Checked: repo name matches login, public, README.md in root with content, no Share-to-profile button, no profile setting hides it. Tried an empty commit and flipping the repo private and back to public; neither helped. Next: wait a day, else ask GitHub Support
- [ ] GitHub (optional): make private `win10_repack`, `autodesk-blocker`, `hoa_shit`, `Ass4`–`Ass8`, `BestWorkerScoringFunc`, `inspection-type-helper-bot`; delete forks `Microsoft-Activation-Scripts`, `autodesk-complete-uninstaller`, `fusee-launcher`
- [ ] Decide on `tensorrt-frame-server-od`: make it public and add it to the site, or leave it off
- [x] Bump the GitHub Actions in `.github/workflows/deploy.yml` off Node 20 (see Done)
- [ ] Add a link-preview image (Open Graph) for LinkedIn and Slack
- [ ] Later: a "Writing" section with one technical post (for example, building the LiveKit agent server)

## Done
- **Resume:** trimmed to one page: shorter summary and bullets; Undergraduate Researcher and Selected Projects removed (still in the CV) (`478922b`). Public PDF on the site and the `make send` copy with phone both checked at one page; CV stays at 3.
- **Site:** link-preview description keeps the tagline's capitals (`896bf65`).
- **Resume and CV:** all TODO markers cleared; added about 8,000 inspections a month, designed to scale to 10,000+ a week, and AWS EC2 NVIDIA GPU instances (also on the site and write-ups); CV Ph.D. entry now matches the resume.
- **ZipRecruiter:** uploaded the current one-page resume (Daniel_Sawyer_Resume.pdf, Dec 15, 2026) and synced the profile from it: added the Sjur role, replaced the old TA/RA entry with Graduate Research & Teaching Assistant (Aug 2018 – May 2022), cleaned the parsed bullets, education is M.S. and B.S. only. Skills: removed generic and off-resume ones (incl. English/French Speaking), added PyTorch, Computer Vision, Large Language Models, TensorRT, CUDA, OpenCV, Kotlin, C++, WebRTC. Also set: headline "Machine Learning Engineer | Computer Vision & LLM Systems"; executive summary from the resume; objective (ML roles in CV, real-time video AI, or LLM systems, Tampa or remote); 5 achievements (platform designed to scale to 10,000+ inspections a week, 3 papers, TRECVID/EPIC-Kitchens, NSF M3X, degrees); Sjur job bullet also says "designed to scale to 10,000+ a week", matching LinkedIn; resume PDF replaced with the version that has the scale line (Dec 15, 2026, 2:25 PM), profile not re-synced from it; links (danielsawyer.com, LinkedIn); preferred city Tampa, open to remote; Mid Level, Masters or Ph.D, industry Computer/Software.
- **GitHub:** pinned 6 repos, in this order: resume (first), macos_win10_usb, detectron2_pkgs, mvp_grasp, mean_shift_cpu_cuda, py-super-sample; profile README published at github.com/sawyermade/sawyermade; name changed to "Daniel Sawyer" and bio to "Machine Learning Engineer. Computer vision, real-time video AI, and LLM systems."
- **Deploy:** GitHub Actions bumped to Node 24 versions (checkout v7, setup-tectonic v4, cache v6, setup-node v7, upload-pages-artifact v5, deploy-pages v5); deploy runs with no deprecation warnings (`40b34c4`).
- **Site:** favicon replaced with a terminal-style green-on-dark "DS" icon: `favicon.ico`, 32 px PNG, SVG, and Apple touch icon; checked in Safari (`f5e9513`). The Solaire avatar stays as the link-preview image.
- **Resume, CV, site:** DeepStream and TensorRT for detection on inspection video, in the LiveKit bullet, skills, and write-up (`c31fa7b`).
- **LinkedIn (December 2026):**
  - Headline: Machine Learning Engineer, open to remote or Tampa.
  - About rewritten.
  - New role: Software Engineer at Sjur Solutions, Feb 2023 to present, with full description (includes DeepStream and TensorRT, AWS EC2 NVIDIA GPU instances, and about 8,000 inspections a month, designed to scale to 10,000+ a week).
  - USF roles: Graduate Research Assistant and Graduate Teaching Assistant, ending May 2022.
  - Education: Ph.D. changed to "Ph.D. coursework (not completed)", Aug 2018 to May 2022. Grades fixed to match the resume: M.S. 3.8 (was 3.9), B.S. "3.82, cum laude" (was 3.8).
  - Contact info: GitHub added.
  - Featured: the current one-page resume PDF (public copy, no phone; re-upload after resume changes), then danielsawyer.com, then the RAG and LiveKit write-ups; old resume and CV PDFs removed.
  - Cover photo: banner in the site's terminal style (detection boxes, "Computer vision, real-time video AI, and self-hosted LLM systems.", tech list, danielsawyer.com), 3168x792. Source and PNGs in assets/linkedin-banner/.
  - Open to Work: ML Engineer, Computer Vision Engineer, AI Engineer, Software Engineer (ML); Tampa on-site, hybrid, or remote; recruiters only.
  - Publications: the 3 papers.
  - Skills: 17 added and linked to Sjur (LLM, RAG, LiveKit, WebRTC, Kotlin, Swift, Android, iOS, FastAPI, Docker, AWS, Azure, LangChain, DeepStream, NVIDIA TensorRT, Jetpack Compose, GraphQL). Machine Learning, Computer Vision, PyTorch, and Python also linked to Sjur.
  - Top 5 skills: Machine Learning, Computer Vision, LLM, PyTorch, RAG.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Daniel Sawyer's resume, CV, and personal website (danielsawyer.com, deployed to GitHub Pages). LaTeX is built with Tectonic (`brew install tectonic`), not TeX Live or latexmk.

## Commands

```bash
make             # draft PDFs in build/ (TODO markers shown; phone included if data/private/phone.tex exists)
make send        # final PDFs with phone number, build/send/
make site-pdfs   # final public PDFs, no phone, into website/public/pdf/
make site        # site-pdfs + static website build into website/out/
make clean
cd website && npm run dev        # site dev server
cd website && npm run typecheck  # TypeScript check
```

There are no tests. Check LaTeX changes by building and reading the PDF; check site changes in the dev server, in both looks.

## How it fits together

- `data/profile.yaml` is the master record and is public. The website reads it at build time (`website/src/lib/profile.ts`). Copy changes into `resume/resume.tex` and `cv/cv.tex` by hand; nothing generates the `.tex` yet.
- `data/private/` is gitignored: `phone.tex` (defines `\phone`) and `notes.yaml` (sources, guesses, open questions). Never move private notes or the phone number into committed files.
- Both documents use `shared/resumestyle.sty`, found through Tectonic `-Z search-path` flags; build through `make`, not `tectonic` directly. Build switches are files on the search path: `buildflags.tex` (made by `make send` / `make site-pdfs`) sets `\finaltrue`, which hides `\todo{...}` markers; `phone.tex` adds the phone number to the resume header.
- Style macros: `\resumeheader`, `\entry{title}{dates}{org}{location}`, `\lineentry`, `\skillrow`, `\todo{...}`. Mark unconfirmed facts with `\todo` instead of stating them.
- Website: Next.js App Router with `output: "export"`, Tailwind v4. Two looks share CSS variables in `website/src/app/globals.css` under `data-theme="terminal"` / `"clean"`; components only use the Tailwind color names (`bg`, `surface`, `border`, `text`, `muted`, `accent`). The inline script in `layout.tsx` applies the saved look before paint.

## Content rules

- Facts about Sjur Solutions / Video Inspection Pro work were inferred from commit history and READMEs in other repos under `~/Git` (Vip2-Android, VIP.Android, VIP.iOS, CORE, AutoSignLibrary, llm-backend, sjurgpt, reporting-bot, the website repos). Keep claims consistent with those repos. Unconfirmed items go in `data/private/notes.yaml` or a `\todo{}` in the .tex, never as stated fact in `profile.yaml` (it is published).
- Academic history comes from the 2022 resume and CV on danielsawyer.com. Publications come from Google Scholar (user `4F2r-oYAAAAJ`), with Daniel listed in bold among the co-authors.
- Escape LaTeX special characters in content (`\&`, `\%`, `\#`, `C\#`).

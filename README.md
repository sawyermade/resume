# Resume, CV, and danielsawyer.com

| Path | What |
|---|---|
| `data/profile.yaml` | Master record of jobs, featured work, publications, and skills. The website reads it directly. |
| `resume/resume.tex` | Industry resume (AI/ML focus) |
| `cv/cv.tex` | Full academic CV |
| `shared/resumestyle.sty` | Shared LaTeX style for both |
| `website/` | danielsawyer.com: Next.js static export with Tailwind, two looks (Terminal / Clean) |
| `data/private/` | Not committed: phone number and private notes |

## Build

```bash
brew install tectonic   # one time
make                    # drafts in build/, with red [TODO] markers
make send               # final PDFs with phone number, in build/send/
make site-pdfs          # final public PDFs (no phone) into website/public/pdf/
make site               # site-pdfs, then the static site in website/out/
```

Website development:

```bash
make site-pdfs          # so the Resume and CV buttons work locally
cd website && npm install && npm run dev
```
